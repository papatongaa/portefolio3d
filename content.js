// Contenu des 4 fiches (le tiroir qui s'ouvre quand on clique sur une carte).
// Les clés ("template-app"…) correspondent aux data-modal des cartes dans index.html.
// Pour modifier un texte : change simplement la phrase entre les guillemets.

const head = (num, part, title, hook) => `
    <div class="m-eyebrow">${num} · ${part}</div>
    <h2>${title}</h2>
    <p class="m-hook">${hook}</p>`;
const stats = (items) => `<div class="m-stats">${items.map(([v, l]) => `<div><b>${v}</b><span>${l}</span></div>`).join('')}</div>`;
const tags = (items) => `<div class="m-tags">${items.map((t) => `<span>${t}</span>`).join('')}</div>`;
const timeline = (items) => `<div class="m-timeline">${items.map(([d, t, s]) => `<div><small>${d}</small><b>${t}</b><span>${s}</span></div>`).join('')}</div>`;

// Panneau qui s'ouvre quand on clique sur l'avatar
export const meCard = `
    <div class="m-eyebrow">FONDATEUR · CARZERO</div>
    <h2>Tanguy Pavat</h2>
    <p class="m-hook">Né à Steyr, installé à Lille, à l'aise dans tous les paddocks.</p>
    <div class="m-stats">
        <div><b>Début 2027</b><span>disponible pour un stage de fin d'études de 6 mois</span></div>
        <div><b>Management du sport auto</b><span>le seul domaine que je vise</span></div>
    </div>
    <div class="me-sec">Compétences</div>
    <div class="m-tags"><span>Logistique &amp; planification</span><span>Automatisation de processus</span><span>Développement d'application</span><span>Coordination d'équipe</span><span>Données &amp; reporting</span></div>
    <div class="me-sec">Langues</div>
    <div class="m-tags"><span>Français · langue maternelle</span><span>Anglais · courant</span><span>Allemand · conversationnel</span><span>Lituanien · notions</span></div>
    <div class="me-sec">Outils</div>
    <div class="m-tags"><span>Flutter</span><span>Supabase</span><span>Google Apps Script</span><span>Glide</span><span>Excel</span><span>Trello</span><span>Xero</span></div>
    <a class="m-link" href="mailto:tanguypavat8@gmail.com">Me contacter →</a>
    <a class="m-link" href="https://www.linkedin.com/in/tanguy-pavat" target="_blank" rel="noopener">LinkedIn ↗</a>
    <a class="m-link" href="docs/CV_Tanguy_Pavat.pdf" target="_blank" rel="noopener">Télécharger le CV ↓</a>
`;

