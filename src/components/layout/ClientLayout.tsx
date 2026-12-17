"use client";

import React, { useState, useEffect, useLayoutEffect } from "react";
import { usePathname } from "next/navigation";
import Loading from "@/components/comon/loading";
import { AnimatePresence } from "framer-motion";

const VISITED_ROUTES_KEY = "qs_visited_routes";
const MIN_LOADER_MS = 450;
const MAX_LOADER_MS = 4500;

// Cache mémoire pour les navigations SPA instantanées (sans re-parser sessionStorage)
const memoryVisitedRoutes = new Set<string>();

function hasVisitedRoute(route: string): boolean {
  if (memoryVisitedRoutes.has(route)) return true;
  if (typeof window === "undefined") return false;
  try {
    const raw = window.sessionStorage.getItem(VISITED_ROUTES_KEY);
    if (!raw) return false;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      for (const item of parsed) {
        if (typeof item === "string") memoryVisitedRoutes.add(item);
      }
      return memoryVisitedRoutes.has(route);
    }
  } catch {
    // sessionStorage indisponible
  }
  return false;
}

function markRouteVisited(route: string): void {
  memoryVisitedRoutes.add(route);
  if (typeof window === "undefined") return;
  try {
    const raw = window.sessionStorage.getItem(VISITED_ROUTES_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        for (const item of parsed) {
          if (typeof item === "string") memoryVisitedRoutes.add(item);
        }
      }
    }
    window.sessionStorage.setItem(
      VISITED_ROUTES_KEY,
      JSON.stringify(Array.from(memoryVisitedRoutes))
    );
  } catch {
    // Ignorer si le stockage est bloqué
  }
}

function waitNextFrames(count = 2): Promise<void> {
  return new Promise((resolve) => {
    let remaining = count;
    const step = () => {
      remaining -= 1;
      if (remaining <= 0) resolve();
      else window.requestAnimationFrame(step);
    };
    window.requestAnimationFrame(step);
  });
}

async function waitForCriticalPageElements(): Promise<void> {
  // 1. Attendre le chargement initial du document si pas encore terminé
  if (document.readyState !== "complete") {
    await new Promise<void>((resolve) => {
      window.addEventListener("load", () => resolve(), { once: true });
    });
  }

  // 2. Laisser React committer la route courante dans le DOM
  await waitNextFrames(2);

  // 3. Attendre les polices (Geonova / Geist)
  const fontsPromise =
    "fonts" in document ? document.fonts.ready.catch(() => {}) : Promise.resolve();

  // 4. Attendre les images critiques visibles au-dessus de la ligne de flottaison
  const viewportLimit = window.innerHeight * 1.15;
  const images = Array.from(document.querySelectorAll("img")).filter((img) => {
    if (img.closest('[data-qs-loader="true"]')) return false;
    const rect = img.getBoundingClientRect();
    const isAboveFold = rect.width > 0 && rect.height > 0 && rect.top < viewportLimit;
    const isPriority = img.getAttribute("loading") !== "lazy";
    return isAboveFold && isPriority;
  });

  const imagesPromises = images.map((img) => {
    if (img.complete && img.naturalWidth > 0) {
      return img.decode ? img.decode().catch(() => {}) : Promise.resolve();
    }
    return new Promise<void>((resolve) => {
      const done = () => {
        img.removeEventListener("load", done);
        img.removeEventListener("error", done);
        resolve();
      };
      img.addEventListener("load", done, { once: true });
      img.addEventListener("error", done, { once: true });
    });
  });

  await Promise.all([fontsPromise, ...imagesPromises]);

  // 5. Laisser 2 frames de rendu pour les scènes Canvas / WebGL au-dessus de la ligne de flottaison
  await waitNextFrames(2);
}

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

export default function ClientLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname() || "/";
  // true au premier rendu SSR pour éviter un flash non stylisé ; immédiatement coupé avant paint si la route est déjà en cache session
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [allowExitAnimation, setAllowExitAnimation] = useState<boolean>(true);

  useIsomorphicLayoutEffect(() => {
    // Route déjà visitée dans cette session : affichage instantané sans loader
    if (hasVisitedRoute(pathname)) {
      setAllowExitAnimation(false);
      setIsLoading(false);
      return;
    }

    // Première visite de cette route dans la session : afficher le vrai loader
    let cancelled = false;
    const startTime = performance.now();
    setAllowExitAnimation(true);
    setIsLoading(true);

    const finishLoading = () => {
      if (cancelled) return;
      markRouteVisited(pathname);
      setIsLoading(false);
    };

    const maxTimeout = window.setTimeout(finishLoading, MAX_LOADER_MS);

    waitForCriticalPageElements().then(() => {
      if (cancelled) return;
      const elapsed = performance.now() - startTime;
      const remaining = Math.max(0, MIN_LOADER_MS - elapsed);
      if (remaining === 0) {
        window.clearTimeout(maxTimeout);
        finishLoading();
      } else {
        window.setTimeout(() => {
          window.clearTimeout(maxTimeout);
          finishLoading();
        }, remaining);
      }
    });

    return () => {
      cancelled = true;
      window.clearTimeout(maxTimeout);
    };
  }, [pathname]);

  // Empêche le scroll accidentel derrière l'overlay pendant le chargement initial
  useEffect(() => {
    if (isLoading) {
      const previousOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = previousOverflow;
      };
    }
  }, [isLoading]);

  return (
    <>
      {allowExitAnimation ? (
        <AnimatePresence>
          {isLoading && <Loading key={`loading-${pathname}`} />}
        </AnimatePresence>
      ) : null}
      {/* Le contenu n'est JAMAIS en display:none : WebGL, images et SEO s'initialisent immédiatement */}
      <div>{children}</div>
    </>
  );
}
