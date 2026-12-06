import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { DecalGeometry } from 'three/addons/geometries/DecalGeometry.js';
import { drawCarZeroLogo, logoWidth, CZ } from './carzero-logo.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
import { createCockpitScreens } from './cockpit-screens.js';
import * as contentEn from './content.js';
import * as contentFr from './content-fr.js';
import { FR, t as tr, applyStaticText } from './i18n.js';
applyStaticText();   // textes fixes de la page en français si besoin + bouton FR/EN
const { panelsData, meCard, screenData } = FR ? contentFr : contentEn;
import { createGlobe, placeCardHTML } from './globe.js';
import { createGarage } from './garage.js';
import { createAvatar } from './avatar.js';
import { createHub, GLOBE_R } from './hub.js';
import { createAudio, PASS_PEAK, LIGHT_GAP } from './audio.js';

const sfx = createAudio(document.getElementById('sound-btn'));   // sons : fichiers dans sounds/ (voir audio.js)

// Chemins des modèles (en minuscules : les serveurs web, eux, font la différence entre "Models" et "models")
const CAR_MODEL_URL = 'assets/f1-car.glb';
const ENGINE_MODEL_URL = 'assets/v6-engine.glb';

// Vitesse de rotation automatique, en radians par seconde (identique quel que soit l'écran : 60 Hz, 120 Hz, 144 Hz...)
const AUTO_ROTATE_SPEED = 0.4;

const canvas = document.querySelector('.webgl');
const scene = new THREE.Scene();

const sizes = { width: window.innerWidth, height: window.innerHeight };
const camera = new THREE.PerspectiveCamera(45, sizes.width / sizes.height, 0.1, 400);
// Sur un écran plus haut que large (téléphone), on élargit le champ de vision pour que la voiture rentre dans l'image
let flySaved = null;   // état de la caméra avant l animation « Quick overview » (null = pas d animation en cours)
const BASE = { fov: 45 };   // champ de vision normal (le cockpit zoome par-dessus, voir cockpitFov)
function fitFieldOfView() {
    const aspect = sizes.width / sizes.height;
    camera.fov = BASE.fov = aspect < 1 ? Math.min(70, 45 / Math.pow(aspect, 0.75)) : 45;
    camera.updateProjectionMatrix();
}
fitFieldOfView();
camera.position.set(6, -1, 7);
scene.add(camera);

const renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
renderer.setSize(sizes.width, sizes.height);
// Qualité : "auto" mesure la fluidité au début et baisse la finesse si l'ordinateur peine. Choix manuel : ?q=haute ou ?q=basse
const qParam = new URLSearchParams(location.search).get('q');
let quality = (qParam === 'haute' || qParam === 'basse') ? qParam : 'auto';
const ratioFor = (q) => q === 'basse' ? 1 : Math.min(window.devicePixelRatio || 1, 2);
renderer.setPixelRatio(ratioFor(quality));

// --- GLOBE (onglet Experience) ---
const globe = createGlobe({
    camera, canvas,
    maxAnisotropy: renderer.capabilities.getMaxAnisotropy(),
    maxTexture: renderer.capabilities.maxTextureSize,
    onPlace: (place) => openPlaceCard(place)
});
scene.add(globe.group);

// Le "rig" contient tout le garage (murs, voiture, objets). Pour zoomer sur le globe on le rapetisse et on le décale :
// le mini-globe vient alors se poser pile à l'origine, là où vit le vrai globe.
const rig = new THREE.Group();
scene.add(rig);

// --- GARAGE 3D (remplace l'ancienne image floue) ---
const garage = createGarage({ renderer, reflections: false, texScale: (window.innerWidth > 900 && quality !== 'basse' && renderer.capabilities.maxTextureSize >= 4096) ? 2 : 1 });
rig.add(garage.group);
scene.environment = garage.envMap;          // les reflets de la voiture viennent du garage
garage.setFloorY(-3.95);
document.body.classList.add('garage3d');

// --- HUB : mini-globe (gauche) et hologramme de Tanguy (milieu) ; la voiture est à droite ---
let modelsReady; const modelsLoaded = new Promise((r) => { modelsReady = r; });
const hub = createHub({ globeTexture: new Promise((r) => setTimeout(r, 1800)).then(() => globe.miniTexture()), avatarWhen: modelsLoaded });
hub.setFloorY(-3.95);
rig.add(hub.group);

// --- AVATAR : debout à côté de la voiture (la voiture tourne, lui ne bouge pas) ---
const avatar = createAvatar();
rig.add(avatar.group);
const HOME_CAM = new THREE.Vector3(6, -1, 7);
const AVATAR_XZ = new THREE.Vector3(4.6, 0, -3.6);        // à gauche de l'écran, en dehors du cercle que balaie la voiture
function placeAvatar(floorY) {
    avatar.group.position.set(AVATAR_XZ.x, floorY, AVATAR_XZ.z);
    const d = new THREE.Vector3().subVectors(HOME_CAM, avatar.group.position);
    avatar.group.rotation.y = Math.atan2(d.x, d.z) - 0.2;   // il regarde vers la caméra, un peu vers la voiture
}
placeAvatar(-3.95);

const ambientLight = new THREE.AmbientLight(0xffffff, 0.2);
scene.add(ambientLight);
const mainLight = new THREE.DirectionalLight(0xfff4e6, 2.3);
mainLight.position.set(5, 10, 7);
scene.add(mainLight);
const fillLight = new THREE.DirectionalLight(0xbcd0ff, 0.8);
fillLight.position.set(-5, 3, -5);
scene.add(fillLight);

const pointsData = [
    // 0: App Conception (Capot Moteur).
    { position: new THREE.Vector3(0, 0, -1.5), radius: 0, targetEl: document.querySelector('.target-0'), panelEl: document.querySelector('#panel-0'), side: 'left' },

    // 1: Canada (Aileron Avant).
    { position: new THREE.Vector3(0, -0.5, 3.2), radius: 1.2, targetEl: document.querySelector('.target-1'), panelEl: document.querySelector('#panel-1'), side: 'left' },

    // 2: Order Tracker (Roue).
    { position: new THREE.Vector3(1.3, 0, 1.6), radius: 1.4, targetEl: document.querySelector('.target-2'), panelEl: document.querySelector('#panel-2'), side: 'right' },

    // 3: Class Leader (Aileron Arrière).
    { position: new THREE.Vector3(0.5, 0.5, -3.7), radius: 1.2, targetEl: document.querySelector('.target-3'), panelEl: document.querySelector('#panel-3'), side: 'right' }
];
const pointObjects = [];

let carHitMesh = null;
const carGroup = new THREE.Group();
carGroup.position.y = -3;
rig.add(carGroup);

// --- ÉCRANS 3D DU COCKPIT (About Me) ---
const cockpitScreens = createCockpitScreens({ maxAnisotropy: renderer.capabilities.getMaxAnisotropy() });
carGroup.add(cockpitScreens.group);

// --- ÉCRAN DE CHARGEMENT (feux de départ) ---
const manager = new THREE.LoadingManager();
const lights = document.querySelectorAll('.light');
const loaderText = document.querySelector('.loader-text');

let isModelLoaded = false;
let areLightsReady = false;
let currentLight = 0;

// Les feux suivent le son sounds/lights.mp3 : bips à 1,1 s puis chaque seconde, extinction à 6,6 s.
// Les navigateurs bloquent le son avant un clic : on affiche « CLICK TO START » et les feux partent au clic.
// Son coupé (ou fichier absent) : les feux s'allument seuls, comme avant.
const LIGHT_AT = [0, 1, 2, 3, 4].map((k) => 0.97 + k * LIGHT_GAP), LIGHTS_OUT = 6.5 - 4 * (1 - LIGHT_GAP);   // un peu avant le bip : l’affichage a toujours un léger retard
let startDelay = 400;
function lightOn(i) { if (i < 5 && !lights[i].classList.contains('red')) lights[i].classList.add('red'); }
// sans son : même rythme qu'avec le son (un feu par seconde), mesuré à l'horloge
function silentLights() {
    const t0 = performance.now();
    syncedLights({ time: () => (performance.now() - t0) / 1000, duration: LIGHTS_OUT });
}
let synced = false;
function syncedLights(intro) {
    if (synced) return; synced = true;
    loaderText.innerText = 'ON THE GRID';
    startDelay = 0;
    const timer = setInterval(() => {
        const t = intro.time();
        LIGHT_AT.forEach((at, i) => { if (t >= at) lightOn(i); });
        if (t >= LIGHTS_OUT || t >= intro.duration) { clearInterval(timer); LIGHT_AT.forEach((_, i) => lightOn(i)); areLightsReady = true; checkAndStart(); }
    }, 25);
}
// Changement de langue : la page se recharge sans rejouer les feux (déjà vus)
// Les feux ne se jouent qu'une fois par visite : retour depuis l'overview, rechargement, changement de langue = entrée directe
const quickStart = sessionStorage.getItem('quickStart') === '1' || sessionStorage.getItem('introSeen') === '1';
sessionStorage.removeItem('quickStart');
(function startLights() {
    if (quickStart) { lights.forEach((l) => l.classList.add('red')); loaderText.innerText = tr('LOADING...', 'CHARGEMENT...'); areLightsReady = true; startDelay = 0; return; }
    if (sfx.muted) return silentLights();
    const go = () => sfx.intro().then((intro) => { sfx.start(); syncedLights(intro); });
    go().catch((e) => {
        if (e !== 'blocked') return silentLights();   // pas de fichier son : feux sans son
        const loaderEl = document.getElementById('loader');
        loaderText.innerText = tr('CLICK TO START', 'CLIQUEZ POUR DÉMARRER'); loaderEl.classList.add('wait-click');
        // touchend / click : seuls gestes qui débloquent le son sur iPhone / iPad
        const GO = ['touchend', 'click', 'keydown'];
        const onStart = () => {
            GO.forEach((g) => removeEventListener(g, onStart));
            loaderEl.classList.remove('wait-click'); loaderText.innerText = 'FORMATION LAP...';
            sfx.start(); go().catch(silentLights);
        };
        GO.forEach((g) => addEventListener(g, onStart));
    });
})();