export const panelsData = {

    // 01 · Moteur
    'template-app': `
        ${head('01', 'MOTEUR', 'Conception d\'application', 'Une application de logistique pour les équipes de rallye, créée de zéro.')}
        ${stats([
            ['30 pages', 'de plannings PDF remplacées'],
            ['Temps réel', 'une seule source d\'information pour toute l\'équipe'],
            ['Ma société', 'CarZero, utilisée par Paddon Racing Group']
        ])}
        <p>Comme le moteur est le cœur d'une voiture, développer ma propre application de logistique sport auto est la pièce maîtresse de mon parcours.</p>
        <p>Avec le soutien du <strong>pilote WRC Hayden Paddon</strong>, j'ai voulu remplacer les plannings PDF de 30 pages sur lesquels les équipes de rallye s'appuient encore. À l'ère du numérique, même les plus grandes équipes n'utilisent plus ce genre d'outil. J'ai donc utilisé un outil sans code, Glide, pour gérer la logistique de plusieurs rallyes pendant mon passage dans l'entreprise, tout en codant la même application avec une vision bien plus large : la mettre sur le marché.</p>
        <p>Cette application est devenue <strong>CarZero</strong> : une solution simple, facile à utiliser et 100 % personnalisable pour les équipes de rallye. Pour la construire, j'ai passé des heures à tester et à discuter avec des mécaniciens, des pilotes et des managers, afin de répondre aux besoins de chacun.</p>
        <p>CarZero est disponible sur l'App Store (Play Store très bientôt). Elle est utilisée par PRG, et le sera par Overdrive Racing dès la saison prochaine.</p>
        <div class="m-sec">Le problème : des messages partout</div>
        <video class="m-video" controls muted playsinline preload="none" poster="photos/carzero-notifications.jpg" src="photos/carzero-notifications.mp4"></video>
        <div class="m-sec">L'app</div>
        <div class="m-photos m-phones"><img src="photos/app-home.png" alt="CarZero : accueil" loading="lazy"><img src="photos/app-schedule.png" alt="CarZero : planning" loading="lazy"><img src="photos/app-cars.png" alt="CarZero : voitures" loading="lazy"><img src="photos/app-places.png" alt="CarZero : lieux" loading="lazy"></div>
        <p class="m-note">Captures de l'app avec des données de démonstration.</p>
        ${tags(['Flutter', 'Supabase', 'Glide', 'Conception produit'])}
        <a class="m-link" href="https://carzeroapp.com" target="_blank" rel="noopener">Visiter carzeroapp.com ↗</a>
    `,

    // 02 · Aileron avant
    'template-canada': `
        ${head('02', 'AILERON AVANT', 'Expérience internationale', 'De Montréal à 15 ans à la Nouvelle-Zélande avec une équipe WRC.')}
        ${stats([
            ['15', 'ans lors de mon premier voyage de travail à l\'étranger, seul'],
            ['23', 'pays visités'],
            ['5 mois', 'd\'anglais au quotidien en Nouvelle-Zélande']
        ])}
        <p>Comme l'aileron avant guide l'air sur toute la voiture, mes expériences à l'étranger ont façonné mes ambitions et mes rêves très tôt.</p>
        <p>À 15 ans, je suis parti seul développer mes compétences à l'international, pendant un mois au Montreal Skeet Club. J'y ai appris à gérer des groupes de touristes internationaux, à être très autonome et à prendre des initiatives sur un site de plusieurs dizaines d'hectares.</p>
        <p>Cette expérience m'a donné la confiance de ne jamais hésiter à travailler à l'étranger, et de passer des mois en Lituanie et en <strong>Nouvelle-Zélande avec Hayden Paddon</strong>.</p>
        ${timeline([
            ['ÉTÉ 2019 · CANADA', 'Assistant opérations', 'Montreal Skeet Club'],
            ['2023 – 2025 · LITUANIE', 'Année Erasmus+ et stage en management', 'Université de Vilnius · Zala Arms'],
            ['AVR – AOÛT 2026 · NOUVELLE-ZÉLANDE', 'Stagiaire en management', 'Paddon Racing Group, Cromwell']
        ])}
        <a class="m-link" href="#" data-goto="front">Voir sur le globe →</a>
    `,

    // 03 · Roues
    'template-tracker': `
        ${head('03', 'ROUES', 'Suivi des commandes', 'Faire avancer l\'atelier aussi vite que la voiture.')}
        ${stats([
            ['2 outils', 'un suivi des travaux et un suivi des commandes d\'atelier'],
            ['Apps Script', 'et extensions Chrome sur mesure'],
            ['Excel', 'modèle automatisé pour les devis clients']
        ])}
        <p>Comme les roues sont l'endroit où tout le travail d'une voiture touche enfin la route, un atelier n'est performant que si chaque commande arrive à la bonne personne au bon moment.</p>
        <p>Chez Paddon Racing Group, j'ai revu les procédures de gestion et créé un <strong>système de suivi des travaux</strong> et un <strong>suivi des commandes d'atelier</strong> qui ont fluidifié le travail technique.</p>
        <p>Le suivi s'appuie sur des scripts <strong>Google Apps Script</strong> et des extensions Chrome sur mesure : il relie les outils de gestion entre eux et supprime les frictions administratives de l'atelier. J'ai aussi créé un <strong>modèle de coûts Excel</strong> automatisé qui produit les devis clients.</p>
        ${tags(['Google Apps Script', 'Extensions Chrome', 'Excel', 'Automatisation'])}
    `,

    // 04 · Aileron arrière
    'template-leader': `
        ${head('04', 'AILERON ARRIÈRE', 'Délégué de promo', 'Porte-parole du Master Administration du Sport International.')}
        ${stats([
            ['7 / 7', 'jours par semaine, premier contact de la promo'],
            ['SUAPS', 'représentant des étudiants au Conseil des Sports'],
            ['Université de Lille', 'Master 2, Administration du Sport International']
        ])}
        <p>Comme l'aileron arrière garde la voiture stable quand tout va vite, une promo a besoin de quelqu'un qui garde les personnes et l'information connectées.</p>
        <p>Comme délégué de promo, je suis le premier contact entre les étudiants et l'équipe pédagogique. Je transmets chaque document et chaque information, j'organise les événements de la promo et je gère la diplomatie entre étudiants et enseignants, en aidant toute personne qui a besoin de soutien, à tout moment.</p>
        <p>Je représente aussi les étudiants au Conseil des Sports (SUAPS) de l'Université de Lille, et je porte les projets de la promo auprès de l'administration.</p>
        ${tags(['Diplomatie', 'Communication', 'Organisation d\'événements', 'Représentation'])}
    `
};

