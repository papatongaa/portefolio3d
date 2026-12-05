// Version FRANÇAISE de content.js (mêmes clés, même structure). Traduction fidèle : ne rien ajouter ici
// qui ne soit pas dans la version anglaise. Si tu modifies un texte dans content.js, modifie-le aussi ici.

const head = (num, part, title, hook) => `
    <div class="m-eyebrow">${num} · ${part}</div>
    <h2>${title}</h2>
    <p class="m-hook">${hook}</p>`;
const stats = (items) => `<div class="m-stats">${items.map(([v, l]) => `<div><b>${v}</b><span>${l}</span></div>`).join('')}</div>`;
const tags = (items) => `<div class="m-tags">${items.map((t) => `<span>${t}</span>`).join('')}</div>`;
const timeline = (items) => `<div class="m-timeline">${items.map(([d, t, s]) => `<div><small>${d}</small><b>${t}</b><span>${s}</span></div>`).join('')}</div>`;

export const meCard = `
    <div class="m-eyebrow">FONDATEUR · CARZERO</div>
    <h2>Tanguy Pavat</h2>
    <p class="m-hook">Né à Steyr, basé à Lille, chez moi dans n’importe quel paddock.</p>
    <div class="m-stats">
        <div><b>Début 2027</b><span>disponible pour un stage de fin d’études de 6 mois</span></div>
        <div><b>Management du sport automobile</b><span>le seul domaine que je vise</span></div>
    </div>
    <div class="me-sec">Compétences</div>
    <div class="m-tags"><span>Logistique &amp; planification</span><span>Automatisation des process</span><span>Développement d’apps</span><span>Coordination d’équipe</span><span>Données &amp; reporting</span></div>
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
        ${head('01', 'MOTEUR', 'Créer CarZero', 'Une app logistique pour les équipes de rallye, créée de zéro.')}
        ${stats([
            ['5 rallyes', 'gérés avec CarZero jusqu’ici'],
            ['60+ personnes', 'utilisent l’app sur ces rallyes'],
            ['30 pages', 'de plannings PDF remplacées']
        ])}
        <p>Le moteur de mon parcours jusqu’ici : ma propre app de logistique pour le sport automobile.</p>
        <p>Avec le soutien du <strong>pilote WRC Hayden Paddon</strong>, je me suis lancé pour remplacer les plannings PDF de 30 pages dont les équipes de rallye dépendent encore. À l’ère du numérique, même les meilleures équipes utilisent encore ce genre d’outil. J’ai donc utilisé un outil no-code, Glide, pour gérer la logistique de quelques rallyes pendant mon passage dans l’entreprise, tout en codant la même app avec une ambition bien plus large : la commercialiser.</p>
        <p>Cette app est devenue <strong>CarZero</strong> : une solution simple, facile à utiliser et 100 % personnalisable pour les équipes de rallye. La construire a demandé des heures de tests et d’échanges avec des mécaniciens, des pilotes et des managers, pour qu’elle réponde aux besoins de chacun.</p>
        <p>Jusqu’ici, CarZero a servi sur <strong>5 rallyes</strong>, avec plus de <strong>60 personnes</strong> qui l’utilisent. Elle est disponible sur l’App Store et Google Play, utilisée par PRG, et le sera par Overdrive Racing dès la saison prochaine.</p>
        <div class="m-sec">Le problème : des messages partout</div>
        <video class="m-video" controls muted playsinline preload="none" poster="photos/carzero-notifications.jpg" src="photos/carzero-notifications.mp4"></video>
        <div class="m-sec">L’app</div>
        <div class="m-photos m-phones"><img src="photos/app-home.png" alt="CarZero : accueil" loading="lazy"><img src="photos/app-schedule.png" alt="CarZero : planning" loading="lazy"><img src="photos/app-cars.png" alt="CarZero : voitures" loading="lazy"><img src="photos/app-places.png" alt="CarZero : lieux" loading="lazy"></div>
        <p class="m-note">Captures de l’app avec des données de démonstration.</p>
        ${tags(['Flutter', 'Supabase', 'Glide', 'Conception produit'])}
        <div class="m-stores"><a href="https://apps.apple.com/fr/app/carzero/id6833532484" target="_blank" rel="noopener"><img class="m-store-apple" src="assets/badges/app-store-fr.svg" alt="Télécharger dans l’App Store"></a><a href="https://play.google.com/store/apps/details?id=com.carzero.app&hl=fr" target="_blank" rel="noopener"><img class="m-store-google" src="assets/badges/google-play-fr.png" alt="Disponible sur Google Play"></a></div>
        <a class="m-link" href="https://carzeroapp.com" target="_blank" rel="noopener">Voir carzeroapp.com ↗</a>
    `,

    // 02 · Aileron avant
    'template-canada': `
        ${head('02', 'AILERON AVANT', 'Expérience internationale', 'De Montréal à 15 ans à la Nouvelle-Zélande avec une équipe WRC.')}
        ${stats([
            ['15', 'ans pour mon premier séjour de travail à l’étranger, seul'],
            ['23', 'pays visités'],
            ['5 mois', 'd’anglais au quotidien en Nouvelle-Zélande']
        ])}
        <p>Comme l’aileron avant oriente l’air, mes expériences à l’étranger ont orienté mes ambitions très tôt.</p>
        <p>À 15 ans, je suis parti seul pour développer mes compétences à l’international, en travaillant au Montreal Skeet Club en juillet et août 2019. J’y ai appris à gérer des groupes de touristes internationaux, gagné une grande autonomie, et pris des initiatives sur un site de plusieurs dizaines d’hectares.</p>
        <p>Cette expérience m’a donné la confiance de ne jamais craindre de travailler à l’étranger, et de passer des mois en Lituanie et en <strong>Nouvelle-Zélande avec Hayden Paddon</strong>.</p>
        ${timeline([
            ['JUIL. – AOÛT 2019 · CANADA', 'Employé de club', 'Montreal Skeet Club'],
            ['2024 – 2025 · LITUANIE', 'Stage en management (juin – juil. 2024) et année Erasmus+', 'Zala Arms · Université de Vilnius'],
            ['AVR. – AOÛT 2026 · NOUVELLE-ZÉLANDE', 'Stagiaire en management', 'Paddon Racing Group, Cromwell']
        ])}
        <a class="m-link" href="#" data-goto="front">Voir sur le globe →</a>
    `,

    // 03 · Roues
    'template-tracker': `
        ${head('03', 'ROUES', 'Outils d’atelier', 'Faire avancer l’atelier aussi vite que la voiture.')}
        ${stats([
            ['~20 h', 'gagnées chaque mois à l’atelier'],
            ['1 h', 'pour vérifier les feuilles d’heures de l’équipe, au lieu d’une journée'],
            ['~10 h', 'gagnées chaque mois grâce au suivi des commandes']
        ])}
        <p>Là où tout le travail touche la route : un atelier n’est performant que si chaque commande arrive à la bonne personne au bon moment.</p>
        <p>Chez Paddon Racing Group, j’ai revu les procédures de gestion et créé un <strong>système de suivi des tâches</strong> et un <strong>suivi des commandes d’atelier</strong> qui ont fluidifié le travail technique.</p>
        <p>Ces outils reposent sur du <strong>Google Apps Script</strong> et des extensions Chrome sur mesure : ils relient les outils de gestion entre eux et enlèvent les frictions administratives à l’atelier. Vérifier les feuilles d’heures de l’équipe prend maintenant une heure au lieu d’une journée (environ 8 heures gagnées par mois), le suivi des commandes fait gagner une dizaine d’heures par mois, et les livraisons avec <strong>NZ Couriers</strong> environ 2 de plus.</p>
        <p>J’ai aussi créé un <strong>modèle de chiffrage Excel</strong> automatisé qui produit les devis clients.</p>
        ${tags(['Google Apps Script', 'Extensions Chrome', 'Excel', 'Automatisation des process'])}
    `,

    // 04 · Aileron arrière
    'template-leader': `
        ${head('04', 'AILERON ARRIÈRE', 'Délégué de promo', 'Porte-parole du Master International Sport Administration.')}
        ${stats([
            ['7 j / 7', 'l’interlocuteur principal de la promo'],
            ['SUAPS', 'représentant étudiant au Conseil des sports'],
            ['Université de Lille', 'Master 2, International Sport Administration']
        ])}
        <p>Comme l’aileron arrière stabilise la voiture à haute vitesse, une promo a besoin de quelqu’un qui garde les personnes et les informations connectées.</p>
        <p>En tant que délégué, je suis l’interlocuteur principal entre les étudiants et l’équipe pédagogique. Je transmets chaque document et chaque information, j’organise les événements de la promo et je gère la diplomatie entre étudiants et enseignants, en aidant toute personne qui en a besoin, à tout moment.</p>
        <p>Je représente aussi les étudiants au Conseil des sports (SUAPS) de l’Université de Lille, où je défends les projets de la promo auprès de l’administration.</p>
        ${tags(['Diplomatie', 'Communication', 'Organisation d’événements', 'Représentation'])}
    `
};

