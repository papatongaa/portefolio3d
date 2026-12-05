# Portfolio 3D motorsport — Tanguy Pavat

## Le projet
Portfolio 3D (three.js 0.150.1 + GSAP, sans build, via importmap). Site en ligne : https://tanguy-pavat.pages.dev (non listé, noindex).
Dossier PC : C:\Users\glpst\Desktop\portfolio-3d-motorsport. Repo GitHub : papatongaa/portefolio3d (branche main).
Déploiement : GitHub Actions + wrangler vers Cloudflare Pages (projet `tanguy-pavat`). Un push sur main publie le site.
Ne jamais afficher ni écrire le token / l'ID de compte Cloudflare.

## Règles de travail
- Parler à Tanguy en FRANÇAIS, mots simples, réponses courtes.
- Le TEXTE DU SITE reste en ANGLAIS (un bouton FR/EN est prévu plus tard). Ne jamais le traduire sans demande.
- Ne rien inventer sur Tanguy, CarZero ou ses expériences : uniquement des faits donnés par lui.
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
- index.html, style.css, portfolio/ (page rouge style F1, aussi en anglais), photos/ (captures de l'app CarZero + vidéo).
- assets : f1-car.glb (493k triangles, lourd), moteur glb (caché sauf vue rayons X).

## Style
- Palette PASTEL (menthe #a8d8c0, rose #e8a09c, bleu #8fcbe3 / #a3bdd9). Pas de néon.
- Police Inter partout (c'est celle de CarZero).
- Cartes d'info : fond sombre uni.
- Lumière modérée : ambiante 0.2, principale 2.3, secondaire 0.8. Pas de tone mapping ACES ni de projecteurs en plus (ça surexpose).

## Performance
- Qualité : ?q=haute|basse|auto. Pixel ratio max 2, baisse auto si < 28 fps. Reflets désactivés.
- Garder environ 400 draw calls max et éviter d'alourdir les modèles.

## Test en local
Lancer un serveur statique à la racine (ex. `python -m http.server 8000`) et ouvrir http://localhost:8000. Pas d'étape de build.

## À faire
- Sons : Tanguy enverra des mp3 (ambiance en boucle, moteur au clic voiture, whoosh de rotation, son globe/Tanguy). Démarrage au premier clic, bouton muet, compresser les fichiers.
- Bouton FR/EN.
- Peindre la voiture aux couleurs de CarZero.
- Tests mobile / pincement.
- Alléger la voiture (493k triangles) avec Blender, si Tanguy est d'accord.
- À la fin : retirer noindex et brancher un domaine perso.
