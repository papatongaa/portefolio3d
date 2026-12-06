# Portfolio 3D motorsport — Tanguy Pavat

## Le projet
Portfolio 3D (three.js 0.150.1 + GSAP, sans build, via importmap). Site en ligne : https://tanguy-pavat.pages.dev (non listé, noindex).
Dossier PC : C:\Users\glpst\Desktop\portfolio-3d-motorsport. Repo GitHub : papatongaa/portefolio3d (branche main).
Déploiement : GitHub Actions + wrangler vers Cloudflare Pages (projet `tanguy-pavat`). Un push sur main publie le site.
Ne jamais afficher ni écrire le token / l'ID de compte Cloudflare.

## Règles de travail
- Parler à Tanguy en FRANÇAIS, mots simples, réponses courtes.
- Le site est en ANGLAIS par défaut, avec un bouton FR/EN (i18n.js : langue retenue dans localStorage, ?lang=fr force le français ; au changement, rechargement sans rejouer les feux). Tout texte modifié doit l'être dans les DEUX langues : content.js + content-fr.js, places.js (bloc FR en bas), et les tr('EN', 'FR') dans globe.js, garage.js, cockpit-screens.js, script.js, audio.js, textes fixes de index.html dans i18n.js (STATIC_FR).
- Ne rien inventer sur Tanguy, CarZero ou ses expériences : uniquement des faits donnés par lui.
- Anglais BRITANNIQUE (organise, centre, customise). Chiffres réels donnés par Tanguy (déc. 2026) : CarZero 5 rallyes, 60+ personnes ; atelier PRG ~20 h gagnées par mois (feuilles d’heures 1 h au lieu d’une journée = ~8 h, suivi des commandes ~10 h, livraisons NZ Couriers ~2 h).
- Publier après chaque étape (commit + push) et vérifier que l'action GitHub passe au vert.

