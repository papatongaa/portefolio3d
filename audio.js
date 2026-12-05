// Sons du site. Il suffit de déposer les fichiers dans sounds/ (mp3 compressés, noms ci-dessous).
// Un fichier absent = pas de son, sans erreur. Le son démarre au premier clic (les navigateurs l'exigent).
// Le bouton muet n'apparaît que si au moins un son existe ; le choix est retenu (localStorage).
const FILES = {
    ambiance: { src: 'sounds/ambiance.mp3', volume: 0.35, loop: true },   // ambiance en boucle
    moteur: { src: 'sounds/moteur.mp3', volume: 0.6 },                    // clic sur la voiture
    whoosh: { src: 'sounds/whoosh.mp3', volume: 0.4 },                    // rotation du menu
    globe: { src: 'sounds/globe.mp3', volume: 0.5 },                      // ouverture du globe
    tanguy: { src: 'sounds/tanguy.mp3', volume: 0.5 }                     // ouverture de la vue Tanguy
};

export function createAudio(button) {
    const sounds = {};
    let muted = localStorage.getItem('muted') === '1';
    let started = false;

    // On vérifie que le fichier existe vraiment et que c'est bien du son
    // (Cloudflare renvoie la page d'accueil pour un fichier absent).
    for (const [name, f] of Object.entries(FILES)) {
        fetch(f.src, { method: 'HEAD' }).then((r) => {
            if (!r.ok || !(r.headers.get('content-type') || '').startsWith('audio')) return;
            const a = new Audio(f.src);
            a.preload = 'auto'; a.loop = !!f.loop; a.volume = f.volume;
            sounds[name] = a; button.classList.remove('hidden');
            if (name === 'ambiance' && started) startAmbiance();
        }).catch(() => {});
    }

    function render() {
        button.textContent = muted ? 'Sound: off' : 'Sound: on';
        button.setAttribute('aria-pressed', String(!muted));
    }
    function startAmbiance() {
        const a = sounds.ambiance;
        if (a && !muted) a.play().catch(() => {});
    }
    // premier clic n'importe où : l'ambiance démarre
    window.addEventListener('pointerdown', () => { if (!started) { started = true; startAmbiance(); } }, { once: true });

    button.addEventListener('click', (e) => {
        e.preventDefault();
        muted = !muted; localStorage.setItem('muted', muted ? '1' : '0'); render();
        if (muted) Object.values(sounds).forEach((a) => a.pause());
        else { started = true; startAmbiance(); }
    });
    render();

    return {
        play(name) {
            const a = sounds[name];
            if (!a || muted || !started) return;
            a.currentTime = 0; a.play().catch(() => {});
        }
    };
}
