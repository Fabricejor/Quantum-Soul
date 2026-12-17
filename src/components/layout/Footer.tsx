"use client";

import React from 'react'
import { ArrowRight, Github, Globe } from 'lucide-react';
import Limitation from './Limitation';
import { usePathname } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';


export default function Footer() {
    const pathname = usePathname();
    const isHomePage = pathname === '/';

    const navLinks = [
        { name: "Accueil", href: "/" },
        { name: "Services", href: "/services" },
        { name: "Realisation", href: "/realisation" },
        { name: "A propos", href: "/about" },
    ];

    const legalLinks = [
        { name: "Confidentialité", href: "#" },
        { name: "CGU", href: "#" },
        { name: "Sécurité", href: "#" },
    ];

    const externalLinks = [
        {
            name: "GitHub QuantumSoul",
            href: "https://github.com/Fabricejor-s-Compagny-Dev",
            icon: Github,
        },
        {
            name: "Portfolio Fabrice",
            href: "https://fabricejor-dev-portfolio.vercel.app/",
            icon: Globe,
        },
        {
            name: "Portfolio Ibrahima",
            href: "https://ibrahimasane.vercel.app/",
            icon: Globe,
        },
    ];

    return (
        <footer className="relative w-full overflow-hidden flex flex-col justify-between pt-20">

            {/* Top Section: Newsletter & Marquee - Only on Home Page */}
            {isHomePage && (
                <div className="container mx-auto px-4 relative z-10 flex flex-col items-center mb-32">
                    <div className="text-center space-y-8 w-full max-w-3xl">
                        <h2 className="text-2xl md:text-4xl lg:text-5xl font-bold text-white font-geonova leading-tight">
                            Rejoignez notre newsletter<br />
                            <span className="text-white/60">et participez à l&apos;aventure</span>
                        </h2>

                        <div className="relative w-full max-w-md mx-auto">
                            <input
                                type="email"
                                placeholder="votre@email.com"
                                aria-label="Adresse email pour la newsletter"
                                className="w-full bg-white/5 border border-white/10 rounded-full px-6 py-3 text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 transition-all"
                            />
                            <button aria-label="S'abonner à la newsletter" className="absolute right-1 top-1 bottom-1 bg-white text-black hover:bg-gray-200 rounded-full w-10 h-10 flex items-center justify-center transition-colors">
                                <ArrowRight className="w-5 h-5" />
                            </button>
                        </div>

                        <div className="w-full opacity-70 hover:opacity-100 transition-opacity duration-500 pt-8">
                            <Limitation />
                        </div>
                    </div>
                </div>
            )}

            {/* Planet / Wave Effect + Bottom Content */}
            <div className="relative w-full mt-auto">

                {/* Glow Effect */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-[radial-gradient(circle_at_top,#00E5FF,transparent_70%)] opacity-50 blur-3xl pointer-events-none z-0" />

                {/* The Wave / Planet Horizon */}
                <div className="absolute -top-[100px] left-1/2 -translate-x-1/2 w-[150%] md:w-[120%] aspect-[2/1] rounded-[50%] border-t border-white/10 bg-black shadow-[0_-20px_50px_-20px_rgba(0,229,255,0.15)] z-10" />

                {/* Footer Content inside the "Planet" */}
                <div className="relative z-20 bg-black pt-20 md:pt-32 pb-32 md:pb-12 px-4 md:px-8 overflow-hidden">

                    {/* Planet Image Decoration - Behind content but above black bg */}
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-[800px] pointer-events-none select-none z-0 flex items-center justify-center opacity-80">
                        <div className="relative w-48 h-48 md:w-96 md:h-96 animate-spin-slow">
                            <Image
                                src="/images/logo & icons/planet.png"
                                alt="Planet Decoration"
                                fill
                                sizes="(max-width: 768px) 192px, 384px"
                                loading="lazy"
                                className="object-contain"
                            />
                        </div>
                    </div>

                    <div className="container mx-auto flex flex-col items-center gap-12 relative z-10">

                        {/* Logo */}
                        <div className="relative w-24 h-12 md:w-40 md:h-20 opacity-80 hover:opacity-100 transition-opacity">
                            <Image
                                src="/images/logo & icons/Logo Q Blanc Icone.png"
                                alt="QuantumSoul Logo"
                                fill
                                sizes="(max-width: 768px) 96px, 160px"
                                loading="lazy"
                                className="object-contain"
                            />
                        </div>

                        {/* Navigation Links */}
                        <nav aria-label="Liens de navigation du pied de page" className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-12">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.name}
                                    href={link.href}
                                    className="text-sm md:text-base font-medium text-white/60 hover:text-cyan-400 transition-colors uppercase tracking-wider font-geonova"
                                >
                                    {link.name}
                                </Link>
                            ))}
                        </nav>

                        {/* Social & Legal */}
                        <div className="flex flex-col items-center gap-8 w-full">
                            {/* GitHub & Portfolios */}
                            <div className="flex flex-wrap items-center justify-center gap-3 md:gap-4">
                                {externalLinks.map((item) => (
                                    <a
                                        key={item.href}
                                        href={item.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={item.name}
                                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-xs md:text-sm text-white/70 hover:text-white hover:bg-white/10 hover:border-cyan-400/40 hover:scale-105 transition-all duration-300"
                                    >
                                        <item.icon className="w-4 h-4 text-cyan-400" />
                                        <span>{item.name}</span>
                                    </a>
                                ))}
                            </div>

                            {/* Legal Links & Copyright */}
                            <div className="flex flex-col md:flex-row items-center gap-4 md:gap-8 text-xs text-white/40 border-t border-white/10 pt-8 w-full justify-center">
                                <span>© 2025 QuantumSoul. Where AI meets the Human spirit.</span>
                                <div className="flex gap-6">
                                    {legalLinks.map((link) => (
                                        <Link
                                            key={link.name}
                                            href={link.href}
                                            className="hover:text-cyan-400 transition-colors"
                                        >
                                            {link.name}
                                        </Link>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    )
}