manager.onLoad = () => {
    isModelLoaded = true;
    modelsReady();
    checkAndStart();
};
manager.onError = (url) => {
    console.error('Impossible de charger :', url);
};

function checkAndStart() {
    if (isModelLoaded && areLightsReady && quickStart) {   // pas de « green green green » : on entre directement
        const loaderEl = document.getElementById('loader');
        loaderEl.style.opacity = 0; setTimeout(() => loaderEl.classList.add('hidden'), 500);
        return;
    }
    if (isModelLoaded && areLightsReady) {
        setTimeout(() => {
            loaderText.innerText = "GREEN GREEN GREEN !";
            sfx.green();
            lights.forEach(l => {
                l.classList.remove('red');
                l.classList.add('green');
            });
            setTimeout(() => {
                const loaderEl = document.getElementById('loader');
                loaderEl.style.opacity = 0;
                setTimeout(() => loaderEl.classList.add('hidden'), 800);
                sessionStorage.setItem('introSeen', '1');
            }, 1000);
        }, startDelay);
    }
}

// --- CHARGEMENT DES MODÈLES (fichiers .glb compressés avec meshopt) ---
const loader = new GLTFLoader(manager);
loader.setMeshoptDecoder(MeshoptDecoder);

// Prépare les matériaux d'un modèle pour qu'ils puissent briller puis revenir à leur état d'origine
function prepareMaterials(model) {
    model.traverse((child) => {
        if (child.isMesh) {
            child.material = child.material.clone();
            if (!child.material.emissive) return;
            child.userData.originalEmissive = child.material.emissive.clone();
            child.userData.originalEmissiveIntensity = child.material.emissiveIntensity;
        }
    });
}

// Livrée CarZero (couleurs exactes de l'app, lib/widgets/brand.dart) : le modèle est tout en carbone noir à l'origine.
// Les pièces n'ont pas de noms utiles : on les trie par matériau et par position (repère du modèle : avant vers z = -0,3, arrière vers z = -5,4).
const LIVERY = { body: CZ.green, wings: CZ.soft, accent: CZ.greenOnDark, carbon: '#202329' };
function paintLivery(model) {
    model.updateMatrixWorld(true);
    const inv = new THREE.Matrix4().copy(model.matrixWorld).invert(), m = new THREE.Matrix4();
    const c = new THREE.Vector3(), s = new THREE.Vector3();
    model.traverse((o) => {
        if (!o.isMesh || !o.material) return;
        if (!o.geometry.boundingBox) o.geometry.computeBoundingBox();
        const b = o.geometry.boundingBox.clone().applyMatrix4(m.multiplyMatrices(inv, o.matrixWorld));
        b.getCenter(c); b.getSize(s);
        // pièce : sert aussi à la surbrillance (on allume toute la pièce, pas seulement ce qui est près du point)
        if (o.material.name.includes('Rubber')) { o.userData.part = 'wheels'; return; }
        let k = null;
        if (/FRONT.NOSE/.test(o.name)) k = 'body';
        else if (o.material.name.includes('Plain')) { k = 'wings'; o.userData.part = 'rear-wing'; }
        else if (c.z > -1.0 && s.x > 0.9) { k = 'wings'; o.userData.part = 'front-wing'; }
        else if (c.y > 0.45) k = 'accent';                                      // haut de la boîte à air
        else if (c.y < -0.12) k = 'carbon';                                     // fond plat, dessous
        if (!k) return;
        // la lumière du garage (principale 2,3) éclaircit fortement : on assombrit la peinture pour retrouver le vrai vert à l'écran
        o.material.color.set(LIVERY[k]).multiplyScalar(k === 'body' ? 0.5 : k === 'accent' ? 0.7 : 1);
        if (k !== 'carbon') { o.material.metalness = 0.25; o.material.roughness = 0.38; }
    });
}

// Logos CarZero posés comme des autocollants (DecalGeometry) : un rayon part de l'extérieur vers la carrosserie,
// l'autocollant se colle là où il touche. Positions dans le repère du modèle.
function logoTexture(word, fg, ink) {
    const h = 240, w = Math.ceil(logoWidth(h, word)) + 40;
    const cv = document.createElement('canvas'); cv.width = w; cv.height = h + 40;
    drawCarZeroLogo(cv.getContext('2d'), 20, 20, h, { c: fg, ink, word });
    const t = new THREE.CanvasTexture(cv); t.anisotropy = 8; t.encoding = THREE.sRGBEncoding;
    return { tex: t, aspect: cv.width / cv.height };
}
const COVER = { y: 0.29, z: -3.6, w: 0.7 };   // logo sur les flancs du capot moteur (repère du modèle)
// Garde seulement les triangles tournés vers l'autocollant : sinon il traverse les pièces fines
// (dérives de l'aileron) et apparaît en miroir sur l'autre face.
function keepFacing(geo, n) {
    const p = geo.attributes.position, no = geo.attributes.normal, uv = geo.attributes.uv, keep = [];
    for (let i = 0; i < p.count; i += 3) {
        const d = (no.getX(i) + no.getX(i + 1) + no.getX(i + 2)) * n.x + (no.getY(i) + no.getY(i + 1) + no.getY(i + 2)) * n.y + (no.getZ(i) + no.getZ(i + 1) + no.getZ(i + 2)) * n.z;
        if (d > 0) keep.push(i, i + 1, i + 2);
    }
    if (!keep.length) { geo.dispose(); return null; }
    const out = new THREE.BufferGeometry(), pick = (a, k) => new THREE.BufferAttribute(Float32Array.from(keep.flatMap((i) => Array.from({ length: k }, (_, j) => a.array[i * k + j]))), k);
    out.setAttribute('position', pick(p, 3)); out.setAttribute('normal', pick(no, 3)); out.setAttribute('uv', pick(uv, 2));
    geo.dispose(); return out;
}
function addLogos(model) {
    model.updateMatrixWorld(true);
    const white = logoTexture(true, '#ffffff', '#ffffff'), mark = logoTexture(false, '#ffffff', '#ffffff'), green = logoTexture(true, CZ.green, CZ.ink);
    const k = model.getWorldScale(new THREE.Vector3()).x;
    const targets = []; model.traverse((o) => { if (o.isMesh) targets.push(o); });
    const ray = new THREE.Raycaster(), P = (x, y, z) => new THREE.Vector3(x, y, z).applyMatrix4(model.matrixWorld);
    const spots = [
        { from: [1.5, COVER.y, COVER.z], dir: [-1, 0, 0], logo: white, w: COVER.w, depth: 0.1 },   // capot moteur, côté droit
        { from: [-1.5, COVER.y, COVER.z], dir: [1, 0, 0], logo: white, w: COVER.w, depth: 0.1 },   // capot moteur, côté gauche
        { from: [0, 1.5, -1.25], dir: [0, -1, 0], logo: mark, w: 0.16, up: [0, 0, -1] },   // dessus du nez (droit vu de l'avant)
        { from: [1.5, 0.18, -4.95], dir: [-1, 0, 0], logo: green, w: 0.36 },    // dérive droite de l'aileron arrière
        { from: [-1.5, 0.18, -4.95], dir: [1, 0, 0], logo: green, w: 0.36 }     // dérive gauche
    ];
    const toModel = new THREE.Matrix4().copy(model.matrixWorld).invert();
    for (const sp of spots) {
        const o = P(...sp.from), d = new THREE.Vector3(...sp.dir).transformDirection(model.matrixWorld);
        ray.set(o, d); const hit = ray.intersectObjects(targets, false)[0];
        if (!hit || !hit.face) continue;
        const n = hit.face.normal.clone().transformDirection(hit.object.matrixWorld);
        if (n.dot(d) > 0) n.negate();
        const up = new THREE.Vector3(...(sp.up || [0, 1, 0])).transformDirection(model.matrixWorld);
        const rot = new THREE.Matrix4().lookAt(hit.point, hit.point.clone().sub(n), up);
        const w = sp.w * k, size = new THREE.Vector3(w, w / sp.logo.aspect, (sp.depth || 0.25) * k);
        const euler = new THREE.Euler().setFromRotationMatrix(rot), zone = new THREE.Sphere(hit.point, w * 0.6);
        const mat = new THREE.MeshStandardMaterial({ map: sp.logo.tex, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, roughness: 0.4, metalness: 0.1 });
        // la carrosserie est en plusieurs morceaux : l'autocollant se pose sur chaque morceau qu'il touche (sauf les pneus)
        for (const t of targets) {
            if (t.userData.decal || t.userData.part === 'wheels') continue;
            if (!new THREE.Box3().setFromObject(t).intersectsSphere(zone)) continue;
            const geo = keepFacing(new DecalGeometry(t, hit.point, euler, size), n);
            if (!geo) continue;
            geo.applyMatrix4(toModel);
            const decal = new THREE.Mesh(geo, mat); decal.userData.decal = true; decal.renderOrder = 2;
            model.add(decal);
        }
    }
}

