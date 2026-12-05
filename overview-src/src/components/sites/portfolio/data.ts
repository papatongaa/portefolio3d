// Content taken from Tanguy Pavat's CV (August 2026), the CarZero project files and the earlier
// portfolio draft. Phone number and home address are deliberately left out of the public page.

export const asset = (file: string) => `/sites/portfolio/${file}`;

export const profile = {
  firstName: "Tanguy",
  lastName: "Pavat",
  role: "Management & logistique du sport automobile",
  email: "tanguypavat8@gmail.com",
  photo: asset("tanguy.jpg"),
  photoAlt: "Tanguy Pavat devant un véhicule d'assistance de Paddon Racing Group",
};

export const nav = [
  { label: "Projets", href: "#projets" },
  { label: "Parcours", href: "#parcours" },
  { label: "Formation", href: "#formation" },
  { label: "Compétences", href: "#competences" },
  { label: "Contact", href: "#contact" },
];

export const statusBar = {
  label: "Actuellement",
  title: "Master International Sport Administration",
  place: "Université de Lille",
  projectLabel: "Projet",
  project: "CarZero",
};

export const quickLinks = [
  "Logistique rallye",
  "Gestion de projet",
  "Développement d'app",
  "Opérations d'équipe",
  "Partenariats",
  "4 langues",
];

export const heroProject = {
  tag: "Paddon Racing Group · 2026",
  title: "Cinq mois en Nouvelle-Zélande à organiser les rallyes d'une équipe de 20 personnes",
  image: asset("tanguy.jpg"),
  imageAlt: "Tanguy Pavat devant un véhicule d'assistance de Paddon Racing Group",
  href: "#parcours",
};

export type Experience = {
  year: string;
  title: string;
  company: string;
  place: string;
  period: string;
  points: string[];
};

export const experiences: Experience[] = [
  {
    year: "2026",
    title: "Stagiaire en management",
    company: "Paddon Racing Group",
    place: "Cromwell, Nouvelle-Zélande",
    period: "Avril – août 2026",
    points: [
      "Planification et supervision des rallyes pour une équipe de 20 personnes",
      "Refonte des procédures et outils de gestion",
      "Développement d'une app mobile de gestion de rallye",
      "Création d'un modèle de chiffrage automatique pour les clients",
      "Outils d'atelier qui font gagner environ 20 h par mois (feuilles d'heures, suivi des commandes, livraisons NZ Couriers)",
    ],
  },
  {
    year: "2024",
    title: "Stagiaire en management",
    company: "ZALA Arms",
    place: "Vilnius, Lituanie",
    period: "Juin – juillet 2024",
    points: [
      "Étude de marché pour l'expansion de l'entreprise",
      "Organisation et rangement de la boutique de 60 m²",
      "Conseil d'une dizaine de clients par jour",
    ],
  },
  {
    year: "2022",
    title: "Employé polyvalent",
    company: "Feu Vert",
    place: "Valence, France",
    period: "Juillet – août 2022 & 2023",
    points: [
      "Réception et stockage de 7 palettes de marchandises et pneus par semaine",
      "Organisation de la surface de vente de 900 m²",
      "Accueil d'environ 40 clients par jour",
    ],
  },
  {
    year: "2019",
    title: "Employé de club",
    company: "Montreal Skeet Club",
    place: "Montréal, Canada",
    period: "Juillet – août 2019",
    points: [
      "Entretien quotidien des 25 machines de ball-trap",
      "Entretien des 100 hectares extérieurs et du club-house de 500 m²",
      "Gestion de 15 clients par jour et transmission des règles de sécurité",
    ],
  },
];

export const keyFacts = [
  { title: "Master International Sport Administration", meta: "Université de Lille · 2025 – en cours" },
  { title: "Double licence avec mention", meta: "Économie-Gestion & LEA · Université Grenoble Alpes" },
  { title: "Une année Erasmus+ à Vilnius", meta: "Logistique, entrepreneuriat, gestion de projet" },
  { title: "Ski de compétition, niveau national", meta: "Et golf, index 16,7" },
];

export type TimelineItem = { year: string; title: string; text: string; place: string };

export const timeline: TimelineItem[] = [
  { year: "2019", title: "Premier job à l'étranger", text: "Saison d'été au Montreal Skeet Club.", place: "Montréal, Canada" },
  { year: "2022", title: "Bénévole sur circuit", text: "Bénévole avec l'ASA du Circuit Paul Ricard.", place: "Le Castellet, France" },
  { year: "2023", title: "Double licence", text: "Économie-Gestion & Langues étrangères appliquées.", place: "Grenoble, France" },
  { year: "2024", title: "Erasmus+ & stage", text: "Dernière année de licence et stage chez ZALA Arms.", place: "Vilnius, Lituanie" },
  { year: "2025", title: "Master", text: "International Sport Administration.", place: "Lille, France" },
  { year: "2026", title: "Paddon Racing Group", text: "Stage en management dans une équipe de rallye.", place: "Cromwell, Nouvelle-Zélande" },
  { year: "2026", title: "CarZero", text: "L'app de logistique rallye, construite avec les équipes.", place: "Du bureau au parc d'assistance" },
];