export const screenData = {
    'template-app': {
        eyebrow: '01 · MOTEUR', title: 'Créer CarZero',
        hook: 'Une app logistique pour les équipes de rallye, créée de zéro.',
        stats: [['5 rallyes', 'gérés avec CarZero jusqu’ici'], ['60+ personnes', 'utilisent l’app sur ces rallyes'], ['iOS & Android', 'utilisée par PRG, puis Overdrive Racing']],
        text: 'Avec le soutien du pilote WRC Hayden Paddon, je me suis lancé pour remplacer les plannings PDF de 30 pages dont les équipes de rallye dépendent encore. C’est devenu CarZero : une solution simple et 100 % personnalisable, testée avec des mécaniciens, des pilotes et des managers.',
        tags: ['Flutter', 'Supabase', 'Glide', 'Conception produit'],
        images: ['photos/app-home.png', 'photos/app-schedule.png'],
        link: { label: 'carzeroapp.com ↗', href: 'https://carzeroapp.com' }
    },
    'template-canada': {
        eyebrow: '02 · AILERON AVANT', title: 'Expérience internationale',
        hook: 'De Montréal à 15 ans à la Nouvelle-Zélande avec une équipe WRC.',
        stats: [['15', 'ans pour mon premier séjour de travail à l’étranger, seul'], ['23', 'pays visités'], ['5 mois', 'd’anglais au quotidien en Nouvelle-Zélande']],
        text: 'Montreal Skeet Club (2019), un stage en management et une année Erasmus+ en Lituanie (2024-2025), puis Paddon Racing Group à Cromwell, Nouvelle-Zélande (avril à août 2026).',
        tags: ['Canada', 'Lituanie', 'Nouvelle-Zélande'],
        goto: 'front'
    },
    'template-tracker': {
        eyebrow: '03 · ROUES', title: 'Outils d’atelier',
        hook: 'Faire avancer l’atelier aussi vite que la voiture.',
        stats: [['~20 h', 'gagnées chaque mois à l’atelier'], ['1 h', 'pour vérifier les feuilles d’heures, au lieu d’une journée'], ['~10 h', 'gagnées chaque mois grâce au suivi des commandes']],
        text: 'Chez Paddon Racing Group, j’ai créé un suivi des tâches, un suivi des commandes d’atelier et un outil de vérification des feuilles d’heures. Avec des livraisons NZ Couriers simplifiées, ils font gagner environ 20 heures par mois à l’atelier.',
        tags: ['Google Apps Script', 'Extensions Chrome', 'Excel', 'Automatisation des process']
    },
    'template-leader': {
        eyebrow: '04 · AILERON ARRIÈRE', title: 'Délégué de promo',
        hook: 'Porte-parole du Master International Sport Administration.',
        stats: [['7 j / 7', 'l’interlocuteur principal de la promo'], ['SUAPS', 'représentant étudiant au Conseil des sports'], ['Université de Lille', 'Master 2, International Sport Administration']],
        text: 'Interlocuteur principal entre les étudiants et l’équipe pédagogique : je transmets chaque document, j’organise les événements de la promo et je gère la diplomatie entre étudiants et enseignants.',
        tags: ['Diplomatie', 'Communication', 'Organisation d’événements', 'Représentation']
    }
};