loader.load(CAR_MODEL_URL, (gltf) => {
    const car = gltf.scene;
    const box = new THREE.Box3().setFromObject(car);
    const size = box.getSize(new THREE.Vector3());
    const center = box.getCenter(new THREE.Vector3());

    car.position.x = -center.x;
    car.position.y = -center.y;
    car.position.z += -center.z + 1.4;

    const maxDim = Math.max(size.x, size.y, size.z);
    const scale = 7.5 / maxDim;
    car.scale.set(scale, scale, scale);

    prepareMaterials(car);
    paintLivery(car);
    carGroup.add(car);
    addLogos(car);

    // le sol du garage se pose pile sous les roues
    carGroup.updateMatrixWorld(true);
    const floorY = new THREE.Box3().setFromObject(car).min.y;
    garage.setFloorY(floorY);
    hub.setFloorY(floorY);
    placeAvatar(floorY);
    garage.shadow.position.y = floorY - carGroup.position.y + 0.02;
    carGroup.add(garage.shadow);
    const carHit = new THREE.Mesh(new THREE.BoxGeometry(3.8, 2.6, 10.8), new THREE.MeshBasicMaterial({ visible: false }));
    carHit.position.set(0, 0, 1.4); carGroup.add(carHit); carHitMesh = carHit;

    pointsData.forEach((p, i) => {
        const anchor = new THREE.Object3D();
        anchor.position.copy(p.position);
        carGroup.add(anchor);
        pointObjects.push({ ...p, anchor: anchor, lineEl: document.querySelector(`#line-${i}`) });
    });
});

let engineModel = null;
loader.load(ENGINE_MODEL_URL, (gltf) => {
    engineModel = gltf.scene;

    // 1. Calcul de la taille réelle du moteur importé
    const engineBox = new THREE.Box3().setFromObject(engineModel);
    const engineSize = engineBox.getSize(new THREE.Vector3());
    const maxDim = Math.max(engineSize.x, engineSize.y, engineSize.z);

    // 2. Réduction automatique (taille max = 1 pour rentrer dans la F1)
    const scale = 1 / maxDim;
    engineModel.scale.set(scale, scale, scale);

    // 3. Placement
    engineModel.position.set(-0.19, 0, -1.2);

    // Si un matériau n'a pas de lumière interne, on lui en crée une éteinte (noire)
    engineModel.traverse((child) => {
        if (child.isMesh && !child.material.emissive) {
            child.material.emissive = new THREE.Color(0x000000);
        }
    });
    prepareMaterials(engineModel);

    engineModel.visible = false;   // 262 000 triangles cachés dans la voiture : on ne les dessine que pour la vue rayons X
    carGroup.add(engineModel);
});

window.addEventListener('resize', () => {
    sizes.width = window.innerWidth;
    sizes.height = window.innerHeight;
    camera.aspect = sizes.width / sizes.height;
    fitFieldOfView();
    renderer.setSize(sizes.width, sizes.height);
    globe.resize(sizes.width, sizes.height);
    fitHub();
    if (hubMode && !gsap.isTweening(camera.position)) { camera.position.set(HUB_CAM.x, HUB_CAM.y, HUB_CAM.z); cameraLookAtTarget.set(HUB_LOOK.x, HUB_LOOK.y, HUB_LOOK.z); }
});

let isAutoRotating = true;
const cameraLookAtTarget = new THREE.Vector3(0, -3, 0);
let isCockpitView = false;
let uiVisible = true; // Affichage des boîtes et des lignes

// Tourne la voiture vers un angle donné par le chemin le plus court.
// (La rotation automatique fait grandir l'angle sans fin : sans ça, la voiture pouvait faire 10 tours sur elle-même.)
function rotateCarTo(angle, duration = 1.5) {
    gsap.killTweensOf(carGroup.rotation);
    const TWO_PI = Math.PI * 2;
    const current = carGroup.rotation.y;
    let delta = (angle - current) % TWO_PI;
    if (delta > Math.PI) delta -= TWO_PI;
    if (delta < -Math.PI) delta += TWO_PI;
    gsap.to(carGroup.rotation, { y: current + delta, duration: duration, ease: "power2.inOut" });
}

function moveCamera(camPos, lookPos, ease = "power2.inOut") {
    gsap.to(camera.position, { x: camPos.x, y: camPos.y, z: camPos.z, duration: 1.5, ease });
    gsap.to(cameraLookAtTarget, { x: lookPos.x, y: lookPos.y, z: lookPos.z, duration: 1.5, ease });
}

// Remet toute la voiture dans son état normal (opacité, couleurs). keepXRay = on laisse la transparence en place.
let engineHideCall = null;
const pulsing = [];   // matériaux en surbrillance (ils pulsent dans tick)
const PANEL_PART = { 1: 'front-wing', 2: 'wheels', 3: 'rear-wing' };   // boîte -> pièce entière à allumer
function resetCarMaterials(keepXRay = false) {
    pulsing.length = 0;
    if (!keepXRay) { if (engineHideCall) engineHideCall.kill(); engineHideCall = gsap.delayedCall(0.7, () => { if (engineModel) engineModel.visible = false; }); }
    carGroup.traverse((child) => {
        if (!child.isMesh || !child.material) return;
        const materials = Array.isArray(child.material) ? child.material : [child.material];

        materials.forEach(mat => {
            if (mat.userData.origTransparent === undefined) {
                mat.userData.origTransparent = mat.transparent;
                mat.userData.origDepthWrite = mat.depthWrite;
            }
            gsap.to(mat, {
                opacity: 1,
                duration: 0.5,
                onComplete: () => {
                    if (!keepXRay) {
                        mat.transparent = mat.userData.origTransparent;
                        mat.depthWrite = mat.userData.origDepthWrite;
                    }
                }
            });

            if (mat.userData.origColor) { const o = mat.userData.origColor; gsap.to(mat.color, { r: o.r, g: o.g, b: o.b, duration: 0.5, overwrite: 'auto' }); }
            if (child.userData.originalEmissive && mat.emissive) {
                gsap.to(mat.emissive, {
                    r: child.userData.originalEmissive.r,
                    g: child.userData.originalEmissive.g,
                    b: child.userData.originalEmissive.b,
                    duration: 0.5,
                    onComplete: () => { mat.emissiveIntensity = child.userData.originalEmissiveIntensity ?? 1; }
                });
            }
        });
    });
}

const modalContainer = document.getElementById('modal-container');
const modalContent = document.getElementById('modal-content');

// --- FICHES DU GLOBE ---
function openPlaceCard(place) {
    modalContent.innerHTML = placeCardHTML(place);
    modalContainer.classList.add('open');
    modalContainer.scrollTop = 0;
    globe.setModalOpen(true);
}
function closeGlobeCard() {
    modalContainer.classList.remove('open');
    globe.setModalOpen(false);
}
// Bouton "See it on the globe" dans la fiche International
modalContent.addEventListener('click', (e) => {
    const go = e.target.closest('[data-goto]');
    if (!go) return;
    e.preventDefault();
    modalContainer.classList.remove('open');
    document.querySelectorAll('.panel').forEach(p => p.classList.remove('active'));
    resetCarMaterials();
    document.querySelector(`.cam-btn[data-target="${go.dataset.goto}"]`).click();
});