export const carzero = {
  intro:
    "Le moteur de mon parcours jusqu'ici : ma propre app de logistique pour le sport automobile.",
  figures: [
    { value: "5", label: "rallyes gérés avec CarZero" },
    { value: "60+", label: "personnes qui utilisent l'app" },
  ],
  paragraphs: [
    "Avec le soutien du pilote WRC Hayden Paddon, j'ai voulu créer une app qui remplace pour de bon les plannings PDF de 30 pages. À l'ère du numérique, même les meilleures équipes utilisent encore ce type d'outil. J'ai d'abord géré la logistique de plusieurs rallyes avec un outil no-code, GlideApps, tout en codant en parallèle la même app avec une ambition plus large : la commercialiser.",
    "Sur le papier, c'est simple. En pratique, créer de zéro un produit qui répond à toutes ces attentes demande des heures de tests et d'échanges avec les mécaniciens, les pilotes et les managers, pour que l'app réponde aux besoins de chacun.",
  ],
  features: ["Itinéraire & road book", "Plans de ravitaillement", "Changements de pneus", "Hébergement", "Planning", "Documents"],
  visual: asset("carzero-promo.jpg"),
  visualAlt: "Visuel CarZero : un changement de plan de ravitaillement partagé sur tous les téléphones de l'équipe",
  icon: asset("carzero-icon.png"),
  stores: [
    { href: "https://apps.apple.com/fr/app/carzero/id6833532484", img: asset("app-store-fr.svg"), alt: "Télécharger dans l’App Store", w: 127, h: 40 },
    { href: "https://play.google.com/store/apps/details?id=com.carzero.app&hl=fr", img: asset("google-play-fr.png"), alt: "Disponible sur Google Play", w: 129, h: 50 },
  ],
};

export type EducationCard = { title: string; school: string; period: string; points: string[]; large?: boolean };

export const education: EducationCard[] = [
  {
    large: true,
    title: "Master International Sport Administration",
    school: "Université de Lille",
    period: "2025 – en cours",
    points: [
      "Sport & mondialisation : théorie du management du sport, système olympique et sportif du local à l'international, montage et gestion de projets sportifs.",
      "Management des institutions sportives : management stratégique, droit du sport, comptabilité et contrôle de gestion appliqués aux organisations sportives.",
    ],
  },
  {
    title: "Double licence Économie-Gestion & LEA",
    school: "Université Grenoble Alpes · avec mention",
    period: "2023 – 2025",
    points: ["Monnaie-finance : fonctionnement des marchés.", "Traduction français-anglais et français-allemand."],
  },
  {
    title: "Erasmus+",
    school: "Vilnius, Lituanie",
    period: "2024 – 2025",
    points: ["Logistique d'entreprise, entrepreneuriat, gestion de projet, comportement du consommateur, microéconomie appliquée."],
  },
];

export type Language = { name: string; level: number; note: string };

// Levels as shown on the CV (out of 5).
export const languages: Language[] = [
  { name: "Français", level: 5, note: "Langue maternelle" },
  { name: "Anglais", level: 4.5, note: "Courant" },
  { name: "Allemand", level: 3, note: "Intermédiaire" },
  { name: "Lituanien", level: 2, note: "Notions" },
];

export const tools = [
  { name: "Glide", note: "No-code, premières versions de l'app de logistique" },
  { name: "Xero", note: "Comptabilité" },
  { name: "Workshop Software", note: "Gestion d'atelier" },
  { name: "Trello", note: "Suivi de projet" },
  { name: "Microsoft Office", note: "Excel, Word, PowerPoint" },
  { name: "Procreate", note: "Dessin et visuels" },
  { name: "Permis B", note: "Permis de conduire" },
];

export const softSkills = ["Esprit d'analyse", "Patience", "Curiosité", "Apprentissage rapide", "Polyvalence"];

export const volunteering = [
  { year: "2025", title: "Urban Trail Lille", sport: "Course à pied" },
  { year: "2022 – 2023", title: "Circuit Paul Ricard ASA", sport: "Sport automobile" },
  { year: "2019", title: "Pétanque Master Romans", sport: "Pétanque" },
  { year: "2018", title: "Interpole League", sport: "Handball" },
  { year: "2017 – 2019", title: "Markal Open", sport: "Tennis" },
];

export const trustedBy = [
  ["Paddon Racing Group", "CarZero"],
  ["Université de Lille", "Université Grenoble Alpes", "ZALA Arms", "Feu Vert", "Montreal Skeet Club"],
  ["Circuit Paul Ricard ASA", "Urban Trail Lille", "Pétanque Master Romans", "Interpole League", "Markal Open"],
];

export const hobbies = [
  { label: "Sports", value: "Golf (index 16,7), ski de compétition (niveau national)" },
  { label: "Passions", value: "Sport automobile, cuisine" },
  {
    label: "Voyages",
    value: "Australie, Canada, États-Unis, Maurice, Égypte, Nouvelle-Zélande, Cuba, Finlande",
  },
];
