import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextResponse } from "next/server";
import { QUANTUM_SOUL_MARKETING_MEMORY } from "@/components/ai-bot/marketing-memory";

// Récupération de la clé API depuis les variables d'environnement
const apiKey = process.env.API_CHAT_BOT || "";
const genAI = new GoogleGenerativeAI(apiKey);

// Limites de sécurité et anti-abus
const MAX_PAYLOAD_MESSAGES = 30;
const MAX_HISTORY_MESSAGES = 20;
const MAX_MESSAGE_LENGTH = 1000;
const MAX_TOTAL_CHARACTERS = 8000;

// Rate limiting par fenêtre glissante (en mémoire par IP)
const MINUTE_WINDOW_MS = 60 * 1000;
const MAX_REQUESTS_PER_MINUTE = 12;
const HOUR_WINDOW_MS = 60 * 60 * 1000;
const MAX_REQUESTS_PER_HOUR = 60;
const MAX_TRACKED_IPS = 1000;

type RateLimitEntry = {
  timestamps: number[];
};

const rateLimitStore = new Map<string, RateLimitEntry>();

function getClientIp(req: Request): string {
  const forwardedFor = req.headers.get("x-forwarded-for");
  if (forwardedFor) {
    const firstIp = forwardedFor.split(",")[0]?.trim();
    if (firstIp) return firstIp;
  }
  const realIp = req.headers.get("x-real-ip")?.trim();
  if (realIp) return realIp;
  return "unknown";
}

function checkRateLimit(ip: string): { allowed: boolean; retryAfterSeconds?: number } {
  const now = Date.now();

  // Nettoyage périodique pour éviter toute fuite mémoire
  if (rateLimitStore.size > MAX_TRACKED_IPS) {
    for (const [key, entry] of rateLimitStore.entries()) {
      const recent = entry.timestamps.filter((t) => now - t < HOUR_WINDOW_MS);
      if (recent.length === 0) {
        rateLimitStore.delete(key);
      } else {
        entry.timestamps = recent;
      }
    }
  }

  const entry = rateLimitStore.get(ip) ?? { timestamps: [] };
  const lastHour = entry.timestamps.filter((t) => now - t < HOUR_WINDOW_MS);
  const lastMinute = lastHour.filter((t) => now - t < MINUTE_WINDOW_MS);

  if (lastMinute.length >= MAX_REQUESTS_PER_MINUTE) {
    const oldestInMinute = lastMinute[0];
    const retryAfterSeconds = Math.max(
      1,
      Math.ceil((MINUTE_WINDOW_MS - (now - oldestInMinute)) / 1000)
    );
    entry.timestamps = lastHour;
    rateLimitStore.set(ip, entry);
    return { allowed: false, retryAfterSeconds };
  }

  if (lastHour.length >= MAX_REQUESTS_PER_HOUR) {
    const oldestInHour = lastHour[0];
    const retryAfterSeconds = Math.max(
      1,
      Math.ceil((HOUR_WINDOW_MS - (now - oldestInHour)) / 1000)
    );
    entry.timestamps = lastHour;
    rateLimitStore.set(ip, entry);
    return { allowed: false, retryAfterSeconds };
  }

  lastHour.push(now);
  entry.timestamps = lastHour;
  rateLimitStore.set(ip, entry);
  return { allowed: true };
}

type IncomingMessage = {
  role: "user" | "ai";
  content: string;
};

function validateMessages(raw: unknown): { messages?: IncomingMessage[]; error?: string } {
  if (!Array.isArray(raw) || raw.length === 0) {
    return { error: "Format de messages invalide." };
  }

  if (raw.length > MAX_PAYLOAD_MESSAGES) {
    return {
      error: `Historique trop volumineux (${MAX_PAYLOAD_MESSAGES} messages maximum).`,
    };
  }

  const sanitized: IncomingMessage[] = [];
  let totalChars = 0;

  for (const item of raw) {
    if (!item || typeof item !== "object") {
      return { error: "Format de message invalide." };
    }

    const { role, content } = item as { role?: unknown; content?: unknown };
    if ((role !== "user" && role !== "ai") || typeof content !== "string") {
      return { error: "Chaque message doit contenir un rôle et un texte valides." };
    }

    const trimmed = content.trim();
    if (!trimmed) {
      return { error: "Un message ne peut pas être vide." };
    }

    if (trimmed.length > MAX_MESSAGE_LENGTH) {
      return {
        error: `Votre message dépasse la limite autorisée (${MAX_MESSAGE_LENGTH} caractères maximum).`,
      };
    }

    totalChars += trimmed.length;
    if (totalChars > MAX_TOTAL_CHARACTERS) {
      return {
        error: "La conversation dépasse la taille maximale autorisée. Veuillez recommencer une nouvelle discussion.",
      };
    }

    sanitized.push({ role, content: trimmed });
  }

  const latest = sanitized[sanitized.length - 1];
  if (latest.role !== "user") {
    return { error: "Le dernier message doit provenir de l'utilisateur." };
  }

  return { messages: sanitized.slice(-MAX_HISTORY_MESSAGES) };
}

