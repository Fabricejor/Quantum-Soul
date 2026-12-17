"use client";

import React from "react";
import ArticlesCard from "./articlesCard";
import Image from "next/image";
import { useFilter } from "@/contexts/FilterContext";
import { projects } from "@/data/projects";
import { FileSearch, RotateCcw } from "lucide-react";

const mainArticle = {
  category: "Articles de recherche",
  title: "Hackathon DHIS2 Harvest 2025 : L'Innovation Récompensée",
  coverImage: "/images/Artciles/DSHI2-HARVEST/winner 2nd place Cover.jpg",
  content: `Le Hackathon DHIS2 Harvest 2025 à Dakar s'est achevé sur une semaine inspirante d'innovation et de collaboration. Les participants ont plongé au cœur du système de santé sénégalais pour développer des solutions concrètes autour de la plateforme DHIS2, en relevant les défis de la collecte et de la sécurisation des données.

  Accompagnés par des experts de l'APHRC, du Ministère de la Santé et d'autres institutions prestigieuses, les équipes ont transformé leurs idées en prototypes viables pour renforcer les systèmes de santé communautaires.

  Nous sommes particulièrement fiers d'annoncer que notre co-fondateur, Ibrahima Sory Sane, Expert en IA, et son équipe ont remporté la 2ème place de cette compétition prestigieuse. Une reconnaissance qui témoigne de l'excellence technique et de l'impact concret de nos solutions.`,
  link: "https://www.linkedin.com/posts/data-science-without-borders_dhis2harvest-dhis2-dswb-ugcPost-7389327734260445184-YmRe",
};

const galleryImages = [
  {
    src: "/images/Artciles/DSHI2-HARVEST/DHSI2-Harvest.webp",
    description: "Collaboration intensive durant le hackathon",
  },
  {
    src: "/images/Artciles/DSHI2-HARVEST/DHSI2-Harvest 2.jpg",
    description: "Présentation des solutions innovantes",
  },
  {
    src: "/images/Artciles/DSHI2-HARVEST/DHSI2-Harvest 3.webp",
    description: "L'équipe au complet après la remise des prix",
  },
];

export default function Articles() {
  const { selectedCategory, searchQuery, resetFilters } = useFilter();
  const normalizedQuery = searchQuery.trim().toLowerCase();

  const matchesCategory =
    selectedCategory === "Tous" || selectedCategory === mainArticle.category;
  const matchesSearch =
    normalizedQuery === "" ||
    mainArticle.title.toLowerCase().includes(normalizedQuery) ||
    mainArticle.content.toLowerCase().includes(normalizedQuery);

  const isVisible = matchesCategory && matchesSearch;

  if (!isVisible) {
    // Vérifie si un projet correspond déjà lorsque "Tous" est actif afin d'éviter un faux état vide
    const hasMatchingProjects =
      selectedCategory === "Tous" &&
      projects.some(
        (p) =>
          normalizedQuery === "" ||
          p.title.toLowerCase().includes(normalizedQuery) ||
          p.subtitle.toLowerCase().includes(normalizedQuery) ||
          (p.description?.toLowerCase().includes(normalizedQuery) ?? false)
      );

    if (
      selectedCategory === "Articles de recherche" ||
      (selectedCategory === "Tous" && !hasMatchingProjects)
    ) {
      return (
        <section className="relative w-full px-4 py-12 md:py-20">
          <div className="mx-auto max-w-2xl rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-md p-8 md:p-12 text-center space-y-5">
            <div className="mx-auto w-14 h-14 rounded-2xl bg-cyan-500/10 border border-cyan-400/20 flex items-center justify-center">
              <FileSearch className="w-7 h-7 text-cyan-400" />
            </div>
            <div className="space-y-2">
              <h3 className="text-xl md:text-2xl font-bold text-white font-geonova">
                Aucun résultat trouvé
              </h3>
              <p className="text-sm md:text-base text-white/60">
                {normalizedQuery
                  ? `Aucun contenu ne correspond à « ${searchQuery.trim()} ».`
                  : "Aucun article disponible pour cette sélection."}
              </p>
            </div>
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-white/10 hover:bg-white/15 border border-white/15 text-sm font-medium text-white transition-colors"
            >
              <RotateCcw className="w-4 h-4 text-cyan-400" />
              Réinitialiser les filtres
            </button>
          </div>
        </section>
      );
    }

    return null;
  }

  return (
    <section className="relative w-full px-4 py-16 md:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Main Column (approx 75-80%) */}
          <div className="lg:col-span-8 xl:col-span-9">
            <ArticlesCard
              title={mainArticle.title}
              coverImage={mainArticle.coverImage}
              content={mainArticle.content}
              link={mainArticle.link}
            />
          </div>

          {/* Sidebar Column (Remaining width) */}
          <div className="lg:col-span-4 xl:col-span-3 space-y-6">
            <h3 className="text-xl font-bold text-white mb-6 border-l-4 border-blue-500 pl-4">
              Galerie
            </h3>
            {galleryImages.map((img, index) => (
              <div
                key={index}
                className="group relative rounded-2xl overflow-hidden border border-white/10 bg-white/5"
              >
                <div className="relative aspect-[4/3] w-full">
                  <Image
                    src={img.src}
                    alt={img.description}
                    fill
                    sizes="(max-width: 1024px) 100vw, 25vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  
                  <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                    <p className="text-xs text-white/90 font-medium">
                      {img.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
