"use client";

import React from "react";
import CardProject from "./CardProject";
import { useFilter } from "@/contexts/FilterContext";
import { projects } from "@/data/projects";
import { FolderSearch, RotateCcw } from "lucide-react";

export default function Projects() {
  const { selectedCategory, searchQuery, resetFilters } = useFilter();

  React.useEffect(() => {
    if (window.location.hash === "#projets") {
      const timer = setTimeout(() => {
        document
          .getElementById("projets")
          ?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 150);
      return () => clearTimeout(timer);
    }
  }, []);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  // Filtrer les projets selon la catégorie sélectionnée et la recherche
  const filteredProjects = projects.filter((project) => {
    const matchesCategory =
      selectedCategory === "Tous" || project.category === selectedCategory;
    const matchesSearch =
      normalizedQuery === "" ||
      project.title.toLowerCase().includes(normalizedQuery) ||
      project.subtitle.toLowerCase().includes(normalizedQuery) ||
      (project.description?.toLowerCase().includes(normalizedQuery) ?? false);
    return matchesCategory && matchesSearch;
  });

  // Quand "Articles de recherche" est sélectionné ou que "Tous" laisse la main à Articles si 0 projet
  if (filteredProjects.length === 0) {
    if (selectedCategory === "Articles de recherche" || selectedCategory === "Tous") {
      return null;
    }

    return (
      <section id="projets" className="relative w-full px-4 py-12 md:py-20 scroll-mt-24">
        <div className="mx-auto max-w-2xl rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-md p-8 md:p-12 text-center space-y-5">
          <div className="mx-auto w-14 h-14 rounded-2xl bg-cyan-500/10 border border-cyan-400/20 flex items-center justify-center">
            <FolderSearch className="w-7 h-7 text-cyan-400" />
          </div>
          <div className="space-y-2">
            <h3 className="text-xl md:text-2xl font-bold text-white font-geonova">
              Aucun résultat trouvé
            </h3>
            <p className="text-sm md:text-base text-white/60">
              {normalizedQuery
                ? `Aucun projet ne correspond à « ${searchQuery.trim()} » dans la catégorie « ${selectedCategory} ».`
                : `Aucun contenu n'est encore publié dans la catégorie « ${selectedCategory} ».`}
            </p>
          </div>
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-white/10 hover:bg-white/15 border border-white/15 text-sm font-medium text-white transition-colors"
          >
            <RotateCcw className="w-4 h-4 text-cyan-400" />
            Voir tous les contenus
          </button>
        </div>
      </section>
    );
  }

  return (
    <section id="projets" className="relative w-full px-4 py-8 md:py-16 scroll-mt-24">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredProjects.map((project) => (
            <CardProject
              key={project.id}
              href={`/realisation/${project.id}`}
              title={project.title}
              subtitle={project.subtitle}
              coverImage={project.coverImage}
              span={project.span}
              aspectRatio={project.aspectRatio}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