export async function POST(req: Request) {
  const noStoreHeaders = { "Cache-Control": "no-store" };

  try {
    // 1. Rate limiting par IP
    const clientIp = getClientIp(req);
    const rateCheck = checkRateLimit(clientIp);
    if (!rateCheck.allowed) {
      return NextResponse.json(
        {
          error:
            "Trop de messages envoyés. Veuillez patienter quelques instants avant de réessayer.",
        },
        {
          status: 429,
          headers: {
            ...noStoreHeaders,
            "Retry-After": String(rateCheck.retryAfterSeconds ?? 60),
          },
        }
      );
    }

    // 2. Vérification de la configuration serveur (sans exposer les détails internes)
    if (!apiKey) {
      console.error("[/api/chat] Variable d'environnement API_CHAT_BOT manquante.");
      return NextResponse.json(
        { error: "L'assistant IA est momentanément indisponible." },
        { status: 503, headers: noStoreHeaders }
      );
    }

    // 3. Parsing JSON sécurisé
    let body: unknown;
    try {
      body = await req.json();
    } catch {
      return NextResponse.json(
        { error: "Requête JSON invalide." },
        { status: 400, headers: noStoreHeaders }
      );
    }

    if (!body || typeof body !== "object") {
      return NextResponse.json(
        { error: "Corps de requête invalide." },
        { status: 400, headers: noStoreHeaders }
      );
    }

    // 4. Validation stricte des messages et limites de caractères
    const { messages, error: validationError } = validateMessages(
      (body as { messages?: unknown }).messages
    );
    if (validationError || !messages) {
      return NextResponse.json(
        { error: validationError || "Format de messages invalide." },
        { status: 400, headers: noStoreHeaders }
      );
    }

    // Initialisation du modèle Gemini (gemini-2.5-flash)
    const model = genAI.getGenerativeModel({
      model: "gemini-2.5-flash",
      systemInstruction: QUANTUM_SOUL_MARKETING_MEMORY,
    });

    // Construction d'un historique strictement alterné pour Gemini
    const rawHistory = messages.slice(0, -1).map((msg) => ({
      role: msg.role === "ai" ? ("model" as const) : ("user" as const),
      text: msg.content,
    }));

    const history: { role: "user" | "model"; parts: { text: string }[] }[] = [];
    for (const item of rawHistory) {
      const last = history[history.length - 1];
      if (last && last.role === item.role) {
        last.parts[0].text = `${last.parts[0].text}\n\n${item.text}`;
      } else {
        history.push({ role: item.role, parts: [{ text: item.text }] });
      }
    }

    // Gemini exige que l'historique commence par "user"
    if (history.length > 0 && history[0].role === "model") {
      history.unshift({
        role: "user",
        parts: [{ text: "Bonjour, je visite le site de QuantumSoul." }],
      });
    }

    // Si l'historique se termine par "user" alors que le dernier message est aussi "user", on fusionne proprement
    let latestMessage = messages[messages.length - 1].content;
    if (history.length > 0 && history[history.length - 1].role === "user") {
      const prevUser = history.pop();
      if (prevUser) {
        latestMessage = `${prevUser.parts[0].text}\n\n${latestMessage}`;
      }
    }

    const chat = model.startChat({
      history,
      generationConfig: {
        maxOutputTokens: 1000,
        temperature: 0.85,
      },
    });

    const result = await chat.sendMessage(latestMessage);
    const responseText = result.response.text();

    return NextResponse.json({ reply: responseText }, { headers: noStoreHeaders });
  } catch (error: unknown) {
    // Log serveur uniquement — aucune fuite de détail technique vers le client
    console.error("[/api/chat] Erreur API Gemini:", error);

    return NextResponse.json(
      {
        error:
          "Une erreur est survenue lors du traitement de votre demande. Veuillez réessayer dans quelques instants.",
      },
      { status: 500, headers: noStoreHeaders }
    );
  }
}
