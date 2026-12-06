import * as THREE from 'three';
import { t as tr } from './i18n.js';
import { Reflector } from 'three/addons/objects/Reflector.js';
import { createOutside } from './garage-life.js';

// Salle de contrôle / QG 3D aux couleurs CarZero (ex-garage).
// Le sol du garage est à y = 0 dans ce groupe : on le pose ensuite sous les roues avec setFloorY().
const GREEN = '#0F5C3A', GREEN_LIGHT = '#a8d8c0', DARK = '#0C1512', SIGNAL = '#f2c14e';   // SIGNAL = jaune chrono (numéros, chiffres)
const HALF = 11, HEIGHT = 7.6;

function canvasTex(w, h, draw, repeat) {
    const c = document.createElement('canvas'); c.width = w; c.height = h;
    draw(c.getContext('2d'), w, h);
    const t = new THREE.CanvasTexture(c);
    t.anisotropy = 8;
    if (repeat) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(repeat[0], repeat[1]); }
    return t;
}

export function createGarage({ renderer, reflections = true, iconUrl = 'assets/carzero-icon.png', texScale = 1 }) {
    const group = new THREE.Group();
    group.name = 'garage';

    // ---------- sol : béton poli, quadrillage, boîte de stand peinte ----------
    const floorTex = canvasTex(2048, 2048, (g, w, h) => {
        g.fillStyle = '#171d25'; g.fillRect(0, 0, w, h);   // béton gris-bleu (avant : presque noir)
        for (let i = 0; i < 6000; i++) { g.fillStyle = `rgba(255,255,255,${Math.random() * 0.025})`; g.fillRect(Math.random() * w, Math.random() * h, 2, 2); }
        const u = w / (HALF * 2);            // pixels par unité
        g.strokeStyle = 'rgba(255,255,255,0.07)'; g.lineWidth = 2;
        for (let x = 0; x <= w; x += u * 2) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); }
        for (let y = 0; y <= h; y += u * 2) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
        // boîte de stand autour de la voiture (5 de large sur 11 de long)
        const bw = 5.6 * u, bl = 11.6 * u, cx = w / 2, cy = h / 2;
        g.strokeStyle = 'rgba(168,216,192,0.5)'; g.lineWidth = 6; g.strokeRect(cx - bw / 2, cy - bl / 2, bw, bl);
        g.strokeStyle = 'rgba(255,255,255,0.22)'; g.lineWidth = 3; g.strokeRect(cx - bw / 2 - 16, cy - bl / 2 - 16, bw + 32, bl + 32);
        // repères aux 4 coins
        g.fillStyle = 'rgba(168,216,192,0.55)';
        for (const sx of [-1, 1]) for (const sy of [-1, 1]) g.fillRect(cx + sx * bw / 2 - 30, cy + sy * bl / 2 - 30, 60, 60);
    });
    const floorMat = new THREE.MeshStandardMaterial({ map: floorTex, roughness: 0.85, metalness: 0.15, envMapIntensity: 0.22 });
    if (reflections) { floorMat.transparent = true; floorMat.opacity = 0.84; floorMat.depthWrite = false; }
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(HALF * 2, HALF * 2), floorMat);
    floor.rotation.x = -Math.PI / 2; floor.position.y = 0.004; floor.renderOrder = 1;
    group.add(floor);

    // ---------- murs ----------
    const wallTex = canvasTex(1024, 1024, (g, w, h) => {
        g.fillStyle = '#28323e'; g.fillRect(0, 0, w, h);   // murs plus clairs
        g.fillStyle = '#19202a'; g.fillRect(0, h - 190, w, 190);         // plinthe
        g.strokeStyle = 'rgba(0,0,0,0.55)'; g.lineWidth = 4;
        for (const x of [0, 512]) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); }
        for (const y of [h - 190, 600, 0]) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
        g.strokeStyle = 'rgba(255,255,255,0.035)';
        for (const x of [4, 516]) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); }
    }, [HALF * 2 / 6, HEIGHT / 6]);
    const wallMat = new THREE.MeshStandardMaterial({ map: wallTex, roughness: 0.85, metalness: 0.05 });
    const walls = [
        { pos: [0, HEIGHT / 2, -HALF], rot: 0 },
        { pos: [0, HEIGHT / 2, HALF], rot: Math.PI },
        { pos: [-HALF, HEIGHT / 2, 0], rot: Math.PI / 2 },
        { pos: [HALF, HEIGHT / 2, 0], rot: -Math.PI / 2 }
    ];
    // murs de côté : percés de 3 fenêtres qui donnent sur la piste
    const WIN_Y0 = 2.5, WIN_Y1 = 6.3, WIN_W = 3.8, WIN_Z = [-5.6, 0, 5.6];
    const sideTex = wallTex.clone(); sideTex.repeat.set(1 / 6, 1 / 6); sideTex.needsUpdate = true;
    const sideMat = new THREE.MeshStandardMaterial({ map: sideTex, roughness: 0.85, metalness: 0.05 });
    function sideWallGeo() {
        const sh = new THREE.Shape(); sh.moveTo(-HALF, 0); sh.lineTo(HALF, 0); sh.lineTo(HALF, HEIGHT); sh.lineTo(-HALF, HEIGHT); sh.closePath();
        for (const z of WIN_Z) { const h = new THREE.Path(); h.moveTo(z - WIN_W / 2, WIN_Y0); h.lineTo(z - WIN_W / 2, WIN_Y1); h.lineTo(z + WIN_W / 2, WIN_Y1); h.lineTo(z + WIN_W / 2, WIN_Y0); h.closePath(); sh.holes.push(h); }
        return new THREE.ShapeGeometry(sh);
    }
    const sideGeo = sideWallGeo();
    for (const w of walls) {
        const side = Math.abs(w.pos[0]) > 1;
        const m = new THREE.Mesh(side ? sideGeo : new THREE.PlaneGeometry(HALF * 2, HEIGHT), side ? sideMat : wallMat);
        m.position.set(...w.pos); m.rotation.y = w.rot;
        if (side) { m.position.y = 0; m.rotation.y = w.rot; }
        group.add(m);
        // bande lumineuse verte le long du mur
        const strip = new THREE.Mesh(new THREE.PlaneGeometry(HALF * 2, 0.07), new THREE.MeshBasicMaterial({ color: new THREE.Color(0.55, 0.78, 0.68) }));
        strip.position.set(...w.pos); strip.position.y = 1.75; strip.rotation.y = w.rot;
        strip.translateZ(0.02); group.add(strip);
    }

    // plafond + rampes lumineuses
    const ceil = new THREE.Mesh(new THREE.PlaneGeometry(HALF * 2, HALF * 2), new THREE.MeshStandardMaterial({ color: '#151b22', roughness: 1 }));
    ceil.rotation.x = Math.PI / 2; ceil.position.y = HEIGHT; group.add(ceil);
    const lampMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.25, 1.25, 1.25) });
    for (const x of [-7, -3.5, 0, 3.5, 7]) {
        const lamp = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.08, HALF * 1.8), lampMat);
        lamp.position.set(x, HEIGHT - 0.1, 0); group.add(lamp);
    }
    for (const z of [-7.5, 0, 7.5]) {      // poutres vertes en travers
        const b = new THREE.Mesh(new THREE.BoxGeometry(HALF * 2, 0.07, 0.07), new THREE.MeshBasicMaterial({ color: new THREE.Color(0.55, 0.78, 0.68) }));
        b.position.set(0, HEIGHT - 0.6, z); group.add(b);
    }

    // ---------- grande enseigne / écran CarZero (mur du fond) ----------
    // Au repos : l'enseigne. Quand on clique sur une boîte : un écran qui affiche la fiche (setScreen).
    const SIGN_X = -1.5, SIGN_Y = 4.2, SIGN_S = 1.2;   // le haut s'arrête juste sous le plafond (7,6)   // l'écran ne bouge jamais
    let iconImg = null, currentScreen = null;
    const shots = new Map();   // captures d'écran de l'app (url -> image ou null si absente)
    function loadShots(list) { for (const u of list || []) if (!shots.has(u)) { shots.set(u, null); const im = new Image(); im.onload = () => { shots.set(u, im); drawSign(); }; im.src = u; } }
    const signTex = canvasTex(2048 * texScale, 1024 * texScale, () => {});
    signTex.encoding = THREE.LinearEncoding;
    const font = (w, px) => `${w} ${px}px Inter, "Segoe UI", Roboto, Arial, sans-serif`;
    const mono = (w, px) => `${w} ${px}px "JetBrains Mono", Consolas, monospace`;   // chiffres façon écran de chrono
    if (document.fonts && document.fonts.load) Promise.all([...['500', '700', '900'].map((w) => document.fonts.load(`${w} 40px Inter`)), document.fonts.load('800 40px "JetBrains Mono"'), document.fonts.load('700 40px "JetBrains Mono"')]).then(() => drawSign()).catch(() => {});
    // nombre de lignes qu'occupe un texte sur une largeur donnée
    function countLines(g, text, maxW) {
        let line = '', n = 1;
        for (const w of text.split(' ')) { const t = line ? line + ' ' + w : w; if (g.measureText(t).width > maxW && line) { n++; line = w; } else line = t; }
        return n;
    }
    // texte qui doit tenir en maxLines : on réduit la police (jusqu'à 70 %) plutôt que de couper la fin
    function fitWrap(g, text, x, y, maxW, weight, px, lh, maxLines) {
        let k = 1; g.font = font(weight, px);
        while (k > 0.7 && countLines(g, text, maxW) > maxLines) { k -= 0.05; g.font = font(weight, Math.round(px * k)); }
        return wrap(g, text, x, y, maxW, Math.round(lh * k), maxLines);
    }
    function wrap(g, text, x, y, maxW, lh, maxLines) {
        const words = text.split(' '); let line = ''; let n = 0;
        for (const w of words) {
            const t = line ? line + ' ' + w : w;
            if (g.measureText(t).width > maxW && line) { g.fillText(line, x, y); y += lh; line = w; if (++n >= maxLines) return y; }
            else line = t;
        }
        if (line) { g.fillText(line, x, y); y += lh; }
        return y;
    }
    function drawSign() {
        const g = signTex.image.getContext('2d'), w = 2048, h = 1024;
        g.setTransform(texScale, 0, 0, texScale, 0, 0);   // on dessine toujours en 2048x1024 : la texture est juste plus fine
        const gr = g.createLinearGradient(0, 0, w, h); gr.addColorStop(0, '#0d1017'); gr.addColorStop(1, '#141a26');
        g.fillStyle = gr; g.fillRect(0, 0, w, h);
        const gl = g.createRadialGradient(w * 0.86, h * 0.1, 0, w * 0.86, h * 0.1, 760); gl.addColorStop(0, 'rgba(168,216,192,0.14)'); gl.addColorStop(1, 'rgba(168,216,192,0)');
        g.fillStyle = gl; g.fillRect(0, 0, w, h);
        g.strokeStyle = 'rgba(168,216,192,0.4)'; g.lineWidth = 6; g.beginPath(); g.roundRect(34, 34, w - 68, h - 68, 44); g.stroke();
        g.textBaseline = 'alphabetic';
        const c = currentScreen;
        if (c && c.layout === 'blank') {
            // vue globe : le panneau reste un simple écran éteint derrière le globe
        } else if (c && c.layout === 'me') {
            // Vue "Tanguy" : l'avatar se tient devant la moitié droite du panneau, le texte reste à gauche
            g.textAlign = 'left';
            g.fillStyle = SIGNAL; g.font = mono(700, 46); g.letterSpacing = '14px'; g.fillText(tr('ABOUT ME', 'À PROPOS'), 150, 200); g.letterSpacing = '0px';
            g.fillStyle = '#fff'; g.font = font(900, 210); g.fillText('Tanguy', 140, 420); g.fillText('Pavat', 140, 620);
            g.fillStyle = GREEN_LIGHT; g.font = font(700, 64); g.fillText(tr('Available early 2027', 'Disponible début 2027'), 150, 760);
            g.fillStyle = '#c3cad8'; g.font = font(500, 50); g.fillText(tr('6-month end-of-studies internship', 'Stage de fin d’études de 6 mois'), 150, 840);
        } else if (!c) {
            // Au repos, tout est centré et l'essentiel est en haut : les objets du menu passent devant le bas du panneau.
            g.textAlign = 'center'; const mid = w / 2;
            g.fillStyle = SIGNAL; g.font = mono(700, 46); g.letterSpacing = '14px'; g.fillText('PORTFOLIO', mid + 7, 175); g.letterSpacing = '0px';
            g.fillStyle = '#fff'; g.font = font(900, 230); g.fillText('Tanguy Pavat', mid, 390);
            g.font = font(500, 70); const s1 = tr('Motorsport management', 'Management du sport auto'), s2 = tr('Founder of CarZero', 'Fondateur de CarZero'), sep = '   ·   ';
            const w1 = g.measureText(s1).width, w2 = g.measureText(sep).width; g.font = font(700, 70); const w3 = g.measureText(s2).width;
            let sx = mid - (w1 + w2 + w3) / 2; g.textAlign = 'left';
            g.fillStyle = '#c3cad8'; g.font = font(500, 70); g.fillText(s1 + sep, sx, 500);
            g.fillStyle = GREEN_LIGHT; g.font = font(700, 70); g.fillText(s2, sx + w1 + w2, 500);
            // ligne du bas : pastilles + badge CarZero
            const chips = tr(['Logistics', 'Planning', 'Apps for racing teams'], ['Logistique', 'Planification', 'Apps pour les équipes']); g.font = font(600, 50);
            const cw = chips.map((t) => g.measureText(t).width + 76), gap = 24, total = cw.reduce((a, b) => a + b, 0) + gap * (chips.length - 1);
            let cx = mid - total / 2;
            chips.forEach((t, i) => { g.fillStyle = '#1a202c'; g.beginPath(); g.roundRect(cx, 600, cw[i], 100, 50); g.fill(); g.strokeStyle = '#2b3446'; g.lineWidth = 3; g.stroke(); g.fillStyle = '#e6ebf5'; g.fillText(t, cx + 38, 667); cx += cw[i] + gap; });
            g.font = font(600, 44); const bt = tr('CarZero  ·  App Store & Google Play', 'CarZero  ·  App Store et Google Play'), bw = g.measureText(bt).width + 150, bx = mid - bw / 2;
            g.fillStyle = '#181c25'; g.beginPath(); g.roundRect(bx, 750, bw, 104, 34); g.fill(); g.strokeStyle = '#2b3446'; g.lineWidth = 3; g.stroke();
            if (iconImg) g.drawImage(iconImg, bx + 24, 765, 74, 74);
            g.fillStyle = '#e6ebf5'; g.fillText(bt, bx + 120, 818);
        } else {
            const imgs = (c.images || []).map(u => shots.get(u)).filter(Boolean);
            const X = 120, W = imgs.length ? 1250 : w - 240;
            if (iconImg) g.drawImage(iconImg, w - 250, 70, 120, 120);
            g.fillStyle = SIGNAL; g.font = mono(700, 46); g.letterSpacing = '10px'; g.fillText(c.eyebrow, X, 140); g.letterSpacing = '0px';
            g.fillStyle = '#fff'; g.font = font(900, 130); g.fillText(c.title, X, 290);
            g.fillStyle = '#c3cad8'; let y = fitWrap(g, c.hook, X, 375, W, 500, imgs.length ? 47 : 54, 66, 1);
            // 3 chiffres clés
            y += 20; const cw = (W - 80) / 3;
            c.stats.forEach(([v, l], i) => {
                const x = X + i * (cw + 40);
                g.fillStyle = '#181c25'; g.fillRect(x, y, cw, 215);
                g.fillStyle = SIGNAL; g.fillRect(x, y, 8, 215);
                g.fillStyle = '#fff'; g.font = mono(800, v.length > 10 ? 38 : 58); g.fillText(v, x + 32, y + 78);
                g.fillStyle = '#c3cad8'; fitWrap(g, l, x + 32, y + 132, cw - 56, 500, 38, 46, 2);
            });
            y += 215 + 70;
            g.fillStyle = '#d5dbe8'; y = fitWrap(g, c.text, X, y, W, 400, imgs.length ? 39 : 44, imgs.length ? 52 : 58, 4);
            g.fillStyle = GREEN_LIGHT; g.font = font(700, 40);
            g.fillText(c.tags.join('   ·   '), X, h - 70);
            if (imgs.length) {   // captures de l'app, façon téléphones, à droite
                const ph = 470, gap = 30; let px = w - 120;
                for (const im of imgs.slice(0, 2).reverse()) {
                    const pw = Math.min(330, ph * im.width / im.height);
                    px -= pw; const py = 262;
                    g.fillStyle = '#05100b'; g.beginPath(); g.roundRect(px - 12, py - 12, pw + 24, ph + 24, 34); g.fill();
                    g.save(); g.beginPath(); g.roundRect(px, py, pw, ph, 24); g.clip(); g.drawImage(im, px, py, pw, ph); g.restore();
                    px -= gap;
                }
            }
        }
        signTex.needsUpdate = true;
    }
    const sign = new THREE.Mesh(new THREE.PlaneGeometry(11, 5.5), new THREE.MeshBasicMaterial({ map: signTex, toneMapped: false }));
    sign.position.set(SIGN_X, SIGN_Y, -HALF + 0.05); sign.scale.setScalar(SIGN_S); group.add(sign);
    drawSign();
    new THREE.TextureLoader().load(iconUrl, (icon) => { iconImg = icon.image; drawSign(); });
    function setScreen(content) { currentScreen = content; loadShots(content && content.images); drawSign(); }
    function setScreenPose() { /* l'écran est fixe : plus rien à déplacer */ }

    // ---------- porte de garage (mur de devant) ----------
    const doorTex = canvasTex(512, 512, (g, w, h) => {
        g.fillStyle = '#2b333d'; g.fillRect(0, 0, w, h);
        for (let y = 0; y < h; y += 32) { g.fillStyle = '#1e252d'; g.fillRect(0, y, w, 4); g.fillStyle = 'rgba(255,255,255,0.05)'; g.fillRect(0, y + 4, w, 2); }
    });
    const door = new THREE.Mesh(new THREE.PlaneGeometry(12, 6.4), new THREE.MeshStandardMaterial({ map: doorTex, roughness: 0.6, metalness: 0.4 }));
    door.position.set(0, 3.3, HALF - 0.05); door.rotation.y = Math.PI; group.add(door);

    // ---------- QG : consoles d'écrans le long des murs, flight cases (le fret) ----------
    const metal = new THREE.MeshStandardMaterial({ color: '#8a9690', metalness: 0.8, roughness: 0.35 });
    const dark = new THREE.MeshStandardMaterial({ color: '#1d232b', roughness: 0.7 });
    const deskTop = new THREE.MeshStandardMaterial({ color: '#39424d', roughness: 0.45, metalness: 0.3 });   // plan de travail gris ardoise
    const monTex = canvasTex(512, 256, (g, w, h) => {
        g.fillStyle = '#06130e'; g.fillRect(0, 0, w, h);
        g.strokeStyle = 'rgba(168,216,192,0.2)'; g.lineWidth = 2;
        for (let y = 40; y < h; y += 36) { g.beginPath(); g.moveTo(24, y); g.lineTo(w - 24, y); g.stroke(); }
        const bars = [[30, 60, 150], [120, 98, 220], [90, 134, 300], [200, 170, 180], [60, 206, 260]];
        bars.forEach(([x, y, l], i) => { g.fillStyle = i === 2 ? SIGNAL : GREEN_LIGHT; g.fillRect(x, y - 12, l, 16); });
        g.fillStyle = '#bfe6d3'; g.fillRect(24, 14, 120, 8);
    });
    const monMat = new THREE.MeshBasicMaterial({ map: monTex, toneMapped: false });
    function console3(x, z, face) {            // face = 1 : regarde vers +x ; -1 : vers -x
        const c = new THREE.Group(); c.position.set(x, 0, z); c.rotation.y = face > 0 ? Math.PI / 2 : -Math.PI / 2; group.add(c);
        const top = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.1, 1.1), deskTop); top.position.y = 0.95; c.add(top);
        for (const sx of [-1.5, 1.5]) { const l = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.95, 1.0), dark); l.position.set(sx, 0.475, 0); c.add(l); }
        for (const sx of [-0.8, 0.8]) {
            const mon = new THREE.Mesh(new THREE.PlaneGeometry(1.3, 0.65), monMat); mon.position.set(sx, 1.55, -0.2); mon.rotation.x = -0.12; c.add(mon);
            const bz = new THREE.Mesh(new THREE.BoxGeometry(1.36, 0.71, 0.05), dark); bz.position.set(sx, 1.55, -0.23); bz.rotation.x = -0.12; c.add(bz);
            const st = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.4, 0.06), metal); st.position.set(sx, 1.15, -0.22); c.add(st);
        }
    }
    for (const z of [-3.2, 3.2]) { console3(-HALF + 0.8, z, 1); console3(HALF - 0.8, z, -1); }
    // flight cases empilés (fret des courses)
    const caseTex = canvasTex(256, 192, (g, w, h) => {
        g.fillStyle = '#262c34'; g.fillRect(0, 0, w, h);   // flight case anthracite, coins alu
        g.strokeStyle = '#b4bcc3'; g.lineWidth = 8; g.strokeRect(4, 4, w - 8, h - 8);
        g.fillStyle = GREEN_LIGHT; g.fillRect(w / 2 - 22, h / 2 - 5, 44, 10);
        g.fillStyle = '#b4bcc3'; for (const x of [28, w - 28]) g.fillRect(x - 10, h / 2 - 10, 20, 20);
    });
    const caseFront = new THREE.MeshStandardMaterial({ map: caseTex, roughness: 0.55, metalness: 0.35 });
    const caseSide = new THREE.MeshStandardMaterial({ color: '#1f242b', roughness: 0.6, metalness: 0.3 });
    const caseMats = Array(6).fill(caseSide); caseMats[4] = caseFront; caseMats[5] = caseFront;
    const casePlan = [[-9.8, -HALF + 1.2, 3], [-8.4, -HALF + 1.2, 2], [8.8, -HALF + 1.2, 2], [10.1, -HALF + 1.2, 3], [-9.9, 9.2, 2], [-9.9, 7.8, 1], [9.9, 9.2, 1], [9.9, 7.8, 3]];
    for (const [x, z, n] of casePlan) for (let k = 0; k < n; k++) {
        const b = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.7, 0.9), caseMats);
        b.position.set(x + (k % 2) * 0.04, 0.37 + k * 0.7, z); b.rotation.y = (x + z + k) * 0.05; group.add(b);
    }

    // ---------- tache de lumière sous la voiture ----------
    const poolTex = canvasTex(256, 256, (g, w, h) => {
        const r = g.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
        r.addColorStop(0, 'rgba(170,215,195,0.08)'); r.addColorStop(0.5, 'rgba(120,170,155,0.03)'); r.addColorStop(1, 'rgba(0,0,0,0)');
        g.fillStyle = r; g.fillRect(0, 0, w, h);
    });
    const pool = new THREE.Mesh(new THREE.PlaneGeometry(14, 14), new THREE.MeshBasicMaterial({ map: poolTex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
    pool.rotation.x = -Math.PI / 2; pool.position.y = 0.012; pool.renderOrder = 2; group.add(pool);

    // ---------- reflets : on "photographie" le garage une fois, la voiture s'y reflète ----------
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envScene = new THREE.Scene();
    envScene.add(group);
    const envMap = pmrem.fromScene(envScene, 0.035).texture;
    envScene.remove(group);
    pmrem.dispose();

    // ---------- fenêtres : cadres, vitres, taches de soleil ----------
    const frameMat = new THREE.MeshStandardMaterial({ color: '#10181a', metalness: 0.7, roughness: 0.4 });
    const glassMat = new THREE.MeshBasicMaterial({ color: '#cfe6f2', transparent: true, opacity: 0.07, depthWrite: false });
    const sunTex = canvasTex(128, 128, (g, w, h) => { const r = g.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2); r.addColorStop(0, 'rgba(255,225,170,0.30)'); r.addColorStop(1, 'rgba(255,225,170,0)'); g.fillStyle = r; g.fillRect(0, 0, w, h); });
    for (const side of [-1, 1]) for (const z of WIN_Z) {
        const f = new THREE.Group(); f.position.set(side * HALF, 0, z); group.add(f);
        const bar = (w, h, d, x, y) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), frameMat); b.position.set(x, y, 0); f.add(b); };
        const cy = (WIN_Y0 + WIN_Y1) / 2, wh = WIN_Y1 - WIN_Y0;
        bar(0.35, 0.18, WIN_W + 0.3, 0, WIN_Y0); bar(0.35, 0.18, WIN_W + 0.3, 0, WIN_Y1);
        for (const dz of [-WIN_W / 2, 0, WIN_W / 2]) { const v = new THREE.Mesh(new THREE.BoxGeometry(0.3, wh, 0.14), frameMat); v.position.set(0, cy, dz); f.add(v); }
        const gl = new THREE.Mesh(new THREE.PlaneGeometry(WIN_W, wh), glassMat); gl.rotation.y = side < 0 ? Math.PI / 2 : -Math.PI / 2; gl.position.set(0, cy, 0); f.add(gl);
        const glow = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.05, WIN_W), new THREE.MeshBasicMaterial({ color: new THREE.Color(0.55, 0.78, 0.68) })); glow.position.set(-side * 0.18, WIN_Y0 - 0.1, 0); f.add(glow);
        const sun = new THREE.Mesh(new THREE.PlaneGeometry(6, 9), new THREE.MeshBasicMaterial({ map: sunTex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
        sun.rotation.x = -Math.PI / 2; sun.position.set(-side * 5, 0.015, 0); sun.renderOrder = 2; f.add(sun);
    }

    // ---------- dehors vivant : la piste vue depuis la salle de contrôle ----------
    const OUT_Y = 2.4;
    const outA = createOutside({ HALF, withSky: true, flow: -1 });   // fenêtre de droite : les voitures s'en vont
    const outB = createOutside({ HALF, withSky: false, flow: -1 });
    outB.group.rotation.y = Math.PI;   // tournée de 180° : fenêtre de gauche, les voitures viennent vers nous
    outA.group.position.y = outB.group.position.y = OUT_Y;   // la piste est à hauteur des fenêtres : on voit les voitures depuis le sol du garage
    group.add(outA.group, outB.group);
    function update(dt) { if (!group.visible) return; outA.update(dt); outB.update(dt); }

    // ---------- miroir au sol (ordinateur seulement : il redessine la scène une 2e fois) ----------
    let mirror = null;
    if (reflections) {
        mirror = new Reflector(new THREE.PlaneGeometry(HALF * 2, HALF * 2), {
            color: 0x2c3431, textureWidth: Math.floor(window.innerWidth * renderer.getPixelRatio() * 0.6), textureHeight: Math.floor(window.innerHeight * renderer.getPixelRatio() * 0.6), clipBias: 0.003
        });
        mirror.rotation.x = -Math.PI / 2; mirror.position.y = 0.001;
        group.add(mirror);
    }

    // ombre douce sous la voiture : à ajouter au groupe de la voiture pour qu'elle tourne avec elle
    const shadowTex = canvasTex(256, 512, (g, w, h) => {
        const r = g.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, h / 2);
        r.addColorStop(0, 'rgba(0,0,0,0.85)'); r.addColorStop(0.55, 'rgba(0,0,0,0.45)'); r.addColorStop(1, 'rgba(0,0,0,0)');
        g.save(); g.translate(w / 2, h / 2); g.scale(w / h, 1); g.translate(-w / 2, -h / 2);
        g.fillStyle = r; g.fillRect(0, 0, w, h); g.restore();
    });
    const shadow = new THREE.Mesh(new THREE.PlaneGeometry(4.2, 10.5), new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false }));
    shadow.rotation.x = -Math.PI / 2; shadow.renderOrder = 3;

    return {
        sign,   // le grand panneau (utilisé par l animation « Quick overview »)
        group, envMap, shadow, update, debug: { outA, outB }, setScreen, setScreenPose, screenCenter: new THREE.Vector3(SIGN_X, SIGN_Y + 1.2, -HALF),
        setFloorY(y) { group.position.y = y; },
        setVisible(v) { group.visible = v; }
    };
}
