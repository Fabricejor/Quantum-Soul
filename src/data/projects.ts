export interface Project {
  id: string;
  title: string;
  subtitle: string;
  coverImage: string;
  category: string;
  span?: string;
  aspectRatio?: string;
  description?: string;
  link?: string;
  gallery?: { src: string; description: string }[];
}

export const projects: Project[] = [
  {
    id: "basket-plus",
    title: "Basket Plus",
    subtitle: "Plateforme digitale Sports & Études et boutique officielle de l'association Basket Plus",
    coverImage: "/images/projets/basket plus +/Cover Basket plus hero.png",
    category: "Projets",
    span: "md:col-span-1",
    aspectRatio: "aspect-video",
    description: `Basket Plus est une association sénégalaise engagée dans la promotion de l'alliance entre le basketball et la réussite académique, notamment à travers la CUBE (Compétition Universitaire Basket Études). Nous avons conçu une plateforme web moderne et dynamique qui reflète l'énergie du programme tout en facilitant la visibilité de ses saisons et événements.

Le site réunit une présentation immersive du concept Sports & Études, l'histoire de l'association, les témoignages de la communauté, un espace de prise de contact ainsi qu'une boutique officielle en ligne dédiée aux collections et équipements BasketPlus / CUBE.`,
    link: "https://basketplus.africa",
    gallery: [
      { src: "/images/projets/basket plus +/basket plus boutique.webp", description: "Vue de la boutique officielle" },
      { src: "/images/projets/basket plus +/basket plus histoire.webp", description: "Page histoire de l'association" },
      { src: "/images/projets/basket plus +/basket plus testimonial.png", description: "Section témoignages" },
    ],
  },
  {
    id: "Groupe-SIGS",
    title: "Refonte pour Groupe SIGS4",
    subtitle: "Une nouvelle identité visuelle et une expérience utilisateur optimisée.",
    coverImage: "/images/projets/Groupe SIGS/Groupe Sigs Cover.webp",
    category: "Projets",
    span: "md:col-span-1",
    aspectRatio: "aspect-video",
    description: `Fort de plus de 25 années d'expérience en ingénierie géotechnique et hydrogéologie au Sénégal et en Afrique de l'Ouest, le Groupe SIGS intervient sur des chantiers stratégiques : fondations profondes, forages d'eau, injections et travaux de soutènement.

Nous avons réalisé une refonte complète de leur présence digitale avec une identité visuelle modernisée, une mise en valeur structurée de leur expertise technique et de leur parc matériel, ainsi qu'un parcours fluide orienté vers la prise de contact rapide pour les maîtres d'ouvrage et partenaires industriels.`,
    link: "https://groupesigs.vercel.app",
    gallery: [
      { src: "/images/projets/Groupe SIGS/Groupe Sigs 1.webp", description: "Présentation de l'expertise et des atouts" },
      { src: "/images/projets/Groupe SIGS/Groupe Sigs 2.webp", description: "Page de contact" },
      { src: "/images/projets/Groupe SIGS/Groupe Sigs 3.webp", description: "Présentation des services" },
      { src: "/images/projets/Groupe SIGS/Groupe Sigs 4.webp", description: "Actualités et réalisations" },
    ],
  },
  {
    id: "la-fabrique-artisanal",
    title: "La Fabrique Artisanal",
    subtitle: "Site e-commerce pour produits artisanaux avec intégration TikTok",
    coverImage: "/images/projets/La fabrique Artisanal/Cover La fabrique artisnal.jpeg",
    category: "Projets",
    span: "md:col-span-1",
    aspectRatio: "aspect-video",
    description: `La Fabrique Artisanal célèbre le savoir-faire et l'élégance de l'art africain contemporain à travers des collections exclusives de sacs faits main et de bijoux aux motifs ancestraux. L'objectif était de créer un écrin digital raffiné capable de sublimer chaque pièce unique.

Nous avons développé une vitrine e-commerce épurée et rapide, organisée par collections avec fiches détaillées, et connectée directement aux canaux sociaux de la marque (TikTok, Instagram et WhatsApp) pour transformer l'engagement communautaire en commandes immédiates.`,
    gallery: [
      { src: "/images/projets/La fabrique Artisanal/la fabrique artisanal 2.jpeg", description: "Détails produits" },
      { src: "/images/projets/La fabrique Artisanal/La fabrique artisanal collections.jpeg", description: "Collections Sacs & Bijoux" },
      { src: "/images/projets/La fabrique Artisanal/La fabrique artisanal tik tok.jpeg", description: "Intégration TikTok" },
    ],
  },
  {
    id: "dhis2-harvest",
    title: "DHIS2 Harvest",
    subtitle: "Solution de gestion de données pour hackathon santé publique",
    coverImage: "/images/projets/DHIS2 HARVEST- hackaton/Cover  login.jpeg",
    category: "Projets",
    span: "md:col-span-1",
    aspectRatio: "aspect-video",
    description: `Développée dans le cadre du Hackathon DHIS2 Harvest à Dakar (où notre co-fondateur et son équipe ont décroché la 2ème place), la plateforme PalSense est un outil d'aide à la décision dédié à la surveillance épidémiologique et à la prévention du paludisme au Sénégal.

Connectée aux indicateurs sanitaires, l'application combine un tableau de bord en temps réel, une cartographie interactive des risques par région et district, un système d'alertes critiques (pics épidémiques, tensions sur les stocks de TDR et facteurs climatiques) ainsi qu'un module de prédiction par IA explicable générant des rapports exploitables en CSV et PDF.`,
    gallery: [
      { src: "/images/projets/DHIS2 HARVEST- hackaton/hackhaton dashboard 1.jpeg", description: "Tableau de bord et carte des risques au Sénégal" },
      { src: "/images/projets/DHIS2 HARVEST- hackaton/hackhaton dashbord 3.jpeg", description: "Prédictions par district et IA explicable" },
      { src: "/images/projets/DHIS2 HARVEST- hackaton/home.jpeg", description: "Page d'accueil PalSense" },
    ],
  },
  {
    id: "mobile-app-sante",
    title: "Mobile App Santé",
    subtitle: "Application mobile de gestion de rendez-vous médicaux",
    coverImage: "/images/projets/mobile app sante/Cover Prise de rendez vous.jpeg",
    category: "Projets",
    span: "md:col-span-2 max-w-sm mx-auto",
    aspectRatio: "aspect-[9/16] md:aspect-[3/4]",
    description: `Mobile App Santé est une application mobile e-santé complète conçue pour fluidifier la relation entre les patients et les établissements hospitaliers. Elle permet de réserver des créneaux de consultation par spécialité (médecine générale, cardiologie, dermatologie, pédiatrie, gynécologie, ophtalmologie), synchronisés en temps réel avec le secrétariat web de l'hôpital.

L'application intègre également un calendrier de suivi des rendez-vous, un espace sécurisé de gestion des documents médicaux, un accès direct aux urgences 24h/24 et 7j/7, ainsi que Shifaa, un assistant santé IA conversationnel capable d'orienter les patients et de fournir des conseils de premiers secours.`,
    gallery: [
      { src: "/images/projets/mobile app sante/acceuil.jpeg", description: "Accueil et services principaux" },
      { src: "/images/projets/mobile app sante/Assistant Sante.jpeg", description: "Assistant Santé IA Shifaa" },
      { src: "/images/projets/mobile app sante/Connexion Page.jpeg", description: "Page de connexion sécurisée" },
      { src: "/images/projets/mobile app sante/Gestion des rendez vous.jpeg", description: "Gestion des rendez-vous" },
      { src: "/images/projets/mobile app sante/gestion docs.jpeg", description: "Dossier et documents médicaux" },
      { src: "/images/projets/mobile app sante/mes rendez vous 2.jpeg", description: "Suivi de mes rendez-vous" },
    ],
  },
];
