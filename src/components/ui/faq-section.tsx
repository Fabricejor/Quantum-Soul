"use client";
import React, { useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { GlassButton } from "@/components/ui/button/apple-tahoe-liquid-glass-button";

export interface FAQItemData {
  q: string;
  a: string;
}

export interface FAQWithSpiralProps {
  title?: string;
  subtitle?: string;
  faqs?: FAQItemData[];
  ctaText?: string;
  ctaButtonText?: string;
  onCtaClick?: () => void;
}

const SPIRAL_CONFIG = {
  points: 700,
  dotRadius: 1.8,
  duration: 3.0,
  color: "#ffffff",
  pulseEffect: true,
  opacityMin: 0.25,
  opacityMax: 0.9,
  sizeMin: 0.5,
  sizeMax: 1.4,
} as const;

export default function FAQWithSpiral({
  title = "FAQ",
  subtitle = "Clean, minimalistic, black‑and‑white.",
  faqs = [
    {
      q: "What does your team do?",
      a: "We design and build digital products end‑to‑end: research, UX/UI, front‑end/back‑end, infrastructure, and release support.",
    },
    {
      q: "How is your workflow structured?",
      a: "Iteratively. Solution storyboards → quick prototypes → user testing → prioritization → production integration. Transparent at every stage.",
    },
    {
      q: "Which stack and tools do you use?",
      a: "TypeScript/React/Next.js, Node.js, Python, Postgres, Redis, Tailwind, Playwright, CI/CD on GitHub Actions. Deployment — containers and clouds.",
    },
    {
      q: "Can we see code or a demo?",
      a: "Yes. We prepare private demo environments, give repository access and supply documented examples.",
    },
    {
      q: "How do you estimate timelines and budgets?",
      a: "We evaluate MVPs by impact metrics — value/complexity. We provide T‑shirt sizing bounds, then lock sprints with checkpoints.",
    },
    {
      q: "Do you take over existing products?",
      a: "Yes. We audit, clean up architecture/CI, eliminate debts, set up monitoring and take over under SLA.",
    },
  ],
  ctaText,
  ctaButtonText,
  onCtaClick,
}: FAQWithSpiralProps) {
  const spiralRef = useRef<HTMLDivElement | null>(null);
  const [query, setQuery] = useState("");

  // Generate spiral SVG and mount
  useEffect(() => {
    const container = spiralRef.current;
    if (!container) return;

    const SIZE = 560;
    const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5));
    const N = SPIRAL_CONFIG.points;
    const DOT = SPIRAL_CONFIG.dotRadius;
    const CENTER = SIZE / 2;
    const PADDING = 4;
    const MAX_R = CENTER - PADDING - DOT;

    const svgNS = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(svgNS, "svg");
    svg.setAttribute("width", String(SIZE));
    svg.setAttribute("height", String(SIZE));
    svg.setAttribute("viewBox", `0 0 ${SIZE} ${SIZE}`);

    for (let i = 0; i < N; i++) {
      const idx = i + 0.5;
      const frac = idx / N;
      const r = Math.sqrt(frac) * MAX_R;
      const theta = idx * GOLDEN_ANGLE;
      const x = CENTER + r * Math.cos(theta);
      const y = CENTER + r * Math.sin(theta);

      const c = document.createElementNS(svgNS, "circle");
      c.setAttribute("cx", x.toFixed(3));
      c.setAttribute("cy", y.toFixed(3));
      c.setAttribute("r", String(DOT));
      c.setAttribute("fill", SPIRAL_CONFIG.color);
      c.setAttribute("opacity", "0.6");

      if (SPIRAL_CONFIG.pulseEffect) {
        const animR = document.createElementNS(svgNS, "animate");
        animR.setAttribute("attributeName", "r");
        animR.setAttribute(
          "values",
          `${DOT * SPIRAL_CONFIG.sizeMin};${DOT * SPIRAL_CONFIG.sizeMax};${DOT * SPIRAL_CONFIG.sizeMin}`
        );
        animR.setAttribute("dur", `${SPIRAL_CONFIG.duration}s`);
        animR.setAttribute("begin", `${(frac * SPIRAL_CONFIG.duration).toFixed(3)}s`);
        animR.setAttribute("repeatCount", "indefinite");
        animR.setAttribute("calcMode", "spline");
        animR.setAttribute("keySplines", "0.4 0 0.6 1;0.4 0 0.6 1");
        c.appendChild(animR);

        const animO = document.createElementNS(svgNS, "animate");
        animO.setAttribute("attributeName", "opacity");
        animO.setAttribute(
          "values",
          `${SPIRAL_CONFIG.opacityMin};${SPIRAL_CONFIG.opacityMax};${SPIRAL_CONFIG.opacityMin}`
        );
        animO.setAttribute("dur", `${SPIRAL_CONFIG.duration}s`);
        animO.setAttribute("begin", `${(frac * SPIRAL_CONFIG.duration).toFixed(3)}s`);
        animO.setAttribute("repeatCount", "indefinite");
        animO.setAttribute("calcMode", "spline");
        animO.setAttribute("keySplines", "0.4 0 0.6 1;0.4 0 0.6 1");
        c.appendChild(animO);
      }

      svg.appendChild(c);
    }

    container.innerHTML = "";
    container.appendChild(svg);
  }, []);

  const filtered = query
    ? faqs.filter(({ q, a }) => (q + a).toLowerCase().includes(query.toLowerCase()))
    : faqs;

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-black text-white">
      {/* Background Spiral */}
      <div
        className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-30 [mask-image:radial-gradient(circle_at_center,rgba(255,255,255,1),rgba(255,255,255,0.1)_60%,transparent_75%)]"
        style={{ mixBlendMode: "screen" }}
      >
        <div ref={spiralRef} />
      </div>

      {/* Layout */}
      <div className="relative mx-auto max-w-5xl px-6 py-16">
        {/* Header */}
        <header className="mb-10 flex flex-col md:flex-row md:items-end justify-between border-b border-white/20 pb-6 gap-4">
          <div>
            <h2 className="text-4xl md:text-6xl font-black tracking-tight font-geonova text-white">
              {title}
            </h2>
            <p className="mt-2 text-sm md:text-base text-white/70">{subtitle}</p>
          </div>
          <div className="flex items-center gap-3">
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Rechercher..."
              aria-label="Rechercher dans la FAQ"
              className="h-10 w-full md:w-56 rounded-xl border border-white/20 bg-transparent px-3 text-sm outline-none transition focus:border-white/60 text-white"
            />
          </div>
        </header>

        {/* Content */}
        <section className="relative">
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            {filtered.map((item, i) => (
              <FAQItem key={i} q={item.q} a={item.a} index={i + 1} />
            ))}
          </div>
        </section>

        {/* CTA Final */}
        {(ctaText || ctaButtonText) && (
          <div className="mt-20 flex flex-col items-center justify-center text-center relative z-10 border-t border-white/10 pt-16">
            {ctaText && (
              <h2 className="text-2xl md:text-4xl font-bold font-geonova text-white mb-8">
                {ctaText}
              </h2>
            )}
            {ctaButtonText && (
              <GlassButton
                type="button"
                onClick={onCtaClick}
                className="text-white text-sm md:text-base font-semibold group"
              >
                {ctaButtonText}
                <ArrowRight className="ml-2 w-4 h-4 md:w-5 md:h-5 group-hover:translate-x-1 transition-transform" />
              </GlassButton>
            )}
          </div>
        )}

        {/* Mention bas de section */}
        <div className="mt-16 border-t border-white/10 pt-6 text-xs text-white/50 text-center md:text-left">
          © {new Date().getFullYear()} QuantumSoul — L&apos;âme digitale de votre entreprise.
        </div>
      </div>
    </div>
  );
}

function FAQItem({ q, a, index }: { q: string; a: string; index: number }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="group relative overflow-hidden rounded-2xl border border-white/15 bg-black/40 p-5 transition hover:border-white/40">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between text-left"
        aria-expanded={open ? "true" : "false"}
      >
        <div className="flex items-baseline gap-3">
          <span className="text-xs text-white/40">{String(index).padStart(2, "0")}</span>
          <h3 className="text-base md:text-lg font-semibold leading-tight">{q}</h3>
        </div>
        <span className="ml-4 text-white/60 transition group-hover:text-white">{open ? "–" : "+"}</span>
      </button>
      <div
        className={`grid transition-[grid-template-rows] duration-300 ease-[cubic-bezier(.4,0,.2,1)] ${
          open ? "mt-3 grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="min-h-0 overflow-hidden">
          <p className="text-sm text-white/70">{a}</p>
        </div>
      </div>
      {/* Hover halo */}
      <div className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100">
        <div
          className="absolute -inset-1 rounded-2xl border border-white/10"
          style={{
            maskImage: "radial-gradient(180px_180px_at_var(--x,50%)_var(--y,50%),white,transparent)",
          }}
        />
      </div>
    </div>
  );
}
