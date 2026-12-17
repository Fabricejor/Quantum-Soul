import React from "react"
import { Marquee } from "@/components/ui/carousel/marquee"
import Image from "next/image"

type BrandLogo = {
  src: string
  alt: string
  containerClassName: string
  sizes: string
}

const brandPair: BrandLogo[] = [
  {
    src: "/images/logo & icons/Logo Q Blanc Icone.png",
    alt: "QuantumSoul Q Icon",
    containerClassName: "h-12 w-12 sm:h-14 sm:w-14",
    sizes: "(max-width: 640px) 48px, 56px",
  },
  {
    src: "/images/logo & icons/QS ID Noir Background Transparent.png",
    alt: "QuantumSoul Logo",
    containerClassName: "h-9 w-28 sm:h-11 sm:w-36",
    sizes: "(max-width: 640px) 112px, 144px",
  },
]

// 4 alternances par piste (répétées par le Marquee) pour couvrir tous les écrans sans coupure
const logos: BrandLogo[] = Array.from({ length: 4 }, () => brandPair).flat()

export default function Limitation() {
  return (
    <section
      aria-label="Identité QuantumSoul"
      className="w-full py-4 sm:py-6 overflow-hidden border-y border-white/5 bg-background/40 backdrop-blur-sm"
    >
      <Marquee
        direction="right"
        speed={30}
        pauseOnHover
        className="[--gap:3.5rem] sm:[--gap:5rem] py-1"
      >
        {logos.map((logo, index) => (
          <div key={index} className="flex shrink-0 items-center justify-center">
            <div
              className={`relative ${logo.containerClassName} transition-all duration-300 opacity-70 hover:opacity-100 hover:scale-105`}
            >
              <Image
                src={logo.src}
                alt={logo.alt}
                fill
                sizes={logo.sizes}
                className="object-contain brightness-0 invert"
              />
            </div>
          </div>
        ))}
      </Marquee>
    </section>
  )
}