// --- HUB : le garage avec trois objets cliquables (voiture, globe, Tanguy) ---
const HUB_CAR = { x: 0, z: -1.2, s: 0.72, yaw: 0.55 };
// Caméra un peu en hauteur : les objets se dessinent plus bas que le panneau mural et ne le cachent plus
const HUB_CAM = { x: 0, y: -0.6, z: 9.6 }, HUB_LOOK = { x: 0, y: -2.0, z: 0 };
const HUB_VIEW = {   // ordinateur / téléphone en portrait (plus près, anneau plus serré : les objets remplissent l'écran)
    desk: { cam: { x: 0, y: -0.6, z: 9.6 }, look: { x: 0, y: -2.0, z: 0 }, rx: 5.6 },
    phone: { cam: { x: 0, y: -0.7, z: 9.2 }, look: { x: 0, y: -2.1, z: -2 }, rx: 3.3 }
};
// Menu tournant : les 3 parties (globe, voiture, Tanguy) tournent sur un anneau. Celle de devant est cliquable.
const HUB_ORDER = ['globe', 'car', 'me'];
const HUB_NAME = { globe: tr('The Globe', 'Le globe'), car: tr('The Car', 'La voiture'), me: 'Tanguy' };
let hubIdx = 1;
const hubState = { phase: 1, away: 0, carFull: 0 };   // phase = position sur l'anneau · away = les deux autres glissent hors champ · carFull = la voiture vient au centre
const RING = { z0: -3.7, rx: 5.6, rz: 2.5 };
function fitHub() {
    const v = sizes.width / sizes.height < 0.9 ? HUB_VIEW.phone : HUB_VIEW.desk;
    Object.assign(HUB_CAM, v.cam); Object.assign(HUB_LOOK, v.look); RING.rx = v.rx;
}
fitHub();
const _d = (i, phase) => ((i - phase + 1.5) % 3 + 3) % 3 - 1.5;   // écart signé de l'objet i à l'objet de devant, entre -1.5 et 1.5
function applyCarousel() {
    const st = hubState;
    for (let i = 0; i < 3; i++) {
        const th = (i - st.phase) * Math.PI * 2 / 3, sn = Math.sin(th), cs = Math.cos(th);
        const d = _d(i, st.phase), depth = 0.8 + 0.32 * Math.max(0, Math.min(1, (cs + 0.5) / 1.5));
        const x = RING.rx * sn + Math.sign(d) * Math.min(1, Math.abs(d)) * st.away * 16, z = RING.z0 + RING.rz * cs;
        const id = HUB_ORDER[i];
        if (id === 'car') {
            const s = HUB_CAR.s * depth, y = -3 - 0.95 * (1 - s), f = st.carFull;
            carGroup.position.set(x + (HUB_CAR.x - x) * f, y + (-3 - y) * f, z + (HUB_CAR.z - z) * f);
            carGroup.scale.setScalar(s + (1 - s) * f);
        } else {
            const root = id === 'globe' ? hub.globeRoot : hub.meRoot;
            root.position.set(x, 0, z); root.scale.setScalar(depth / 1.12);   // devant = taille normale (le zoom du globe en dépend)
        }
    }
}
let hubMode = true;
let hubYaw = HUB_CAR.yaw;
const hubLabels = Array.from(document.querySelectorAll('.hub-label'));
const hubBack = document.getElementById('hub-back');
function carPose(toHub, instant = false) {
    gsap.killTweensOf(hubState, 'carFull');
    if (instant) { hubState.carFull = toHub ? 0 : 1; return; }
    gsap.to(hubState, { carFull: toHub ? 0 : 1, duration: 1.3, ease: 'power2.inOut' });
}
function slideOthers(out, instant = false) {
    gsap.killTweensOf(hubState, 'away');
    if (instant) { hubState.away = out ? 1 : 0; return; }
    gsap.to(hubState, { away: out ? 1 : 0, duration: 0.9, ease: out ? 'power2.in' : 'power2.out' });
}
// La voiture reste à sa place dans le garage : c'est la caméra qui vient à elle.
// Toutes les positions de caméra "voiture" sont écrites pour une voiture au centre : on les décale ici.
const CAR_OFF = { x: HUB_CAR.x, z: HUB_CAR.z };
const offP = (p) => ({ x: p.x + CAR_OFF.x, y: p.y, z: p.z + CAR_OFF.z });
function moveCar(camPos, lookPos) { moveCamera(offP(camPos), offP(lookPos)); }
function showHubObjects(v, delay = 0) {
    if (v) { hub.setVisible(true); return; }
    gsap.delayedCall(delay, () => { if (!hubMode) hub.setVisible(false); });
}
function goHub(instant = false) {
    hubMode = true;
    document.body.classList.add('hub');
    isAutoRotating = true; isCockpitView = false; uiVisible = false;
    cockpitScreens.hide(); resetScreenFocus();
    if (screenKey) closeScreen(false);
    if (meMode) { meMode = false; mePanel.classList.remove('visible'); setTimeout(() => { if (!meMode) mePanel.classList.add('hidden'); }, 600); }
    modalContainer.classList.remove('open');
    document.querySelectorAll('.panel').forEach(p => { p.classList.remove('active'); p.style.pointerEvents = 'none'; });
    gsap.to('.panel', { opacity: 0, duration: instant ? 0 : 0.4 });
    
    garage.setScreen(null);
    resetCarMaterials();
    carGroup.visible = true; garage.setVisible(true); showHubObjects(true);
    carPose(true, instant); slideOthers(false, instant);
    if (instant) {
        camera.position.set(HUB_CAM.x, HUB_CAM.y, HUB_CAM.z); cameraLookAtTarget.set(HUB_LOOK.x, HUB_LOOK.y, HUB_LOOK.z);
    } else {
        gsap.killTweensOf(camera.position); gsap.killTweensOf(cameraLookAtTarget);
        moveCamera(HUB_CAM, HUB_LOOK);
    }
}
// La voiture glisse au centre (les autres objets s'effacent) : on est "dans la voiture"
function centerCar() {
    if (!hubMode) return;
    hubMode = false;
    document.body.classList.remove('hub');
    garage.setScreenPose(null);
    carPose(false); slideOthers(true);
    showHubObjects(false, 1.0);
}
function enterCar() {
    if (hubMode) sfx.play('moteur');
    centerCar();
    isAutoRotating = true; isCockpitView = false; uiVisible = true;
    gsap.to('.panel', { opacity: 1, duration: 0.6, delay: 0.9 });
    document.querySelectorAll('.panel').forEach(p => p.style.pointerEvents = 'auto');
    moveCar({ x: 6, y: -1, z: 7 }, { x: 0, y: -3, z: 0 });
}
function hubPick(e) {
    pointerRay(e);
    const targets = [hub.pick.globe, hub.pick.me]; if (carHitMesh) targets.push(carHitMesh);
    const hit = raycaster.intersectObjects(targets, false)[0];
    if (!hit) return null;
    return hit.object === hub.pick.globe ? 'globe' : hit.object === hub.pick.me ? 'me' : 'car';
}
function hubGo(which) {
    if (!hubMode) return;
    if (which !== HUB_ORDER[hubIdx]) { hubFocus(HUB_ORDER.indexOf(which)); return; }   // une partie à l'arrière : on la fait d'abord tourner devant
    if (which === 'car') enterCar();
    else if (which === 'globe') document.querySelector('.cam-btn[data-target="front"]').click();
    else if (which === 'me') enterMe();
}
hubLabels.forEach((b) => b.addEventListener('click', () => hubGo(b.dataset.hub)));
const hubPrev = document.getElementById('hub-prev'), hubNext = document.getElementById('hub-next');
function hubFocus(i) {
    if (!hubMode) return;
    const target = ((i % 3) + 3) % 3, cur = Math.round(hubState.phase);
    const delta = ((target - (((cur % 3) + 3) % 3) + 4) % 3) - 1;   // -1, 0 ou +1 : le chemin le plus court
    hubIdx = target;
    gsap.killTweensOf(hubState, 'phase');
    hubState.goal = cur + delta;   // l'étiquette n'apparaît qu'une fois arrivé (sinon elle clignote au départ)
    gsap.to(hubState, { phase: cur + delta, duration: 1.7, ease: 'power2.inOut' });
    if (delta) sfx.play('whoosh');
    hubPrev.querySelector('small').textContent = HUB_NAME[HUB_ORDER[(hubIdx + 2) % 3]];
    hubNext.querySelector('small').textContent = HUB_NAME[HUB_ORDER[(hubIdx + 1) % 3]];
}
hubPrev.addEventListener('click', () => hubFocus(hubIdx - 1));
hubNext.addEventListener('click', () => hubFocus(hubIdx + 1));
hubPrev.querySelector('small').textContent = HUB_NAME.globe; hubNext.querySelector('small').textContent = HUB_NAME.me;
window.addEventListener('keydown', (e) => {
    if (!hubMode || meMode || globe.isActive() || modalContainer.classList.contains('open')) return;
    if (e.key === 'ArrowLeft') hubFocus(hubIdx - 1); else if (e.key === 'ArrowRight') hubFocus(hubIdx + 1);
});
hubBack.addEventListener('click', () => {
    if (screenKey) { modalContainer.classList.remove('open'); closeScreen(true); return; }   // une boîte est ouverte : on revient seulement à la voiture
    document.querySelector('.cam-btn[data-target="auto"]').click();
});

// --- ZOOM SUR LE GLOBE (sans quitter le garage) ---
const RIG_K = 1 / GLOBE_R;
const _gc = new THREE.Vector3();
function rigTo(on, duration = 1.5, ease = 'power2.inOut') {
    hub.ballCenter(_gc);
    const to = on ? { x: -RIG_K * _gc.x, y: -RIG_K * _gc.y, z: -RIG_K * _gc.z, s: RIG_K } : { x: 0, y: 0, z: 0, s: 1 };
    gsap.killTweensOf(rig.position); gsap.killTweensOf(rig.scale);
    gsap.to(rig.position, { x: to.x, y: to.y, z: to.z, duration, ease });
    gsap.to(rig.scale, { x: to.s, y: to.s, z: to.s, duration, ease });
}
function zoomToGlobe() {
    if (hubIdx !== 0) { hubFocus(0); gsap.delayedCall(1.8, zoomToGlobe); return; }   // le globe vient d'abord devant
    sfx.play('globe');
    slideOthers(true);
    hubMode = false; document.body.classList.remove('hub');
    isAutoRotating = false; isCockpitView = false; uiVisible = false;
    gsap.to('.panel', { opacity: 0, duration: 0.4 });
    document.querySelectorAll('.panel').forEach(p => p.style.pointerEvents = 'none');
    gsap.killTweensOf(camera.position); gsap.killTweensOf(cameraLookAtTarget);
    // un seul mouvement : la caméra accélère vers le globe (sans freiner), puis le grand globe prend le relais et finit le zoom
    rigTo(true, 1.5, 'sine.in');
    garage.setScreen({ layout: 'blank' });   // derrière le globe, pas de texte coupé
    moveCamera({ x: 0, y: 0, z: globe.startDistance() }, { x: 0, y: 0, z: 0 }, 'sine.in');
    gsap.killTweensOf(hub.orbit.material); gsap.to(hub.orbit.material, { opacity: 0, duration: 1.2 });   // l'anneau du petit globe s'efface
    gsap.delayedCall(1.5, () => {
        hub.ball.updateMatrixWorld(true);
        const q = hub.ball.children[0].getWorldQuaternion(new THREE.Quaternion());
        hub.setGlobeVisible(false); globe.show(true, q);
    });
}
// quitte le globe : il redevient le mini-globe du garage
function leaveGlobe() {
    // le petit globe reprend l'orientation du grand (aucun saut), puis se redresse doucement
    const view = globe.view();
    hub.ball.rotation.set(view.pitch, view.yaw + Math.PI * 0.05, 0);   // 0,05π = -π/2 (UV) + 0,55π (rotation de la sphère du garage)
    gsap.killTweensOf(hub.ball.rotation, 'x'); gsap.to(hub.ball.rotation, { x: 0, duration: 1.5, ease: 'power2.inOut' });
    gsap.killTweensOf(hub.orbit.material); gsap.to(hub.orbit.material, { opacity: 0.5, duration: 1, delay: 0.6 });
    globe.hide(); closeGlobeCard();
    hub.setGlobeVisible(true);
    garage.setScreen(null);
    rigTo(false, 1.5); slideOthers(false);
}
// --- NAVIGATION (menu du haut) ---

