// Texte de la page « Quick overview » en deux langues.
// Le français reprend data.ts tel quel ; l'anglais en est la traduction fidèle (rien d'ajouté).
import * as fr from "./data";
import type { EducationCard, Experience, Language, TimelineItem } from "./data";

export type Lang = "en" | "fr";

export type Content = {
  lang: Lang;
  profile: typeof fr.profile;
  nav: { label: string; href: string }[];
  statusBar: typeof fr.statusBar;
  quickLinks: string[];
  heroProject: typeof fr.heroProject;
  experiences: Experience[];
  keyFacts: { title: string; meta: string }[];
  timeline: TimelineItem[];
  carzero: typeof fr.carzero;
  education: EducationCard[];
  languages: Language[];
  tools: { name: string; note: string }[];
  softSkills: string[];
  volunteering: { year: string; title: string; sport: string }[];
  trustedBy: string[][];
  hobbies: { label: string; value: string }[];
  ui: {
    topOfPage: string;
    mobileMenu: string;
    closeMenu: string;
    openMenu: string;
    contactMe: string;
    skipToContent: string;
    mainNav: string;
    switchLabel: string; // lien vers l'autre langue
    switchTitle: string;
    switchHref: string;
    site3d: string; // lien vers le portfolio 3D
    projectsTitle: string;
    flagship: string;
    trusted: string;
    prev: string;
    next: string;
    journey: string;
    volunteering: string;
    ordinals: string[];
    outOf5: string; // « 3 sur 5 » (pas de fonction : le texte passe à des composants client)
    languagesTab: string;
    toolsTab: string;
    skills: string;
    skillsType: string;
    pos: string;
    language: string;
    level: string;
    score: string;
    qualities: string;
    education: string;
    contactTitle: string;
    contactText: string;
    backToTop: string;
  };
};

const ROOT = "/overview/";

export const contentFr: Content = {
  lang: "fr",
  profile: fr.profile,
  nav: fr.nav,
  statusBar: fr.statusBar,
  quickLinks: fr.quickLinks,
  heroProject: fr.heroProject,
  experiences: fr.experiences,
  keyFacts: fr.keyFacts,
  timeline: fr.timeline,
  carzero: fr.carzero,
  education: fr.education,
  languages: fr.languages,
  tools: fr.tools,
  softSkills: fr.softSkills,
  volunteering: fr.volunteering,
  trustedBy: fr.trustedBy,
  hobbies: fr.hobbies,
  ui: {
    topOfPage: "haut de page",
    mobileMenu: "Menu mobile",
    closeMenu: "Fermer le menu",
    openMenu: "Ouvrir le menu",
    contactMe: "Me contacter",
    skipToContent: "Aller au contenu",
    mainNav: "Navigation principale",
    switchLabel: "EN",
    switchTitle: "English version",
    switchHref: ROOT,
    site3d: "Portfolio 3D",
    projectsTitle: "Projets et expériences",
    flagship: "Projet phare",
    trusted: "Ils m'ont fait confiance",
    prev: "Précédent",
    next: "Suivant",
    journey: "Parcours",
    volunteering: "Bénévolat",
    ordinals: ["1er", "2e", "3e"],
    outOf5: "sur 5",
    languagesTab: "Langues",
    toolsTab: "Outils & qualités",
    skills: "Compétences",
    skillsType: "Type de compétences",
    pos: "Pos.",
    language: "Langue",
    level: "Niveau",
    score: "Note",
    qualities: "Qualités",
    education: "Formation",
    contactTitle: "On en parle ?",
    contactText: "Stage, projet ou simple échange autour du sport automobile : écrivez-moi.",
    backToTop: "Retour en haut",
  },
};

