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
// F1 V10 qui passe devant les fenêtres : joué avec Web Audio (gauche / droite suivant la voiture).
// Étouffé (passe-bas) et moins fort : on l'entend à travers les murs de la salle.
const PASS = { src: 'sounds/passby.mp3', volume: 0.18, muffle: 650 };
// Feux de départ : le fichier contient un grondement grave très fort (les bips sont 45 dB plus bas).
// On coupe les graves (passe-haut) et on remonte le reste : on n'entend plus que les bips.
const INTRO = { src: 'sounds/lights.mp3', cut: 420, gain: 24 };
// Dans le fichier, les bips sont à 1,1 s puis toutes les 1 s. On découpe le son bip par bip pour les rapprocher
// (LIGHT_GAP entre deux feux) sans changer la hauteur du son.
export const LIGHT_GAP = 0.925;
// « Green, green, green! » du directeur de course, au passage au vert. Le fichier commence par 3,4 s de silence
// et une phrase : on ne garde que les trois « green » (morceaux ci-dessous, en secondes), un peu espacés pour ralentir,
// avec un effet radio (bande étroite, léger grésillement).
const GREEN = { src: 'sounds/green.mp3', parts: [[4.53, 4.73], [4.73, 4.915], [4.915, 5.18]], pause: 0.05, volume: 0.9 };
// Bip radio F1 (fichier de Tanguy) : le son est à 1,1–1,85 s, le reste est du silence
const RADIO = { src: 'sounds/radio.mp3', from: 1.1, len: 0.75, volume: 2 };
export const PASS_PEAK = 3.0;   // dans passby.mp3, la voiture est au plus près à 3,0 s (le son du moteur chute)
const PASS_TAIL = 2.5;          // après le passage, le son s'efface en 2 s (la voiture disparaît vite)

// On vérifie que le fichier existe vraiment et que c'est bien du son
// (Cloudflare renvoie la page d'accueil pour un fichier absent).
const exists = (src) => fetch(src, { method: 'HEAD' }).then((r) => r.ok && (r.headers.get('content-type') || '').startsWith('audio')).catch(() => false);

import { t as tr } from './i18n.js';