document.querySelectorAll('.cam-btn:not(.q-btn)').forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.preventDefault();
        const target = e.currentTarget.getAttribute('data-target');
        cockpitScreens.hide();
        resetScreenFocus();
        if (meMode) exitMe();
        if (screenKey) closeScreen(false);

        // Home : retour au garage (hub)
        if (target === 'auto') {
            if (globe.isActive()) leaveGlobe();
            goHub(false);
            return;
        }

        // Onglet Experience : on remplace la voiture par le globe
        if (target === 'front') {
            if (globe.isActive()) { globe.back(); closeGlobeCard(); return; }
            closeGlobeCard();
            if (modalContainer.classList.contains('open')) {
                modalContainer.classList.remove('open');
                document.querySelectorAll('.panel').forEach(p => p.classList.remove('active'));
                resetCarMaterials();
            }
            if (hubMode) zoomToGlobe();
            else { goHub(false); gsap.delayedCall(1.4, zoomToGlobe); }
            return;
        }
        // Si on quitte le globe, on ramène la voiture
        if (globe.isActive()) {
            leaveGlobe();
            hubMode = true; document.body.classList.add('hub');
        }

        // Si une fiche était ouverte, on la ferme et on éteint les pièces en surbrillance
        if (modalContainer.classList.contains('open')) {
            modalContainer.classList.remove('open');
            document.querySelectorAll('.panel').forEach(p => p.classList.remove('active'));
            resetCarMaterials();
        }

        centerCar();
        isAutoRotating = false;

        // Cacher les boîtes en vue cockpit
        uiVisible = (target !== 'cockpit');
        isCockpitView = (target === 'cockpit');
        gsap.to('.panel', { opacity: uiVisible ? 1 : 0, duration: 0.5 });
        document.querySelectorAll('.panel').forEach(p => p.style.pointerEvents = uiVisible ? 'auto' : 'none');

        let camPos = { x: 6, y: -1, z: 7 };
        let lookPos = { x: 0, y: -3, z: 0 };

        if (target === 'front') {
            rotateCarTo(0);
            camPos = { x: 0, y: -2, z: 8 };
        } else if (target === 'engine') {
            rotateCarTo(0);
            camPos = { x: 0, y: 1, z: -6 };
        } else if (target === 'cockpit') {
            rotateCarTo(Math.PI);
            setTimeout(() => { if (isCockpitView) cockpitScreens.show(); }, 1200);
            moveToCockpit();
            return;
        }

        moveCar(camPos, lookPos);
    });
});


// --- GRAND ÉCRAN DU GARAGE : affiche la version courte de la fiche ---
const screenHud = document.getElementById('screen-hud');
const shLink = document.getElementById('sh-link');
const panelKeys = Array.from(document.querySelectorAll('.panel')).map(p => p.getAttribute('data-modal'));
let screenKey = null;
function screenCam() {
    const c = garage.screenCenter;
    const mobile = sizes.width < 700;
    const d = mobile ? 7 : 8.5;
    return { cam: { x: c.x + 0.35, y: -3.95 + 3.4, z: c.z + d }, look: { x: c.x, y: -3.95 + 4.6, z: c.z } };
}
// La pièce se place en bas à gauche de l'image ; le grand écran du fond s'accroche à droite, derrière elle.
const _vc = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
// L'écran du fond est fixe. On oriente seulement la caméra : la pièce se place en bas à gauche, l'écran reste visible au-dessus.
function layoutScreenView(cam, look, shiftX = 0.36) {
    const aspect = sizes.width / sizes.height, mobile = sizes.width < 700;
    const pos = new THREE.Vector3(cam.x, cam.y, cam.z), tgt = new THREE.Vector3(look.x, look.y, look.z);
    const fwd = new THREE.Vector3().subVectors(tgt, pos); const dP = fwd.length(); fwd.normalize();
    const right = new THREE.Vector3().crossVectors(fwd, new THREE.Vector3(0, 1, 0)).normalize();
    const up = new THREE.Vector3().crossVectors(right, fwd).normalize();
    const halfH = dP * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)), halfW = halfH * aspect;
    const newLook = tgt.clone().addScaledVector(right, mobile ? 0 : shiftX * halfW).addScaledVector(up, mobile ? 0.5 * halfH : 0.3 * halfH);
    return { look: newLook };
}
function showOnScreen(key, index) {
    if (!screenData[key]) return;
    screenKey = key;
    const d = screenData[key];
    garage.setScreen(d);
    document.querySelectorAll('.panel').forEach((p, i) => p.classList.toggle('active', i === index));
    uiVisible = false;
    gsap.to('.panel', { opacity: 0, duration: 0.4 });
    document.querySelectorAll('.panel').forEach(p => p.style.pointerEvents = 'none');
    if (d.link) { shLink.textContent = d.link.label; shLink.href = d.link.href; shLink.classList.remove('hidden'); }
    else if (d.goto) { shLink.textContent = tr('See it on the globe →', 'Voir sur le globe →'); shLink.href = '#'; shLink.dataset.goto = d.goto; shLink.classList.remove('hidden'); }
    else shLink.classList.add('hidden');
    if (!d.goto) delete shLink.dataset.goto;
    screenHud.classList.remove('hidden');
    requestAnimationFrame(() => screenHud.classList.add('visible'));
}
function closeScreen(moveCam = true) {
    if (!screenKey) return;
    screenKey = null;
    garage.setScreen(null);
    garage.setScreenPose(null);
    screenHud.classList.remove('visible');
    setTimeout(() => { if (!screenKey) screenHud.classList.add('hidden'); }, 500);
    document.querySelectorAll('.panel').forEach(p => p.classList.remove('active'));
    resetCarMaterials();
    if (moveCam) {
        isAutoRotating = true; uiVisible = true;
        gsap.to('.panel', { opacity: 1, duration: 0.6, delay: 0.5 });
        document.querySelectorAll('.panel').forEach(p => p.style.pointerEvents = 'auto');
        moveCar({ x: 6, y: -1, z: 7 }, { x: 0, y: -3, z: 0 });
    }
}
function stepScreen(dir) {
    const i = (panelKeys.indexOf(screenKey) + dir + panelKeys.length) % panelKeys.length;
    document.querySelectorAll('.panel')[i].click();
}
document.getElementById('sh-prev').addEventListener('click', () => stepScreen(-1));
document.getElementById('sh-next').addEventListener('click', () => stepScreen(1));
document.getElementById('sh-close').addEventListener('click', () => closeScreen(true));
document.getElementById('sh-more').addEventListener('click', () => {
    modalContent.innerHTML = panelsData[screenKey];
    modalContainer.classList.add('open'); modalContainer.scrollTop = 0;
});
shLink.addEventListener('click', (e) => {
    if (!shLink.dataset.goto) return;
    e.preventDefault();
    const g = shLink.dataset.goto; closeScreen(false);
    document.querySelector(`.cam-btn[data-target="${g}"]`).click();
});

// --- CLIC SUR UNE BOÎTE : fiche détaillée + surbrillance de la pièce ---
document.querySelectorAll('.panel').forEach((panel, index) => {
    panel.addEventListener('click', () => {
        const templateId = panel.getAttribute('data-modal');
        showOnScreen(templateId, index);
        cockpitScreens.hide();
        resetScreenFocus();
        isCockpitView = false;

        // 1. Arrêt et réalignement de la voiture
        isAutoRotating = false;
        rotateCarTo(0);

        if (pointObjects.length === 0) return;
        try {
            const isXRay = (panel.id === 'panel-0');

            // 2. On remet toute la voiture à l'état normal
            resetCarMaterials(isXRay);
            if (isXRay && engineModel) { if (engineHideCall) engineHideCall.kill(); engineModel.visible = true; }

            // 3. Effet Rayon X pour le Panel 0 : tout devient transparent sauf le moteur
            if (isXRay && engineModel) {
                const engineMeshes = new Set();
                engineModel.traverse((c) => { if (c.isMesh) engineMeshes.add(c); });

                carGroup.traverse((child) => {
                    if (child.isMesh && !engineMeshes.has(child)) {
                        const materials = Array.isArray(child.material) ? child.material : [child.material];
                        materials.forEach(mat => {
                            mat.transparent = true;
                            mat.depthWrite = false;
                            gsap.to(mat, { opacity: 0.15, duration: 1.5, overwrite: 'auto' });
                        });
                    }
                });
            }

            // 4. On cherche toutes les pièces dans un rayon autour du point
            const targetWorld = new THREE.Vector3();
            pointObjects[index].anchor.getWorldPosition(targetWorld);
            const radius = pointObjects[index].radius;
            const meshesToHighlight = [];

            carGroup.traverse((child) => {
                if (child.isMesh && !child.userData.decal && child.geometry && child.material && child.material.emissive) {
                    if (child.userData.part && child.userData.part === PANEL_PART[index]) { meshesToHighlight.push(child); return; }   // toute la pièce
                    if (!child.geometry.boundingBox) child.geometry.computeBoundingBox();
                    const center = new THREE.Vector3();
                    child.geometry.boundingBox.getCenter(center);
                    child.localToWorld(center);
                    if (center.distanceTo(targetWorld) <= radius) meshesToHighlight.push(child);
                }
            });

            if (isXRay && engineModel) {
                engineModel.traverse((child) => {
                    if (child.isMesh && child.material) meshesToHighlight.push(child);
                });
            }

            // 5. On colore toutes les pièces trouvées
            // la pièce est repeinte en jaune chrono et pulse doucement (voir tick) : bien visible, même sur l'aileron clair
            const glowColor = new THREE.Color(0xf2c14e);
            meshesToHighlight.forEach((mesh) => {
                const mat = mesh.material;
                if (!isXRay) { if (!mat.userData.origColor) mat.userData.origColor = mat.color.clone(); gsap.to(mat.color, { r: glowColor.r, g: glowColor.g, b: glowColor.b, duration: 0.8, overwrite: 'auto' }); }
                gsap.to(mat.emissive, { r: glowColor.r, g: glowColor.g, b: glowColor.b, duration: 0.8, overwrite: 'auto' });
                pulsing.push(mat);
            });
        } catch (error) {
            console.warn("Erreur silencieuse de surbrillance 3D :", error);
        }

        // --- RÉGLAGES DES CAMÉRAS (C'EST ICI POUR LE ZOOM) ---
        let targetCamPos = { x: 4, y: -1, z: 6 };
        let targetLookPos = { x: -2, y: -3, z: 0 };

        if (panel.id === 'panel-0') {
            // App Conception (Capot Moteur)
            targetCamPos = { x: 2.4, y: -2.2, z: 4.2 };
            targetLookPos = { x: 0.3, y: -2.9, z: -1.5 };
        } else if (panel.id === 'panel-1') {
            // Canada (Aileron Avant)
            targetCamPos = { x: 2.0, y: -2.3, z: 6.5 };
            targetLookPos = { x: 0.5, y: -3.0, z: 3.2 };
        } else if (panel.id === 'panel-2') {
            // Order Tracker (Roue Avant Droite)
            targetCamPos = { x: 4.6, y: -2.3, z: 5.8 };
            targetLookPos = { x: 1.3, y: -2.9, z: 1.6 };
        } else if (panel.id === 'panel-3') {
            // Class Leader (Aileron Arrière)
            targetCamPos = { x: 3.4, y: -2.0, z: 1.6 };
            targetLookPos = { x: 0.5, y: -2.5, z: -3.7 };
        }

        // la caméra zoome sur la pièce ; le grand écran du fond se place derrière elle
        targetCamPos = offP(targetCamPos); targetLookPos = offP(targetLookPos);
        const lay = layoutScreenView(targetCamPos, targetLookPos, panel.id === 'panel-0' ? 0.12 : 0.36);
        moveCamera(targetCamPos, { x: lay.look.x, y: lay.look.y, z: lay.look.z });
    });
});

