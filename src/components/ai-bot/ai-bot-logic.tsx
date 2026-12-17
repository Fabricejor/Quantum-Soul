"use client";

import { useState, useRef, useEffect } from "react";

export type Message = { role: "user" | "ai"; content: string; isError?: boolean };

const MAX_CLIENT_MESSAGE_LENGTH = 1000;
const MAX_HISTORY_TO_SEND = 20;

export function useAiBotLogic() {
  const [isOpen, setIsOpen] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  // On initialise le chat avec un message de bienvenue soigné
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "ai",
      content:
        "Bonjour ! Je suis l'assistant IA de **QuantumSoul**. Comment puis-je vous aider aujourd'hui ? Je peux vous présenter nos services, nos réalisations ou vous orienter vers le pack adapté à votre projet.",
    },
  ]);
  const inputRef = useRef<HTMLInputElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const isTyping = inputValue.length > 0;

  // Écouter l'événement personnalisé pour ouvrir le bot depuis la barre de navigation mobile
  useEffect(() => {
    const handleOpenEvent = () => {
      setIsOpen(true);
      setTimeout(() => inputRef.current?.focus(), 300);
    };
    window.addEventListener("open-ai-bot", handleOpenEvent);
    return () => window.removeEventListener("open-ai-bot", handleOpenEvent);
  }, []);

  // Fermer avec la touche Échap lorsque le chatbot est ouvert
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  // Auto-scroll vers le bas quand un nouveau message est ajouté
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleOpen = () => {
    if (!isOpen) {
      setIsOpen(true);
      setTimeout(() => inputRef.current?.focus(), 300);
    }
  };

  const handleClose = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    setIsOpen(false);
  };

  const handleSend = async (e?: React.FormEvent) => {
    e?.preventDefault();
    const trimmed = inputValue.trim();
    if (!trimmed || isProcessing) return;

    if (trimmed.length > MAX_CLIENT_MESSAGE_LENGTH) {
      setMessages((prev) => [
        ...prev,
        {
          role: "ai",
          content: `Votre message est trop long (${MAX_CLIENT_MESSAGE_LENGTH} caractères maximum).`,
          isError: true,
        },
      ]);
      return;
    }

    const userMessage = trimmed;
    const newMessages = [...messages, { role: "user" as const, content: userMessage }];
    const payloadMessages = newMessages
      .filter((msg) => !msg.isError)
      .slice(-MAX_HISTORY_TO_SEND)
      .map(({ role, content }) => ({ role, content }));

    setMessages(newMessages);
    setInputValue("");
    setIsProcessing(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: payloadMessages }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Une erreur est survenue. Veuillez réessayer.");
      }

      setMessages((prev) => [
        ...prev,
        {
          role: "ai",
          content: data.reply || "Désolé, je n'ai pas pu générer de réponse.",
        },
      ]);
    } catch (error: unknown) {
      const errorMessage =
        error instanceof Error
          ? error.message
          : "Une erreur est survenue. Veuillez réessayer.";
      setMessages((prev) => [
        ...prev,
        {
          role: "ai",
          content: errorMessage,
          isError: true,
        },
      ]);
    } finally {
      setIsProcessing(false);
    }
  };

  return {
    isOpen,
    inputValue,
    setInputValue,
    isProcessing,
    messages,
    inputRef,
    messagesEndRef,
    isTyping,
    handleOpen,
    handleClose,
    handleSend,
  };
}