// Version courte, affichée sur le grand écran de la salle quand on clique sur une boîte.
// (la fiche complète ci-dessus s'ouvre avec "Histoire complète")
export const screenData = {
    'template-app': {
        eyebrow: '01 · MOTEUR', title: 'Conception d\'application',
        hook: 'Une application de logistique pour les équipes de rallye, créée de zéro.',
        stats: [['30 pages', 'de plannings PDF remplacées'], ['Temps réel', 'une seule source d\'information'], ['App Store', 'utilisée par PRG, puis Overdrive Racing']],
        text: 'Avec le soutien du pilote WRC Hayden Paddon, j\'ai voulu remplacer les plannings PDF de 30 pages des équipes de rallye. C\'est devenu CarZero : une solution simple et 100 % personnalisable, testée avec des mécaniciens, des pilotes et des managers.',
        tags: ['Flutter', 'Supabase', 'Glide', 'Conception produit'],
        images: ['photos/app-home.png', 'photos/app-schedule.png'],   // captures de l'app (portrait) dans le dossier photos
        link: { label: 'carzeroapp.com ↗', href: 'https://carzeroapp.com' }
    },
    'template-canada': {
        eyebrow: '02 · AILERON AVANT', title: 'Expérience internationale',
        hook: 'De Montréal à 15 ans à la Nouvelle-Zélande avec une équipe WRC.',
        stats: [['15', 'ans, premier voyage de travail à l\'étranger, seul'], ['23', 'pays visités'], ['5 mois', 'd\'anglais au quotidien en Nouvelle-Zélande']],
        text: 'Montreal Skeet Club (2019), une année Erasmus+ et un stage en management en Lituanie (2023-2025), puis Paddon Racing Group à Cromwell, en Nouvelle-Zélande (avril à août 2026).',
        tags: ['Canada', 'Lituanie', 'Nouvelle-Zélande'],
        goto: 'front'
    },
    'template-tracker': {
        eyebrow: '03 · ROUES', title: 'Suivi des commandes',
        hook: 'Faire avancer l\'atelier aussi vite que la voiture.',
        stats: [['2 outils', 'suivi des travaux et des commandes d\'atelier'], ['Apps Script', 'et extensions Chrome sur mesure'], ['Excel', 'modèle automatisé pour les devis clients']],
        text: 'Chez Paddon Racing Group, j\'ai revu les procédures de gestion et créé un suivi des travaux et un suivi des commandes d\'atelier, qui relient les outils de gestion et suppriment les frictions administratives.',
        tags: ['Google Apps Script', 'Extensions Chrome', 'Excel', 'Automatisation']
    },
    'template-leader': {
        eyebrow: '04 · AILERON ARRIÈRE', title: 'Délégué de promo',
        hook: 'Porte-parole du Master Administration du Sport International.',
        stats: [['7 / 7', 'jours par semaine, premier contact de la promo'], ['SUAPS', 'représentant des étudiants au Conseil des Sports'], ['Université de Lille', 'Master 2, Administration du Sport International']],
        text: 'Premier contact entre les étudiants et l\'équipe pédagogique : je transmets chaque document, j\'organise les événements de la promo et je gère la diplomatie entre étudiants et enseignants.',
        tags: ['Diplomatie', 'Communication', 'Organisation d\'événements', 'Représentation']
    }
};