document.getElementById('close-modal').addEventListener('click', () => {
    if (globe.isActive()) { closeGlobeCard(); return; }
    if (screenKey) { modalContainer.classList.remove('open'); return; }
    modalContainer.classList.remove('open');
    document.querySelectorAll('.panel').forEach(p => p.classList.remove('active'));
    isAutoRotating = true;
    resetCarMaterials();
    moveCar({ x: 6, y: -1, z: 7 }, { x: 0, y: -3, z: 0 });
});

// --- ÉCRANS DU COCKPIT : clic = on plonge dans l'écran, la page s'affiche en plein écran ---
const COCKPIT_CAM = { x: 0, y: -2.6, z: 0.5 };
const COCKPIT_LOOK = { x: 0, y: -2.6, z: -10 };
// Vue cockpit : on cadre les deux écrans en grand (au lieu de rester assis à la place du pilote, où ils étaient minuscules).
// Calculé avec la voiture déjà tournée (rotation finale = PI), en laissant de la place en bas pour le bandeau contact.
function cockpitPose() {
    // position finale de la voiture en vue cockpit (centrée, taille réelle, tournée) : elle y glisse pendant le trajet
    const rot = carGroup.rotation.y, pos = carGroup.position.clone(), sc = carGroup.scale.x;
    carGroup.rotation.y = Math.PI; carGroup.position.set(HUB_CAR.x, -3, HUB_CAR.z); carGroup.scale.setScalar(1); carGroup.updateMatrixWorld(true);
    const pts = [];   // tous les points des deux écrans, à leur place finale
    cockpitScreens.screens.forEach((s) => { const p = s.plane.geometry.attributes.position; for (let i = 0; i < p.count; i++) pts.push(new THREE.Vector3().fromBufferAttribute(p, i).applyMatrix4(s.plane.matrixWorld)); });
    carGroup.rotation.y = rot; carGroup.position.copy(pos); carGroup.scale.setScalar(sc); carGroup.updateMatrixWorld(true);
    const eye = offP(COCKPIT_CAM);                       // on reste à la place du pilote : rien ne cache les écrans
    const cam = new THREE.Vector3(eye.x, eye.y, eye.z);
    const look = pts.reduce((m, p) => m.add(p), new THREE.Vector3()).divideScalar(pts.length);
    // on mesure où tombent les écrans dans l'image, puis on corrige la visée et le zoom (3 passes) :
    // centrés à l'horizontale, un peu au-dessus du milieu (le bandeau contact est en bas), avec une marge
    const AIM_Y = 0.08, FILL_X = 0.86, FILL_Y = 0.6;
    const tmp = new THREE.PerspectiveCamera(BASE.fov, camera.aspect, 0.01, 100), v = new THREE.Vector3();
    for (let k = 0; k < 3; k++) {
        tmp.position.copy(cam); tmp.lookAt(look); tmp.updateMatrixWorld(true); tmp.updateProjectionMatrix();
        let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
        for (const p of pts) { v.copy(p).project(tmp); x0 = Math.min(x0, v.x); x1 = Math.max(x1, v.x); y0 = Math.min(y0, v.y); y1 = Math.max(y1, v.y); }
        const tanV = Math.tan(THREE.MathUtils.degToRad(tmp.fov / 2)), tanH = tanV * tmp.aspect, d = cam.distanceTo(look);
        const right = new THREE.Vector3().setFromMatrixColumn(tmp.matrixWorld, 0), up = new THREE.Vector3().setFromMatrixColumn(tmp.matrixWorld, 1);
        look.addScaledVector(right, (x0 + x1) / 2 * tanH * d).addScaledVector(up, ((y0 + y1) / 2 - AIM_Y) * tanV * d);
        const zoom = Math.max((x1 - x0) / 2 / FILL_X, (y1 - y0) / 2 / FILL_Y);
        tmp.fov = Math.min(BASE.fov, THREE.MathUtils.radToDeg(2 * Math.atan(tanV * zoom)));
    }
    return { cam, look, fov: tmp.fov };
}
let cockpitFov = null;   // zoom du cockpit (null = champ de vision normal)
function moveToCockpit() { const p = cockpitPose(); cockpitFov = p.fov; moveCamera(p.cam, p.look); }
const screenNav = document.getElementById('screen-nav');
const screenNavLabel = document.getElementById('sn-label');
let focusedScreen = null;
// Sort du mode "dans l'écran" sans bouger la caméra (utilisé par le menu et les fiches)
function resetScreenFocus() {
    focusedScreen = null;
    screenNav.classList.add('hidden');
    cockpitScreens.setFocused(null);
}
function focusScreen(screen) {
    focusedScreen = screen;
    cockpitScreens.setFocused(screen);
    const f = camera.fov; camera.fov = BASE.fov; const pose = cockpitScreens.focusPose(screen, camera); camera.fov = f;
    gsap.killTweensOf(camera.position); gsap.killTweensOf(cameraLookAtTarget);
    gsap.to(camera.position, { x: pose.position.x, y: pose.position.y, z: pose.position.z, duration: 1.2, ease: "power2.inOut" });
    gsap.to(cameraLookAtTarget, { x: pose.target.x, y: pose.target.y, z: pose.target.z, duration: 1.2, ease: "power2.inOut" });
    screenNavLabel.textContent = screen.title.replace(' // ', ' · ');
    screenNav.classList.remove('hidden');
}
function unfocusScreen() {
    if (!focusedScreen) return;
    resetScreenFocus();
    moveToCockpit();
}
// les flèches passent d'un écran à l'autre
function changePage() {
    if (!focusedScreen) return;
    const list = cockpitScreens.screens, i = list.indexOf(focusedScreen);
    focusScreen(list[(i + 1) % list.length]);
}

const raycaster = new THREE.Raycaster();
const pointer = new THREE.Vector2();
function pointerRay(e) {
    pointer.set((e.clientX / sizes.width) * 2 - 1, -(e.clientY / sizes.height) * 2 + 1);
    raycaster.setFromCamera(pointer, camera);
}
canvas.addEventListener('click', (e) => {
    if (!cockpitScreens.isActive() || focusedScreen) return;
    pointerRay(e);
    const screen = cockpitScreens.pick(raycaster);
    if (screen) focusScreen(screen);
});
window.addEventListener('pointermove', (e) => {
    if (!cockpitScreens.isActive() || focusedScreen) { canvas.style.cursor = ''; return; }
    pointerRay(e);
    canvas.style.cursor = cockpitScreens.pick(raycaster) ? 'pointer' : '';
});
document.getElementById('sn-prev').addEventListener('click', () => changePage());
document.getElementById('sn-next').addEventListener('click', () => changePage());
document.getElementById('sn-close').addEventListener('click', unfocusScreen);
window.addEventListener('keydown', (e) => {
    if (!focusedScreen) return;
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') changePage();
    else if (e.key === 'Escape') unfocusScreen();
});