## Concept de la scène
Une salle de contrôle / QG (thème management et logistique, pas mécanique) avec un menu tournant de 3 éléments cliquables :
la voiture F1 (Projects, 4 boîtes d'info), le mini-globe (Experience) et l'avatar animé de Tanguy (About / Contact).
La voiture est devant à l'arrivée, les deux autres derrière. Flèches ←/→ pour tourner. Au clic sur un élément, les deux autres glissent sur les côtés ; la croix ✕ les ramène. Fermer une boîte de la voiture revient à la voiture (pas au menu).
Écrans du cockpit = "Contact Me". Écran mural façon CarZero (fond sombre #0D1117).

## Fichiers
- script.js : scène, caméra, menu tournant (hubState, applyCarousel, RING, HUB_CAM), lumières, qualité.
- garage.js : salle (murs, fenêtres, consoles, caisses, panneau mural drawSign). outA = fenêtre droite (voitures s'en vont), outB = gauche (tournée de 180°, voitures viennent vers nous).
- garage-life.js : décor extérieur et voitures des fenêtres (createOutside).
- hub.js : socles, globe, avatar. globe.js : globe et pins. content.js : textes des boîtes. cockpit-screens.js, places.js.
- Quick overview (bouton menu = la caméra entre dans le panneau du fond puis ouvre la page ; /overview/ en anglais, /overview/fr/ en français, noindex) : page une page sans 3D. Source = overview-src/ (Next.js, non publié ; textes dans src/components/sites/portfolio/content.ts). Mise à jour : cd overview-src, npm run build, puis remplacer overview/, _next/ et sites/ par ceux de overview-src/out (voir overview-src/README.md). Le dossier clones (Documents/Perso/CarZero) contient aussi une copie du site F1 : ne jamais la publier. Bouton « Quick overview » dans le menu + lien sur l'écran de départ.
- index.html, style.css, portfolio/ (page rouge style F1, aussi en anglais), photos/ (captures de l'app CarZero + vidéo).
- Logos CarZero sur la voiture : carzero-logo.js (dessin exact de l'app) ; addLogos dans script.js (nez, dérives de l'aileron arrière, flancs du capot moteur COVER, petite profondeur de projection ; pas sur les pontons ni sur l'aileron de requin).
- assets : f1-car.glb (197k triangles, livrée CarZero peinte au chargement par paintLivery dans script.js), avatar.glb (compressé meshopt + WebP, chargé après la voiture), moteur glb (caché sauf vue rayons X).

## Style
- Palette PASTEL (menthe #a8d8c0, rose #e8a09c, bleu #8fcbe3 / #a3bdd9). Pas de néon. Jaune chrono #f2c14e pour numéros, chiffres et surbrillance.
- Chiffres et sur-titres en JetBrains Mono (look écran de chrono) ; le reste en Inter.
- Le panneau mural reste (Tanguy y tient) : contenu centré en haut au menu, version « About me » à gauche en vue Tanguy, vide derrière le globe.
- Police Inter pour tout le texte (c'est celle de CarZero).
- Cartes d'info : fond sombre uni.
- Lumière modérée : ambiante 0.2, principale 2.3, secondaire 0.8. Pas de tone mapping ACES ni de projecteurs en plus (ça surexpose).

## Performance
- Qualité : ?q=haute|basse|auto. Pixel ratio max 2, baisse auto si < 28 fps. Reflets désactivés.
- Garder environ 400 draw calls max et éviter d'alourdir les modèles.

## Test en local
Lancer un serveur statique à la racine (ex. `npx http-server -p 8000 -c-1` ; python n'est pas installé) et ouvrir http://localhost:8000. Pas d'étape de build.

## À faire
- Écran de départ : « FORMATION LAP... » au chargement, « ON THE GRID » pendant les feux. Les feux ne se jouent qu’une fois par visite (sessionStorage introSeen) : retour depuis l’overview, rechargement ou changement de langue = entrée directe. L’ancien hologramme vert de Tanguy est supprimé (hub.js), seul l’avatar 3D reste.
- Sons en place (audio.js, Web Audio) : sounds/lights.mp3 (grondement coupé par passe-haut 420 Hz + gain 24, sinon on n'entend pas les bips ; son découpé bip par bip : 1 feu toutes les LIGHT_GAP = 0,925 s (audio.js) ; feux 0,13 s avant le bip car l’affichage a du retard ; « CLICK TO START » si le navigateur bloque le son ; iPhone/iPad : son débloqué seulement sur touchend/click, pas pointerdown ; sans son les feux gardent le rythme d'1 s) et sounds/passby.mp3 (V10 étouffé passe-bas 650 Hz, pic à 3,0 s calé sur le passage aux fenêtres, intervalles irréguliers + bagarres à 2 voitures (garage-life.js), 3 sons max, rien pendant l'écran de départ). sounds/green.mp3 (« green green green » au passage au vert : on garde 4,53–5,18 s en 3 morceaux espacés de 0,05 s, effet radio ; la phrase avant est coupée). Encore possibles : ambiance.mp3, moteur.mp3, whoosh.mp3, globe.mp3, tanguy.mp3.
- Appel radio : après 1 min 30 de visite (temps visible, hors écran de départ), bulle « TEAM RADIO » sous Contact Me (Tanguy ne veut pas « PIT RADIO ») + sounds/radio.mp3 (bip F1 fourni par Tanguy ; seul 1,1–1,85 s est joué, le reste est du silence ; bip fabriqué en secours), une fois par visite (sessionStorage radioCall), pas pendant le cockpit ni une fiche ouverte.
- F1 des fenêtres (garage-life.js) : 2 voitures par fenêtre, un passage toutes les 9 à 16 s minimum (nextPass partagé) pour que chacune ait son son ; modèle arrondi fait en code (loft), pièces fusionnées par matériau (~7 objets par voiture), bagarres avec aspiration puis déboîtement, feu arrière clignotant.
- Tests mobile / pincement.
- Garder noindex : le lien est donné directement aux recruteurs, Tanguy ne veut pas que le site soit public. Domaine perso éventuel plus tard.
