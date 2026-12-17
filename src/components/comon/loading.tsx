"use client";

import React from "react";
import Image from "next/image";
import { motion, type Variants } from "framer-motion";

const rootVariants: Variants = {
  visible: {
    opacity: 1,
    pointerEvents: "auto",
  },
  exit: {
    opacity: 1,
    pointerEvents: "none",
    transition: {
      duration: 1,
    },
  },
};

const leftCurtainVariants: Variants = {
  visible: {
    x: "0%",
  },
  exit: {
    x: "-100%",
    transition: {
      duration: 0.85,
      delay: 0.12,
      ease: [0.76, 0, 0.24, 1],
    },
  },
};

const rightCurtainVariants: Variants = {
  visible: {
    x: "0%",
  },
  exit: {
    x: "100%",
    transition: {
      duration: 0.85,
      delay: 0.12,
      ease: [0.76, 0, 0.24, 1],
    },
  },
};

const centerContentVariants: Variants = {
  visible: {
    opacity: 1,
    scale: 1,
  },
  exit: {
    opacity: 0,
    scale: 0.92,
    transition: {
      duration: 0.2,
      ease: "easeIn",
    },
  },
};

export default function Loading() {
  return (
    <motion.div
      data-qs-loader="true"
      role="status"
      aria-live="polite"
      aria-label="Chargement de QuantumSoul"
      variants={rootVariants}
      initial="visible"
      animate="visible"
      exit="exit"
      className="fixed inset-0 z-[10000] w-full h-full overflow-hidden pointer-events-auto"
    >
      {/* Volet gauche : s'ouvre vers la gauche (ouverture verticale au centre, sans trait) */}
      <motion.div
        variants={leftCurtainVariants}
        className="absolute inset-y-0 left-0 w-[50.5%] bg-black will-change-transform"
      />

      {/* Volet droit : s'ouvre vers la droite (ouverture verticale au centre, sans trait) */}
      <motion.div
        variants={rightCurtainVariants}
        className="absolute inset-y-0 right-0 w-[50.5%] bg-black will-change-transform"
      />

      {/* Contenu central : rotation infinie tant que la page charge */}
      <motion.div
        variants={centerContentVariants}
        className="relative z-10 w-full h-full flex items-center justify-center pointer-events-none"
      >
        <motion.div
          className="absolute flex flex-col items-center justify-center gap-20 md:gap-28 will-change-transform"
          animate={{ rotate: 360 }}
          transition={{ duration: 6, ease: "linear", repeat: Infinity }}
        >
          {/* Image du haut (Endroit) */}
          <div className="relative w-80 h-80 md:w-[350px] md:h-[350px]">
            <Image
              src="/images/logo & icons/compteur.png"
              alt=""
              aria-hidden="true"
              fill
              sizes="(max-width: 768px) 320px, 350px"
              className="object-contain object-bottom"
              priority
            />
          </div>

          {/* Image du bas (Envers) */}
          <div className="relative w-80 h-80 md:w-[350px] md:h-[350px] rotate-180">
            <Image
              src="/images/logo & icons/compteur.png"
              alt=""
              aria-hidden="true"
              fill
              sizes="(max-width: 768px) 320px, 350px"
              className="object-contain object-bottom"
              priority
            />
          </div>
        </motion.div>

        {/* Texte central */}
        <p className="z-10 text-4xl md:text-6xl lg:text-7xl font-bold text-white font-geonova tracking-wider uppercase animate-pulse text-center select-none">
          QuantumSoul
        </p>
      </motion.div>
    </motion.div>
  );
}