// --- AVATAR : clic = zoom sur lui, la voiture disparaît, ses infos s'affichent ---
const mePanel = document.getElementById('me-panel');
const meHint = document.getElementById('me-hint');
const SHOW_AVATAR = false;   // passe à true quand le modèle 3D de Tanguy sera prêt
if (!SHOW_AVATAR) avatar.group.visible = false;
document.getElementById('me-content').innerHTML = meCard;
let meMode = false;
const avatarHead = new THREE.Vector3();
function avatarCamera() {
    const base = avatar.group.position;
    const f = new THREE.Vector3(Math.sin(avatar.group.rotation.y), 0, Math.cos(avatar.group.rotation.y));   // là où il regarde
    const right = new THREE.Vector3(f.z, 0, -f.x);                                                           // droite de l'écran vue de face
    const mobile = sizes.width < 700;
    const cam = base.clone().addScaledVector(f, mobile ? 4.4 : 3.5); cam.y = base.y + 2.1;
    const look = base.clone().addScaledVector(right, mobile ? 0 : 1.05); look.y = base.y + (mobile ? 1.75 : 1.95);
    return { cam, look };
}
// Clic sur l'hologramme : la caméra s'approche, l'hologramme passe à gauche, le panneau s'ouvre à droite.
const ME_CAM = { x: 0.3, y: -1.0, z: 8.4 }, ME_LOOK = { x: 2.4, y: -1.2, z: -1.2 };   // l'avatar est devant : il se met à gauche de l'écran, le panneau à droite
function enterMe() {
    if (meMode) return;
    meMode = true;
    sfx.play('tanguy');
    isCockpitView = false; isAutoRotating = false;
    cockpitScreens.hide(); resetScreenFocus();
    const mobile = sizes.width < 700;
    slideOthers(true);
    garage.setScreen({ layout: 'me' });   // le panneau mural laisse la place à l'avatar
    moveCamera(mobile ? { x: 0, y: -1.2, z: 8.5 } : ME_CAM, mobile ? { x: 0, y: -0.6, z: -1.2 } : ME_LOOK);
    gsap.delayedCall(0.9, () => { if (meMode) { mePanel.classList.remove('hidden'); requestAnimationFrame(() => mePanel.classList.add('visible')); } });
}
function exitMe() {
    if (!meMode) return;
    meMode = false;
    mePanel.classList.remove('visible');
    setTimeout(() => { if (!meMode) mePanel.classList.add('hidden'); }, 600);
    garage.setScreen(null);
    slideOthers(false);
}
document.getElementById('me-back').addEventListener('click', () => { exitMe(); goHub(); });

function avatarClickable() { return SHOW_AVATAR && !meMode && !globe.isActive() && !cockpitScreens.isActive() && !focusedScreen && !modalContainer.classList.contains('open'); }
canvas.addEventListener('click', (e) => {
    if (!hubMode || meMode || globe.isActive() || loaderEl().classList.contains('hidden') === false) return;
    const which = hubPick(e);
    if (which) hubGo(which);
});
window.addEventListener('pointermove', (e) => {
    if (!hubMode || meMode || globe.isActive()) { if (canvas.style.cursor === 'pointer' && !cockpitScreens.isActive()) canvas.style.cursor = ''; return; }
    canvas.style.cursor = hubPick(e) ? 'pointer' : '';
});

// Clavier : Entrée/Espace ouvre une carte, Échap ferme la fiche
document.querySelectorAll('.panel').forEach(p => p.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); p.click(); }
}));
window.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (meMode) { exitMe(); goHub(); return; }
    if (screenKey && !modalContainer.classList.contains('open')) { closeScreen(true); return; }
    if (modalContainer.classList.contains('open')) document.getElementById('close-modal').click();
    else if (globe.isActive()) { if (globe.isFocused()) globe.back(); else document.querySelector('.cam-btn[data-target="auto"]').click(); }
    else if (!hubMode) document.querySelector('.cam-btn[data-target="auto"]').click();
});

// --- BOUCLE D'ANIMATION ---
const clock = new THREE.Clock();

// Son des voitures qui passent derrière les fenêtres : il démarre pour que le moment le plus fort (PASS_PEAK)
// tombe quand la voiture est au plus près (z = 0 sur sa piste), et il suit la voiture de gauche à droite.
const _carPos = new THREE.Vector3();
function passBySounds() {
    if (!garage.group.visible) return;
    // pendant l'écran de départ : les voitures déjà en route resteront muettes (sinon plusieurs démarrent d'un coup)
    if (!document.getElementById('loader').classList.contains('hidden')) { for (const out of [garage.debug.outA, garage.debug.outB]) for (const r of out.racers) if (r.active) r.heard = true; return; }
    for (const out of [garage.debug.outA, garage.debug.outB]) for (const r of out.racers) {
        if (!r.active) { r.heard = false; r.snd = null; continue; }
        if (!r.heard && r.z * r.dir < 0) {
            const left = Math.abs(r.z) / r.v;   // secondes avant le passage
            if (left <= PASS_PEAK) { r.heard = true; r.snd = sfx.passBy(PASS_PEAK - left); }
        }
        if (r.snd) {
            r.obj.getWorldPosition(_carPos).applyMatrix4(camera.matrixWorldInverse);
            r.snd.setPan(THREE.MathUtils.clamp(_carPos.x / 14, -0.8, 0.8));
        }
    }
}
const screenPosition = new THREE.Vector3();
const labelPt = new THREE.Vector3();

const loaderEl = () => document.getElementById('loader');
goHub(true);
window.__renderer = renderer;
const tick = () => {
    const delta = Math.min(clock.getDelta(), 0.1); // 0.1 max : évite un saut après un changement d'onglet
    if (isAutoRotating) carGroup.rotation.y -= AUTO_ROTATE_SPEED * delta;
    applyCarousel();
    hub.update(delta, camera);
    garage.update(delta);
    passBySounds();
    {   // étiquettes au-dessus des trois objets
        const showL = hubMode && !meMode && !globe.isActive() && loaderEl().classList.contains('hidden');
        hubLabels.forEach((b) => {
            if (showL && b.dataset.hub === HUB_ORDER[hubIdx] && Math.abs(hubState.phase - (hubState.goal ?? Math.round(hubState.phase))) < 0.04) {
                const rp = b.dataset.hub === 'car' ? carGroup.position : b.dataset.hub === 'globe' ? hub.globeRoot.position : hub.meRoot.position;
                labelPt.set(rp.x, -3.95, rp.z + 4.2);
                labelPt.project(camera);
                b.style.transform = `translate(${((labelPt.x * 0.5 + 0.5) * sizes.width).toFixed(0)}px, ${((-labelPt.y * 0.5 + 0.5) * sizes.height).toFixed(0)}px) translate(-50%, -100%)`;
            }
            b.classList.toggle('on', showL && b.dataset.hub === HUB_ORDER[hubIdx] && Math.abs(hubState.phase - (hubState.goal ?? Math.round(hubState.phase))) < 0.04);
        });
        hubPrev.classList.toggle('on', showL); hubNext.classList.toggle('on', showL);
        hubBack.classList.toggle('on', !hubMode && !meMode && !screenKey);   // une fiche ouverte a déjà son propre bouton Close
    }
    globe.update(delta);
    avatar.update(delta);
    avatar.group.visible = SHOW_AVATAR && !globe.isActive();
    {   // zoom du cockpit : on revient doucement au champ normal dès qu'on quitte la vue d'ensemble des écrans
        const want = (cockpitFov && isCockpitView && !focusedScreen) ? cockpitFov : BASE.fov;
        if (!flySaved && Math.abs(camera.fov - want) > 0.01) { camera.fov += (want - camera.fov) * Math.min(1, delta * 3); camera.updateProjectionMatrix(); }
    }
    camera.lookAt(cameraLookAtTarget);
    cockpitScreens.update(delta);

    for (const pt of pointObjects) {
        pt.anchor.getWorldPosition(screenPosition);
        screenPosition.project(camera);

        if (screenPosition.z > 1 || !uiVisible || (meMode && !SHOW_AVATAR && pt.side === 'right')) {
            pt.targetEl.classList.add('hidden');
            pt.lineEl.style.opacity = 0;
        } else {
            pt.targetEl.classList.remove('hidden');
            pt.lineEl.style.opacity = 1;

            const targetX = (screenPosition.x * 0.5 + 0.5) * sizes.width;
            const targetY = (-screenPosition.y * 0.5 + 0.5) * sizes.height;

            pt.targetEl.style.left = `${targetX}px`;
            pt.targetEl.style.top = `${targetY}px`;

            const panelRect = pt.panelEl.getBoundingClientRect();
            const panelX = pt.side === 'left' ? panelRect.right : panelRect.left;
            const panelY = panelRect.top + (panelRect.height / 2);

            pt.lineEl.setAttribute('x1', panelX);
            pt.lineEl.setAttribute('y1', panelY);
            pt.lineEl.setAttribute('x2', targetX);
            pt.lineEl.setAttribute('y2', targetY);
        }
    }
    if (pulsing.length) { const k = 0.35 + 0.3 * (0.5 + 0.5 * Math.sin(clock.elapsedTime * 4)); for (const m of pulsing) m.emissiveIntensity = k; }
    renderer.render(scene, camera);
    // qualité auto : si l'ordinateur est lent (moins de 28 images/s pendant 4 s), on baisse la finesse
    if (quality === 'auto' && !qDone && clock.elapsedTime > 6) {
        qFrames++; qTime += delta;
        if (qTime > 4) {
            qDone = true;
            if (qFrames / qTime < 28 && renderer.getPixelRatio() > 1) { renderer.setPixelRatio(1); renderer.setSize(sizes.width, sizes.height); }
        }
    }
    requestAnimationFrame(tick);
};
let qFrames = 0, qTime = 0, qDone = false;

tick();

// Bouton "Qualité" : Auto → Haute → Basse (recharge la page avec ?q=)
const qualityBtn = document.getElementById('quality-btn');
if (qualityBtn) {
    // icône écran + petite lettre A / H / B (Auto, Haute, Basse) ; le texte complet va dans l'infobulle
    const qName = quality === 'haute' ? tr('High', 'Haute') : quality === 'basse' ? tr('Low', 'Basse') : 'Auto';
    const qLabel = tr('Display quality: ', 'Qualité d’affichage : ') + qName + tr(' (click to change)', ' (cliquer pour changer)');
    qualityBtn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/></svg><span class="q-badge" aria-hidden="true">' + qName[0] + '</span>';
    qualityBtn.title = qLabel; qualityBtn.setAttribute('aria-label', qLabel);
    qualityBtn.addEventListener('click', (e) => {
        e.preventDefault();
        const next = quality === 'auto' ? 'haute' : quality === 'haute' ? 'basse' : 'auto';
        const u = new URL(location.href);
        if (next === 'auto') u.searchParams.delete('q'); else u.searchParams.set('q', next);
        location.href = u.toString();
    });
}


