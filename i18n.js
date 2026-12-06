// Langue du site : anglais par défaut, français avec le bouton FR (choix retenu dans localStorage).
// ?lang=fr ou ?lang=en dans l'adresse force la langue (pratique pour envoyer le lien en français).
const asked = new URLSearchParams(location.search).get('lang');
if (asked === 'fr' || asked === 'en') localStorage.setItem('lang', asked);
export const LANG = localStorage.getItem('lang') === 'fr' ? 'fr' : 'en';
export const FR = LANG === 'fr';
document.documentElement.lang = LANG;

// t('English', 'Français') : renvoie le texte de la langue choisie
export const t = (en, fr) => (FR ? fr : en);

// Change de langue : on recharge la page, sans rejouer les feux de départ (quickStart)
export function switchLang() {
    localStorage.setItem('lang', FR ? 'en' : 'fr');
    sessionStorage.setItem('quickStart', '1');
    const u = new URL(location.href); u.searchParams.delete('lang');
    location.replace(u.href);
}

// Textes fixes de index.html : [sélecteur, texte FR]. On remplace le contenu (innerHTML) seulement en français.
const STATIC_FR = [
    ['.overview-btn', 'Aperçu rapide <span aria-hidden="true">→</span>'],
    ['.loader-skip', 'Pressé ? Aperçu rapide →'],
    ['.cam-btn[data-target="auto"]', 'Accueil'],
    ['.cam-btn[data-target="front"]', 'Expérience'],
    ['.cam-btn[data-target="cockpit"]', 'Me contacter'],
    ['#panel-0 .p-part', 'MOTEUR'], ['#panel-0 h3', 'Créer CarZero'], ['#panel-0 p', 'Une app logistique pour les équipes de rallye'],
    ['#panel-1 .p-part', 'AILERON AVANT'], ['#panel-1 h3', 'International'], ['#panel-1 p', 'Canada · Lituanie · Nouvelle-Zélande'],
    ['#panel-2 .p-part', 'ROUES'], ['#panel-2 h3', 'Outils d’atelier'], ['#panel-2 p', 'Outils d’atelier &amp; automatisation'],
    ['#panel-3 .p-part', 'AILERON ARRIÈRE'], ['#panel-3 h3', 'Délégué de promo'], ['#panel-3 p', 'Gestion &amp; représentation'],
    ['.click-hint', 'Voir le détail →'],
    ['.g-eyebrow', '02 · INTERNATIONAL'], ['#g-name', 'Expérience'], ['#g-back', '← Retour au monde'],
    ['.g-legend span:nth-child(1)', '<i style="background:#e8a09c"></i>Là où je suis né'],
    ['.g-legend span:nth-child(2)', '<i style="background:#8fcbe3"></i>Travail ou études'],
    ['.g-legend span:nth-child(3)', '<i style="background:#a3bdd9"></i>Visité'],
    ['.g-legend span:nth-child(4)', '<i class="gp"></i>Événement de sport auto'],
    ['#sh-more', 'Tout lire'], ['#sh-close', 'Fermer ✕'],
    ['.hub-label[data-hub="globe"]', '<b>Le globe</b><span>Expérience</span><small>Là où j’ai vécu, étudié et travaillé : 23&nbsp;pays visités.</small><em>Cliquer pour ouvrir →</em>'],
    ['.hub-label[data-hub="me"]', '<b>Tanguy</b><span>À propos</span><small>Qui je suis : compétences, langues, outils, CV et contact.</small><em>Cliquer pour ouvrir →</em>'],
    ['.hub-label[data-hub="car"]', '<b>La voiture</b><span>Projets</span><small>4 projets, de CarZero aux outils d’atelier créés chez PRG.</small><em>Cliquer pour ouvrir →</em>'],
    ['.credits', 'Modèles 3D : <a href="https://sketchfab.com/3d-models/new-f1-car-2026-new-car-a5bd945a823e43ea958edb930548bd3b" target="_blank" rel="noopener">« NEW F1 CAR 2026 »</a> par <a href="https://sketchfab.com/abuhossain844" target="_blank" rel="noopener">Abu Saif</a> · <a href="https://sketchfab.com/3d-models/motor-v6-turbo-9addd2aefd944cae90a0f7151e039c77" target="_blank" rel="noopener">« Motor V6 Turbo »</a> par <a href="https://sketchfab.com/MAXVERSTAPPEN2025" target="_blank" rel="noopener">MAXVERSTAPPEN2025</a> · <a href="http://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a>'],
    ['#hub-back', '✕ Fermer'], ['#me-back', '✕ Fermer'], ['#sn-close', '✕ Retour au cockpit'],
];
const ARIA_FR = [
    ['#panel-0', 'Créer CarZero : ouvrir le détail'], ['#panel-1', 'Expérience internationale : ouvrir le détail'],
    ['#panel-2', 'Outils d’atelier : ouvrir le détail'], ['#panel-3', 'Délégué de promo : ouvrir le détail'],
    ['#sh-prev', 'Précédent'], ['#sh-next', 'Suivant'], ['#hub-prev', 'Précédent'], ['#hub-next', 'Suivant'],
    ['#sn-prev', 'Écran précédent'], ['#sn-next', 'Écran suivant'],
];
export function applyStaticText() {
    const btn = document.getElementById('lang-btn');
    if (btn) {
        btn.textContent = FR ? 'EN' : 'FR';
        btn.title = FR ? 'English version' : 'Version française';
        btn.setAttribute('hreflang', FR ? 'en' : 'fr');
        btn.addEventListener('click', (e) => { e.preventDefault(); switchLang(); });
    }
    if (!FR) return;
    document.title = 'Tanguy PAVAT | Management du sport automobile';
    STATIC_FR.forEach(([sel, html]) => document.querySelectorAll(sel).forEach((el) => { el.innerHTML = html; }));
    ARIA_FR.forEach(([sel, label]) => document.querySelectorAll(sel).forEach((el) => el.setAttribute('aria-label', label)));
    document.querySelectorAll('a[href="/overview/"]').forEach((a) => { a.setAttribute('href', '/overview/fr/'); });
    const ov = document.querySelector('.overview-btn'); if (ov) ov.title = 'Une page de résumé, sans 3D';
}