export function createAudio(button) {
    const sounds = {};
    let muted = localStorage.getItem('muted') === '1';
    let started = false;
    const show = () => button.classList.remove('hidden');

    for (const [name, f] of Object.entries(FILES)) {
        exists(f.src).then((ok) => {
            if (!ok) return;
            const a = new Audio(f.src);
            a.preload = 'auto'; a.loop = !!f.loop; a.volume = f.volume;
            sounds[name] = a; show();
            if (name === 'ambiance' && started) startAmbiance();
        });
    }

    // Web Audio : créé tout de suite, il ne joue qu'après le premier clic (resume)
    const Ctx = window.AudioContext || window.webkitAudioContext;
    const ac = Ctx ? new Ctx() : null;
    let passBuf = null, playing = 0;
    const load = (src) => exists(src).then((ok) => ok ? fetch(src).then((r) => r.arrayBuffer()).then((b) => ac.decodeAudioData(b)) : null).catch(() => null);
    const introBuf = ac ? load(INTRO.src) : Promise.resolve(null);
    let greenBuf = null; if (ac) load(GREEN.src).then((b) => { greenBuf = b; });
    let radioBuf = null; if (ac) load(RADIO.src).then((b) => { radioBuf = b; });
    if (ac) exists(PASS.src).then((ok) => ok && fetch(PASS.src).then((r) => r.arrayBuffer()).then((b) => ac.decodeAudioData(b)).then((buf) => { passBuf = buf; show(); }).catch(() => {}));
    const master = ac && ac.createGain();
    if (master) { master.gain.value = muted ? 0 : 1; master.connect(ac.destination); }
    // l'onglet caché : on coupe (sinon les voitures continuent à passer dans le vide)
    document.addEventListener('visibilitychange', () => { if (ac && started) document.hidden ? ac.suspend() : ac.resume(); });

    function render() {
        // icône haut-parleur (barré quand le son est coupé) ; le texte va dans l'infobulle
        const label = muted ? tr('Sound: off', 'Son : coupé') : tr('Sound: on', 'Son : activé');
        button.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4z"/>' + (muted ? '<path d="m22 9-6 6M16 9l6 6"/>' : '<path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/>') + '</svg>';
        button.title = label; button.setAttribute('aria-label', label);
        button.setAttribute('aria-pressed', String(!muted));
    }
    function startAmbiance() {
        const a = sounds.ambiance;
        if (a && !muted) a.play().catch(() => {});
    }
// iPhone / iPad (Safari et Chrome) : le son n'est débloqué qu'au relâchement du doigt (touchend / click),
    // pas au moment où on le pose. On essaie donc à chaque geste jusqu'à ce que le son marche.
    if (navigator.audioSession) { try { navigator.audioSession.type = 'playback'; } catch (e) { } }   // iPhone : jouer même en mode silencieux
    function unlock() {
        if (!ac || ac.state === 'running') return;
        ac.resume().catch(() => {});
        const b = ac.createBufferSource(); b.buffer = ac.createBuffer(1, 1, 22050); b.connect(ac.destination); b.start(0);   // astuce iOS : un son vide joué pendant le geste
    }
    function start() {
        unlock();
        if (started) return;
        started = true; startAmbiance();
    }
    const GESTURES = ['pointerdown', 'pointerup', 'touchend', 'click', 'keydown'];
    const onGesture = () => { start(); if (!ac || ac.state === 'running') GESTURES.forEach((g) => removeEventListener(g, onGesture, true)); };
    GESTURES.forEach((g) => addEventListener(g, onGesture, true));

    button.addEventListener('click', (e) => {
        e.preventDefault();
        muted = !muted; localStorage.setItem('muted', muted ? '1' : '0'); render();
        if (master) master.gain.setTargetAtTime(muted ? 0 : 1, ac.currentTime, 0.05);
        if (muted) Object.values(sounds).forEach((a) => a.pause());
        else { started = false; start(); }
    });
    render();

    return {
        get muted() { return muted; },
        // Son des feux. Rejeté avec 'blocked' si le navigateur attend un clic, 'none' si pas de son.
        // Renvoie { time(), duration } pour caler les feux sur le son.
        // Appel radio (pas de voix) : déclic, souffle, deux bips, déclic. Fabriqué ici, aucun fichier.
        radio() {
            if (!ac || muted || !started || ac.state !== 'running') return;
            if (radioBuf) {
                const src = ac.createBufferSource(), g = ac.createGain(); g.gain.value = RADIO.volume;
                src.buffer = radioBuf; src.connect(g).connect(master); src.start(ac.currentTime + 0.03, RADIO.from, RADIO.len);
                return;
            }
            // secours si le fichier ne charge pas : bip fabriqué
            const t0 = ac.currentTime + 0.03, sr = ac.sampleRate, len = 1.25;
            const bp = ac.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 1700; bp.Q.value = 0.7;
            const out = ac.createGain(); out.gain.value = 0.55; bp.connect(out).connect(master);
            const n = ac.createBuffer(1, Math.ceil(sr * len), sr), d = n.getChannelData(0);
            for (let i = 0; i < d.length; i++) {
                const t = i / sr, edge = t < 0.035 || (t > len - 0.06 && t < len - 0.02);   // déclics d'ouverture / fermeture
                d[i] = (Math.random() * 2 - 1) * (edge ? 0.9 : 0.1 * (0.75 + 0.25 * Math.sin(t * 70)));
            }
            const ns = ac.createBufferSource(); ns.buffer = n; ns.connect(bp); ns.start(t0);
            for (const at of [0.16, 0.36]) {   // bip-bip
                const o = ac.createOscillator(), g = ac.createGain();
                o.type = 'square'; o.frequency.value = 1180; o.connect(g).connect(bp);
                g.gain.setValueAtTime(0, t0 + at); g.gain.linearRampToValueAtTime(0.22, t0 + at + 0.01);
                g.gain.setValueAtTime(0.22, t0 + at + 0.1); g.gain.linearRampToValueAtTime(0, t0 + at + 0.12);
                o.start(t0 + at); o.stop(t0 + at + 0.14);
            }
        },
        // Annonce radio « green green green »
        green() {
            if (!greenBuf || muted || !started || ac.state !== 'running') return;
            const out = ac.createGain(); out.gain.value = GREEN.volume;
            const hp = ac.createBiquadFilter(), lp = ac.createBiquadFilter(), mid = ac.createBiquadFilter();
            hp.type = 'highpass'; hp.frequency.value = 380; lp.type = 'lowpass'; lp.frequency.value = 3200;
            mid.type = 'peaking'; mid.frequency.value = 1800; mid.gain.value = 6;
            const shape = ac.createWaveShaper(), curve = new Float32Array(256);
            for (let i = 0; i < 256; i++) { const x = i / 128 - 1; curve[i] = Math.tanh(2.2 * x); }
            shape.curve = curve;
            hp.connect(lp).connect(mid).connect(shape).connect(out).connect(master);
            let t = ac.currentTime + 0.05; const t0 = t;
            for (const [a, b] of GREEN.parts) {
                const src = ac.createBufferSource(), g = ac.createGain(), len = b - a;
                src.buffer = greenBuf; src.connect(g).connect(hp);
                g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(1, t + 0.012);
                g.gain.setValueAtTime(1, t + len - 0.02); g.gain.linearRampToValueAtTime(0, t + len);
                src.start(t, a, len); t += len + GREEN.pause;
            }
            // souffle radio pendant l'annonce
            const n = ac.createBuffer(1, Math.ceil(ac.sampleRate * (t - t0 + 0.1)), ac.sampleRate), nd = n.getChannelData(0);
            for (let i = 0; i < nd.length; i++) nd[i] = (Math.random() * 2 - 1) * 0.035;
            const ns = ac.createBufferSource(); ns.buffer = n; ns.connect(hp); ns.start(t0 - 0.03);
        },
        async intro() {
            if (!ac || muted) throw 'none';
            const buf = await introBuf;
            if (!buf) throw 'none';
            if (ac.state !== 'running') {
                unlock();
                for (let i = 0; i < 12 && ac.state !== 'running'; i++) await new Promise((res) => setTimeout(res, 50));
                if (ac.state !== 'running') throw 'blocked';
            }
            const hp1 = ac.createBiquadFilter(), hp2 = ac.createBiquadFilter();
            hp1.type = hp2.type = 'highpass'; hp1.frequency.value = hp2.frequency.value = INTRO.cut;
            const g = ac.createGain(); g.gain.value = INTRO.gain;
            const comp = ac.createDynamicsCompressor();   // garde-fou : jamais de saturation
            hp1.connect(hp2).connect(g).connect(comp).connect(master);
            const t0 = ac.currentTime + 0.05;
            // morceaux [début dans le fichier, fin, moment où le jouer]
            const parts = [[0, 1.0, 0]];
            for (let k = 0; k < 5; k++) parts.push([1.0 + k, k < 4 ? 2.0 + k : buf.duration, 1.0 + k * LIGHT_GAP]);
            for (const [a, b, at] of parts) {
                const src = ac.createBufferSource(), f = ac.createGain(), len = b - a, t = t0 + at;
                src.buffer = buf; src.connect(f).connect(hp1);
                f.gain.setValueAtTime(0, t); f.gain.linearRampToValueAtTime(1, t + 0.008);
                f.gain.setValueAtTime(1, t + len - 0.01); f.gain.linearRampToValueAtTime(0, t + len);
                src.start(t, a, len);
            }
            const end = parts[5][2] + (buf.duration - parts[5][0]);
            return { time: () => ac.currentTime - t0, duration: end };
        },
        start,
        play(name) {
            const a = sounds[name];
            if (!a || muted || !started) return;
            a.currentTime = 0; a.play().catch(() => {});
        },
        // Voiture qui passe : offset = où commencer dans le fichier (pour que le pic tombe pile au passage).
        // Renvoie de quoi déplacer le son de gauche à droite pendant le passage.
        passBy(offset) {
            if (!passBuf || muted || !started || ac.state !== 'running' || playing >= 4) return null;   // 2 voitures presque ensemble : on entend les deux
            const src = ac.createBufferSource(); src.buffer = passBuf;
            const pan = ac.createStereoPanner ? ac.createStereoPanner() : null;
            const g = ac.createGain(), t = ac.currentTime, peak = t + (PASS_PEAK - offset);
            g.gain.setValueAtTime(0, t);
            g.gain.linearRampToValueAtTime(PASS.volume, t + 0.12);
            g.gain.setValueAtTime(PASS.volume, peak + PASS_TAIL - 2);
            g.gain.linearRampToValueAtTime(0, peak + PASS_TAIL);
            const lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = PASS.muffle; lp.Q.value = 0.5;
            src.connect(lp).connect(g); (pan ? g.connect(pan) : g).connect(master);
            src.start(t, Math.max(0, offset)); src.stop(peak + PASS_TAIL + 0.1);
            playing++; src.onended = () => playing--;
            return { setPan(p) { if (pan) pan.pan.setTargetAtTime(p, ac.currentTime, 0.05); } };
        }
    };
}