// --- QUICK OVERVIEW : la caméra entre dans le grand panneau du fond, puis la page « overview » s'ouvre ---
const flyFade = document.createElement('div'); flyFade.id = 'fly-fade'; document.body.appendChild(flyFade);
// flySaved : déclaré en haut du fichier (utilisé aussi par tick)
// Trajet : 1) la caméra vient se placer face au panneau, cadré en entier (la visée arrive un peu avant la caméra,
// pour un virage doux) ; 2) elle avance vers le nom pendant que le panneau s'illumine ; 3) fondu vers la couleur
// de la page « overview », puis la page s'ouvre. Depuis le globe ou le cockpit : simple fondu.
document.querySelectorAll('.overview-btn').forEach((btn) => btn.addEventListener('click', (e) => {
    const url = btn.getAttribute('href');
    if (!document.getElementById('loader').classList.contains('hidden') || matchMedia('(prefers-reduced-motion: reduce)').matches) return;   // pas d'animation : lien normal
    e.preventDefault();
    if (flySaved) return;
    flySaved = { pos: camera.position.clone(), look: cameraLookAtTarget.clone(), hub: hubMode, fov: camera.fov };
    document.body.classList.add('to-overview');
    sfx.play('whoosh');
    // au retour depuis l'overview (bouton précédent ou lien « 3D portfolio »), pas de feux de départ une 2e fois
    const go = () => { sessionStorage.setItem('quickStart', '1'); location.href = url; };
    if (!hubMode || globe.isActive() || cockpitScreens.isActive()) {   // pas dans la salle : fondu seulement
        gsap.to(flyFade, { opacity: 1, duration: 0.45, ease: 'power1.in', onComplete: go });
        return;
    }
    hubMode = false;
    if (screenKey) closeScreen(false);
    garage.setScreen(null);   // le panneau affiche l'accueil : « Tanguy Pavat », comme le haut de la page overview
    const sign = garage.sign;
    sign.updateWorldMatrix(true, false);
    const center = sign.getWorldPosition(new THREE.Vector3());
    const sc = sign.getWorldScale(new THREE.Vector3());
    const pw = 11 * sc.x, ph = 5.5 * sc.y;                       // taille réelle du panneau
    const name = center.clone().add(new THREE.Vector3(0, ph * 0.2, 0));   // le nom est un peu au-dessus du centre
    const tanH = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
    const d = Math.max((ph / 2) / tanH, (pw / 2) / (tanH * camera.aspect)) * 1.04;   // panneau entier à l'écran
    gsap.killTweensOf(camera.position); gsap.killTweensOf(cameraLookAtTarget);
    // un seul mouvement continu : la caméra suit une courbe qui passe par la vue de face (sans s'y arrêter)
    // puis plonge vers le nom ; la visée se tourne vers le panneau dès le début
    const posCurve = new THREE.CatmullRomCurve3([camera.position.clone(), new THREE.Vector3(center.x, center.y, center.z + d), new THREE.Vector3(name.x, name.y, name.z + d * 0.3)], false, 'centripetal');
    const look0 = cameraLookAtTarget.clone(), mat = sign.material, fov0 = camera.fov, P = { p: 0 };
    const DUR = 1.9;
    gsap.timeline({ onComplete: go })
      .to(P, { p: 1, duration: DUR, ease: 'power2.in', onUpdate: () => {
          const p = P.p;
          posCurve.getPointAt(p, camera.position);
          const k = 1 - Math.pow(1 - Math.min(1, p * 1.6), 3);           // la visée arrive vite sur le panneau…
          cameraLookAtTarget.lerpVectors(look0, center, k).lerp(name, Math.max(0, (p - 0.45) / 0.55));   // …puis glisse vers le nom
          const end = Math.max(0, (p - 0.55) / 0.45);                     // dernière partie : léger élargissement et lueur
          camera.fov = fov0 + 8 * end * end; camera.updateProjectionMatrix();
          mat.color.setScalar(1 + 0.7 * end);
      } }, 0)
      .to(flyFade, { opacity: 1, duration: 0.35, ease: 'power1.in' }, DUR - 0.3);
}));
// retour avec le bouton « précédent » du navigateur : on remet la scène comme avant
addEventListener('pageshow', (e) => {
    if (!e.persisted || !flySaved) return;
    camera.position.copy(flySaved.pos); cameraLookAtTarget.copy(flySaved.look); hubMode = flySaved.hub;
    camera.fov = flySaved.fov; camera.updateProjectionMatrix(); garage.sign.material.color.setScalar(1); flySaved = null;
    flyFade.style.opacity = 0; document.body.classList.remove('to-overview');
});


// --- CARTE CONTACT (vue cockpit) : les écrans 3D ne sont pas cliquables, ici tout l'est (mail, téléphone, LinkedIn, CV) ---
const contactCard = document.getElementById('contact-card');
const EMAIL = 'tanguypavat8@gmail.com';
contactCard.innerHTML = `
    <div class="cc-id">
    <div class="cc-eyebrow"><i></i>${tr('PIT RADIO · CONTACT', 'RADIO DES STANDS · CONTACT')}</div>
    <h3>Tanguy Pavat</h3>
    <p class="cc-avail">${tr('End-of-studies internship · from February 2027 · 6 months', 'Stage de fin d’études · dès février 2027 · 6 mois')}</p>
    </div>
    <div class="cc-row">
        <a class="cc-main" href="mailto:${EMAIL}">${EMAIL}</a>
        <button type="button" class="cc-copy">${tr('Copy', 'Copier')}</button>
    </div>
    <div class="cc-links">
        <a href="tel:+33628373978">${tr('Call', 'Appeler')}</a>
        <a href="https://www.linkedin.com/in/tanguy-pavat" target="_blank" rel="noopener">LinkedIn ↗</a>
        <a href="docs/CV_Tanguy_Pavat.pdf" target="_blank" rel="noopener">CV (PDF) ↓</a>
    </div>`;
contactCard.setAttribute('aria-label', tr('Contact details', 'Coordonnées'));
const copyBtn = contactCard.querySelector('.cc-copy');
copyBtn.addEventListener('click', () => {
    if (!navigator.clipboard) return;
    navigator.clipboard.writeText(EMAIL).then(() => {
        copyBtn.textContent = tr('Copied ✓', 'Copié ✓');
        setTimeout(() => { copyBtn.textContent = tr('Copy', 'Copier'); }, 1800);
    }).catch(() => {});
});
// la carte apparaît avec les écrans du cockpit et disparaît avec eux
let contactShown = false;
(function watchContact() {
    const on = cockpitScreens.isActive() && !focusedScreen;   // caché quand un écran est zoomé (ses boutons sont en bas)
    if (on !== contactShown) { contactShown = on; contactCard.classList.toggle('hidden', !on); }
    requestAnimationFrame(watchContact);
})();

// --- APPEL RADIO : après 45 s de visite, une bulle sous « Contact Me » (une seule fois par visite) ---
(() => {
    if (sessionStorage.getItem('radioCall') === '1') return;
    const target = document.querySelector('.cam-btn[data-target="cockpit"]');
    if (!target) return;
    const box = document.createElement('div');
    box.id = 'radio-call'; box.className = 'hidden'; box.setAttribute('role', 'status');
    box.innerHTML = `
        <div class="rc-eyebrow"><i></i>TEAM RADIO</div>
        <p class="rc-text">${tr('Box, box! Looking for an end-of-studies intern from February 2027? Let’s talk.', 'Box, box ! Vous cherchez un stagiaire de fin d’études dès février 2027 ? Parlons-en.')}</p>
        <div class="rc-actions"><button type="button" class="rc-go">${tr('Contact me →', 'Me contacter →')}</button><button type="button" class="rc-close" aria-label="${tr('Close', 'Fermer')}">✕</button></div>`;
    document.body.appendChild(box);
    const place = () => {   // la bulle pointe vers le bouton « Contact Me »
        const r = target.getBoundingClientRect(), w = box.offsetWidth || 300;
        const left = Math.max(12, Math.min(window.innerWidth - w - 12, r.left + r.width / 2 - w / 2));
        box.style.left = left + 'px'; box.style.top = (r.bottom + 14) + 'px';
        box.style.setProperty('--arrow', (r.left + r.width / 2 - left) + 'px');
    };
    let hideTimer = null;
    const hide = () => { box.classList.add('hidden'); clearTimeout(hideTimer); window.removeEventListener('resize', place); };
    const show = () => {
        sessionStorage.setItem('radioCall', '1');
        place(); window.addEventListener('resize', place);
        box.classList.remove('hidden'); target.classList.add('rc-ping');
        setTimeout(() => target.classList.remove('rc-ping'), 4000);
        sfx.radio && sfx.radio();
        hideTimer = setTimeout(hide, 30000);
    };
    box.querySelector('.rc-close').addEventListener('click', hide);
    box.querySelector('.rc-go').addEventListener('click', () => { hide(); target.click(); });
    target.addEventListener('click', hide);
    // on compte seulement le temps passé sur le site (onglet visible, après l'écran de départ)
    let seen = 0;
    const timer = setInterval(() => {
        if (document.hidden || !document.getElementById('loader').classList.contains('hidden')) return;
        if (sessionStorage.getItem('radioCall') === '1') { clearInterval(timer); return; }
        if (++seen < 45) return;
        const busy = isCockpitView || flySaved || document.getElementById('modal-container')?.classList.contains('open');
        if (!busy) { clearInterval(timer); show(); }
    }, 1000);
})();