export const contentEn: Content = {
  lang: "en",
  profile: {
    ...fr.profile,
    role: "Motorsport management & logistics",
    photoAlt: "Tanguy Pavat in front of a Paddon Racing Group service vehicle",
  },
  nav: [
    { label: "Projects", href: "#projets" },
    { label: "Journey", href: "#parcours" },
    { label: "Education", href: "#formation" },
    { label: "Skills", href: "#competences" },
    { label: "Contact", href: "#contact" },
  ],
  statusBar: {
    label: "Currently",
    title: "Master's in International Sport Administration",
    place: "University of Lille",
    projectLabel: "Project",
    project: "CarZero",
  },
  quickLinks: ["Rally logistics", "Project management", "App development", "Team operations", "Partnerships", "4 languages"],
  heroProject: {
    ...fr.heroProject,
    title: "Five months in New Zealand organising the rallies of a 20-person team",
    imageAlt: "Tanguy Pavat in front of a Paddon Racing Group service vehicle",
  },
  experiences: [
    {
      year: "2026",
      title: "Management intern",
      company: "Paddon Racing Group",
      place: "Cromwell, New Zealand",
      period: "April – August 2026",
      points: [
        "Planned and supervised rallies for a 20-person team",
        "Redesigned management procedures and tools",
        "Developed a mobile rally management app",
        "Built an automatic pricing model for clients",
        "Workshop tools saving around 20 hours a month (timesheets, order tracking, NZ Couriers deliveries)",
      ],
    },
    {
      year: "2024",
      title: "Management intern",
      company: "ZALA Arms",
      place: "Vilnius, Lithuania",
      period: "June – July 2024",
      points: ["Market study for the company's expansion", "Organised and arranged the 60 m² shop", "Advised around ten customers a day"],
    },
    {
      year: "2022",
      title: "General employee",
      company: "Feu Vert",
      place: "Valence, France",
      period: "July – August 2022 & 2023",
      points: [
        "Received and stored 7 pallets of goods and tyres a week",
        "Organised the 900 m² sales floor",
        "Welcomed around 40 customers a day",
      ],
    },
    {
      year: "2019",
      title: "Club employee",
      company: "Montreal Skeet Club",
      place: "Montreal, Canada",
      period: "July – August 2019",
      points: [
        "Daily maintenance of the 25 clay-target machines",
        "Upkeep of the 100-hectare grounds and the 500 m² clubhouse",
        "Looked after 15 customers a day and briefed them on safety rules",
      ],
    },
  ],
  keyFacts: [
    { title: "Master's in International Sport Administration", meta: "University of Lille · 2025 – present" },
    { title: "Double bachelor's degree with honours", meta: "Economics & Management and Applied Foreign Languages · Université Grenoble Alpes" },
    { title: "An Erasmus+ year in Vilnius", meta: "Logistics, entrepreneurship, project management" },
    { title: "Competitive skiing, national level", meta: "And golf, handicap 16.7" },
  ],
  timeline: [
    { year: "2019", title: "First job abroad", text: "Summer season at the Montreal Skeet Club.", place: "Montreal, Canada" },
    { year: "2022", title: "Circuit volunteer", text: "Volunteer with the ASA of Circuit Paul Ricard.", place: "Le Castellet, France" },
    { year: "2023", title: "Double bachelor's degree", text: "Economics & Management and Applied Foreign Languages.", place: "Grenoble, France" },
    { year: "2024", title: "Erasmus+ & internship", text: "Final year of the bachelor's degree and internship at ZALA Arms.", place: "Vilnius, Lithuania" },
    { year: "2025", title: "Master's", text: "International Sport Administration.", place: "Lille, France" },
    { year: "2026", title: "Paddon Racing Group", text: "Management internship in a rally team.", place: "Cromwell, New Zealand" },
    { year: "2026", title: "CarZero", text: "The rally logistics app, built with the teams.", place: "From the office to the service park" },
  ],
  carzero: {
    ...fr.carzero,
    stores: [
      { href: "https://apps.apple.com/app/carzero/id6833532484", img: "/sites/portfolio/app-store-en.svg", alt: "Download on the App Store", w: 120, h: 40 },
      { href: "https://play.google.com/store/apps/details?id=com.carzero.app&hl=en", img: "/sites/portfolio/google-play-en.png", alt: "Get it on Google Play", w: 129, h: 50 },
    ],
    intro: "The engine of my journey so far: my own logistics app for motorsport.",
    figures: [
      { value: "5", label: "rallies run with CarZero" },
      { value: "60+", label: "people using the app" },
    ],
    paragraphs: [
      "With the support of WRC driver Hayden Paddon, I set out to build an app that replaces 30-page PDF schedules for good. In the digital age, even the best teams still rely on this kind of tool. I first ran the logistics of several rallies with a no-code tool, GlideApps, while coding the same app in parallel with a bigger ambition: to sell it.",
      "On paper, it's simple. In practice, building from scratch a product that meets all these expectations takes hours of testing and talking with mechanics, drivers and managers, so that the app meets everyone's needs.",
    ],
    features: ["Itinerary & road book", "Fuel plans", "Tyre changes", "Accommodation", "Schedule", "Documents"],
    visualAlt: "CarZero visual: a fuel plan change shared on every phone in the team",
  },
  education: [
    {
      large: true,
      title: "Master's in International Sport Administration",
      school: "University of Lille",
      period: "2025 – present",
      points: [
        "Sport & globalisation: sport management theory, the Olympic and sports system from local to international, setting up and managing sports projects.",
        "Management of sports institutions: strategic management, sports law, accounting and management control applied to sports organisations.",
      ],
    },
    {
      title: "Double bachelor's: Economics & Management and Applied Foreign Languages",
      school: "Université Grenoble Alpes · with honours",
      period: "2023 – 2025",
      points: ["Money and finance: how markets work.", "French-English and French-German translation."],
    },
    {
      title: "Erasmus+",
      school: "Vilnius, Lithuania",
      period: "2024 – 2025",
      points: ["Business logistics, entrepreneurship, project management, consumer behaviour, applied microeconomics."],
    },
  ],
  languages: [
    { name: "French", level: 5, note: "Native" },
    { name: "English", level: 4.5, note: "Fluent" },
    { name: "German", level: 3, note: "Intermediate" },
    { name: "Lithuanian", level: 2, note: "Basic" },
  ],
  tools: [
    { name: "Glide", note: "No-code, first versions of the logistics app" },
    { name: "Xero", note: "Accounting" },
    { name: "Workshop Software", note: "Workshop management" },
    { name: "Trello", note: "Project tracking" },
    { name: "Microsoft Office", note: "Excel, Word, PowerPoint" },
    { name: "Procreate", note: "Drawing and visuals" },
    { name: "Driving licence", note: "Category B" },
  ],
  softSkills: ["Analytical mind", "Patience", "Curiosity", "Quick learner", "Versatility"],
  volunteering: [
    { year: "2025", title: "Urban Trail Lille", sport: "Running" },
    { year: "2022 – 2023", title: "Circuit Paul Ricard ASA", sport: "Motorsport" },
    { year: "2019", title: "Pétanque Master Romans", sport: "Pétanque" },
    { year: "2018", title: "Interpole League", sport: "Handball" },
    { year: "2017 – 2019", title: "Markal Open", sport: "Tennis" },
  ],
  trustedBy: [
    ["Paddon Racing Group", "CarZero"],
    ["University of Lille", "Université Grenoble Alpes", "ZALA Arms", "Feu Vert", "Montreal Skeet Club"],
    ["Circuit Paul Ricard ASA", "Urban Trail Lille", "Pétanque Master Romans", "Interpole League", "Markal Open"],
  ],
  hobbies: [
    { label: "Sports", value: "Golf (handicap 16.7), competitive skiing (national level)" },
    { label: "Passions", value: "Motorsport, cooking" },
    { label: "Travel", value: "Australia, Canada, United States, Mauritius, Egypt, New Zealand, Cuba, Finland" },
  ],
  ui: {
    topOfPage: "top of page",
    mobileMenu: "Mobile menu",
    closeMenu: "Close menu",
    openMenu: "Open menu",
    contactMe: "Contact me",
    skipToContent: "Skip to content",
    mainNav: "Main navigation",
    switchLabel: "FR",
    switchTitle: "Version française",
    switchHref: `${ROOT}fr/`,
    site3d: "3D portfolio",
    projectsTitle: "Projects and experience",
    flagship: "Flagship project",
    trusted: "They trusted me",
    prev: "Previous",
    next: "Next",
    journey: "Journey",
    volunteering: "Volunteering",
    ordinals: ["1st", "2nd", "3rd"],
    outOf5: "out of 5",
    languagesTab: "Languages",
    toolsTab: "Tools & qualities",
    skills: "Skills",
    skillsType: "Skill type",
    pos: "Pos.",
    language: "Language",
    level: "Level",
    score: "Score",
    qualities: "Qualities",
    education: "Education",
    contactTitle: "Let's talk?",
    contactText: "Internship, project or just a chat about motorsport: drop me a line.",
    backToTop: "Back to top",
  },
};
