"use client";

import React, { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

// --- DONNÉES DES SLIDES ---
const slides = [
  {
    id: 1,
    title: "Créations de Solutions Digitales (Web & Mobile) & Design",
    description: "Transformez votre vision en réalité avec des applications web et mobiles performantes, intuitives et esthétiquement irréprochables. Chez QuantumSoul, nous concevons des expériences utilisateur (UX/UI) exceptionnelles, pensées pour engager votre audience, fidéliser vos clients et propulser votre marque dans l'ère digitale avec une identité visuelle forte.",
    images: [
      "/images/services/Création d'applications web et mobile.webp",
      "/images/services/Création d'applications web et mobile_4.webp",
      "/images/services/Création d'applications web et mobile_3.webp"
    ]
  },
  {
    id: 2,
    title: "Automatisation Intelligente",
    description: "Libérez le véritable potentiel de votre équipe en éliminant les tâches répétitives et chronophages. Nous optimisons vos processus métiers grâce à des workflows automatisés sur mesure. En connectant intelligemment vos outils du quotidien, QuantumSoul garantit à votre entreprise une efficacité décuplée, une réduction des erreurs et un gain de temps précieux.",
    images: [
      "/images/services/Automatisation & Ai 1 .webp",
      "/images/services/Automatisation & Ai .webp",
      "/images/services/Automatisation & Ai 2 .webp"
    ]
  },
  {
    id: 3,
    title: "INTEGRATION D’INTELLIGENCE ARTIFICIELLE SUR MESURE",
    description: "Propulsez votre entreprise vers le futur en exploitant la puissance de l'IA. Nous intégrons des solutions d'Intelligence Artificielle parfaitement adaptées à votre secteur d'activité : agents conversationnels autonomes, analyse prédictive de données et bots intelligents. Révolutionnez vos services, anticipez les besoins de vos clients et devancez la concurrence.",
    images: [
      "/images/services/iPhone AI Agents 2.webp",
      "/images/services/iPhone AI Agents 3.webp",
      "/images/services/iPhone AI Agents.webp"
    ]
  }
];

const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? "100%" : "-100%",
  }),
  center: {
    x: 0,
  },
  exit: (direction: number) => ({
    x: direction > 0 ? "-100%" : "100%",
  }),
};

// --- CAROUSEL CLASSIQUE INDÉPENDANT PAR SERVICE ---
function ServiceImageCarousel({
  images,
  title,
  priority = false,
}: {
  readonly images: readonly string[];
  readonly title: string;
  readonly priority?: boolean;
}) {
  const [[currentIndex, direction], setSlide] = useState<[number, number]>([0, 1]);
  const [isPaused, setIsPaused] = useState(false);

  const paginate = useCallback(
    (newDirection: number) => {
      setSlide(([prev]) => [
        (prev + newDirection + images.length) % images.length,
        newDirection,
      ]);
    },
    [images.length]
  );

  const goTo = useCallback((targetIndex: number) => {
    setSlide(([prev]) => [targetIndex, targetIndex >= prev ? 1 : -1]);
  }, []);

  useEffect(() => {
    if (isPaused || images.length <= 1) return;

    const interval = setInterval(() => {
      paginate(1);
    }, 4500);

    return () => clearInterval(interval);
  }, [isPaused, images.length, currentIndex, paginate]);

  return (
    <div
      className="relative w-full flex flex-col items-center"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Zone d'affichage des images (sans contour ni cadre, défilement horizontal) */}
      <div className="relative w-full h-[42vh] sm:h-[50vh] lg:h-[65vh] xl:h-[72vh] overflow-hidden">
        <AnimatePresence initial={false} custom={direction}>
          <motion.div
            key={currentIndex}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.65, ease: [0.32, 0.72, 0, 1] }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.2}
            onDragEnd={(_, info) => {
              if (info.offset.x < -50) paginate(1);
              else if (info.offset.x > 50) paginate(-1);
            }}
            className="absolute inset-0 flex items-center justify-center cursor-grab active:cursor-grabbing"
          >
            <Image
              src={images[currentIndex]}
              alt={`${title} - image ${currentIndex + 1}`}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              draggable={false}
              className="object-contain select-none"
              priority={priority && currentIndex === 0}
            />
          </motion.div>
        </AnimatePresence>

        {/* Boutons Précédent / Suivant */}
        {images.length > 1 && (
          <>
            <button
              type="button"
              onClick={() => paginate(-1)}
              aria-label={`Image précédente pour ${title}`}
              className="absolute left-1 sm:left-2 top-1/2 -translate-y-1/2 z-10 p-2 text-white/60 hover:text-white transition-all duration-200 hover:scale-110 drop-shadow-[0_2px_6px_rgba(0,0,0,0.8)] focus:outline-none"
            >
              <ChevronLeft className="w-6 h-6 sm:w-7 sm:h-7" />
            </button>
            <button
              type="button"
              onClick={() => paginate(1)}
              aria-label={`Image suivante pour ${title}`}
              className="absolute right-1 sm:right-2 top-1/2 -translate-y-1/2 z-10 p-2 text-white/60 hover:text-white transition-all duration-200 hover:scale-110 drop-shadow-[0_2px_6px_rgba(0,0,0,0.8)] focus:outline-none"
            >
              <ChevronRight className="w-6 h-6 sm:w-7 sm:h-7" />
            </button>
          </>
        )}
      </div>

      {/* Points de pagination (sans compteur x/3) */}
      {images.length > 1 && (
        <div className="flex items-center justify-center gap-2 mt-4">
          {images.map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => goTo(idx)}
              aria-label={`Afficher l'image ${idx + 1} de ${title}`}
              aria-current={idx === currentIndex ? "true" : undefined}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                idx === currentIndex
                  ? "w-6 bg-cyan-400"
                  : "w-1.5 bg-white/30 hover:bg-white/60"
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default function GallerieService() {
  return (
    <section className="relative w-full text-white z-10 py-12 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 xl:px-12 flex flex-col gap-20 lg:gap-28">
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            className="grid grid-cols-1 lg:grid-cols-2 items-center gap-8 lg:gap-12 xl:gap-16"
          >
            {/* Colonne Gauche (Haut sur Mobile) : Carousel dédié à ce paragraphe */}
            <div className="w-full">
              <ServiceImageCarousel
                images={slide.images}
                title={slide.title}
                priority={index === 0}
              />
            </div>

            {/* Colonne Droite (Bas sur Mobile) : Texte du service */}
            <div className="flex flex-col">
              <h2 className="text-2xl sm:text-3xl xl:text-5xl font-bold font-geonova mb-4 lg:mb-6 text-white">
                {slide.title}
              </h2>
              <p className="text-sm sm:text-base lg:text-lg xl:text-xl text-white/80 leading-relaxed text-justify">
                {slide.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}