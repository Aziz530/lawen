{
// ============================================================ i18n
const T = {
  ar: {
    hero: 'لوّن، صوّر، وشوف رسمتك تتحرّك!',
    heroSub: 'اطبع صفحة، لوّنها كيما تحب، ووجّه الكاميرا عليها: الشخصية تخرج من الورقة بألوانك أنت.',
    scan: 'ابدأ بالكاميرا', photo: 'التقط صورة للصفحة', pages: 'صفحات التلوين', how: 'كيف تلعب',
    s1: 'اطبع صفحة من هنا (A4).', s2: 'لوّنها بالأقلام. لا تلوّن المربّعات السوداء.', s3: 'اضغط «ابدأ بالكاميرا» ووجّهها نحو الصفحة كاملة.', s4: 'المس الشخصية لتقفز!',
    print: 'اطبع', png: 'صورة PNG', pdf: 'ملف PDF', booklet: 'كرّاس التلوين كامل (PDF، 10 صفحات)',
    find: 'وجّه الكاميرا نحو الصفحة كاملة', corners: 'خلّي المربّعات السوداء الأربعة ظاهرة',
    freeze: 'ثبّت الألوان', live: 'ألوان مباشرة', snap: 'صورة', tap: 'المس الشخصية!', back: 'رجوع',
    noCam: 'الكاميرا المباشرة غير متاحة هنا. التقط صورة للصفحة بدلاً من ذلك.',
    notFound: 'ما لقيناش الصفحة. صوّر الصفحة كاملة مع الزوايا الأربع.',
    retake: 'صورة أخرى', loading: 'جاري تشغيل الكاميرا…', saved: 'تم حفظ الصورة',
    frameNote: 'هذه نسخة تجريبية: الطباعة والتحميل والكاميرا المباشرة تعمل من رابط التطبيق الرئيسي.',
    tips: 'نصائح: ضوء جيّد، الورقة مسطّحة، والهاتف فوقها بحوالي 30 سم.',
    inApp: 'أنت تفتح الرابط داخل تطبيق (واتساب، فيسبوك، إنستغرام…) والكاميرا لا تعمل هنا. افتح الرابط في Safari أو Chrome: اضغط ⋯ ثم «فتح في المتصفح».',
    deniedIOS: 'الكاميرا مرفوضة. في Safari اضغط «aA» بجانب العنوان ← إعدادات الموقع ← الكاميرا ← سماح، ثم أعد تحميل الصفحة. أو: الإعدادات ← Safari ← الكاميرا ← سماح.',
    denied: 'الكاميرا مرفوضة. اسمح بالكاميرا لهذا الموقع من إعدادات المتصفح (رمز القفل بجانب العنوان) ثم أعد تحميل الصفحة.',
    busy: 'الكاميرا مستعملة من تطبيق آخر. أغلق التطبيقات الأخرى (الكاميرا، المكالمات…) وأعد المحاولة.',
    insecure: 'الكاميرا تحتاج رابطًا آمنًا يبدأ بـ https://. افتح الرابط الأصلي في Safari أو Chrome.',
    oldIOS: 'هذا الإصدار من iOS لا يدعم الكاميرا في المتصفح. حدّث iPhone أو التقط صورة للصفحة.',
    tapStart: 'اضغط هنا لتشغيل الكاميرا'
  },
  fr: {
    hero: 'Colorie, scanne, et regarde ton dessin prendre vie !',
    heroSub: 'Imprime une page, colorie-la comme tu veux, puis vise-la avec la caméra : le personnage sort du papier avec tes couleurs.',
    scan: 'Lancer la caméra', photo: 'Prendre une photo de la page', pages: 'Pages à colorier', how: 'Comment jouer',
    s1: 'Imprime une page (A4).', s2: 'Colorie-la. Ne colorie pas les carrés noirs.', s3: 'Appuie sur « Lancer la caméra » et montre toute la page.', s4: 'Touche le personnage pour le faire sauter !',
    print: 'Imprimer', png: 'Image PNG', pdf: 'Fichier PDF', booklet: 'Tout le cahier de coloriage (PDF, 10 pages)',
    find: 'Montre toute la page à la caméra', corners: 'Garde les 4 carrés noirs visibles',
    freeze: 'Figer les couleurs', live: 'Couleurs en direct', snap: 'Photo', tap: 'Touche le personnage !', back: 'Retour',
    noCam: 'La caméra en direct n’est pas disponible ici. Prends plutôt une photo de la page.',
    notFound: 'Page introuvable. Photographie toute la page avec ses 4 coins.',
    retake: 'Une autre photo', loading: 'Démarrage de la caméra…', saved: 'Photo enregistrée',
    frameNote: 'Version d’essai : l’impression, le téléchargement et la caméra en direct marchent depuis le lien principal de l’appli.',
    tips: 'Astuces : bonne lumière, feuille bien à plat, téléphone à environ 30 cm.',
    inApp: 'Tu as ouvert le lien dans une appli (WhatsApp, Facebook, Instagram…) où la caméra ne marche pas. Ouvre-le dans Safari ou Chrome : touche ⋯ puis « Ouvrir dans le navigateur ».',
    deniedIOS: 'Caméra refusée. Dans Safari, touche « aA » à côté de l’adresse → Réglages du site web → Caméra → Autoriser, puis recharge la page. Ou : Réglages → Safari → Caméra → Autoriser.',
    denied: 'Caméra refusée. Autorise la caméra pour ce site dans les réglages du navigateur (cadenas à côté de l’adresse), puis recharge la page.',
    busy: 'La caméra est utilisée par une autre appli. Ferme les autres applis (Appareil photo, appels…) et réessaie.',
    insecure: 'La caméra a besoin d’un lien sécurisé en https://. Ouvre le lien d’origine dans Safari ou Chrome.',
    oldIOS: 'Cette version d’iOS ne permet pas la caméra dans le navigateur. Mets l’iPhone à jour ou prends une photo de la page.',
    tapStart: 'Touche ici pour lancer la caméra'
  }
};
let lang = 'ar', camNoteKey = null;
try { lang = localStorage.getItem('lawwen-lang') || 'ar'; } catch (e) {}
const $ = s => document.querySelector(s);
// ---- environment checks (iPhone Safari and in-app browsers are the usual camera blockers)
const UA = navigator.userAgent || '';
const isIOS = /iPad|iPhone|iPod/.test(UA) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
// Facebook, Messenger, Instagram, WhatsApp, TikTok, Snapchat, LinkedIn, Line, WeChat, Telegram and Android WebViews
const inAppBrowser = /FBAN|FBAV|FB_IAB|FBIOS|Messenger|Instagram|WhatsApp|musical_ly|BytedanceWebview|TikTok|Snapchat|LinkedInApp|\bLine\/|MicroMessenger|Telegram|; wv\)/i.test(UA);
const iosMajor = (() => { const m = UA.match(/OS (\d+)_\d+(?:_\d+)? like Mac OS X/); return m ? +m[1] : 0; })();
const inFrame = (() => { try { return window.top !== window.self; } catch (e) { return true; } })();

function applyLang() {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.querySelectorAll('[data-t]').forEach(el => { el.textContent = T[lang][el.dataset.t]; });
  $('#langBtn').textContent = lang === 'ar' ? 'Français' : 'العربية';
  renderPages();
  try { localStorage.setItem('lawwen-lang', lang); } catch (e) {}
}
$('#langBtn').addEventListener('click', () => { lang = lang === 'ar' ? 'fr' : 'ar'; applyLang(); });

// ============================================================ pages list / printing
const FONT_CSS = document.getElementById('fontcss').textContent;
function svgWithFonts(page) {
  return LAWWEN.pageSVG(page).replace('>', '><style>' + FONT_CSS + '</style>');
}
function renderPages() {
  $('#pageList').innerHTML = LAWWEN.PAGES.map((p, i) => `
    <article class="card">
      <div class="thumb">${LAWWEN.pageSVG(p)}</div>
      <h3>${p.title[lang]}</h3>
      <p>${p.tagline[lang]}</p>
      ${inFrame ? '' : `<div class="row">
        <button class="btn sm" data-print="${i}">${T[lang].print}</button>
        <a class="btn sm ghost" href="pages/lawwen-${p.key}.pdf" target="_blank" rel="noopener">PDF</a>
      </div>`}
    </article>`).join('');
  $('#bookletBtn').hidden = inFrame;
  if (camNoteKey) $('#camNote').textContent = T[lang][camNoteKey];
  $('#frameNote').hidden = !inFrame;
}
document.addEventListener('click', e => {
  const pr = e.target.closest('[data-print]'), pn = e.target.closest('[data-png]');
  if (pr) {
    const p = LAWWEN.PAGES[+pr.dataset.print];
    $('#printArea').innerHTML = LAWWEN.pageSVG(p);
    try { window.print(); } catch (err) {}
  }
  if (pn) downloadPagePNG(LAWWEN.PAGES[+pn.dataset.png]);
});
function downloadPagePNG(page) {
  const img = new Image();
  const blob = new Blob([svgWithFonts(page)], { type: 'image/svg+xml' });
  const url = URL.createObjectURL(blob);
  img.onload = () => {
    const c = document.createElement('canvas'); c.width = 1654; c.height = 2339;
    const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height);
    g.drawImage(img, 0, 0, c.width, c.height); URL.revokeObjectURL(url);
    c.toBlob(b => saveBlob(b, `lawwen-${page.key}.png`), 'image/png');
  };
  img.src = url;
}
function saveBlob(b, name) {
  const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = name;
  document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 2000);
}
let toastTimer;
function toast(msg) {
  const t = $('#toast'); t.textContent = msg; t.hidden = false;
  clearTimeout(toastTimer); toastTimer = setTimeout(() => { t.hidden = true; }, 3200);
}

// ============================================================ math: homography + pose
function solveLinear(A, b) { // Gaussian elimination, A n x n
  const n = b.length;
  for (let i = 0; i < n; i++) {
    let m = i;
    for (let r = i + 1; r < n; r++) if (Math.abs(A[r][i]) > Math.abs(A[m][i])) m = r;
    [A[i], A[m]] = [A[m], A[i]]; [b[i], b[m]] = [b[m], b[i]];
    const p = A[i][i]; if (Math.abs(p) < 1e-12) return null;
    for (let r = i + 1; r < n; r++) {
      const f = A[r][i] / p; if (!f) continue;
      for (let c = i; c < n; c++) A[r][c] -= f * A[i][c];
      b[r] -= f * b[i];
    }
  }
  const x = new Array(n);
  for (let i = n - 1; i >= 0; i--) {
    let s = b[i]; for (let c = i + 1; c < n; c++) s -= A[i][c] * x[c];
    x[i] = s / A[i][i];
  }
  return x;
}
function normT(pts) {
  let mx = 0, my = 0; pts.forEach(p => { mx += p[0]; my += p[1]; }); mx /= pts.length; my /= pts.length;
  let d = 0; pts.forEach(p => { d += Math.hypot(p[0] - mx, p[1] - my); }); d = d / pts.length || 1;
  const s = Math.SQRT2 / d; return { s, mx, my };
}
// H maps src (page mm) -> dst (pixels). Row-major 9 array.
function homography(src, dst) {
  const ts = normT(src), td = normT(dst);
  const ATA = Array.from({ length: 8 }, () => new Array(8).fill(0)), ATb = new Array(8).fill(0);
  const add = (row, rhs) => { for (let i = 0; i < 8; i++) { ATb[i] += row[i] * rhs; for (let j = 0; j < 8; j++) ATA[i][j] += row[i] * row[j]; } };
  for (let k = 0; k < src.length; k++) {
    const x = (src[k][0] - ts.mx) * ts.s, y = (src[k][1] - ts.my) * ts.s;
    const u = (dst[k][0] - td.mx) * td.s, v = (dst[k][1] - td.my) * td.s;
    add([x, y, 1, 0, 0, 0, -u * x, -u * y], u);
    add([0, 0, 0, x, y, 1, -v * x, -v * y], v);
  }
  const h = solveLinear(ATA, ATb); if (!h) return null;
  const Hn = [h[0], h[1], h[2], h[3], h[4], h[5], h[6], h[7], 1];
  const Ts = [ts.s, 0, -ts.s * ts.mx, 0, ts.s, -ts.s * ts.my, 0, 0, 1];
  const Tdi = [1 / td.s, 0, td.mx, 0, 1 / td.s, td.my, 0, 0, 1];
  const H = mul3(Tdi, mul3(Hn, Ts));
  const k = H[8]; return H.map(v => v / k);
}
function mul3(a, b) {
  const r = new Array(9);
  for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++)
    r[i * 3 + j] = a[i * 3] * b[j] + a[i * 3 + 1] * b[3 + j] + a[i * 3 + 2] * b[6 + j];
  return r;
}
function applyH(H, x, y) {
  const w = H[6] * x + H[7] * y + H[8];
  return [(H[0] * x + H[1] * y + H[2]) / w, (H[3] * x + H[4] * y + H[5]) / w];
}
const nrm = v => { const l = Math.hypot(v[0], v[1], v[2]) || 1; return [v[0] / l, v[1] / l, v[2] / l]; };
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
// pose of page plane in OpenCV camera coords from H and intrinsics
function poseFromH(H, f, cx, cy) {
  const col = i => [(H[i] - cx * H[6 + i]) / f, (H[3 + i] - cy * H[6 + i]) / f, H[6 + i]];
  let a1 = col(0), a2 = col(1), a3 = col(2);
  let l = 2 / (Math.hypot(...a1) + Math.hypot(...a2));
  if (a3[2] * l < 0) l = -l;
  const t = a3.map(v => v * l);
  const x = nrm(a1), y = nrm(a2.map(v => v * Math.sign(l)));
  const xs = x.map(v => v * Math.sign(l));
  const n = nrm(cross(xs, y)), a = nrm([xs[0] + y[0], xs[1] + y[1], xs[2] + y[2]]), b = nrm(cross(n, a));
  const r1 = nrm([a[0] - b[0], a[1] - b[1], a[2] - b[2]]), r2 = nrm([a[0] + b[0], a[1] + b[1], a[2] + b[2]]);
  return { r1, r2, r3: n, t };
}

// ============================================================ three.js scene
const glCanvas = $('#gl');
const renderer = new THREE.WebGLRenderer({ canvas: glCanvas, alpha: true, antialias: true, preserveDrawingBuffer: true });
renderer.setPixelRatio(1);
renderer.setClearColor(0x000000, 0);
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(50, 4 / 3, 5, 6000);
camera.matrixAutoUpdate = false;
scene.add(new THREE.HemisphereLight(0xffffff, 0x8a7a66, 0.85));
const sun = new THREE.DirectionalLight(0xffffff, 0.55); sun.position.set(0.4, 1, 0.8); scene.add(sun);

const R = LAWWEN.REGION;
const RT_W = 512, RT_H = Math.round(512 * R.h / R.w);
const unwarpScene = new THREE.Scene(), orthoCam = new THREE.OrthographicCamera(0, 1, 1, 0, -1, 1);
const unwarpMat = new THREE.ShaderMaterial({
  uniforms: {
    uTex: { value: null }, uH: { value: new THREE.Matrix3() }, uSize: { value: new THREE.Vector2(1, 1) },
    uRegion: { value: new THREE.Vector4(R.x, R.y, R.w, R.h) },
    uWhite: { value: LAWWEN.WHITE_PTS.map(p => new THREE.Vector2(p[0], p[1])) }
  },
  vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy*2.0-1.0, 0.0, 1.0); }',
  fragmentShader: `
    precision highp float;
    uniform sampler2D uTex; uniform mat3 uH; uniform vec2 uSize; uniform vec4 uRegion; uniform vec2 uWhite[6];
    varying vec2 vUv;
    vec3 samplePage(vec2 mm){
      vec3 p = uH * vec3(mm, 1.0); vec2 px = p.xy / p.z;
      vec2 t = vec2(px.x / uSize.x, 1.0 - px.y / uSize.y);
      if (t.x < 0.0 || t.y < 0.0 || t.x > 1.0 || t.y > 1.0) return vec3(-1.0);
      return texture2D(uTex, t).rgb;
    }
    void main(){
      vec3 w = vec3(0.0); float n = 0.0;
      for (int i = 0; i < 6; i++) { vec3 s = samplePage(uWhite[i]); if (s.r >= 0.0) { w += s; n += 1.0; } }
      w = n > 0.0 ? w / n : vec3(0.85);
      vec2 mm = vec2(uRegion.x + vUv.x * uRegion.z, uRegion.y + (1.0 - vUv.y) * uRegion.w);
      vec3 c = samplePage(mm);
      if (c.r < 0.0) c = w;
      c = clamp(c / max(w, vec3(0.2)) * 1.02, 0.0, 1.0);
      float l = dot(c, vec3(0.299, 0.587, 0.114));
      c = clamp(mix(vec3(l), c, 1.3), 0.0, 1.0);
      gl_FragColor = vec4(c, 1.0);
    }`,
  depthTest: false, depthWrite: false
});
const quadGeo = new THREE.PlaneGeometry(1, 1); quadGeo.translate(0.5, 0.5, 0);
unwarpScene.add(new THREE.Mesh(quadGeo, unwarpMat));

// soft shadow texture
const shadowTex = (() => {
  const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d');
  const gr = g.createRadialGradient(64, 64, 4, 64, 64, 62);
  gr.addColorStop(0, 'rgba(0,0,0,0.45)'); gr.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = gr; g.fillRect(0, 0, 128, 128); return new THREE.CanvasTexture(c);
})();

const CV2GL = new THREE.Matrix4().makeScale(1, -1, -1);
const MAX_TILT = 62 * Math.PI / 180;
function buildCharacter(page) {
  const rt = new THREE.WebGLRenderTarget(RT_W, RT_H, { depthBuffer: false });
  // start white so an unscanned character reads as a blank drawing
  const mat = new THREE.MeshLambertMaterial({ map: rt.texture });
  const root = new THREE.Group(); root.matrixAutoUpdate = false;
  const inner = new THREE.Group(); root.add(inner);
  const anims = [];
  const G = page.ground, sh = 0.88;
  const pivots = {};
  page.parts.forEach(p => {
    const geo = new THREE.SphereGeometry(1, 36, 24);
    const pos = geo.attributes.position, uv = geo.attributes.uv;
    const ca = Math.cos(p.a * Math.PI / 180), sa = Math.sin(p.a * Math.PI / 180);
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
      const ex = x * p.rx, ey = -y * p.ry;
      const px = p.cx + ex * ca - ey * sa, py = p.cy + ex * sa + ey * ca;
      const ux = p.cx + sh * (ex * ca - ey * sa), uy = p.cy + sh * (ex * sa + ey * ca);
      pos.setXYZ(i, px - G[0], G[1] - py, z * p.d + (p.z || 0));
      uv.setXY(i, (ux - R.x) / R.w, 1 - (uy - R.y) / R.h);
    }
    geo.computeVertexNormals();
    const mesh = new THREE.Mesh(geo, mat);
    if (p.g) {
      const gp = p.pv || page.groups[p.g].pivot, key = p.g + gp.join(',');
      let grp = pivots[key];
      if (!grp) {
        grp = new THREE.Group(); grp.position.set(gp[0] - G[0], G[1] - gp[1], 0);
        inner.add(grp); pivots[key] = grp; anims.push({ grp, anim: page.groups[p.g].anim });
      }
      mesh.position.set(-(gp[0] - G[0]), -(G[1] - gp[1]), 0);
      grp.add(mesh);
    } else inner.add(mesh);
  });
  const s = page.scale, P = page.place;
  const place = page.mode === 'stand'
    ? new THREE.Matrix4().set(s, 0, 0, P[0], 0, 0, s, P[1], 0, -s, 0, 0, 0, 0, 0, 1)
    : new THREE.Matrix4().set(s, 0, 0, P[0], 0, -s, 0, P[1], 0, 0, -s, 0, 0, 0, 0, 1);
  const shadow = new THREE.Mesh(new THREE.PlaneGeometry(1, 1),
    new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false }));
  shadow.matrixAutoUpdate = false;
  let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
  page.parts.forEach(p => { const r = Math.max(p.rx, p.ry); x0 = Math.min(x0, p.cx - r); x1 = Math.max(x1, p.cx + r); y0 = Math.min(y0, p.cy - r); y1 = Math.max(y1, p.cy + r); });
  const shW = (x1 - x0) * s * 1.1, shH = page.mode === 'stand' ? 45 * s : (y1 - y0) * s;
  const shadowPlace = new THREE.Matrix4().set(shW, 0, 0, P[0], 0, shH, 0, P[1] + (page.mode === 'stand' ? 0 : 6), 0, 0, 1, -0.3, 0, 0, 0, 1);
  scene.add(shadow); scene.add(root);
  root.visible = shadow.visible = false;
  // initialise texture to white
  renderer.setRenderTarget(rt); renderer.setClearColor(0xffffff, 1); renderer.clear();
  renderer.setRenderTarget(null); renderer.setClearColor(0x000000, 0);
  return { page, rt, root, inner, anims, place, shadow, shadowPlace, jump: -1 };
}
const chars = LAWWEN.PAGES.map(buildCharacter);

const ANIMS = {
  legA: { z: [0.22, 4, 0] }, legB: { z: [-0.22, 4, 0] }, legS: { z: [0.08, 2, 0] }, legS2: { z: [-0.08, 2, 0] },
  tail: { z: [0.35, 6, 0] }, head: { z: [0.08, 2, 0] },
  flL: { z: [0.35, 3, 0], y: [0.5, 3, 0.6] }, flR: { z: [-0.35, 3, 0], y: [0.5, 3, 0.6] },
  blL: { z: [0.25, 3, 1] }, blR: { z: [-0.25, 3, 1] }, thead: { z: [0.15, 1.4, 0] }, ttail: { z: [0.25, 5, 0] },
  wing: { z: [0.3, 7, 0] }, sway: { z: [0.06, 1.3, 0] }, flag: { z: [0.3, 6, 0] }, fin: { z: [0.3, 5, 0] }
};
function animate(ch, t, dt) {
  const page = ch.page, fl = page.mode === 'flat';
  ch.anims.forEach(({ grp, anim }) => {
    const A = ANIMS[anim]; if (!A) return;
    if (A.z) grp.rotation.z = Math.sin(t * A.z[1] + A.z[2]) * A.z[0];
    if (A.y) grp.rotation.y = Math.sin(t * A.y[1] + A.y[2]) * A.y[0];
  });
  let j = 0, spin = 0;
  if (ch.jump >= 0) {
    ch.jump += dt / 0.9; const p = Math.min(ch.jump, 1);
    j = Math.sin(Math.PI * p) * 45; spin = p * Math.PI * 2;
    if (ch.jump >= 1) ch.jump = -1;
  }
  const motion = page.motion || (fl ? 'hover' : 'walk'), hv = page.hover || 0;
  if (fl) {
    ch.inner.position.set(0, 0, 28 + Math.sin(t * 1.5) * 4 + j);
    ch.inner.rotation.set(Math.sin(t * 1.1) * 0.05, 0, Math.sin(t * 0.7) * 0.12 + spin);
    return;
  }
  let y = hv, rz = 0;
  if (motion === 'walk') y += Math.abs(Math.sin(t * 4)) * 1.5;
  else if (motion === 'hop') y += Math.max(0, Math.sin(t * 5)) * 6;
  else if (motion === 'swim') { y += Math.sin(t * 1.5) * 5; rz = Math.sin(t * 1.1) * 0.06; }
  else if (motion === 'rock') { y += Math.sin(t * 1.3) * 2; rz = Math.sin(t * 1.3) * 0.07; }
  ch.inner.position.set(0, y + j, 0);
  ch.inner.rotation.set(0, spin, rz);
}

// ============================================================ AR session
const video = $('#video'), still = $('#still');
const det = new AR.Detector();
// detect with a lower minimum marker size than the library default
det.detect = function (image) {
  CV.grayscale(image, this.grey);
  CV.adaptiveThreshold(this.grey, this.thres, 2, 7);
  this.contours = CV.findContours(this.thres, this.binary);
  this.candidates = this.findCandidates(this.contours, image.width * 0.08, 0.05, 8);
  this.candidates = this.clockwiseCorners(this.candidates);
  this.candidates = this.notTooNear(this.candidates, 10);
  return this.findMarkers(this.grey, this.candidates, 49);
};
const procCanvas = document.createElement('canvas'), procCtx = procCanvas.getContext('2d', { willReadFrequently: true });
const idMap = {};
LAWWEN.PAGES.forEach((p, pi) => LAWWEN.markerList(p).forEach(m => {
  idMap[m.id] = { pi, pts: [[m.x, m.y], [m.x + m.s, m.y], [m.x + m.s, m.y + m.s], [m.x, m.y + m.s]] };
}));
const PAGE_CORNERS = [[0, 0], [LAWWEN.PAGE_W, 0], [LAWWEN.PAGE_W, LAWWEN.PAGE_H], [0, LAWWEN.PAGE_H]];

const S = { mode: null, srcW: 0, srcH: 0, tex: null, procW: 640, active: -1, smooth: null, H: null,
  lastSeen: 0, frozen: false, running: false, starting: false, gen: 0, stream: null, detMs: 30, nMarkers: 0, shown: false };

function setupSource(el, w, h, isVideo) {
  S.srcW = w; S.srcH = h;
  if (S.tex) S.tex.dispose();
  S.tex = isVideo ? new THREE.VideoTexture(el) : new THREE.CanvasTexture(el);
  S.tex.minFilter = THREE.LinearFilter; S.tex.generateMipmaps = false;
  unwarpMat.uniforms.uTex.value = S.tex;
  unwarpMat.uniforms.uSize.value.set(w, h);
  const k = Math.min(1, 1280 / Math.max(w, h));
  renderer.setSize(Math.round(w * k), Math.round(h * k), false);
  const f = 0.82 * Math.max(w, h);
  S.f = f;
  camera.projectionMatrix.makePerspective(
    -5 * (w / 2) / f, 5 * (w / 2) / f, 5 * (h / 2) / f, -5 * (h / 2) / f, 5, 6000);
  camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert();
}

function detectFrame(el, w, h, procW) {
  const pw = Math.min(procW, w), ph = Math.round(h * pw / w), sc = w / pw;
  if (procCanvas.width !== pw || procCanvas.height !== ph) { procCanvas.width = pw; procCanvas.height = ph; }
  procCtx.drawImage(el, 0, 0, pw, ph);
  const t0 = performance.now();
  const markers = det.detect(procCtx.getImageData(0, 0, pw, ph));
  S.detMs = S.detMs * 0.9 + (performance.now() - t0) * 0.1;
  const byPage = {};
  markers.forEach(m => {
    const e = idMap[m.id]; if (!e) return;
    (byPage[e.pi] = byPage[e.pi] || { src: [], dst: [], n: 0 });
    byPage[e.pi].n++;
    m.corners.forEach((c, k) => { byPage[e.pi].src.push(e.pts[k]); byPage[e.pi].dst.push([c.x * sc, c.y * sc]); });
  });
  let best = -1, bn = 0;
  Object.keys(byPage).forEach(k => {
    const n = byPage[k].n + (+k === S.active ? 0.5 : 0);
    if (n > bn) { bn = n; best = +k; }
  });
  if (best < 0) return null;
  const H = homography(byPage[best].src, byPage[best].dst);
  return H ? { pi: best, H, n: byPage[best].n } : null;
}

function trackUpdate(res, smooth) {
  if (!res) return;
  if (res.pi !== S.active) { S.active = res.pi; S.smooth = null; }
  const pts = PAGE_CORNERS.map(p => applyH(res.H, p[0], p[1]));
  if (!S.smooth || !smooth) S.smooth = pts;
  else {
    const move = pts.reduce((a, p, i) => a + Math.hypot(p[0] - S.smooth[i][0], p[1] - S.smooth[i][1]), 0) / 4;
    const al = move > 25 ? 0.85 : move > 6 ? 0.55 : 0.3;
    S.smooth = S.smooth.map((q, i) => [q[0] + (pts[i][0] - q[0]) * al, q[1] + (pts[i][1] - q[1]) * al]);
  }
  S.H = homography(PAGE_CORNERS, S.smooth);
  S.nMarkers = res.n;
  S.lastSeen = performance.now();
}

function placeCharacter(ch) {
  const { r1, r2, r3, t } = poseFromH(S.H, S.f, S.srcW / 2, S.srcH / 2);
  const P = new THREE.Matrix4().set(r1[0], r2[0], r3[0], t[0], r1[1], r2[1], r3[1], t[1], r1[2], r2[2], r3[2], t[2], 0, 0, 0, 1);
  const base = new THREE.Matrix4().multiplyMatrices(CV2GL, P);
  let place = ch.place;
  if (ch.page.mode === 'stand') {
    // Lean the standing character back so its front faces the phone, like a pop-up
    // card tilting toward the reader. The bottom edge of the page is the viewer side.
    const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
    const C = [-dot(r1, t), -dot(r2, t), -dot(r3, t)];          // camera position, page mm
    const dy = C[1] - ch.page.place[1], up = -C[2];
    const elev = Math.atan2(up, Math.max(dy, 1e-3));             // 0 = level with page, PI/2 = straight above
    const target = Math.min(MAX_TILT, Math.max(0, elev - 0.15));
    ch.tilt = ch.tilt == null || S.mode === 'photo' ? target : ch.tilt + (target - ch.tilt) * 0.15;
    place = new THREE.Matrix4().multiplyMatrices(ch.place, new THREE.Matrix4().makeRotationX(-ch.tilt));
  }
  ch.root.matrix.multiplyMatrices(base, place); ch.root.matrixWorldNeedsUpdate = true;
  ch.shadow.matrix.multiplyMatrices(base, ch.shadowPlace); ch.shadow.matrixWorldNeedsUpdate = true;
}

function unwarp(ch) {
  const H = S.H;
  unwarpMat.uniforms.uH.value.set(H[0], H[1], H[2], H[3], H[4], H[5], H[6], H[7], H[8]);
  renderer.setRenderTarget(ch.rt); renderer.render(unwarpScene, orthoCam); renderer.setRenderTarget(null);
}

// ============================================================ debug overlay (?debug=1)
// For phone tests: shows frame rate, detection time, markers seen and the page found.
const DEBUG = /[?&]debug=1/.test(location.search);
const dbg = { el: null, frames: 0, fps: 0, t0: performance.now(), found: 0, tries: 0 };
if (DEBUG) {
  dbg.el = document.createElement('pre');
  dbg.el.id = 'debugHud';
  dbg.el.style.cssText = 'position:fixed;left:8px;top:8px;z-index:99;margin:0;padding:6px 8px;border-radius:8px;' +
    'background:rgba(0,0,0,.62);color:#9f9;font:12px/1.35 ui-monospace,monospace;pointer-events:none;white-space:pre';
  document.body.appendChild(dbg.el);
}
function debugTick(res, now) {
  if (!DEBUG) return;
  dbg.frames++; dbg.tries++; if (res) dbg.found++;
  if (now - dbg.t0 < 500) return;
  dbg.fps = dbg.frames * 1000 / (now - dbg.t0); dbg.frames = 0; dbg.t0 = now;
  const page = S.active >= 0 ? LAWWEN.PAGES[S.active].key : '-';
  dbg.el.textContent = [
    `fps      ${dbg.fps.toFixed(0)}`,
    `detect   ${S.detMs.toFixed(0)} ms @ ${S.procW}px`,
    `camera   ${S.srcW}x${S.srcH}  f~${(S.f || 0).toFixed(0)}`,
    `markers  ${res ? res.n : 0}/4`,
    `page     ${page}`,
    `tracked  ${(100 * dbg.found / Math.max(1, dbg.tries)).toFixed(0)}% of frames`,
  ].join('\n');
}

let lastT = performance.now();
function loop() {
  if (!S.running) return;
  requestAnimationFrame(loop);
  const now = performance.now(), dt = Math.min(0.1, (now - lastT) / 1000); lastT = now;
  if (S.mode === 'live' && video.readyState >= 2 && video.videoWidth) {
    if (video.videoWidth !== S.srcW || video.videoHeight !== S.srcH) setupSource(video, video.videoWidth, video.videoHeight, true);
    if (S.detMs > 70 && S.procW > 400) S.procW = 400;
    const res = detectFrame(video, S.srcW, S.srcH, S.procW);
    trackUpdate(res, true);
    debugTick(res, now);
    if (res && !S.frozen && res.n >= 2) { S.tex.needsUpdate = true; unwarp(chars[S.active]); }
  }
  const visible = S.H && S.active >= 0 && (S.mode === 'photo' || now - S.lastSeen < 450);
  chars.forEach((ch, i) => {
    const on = visible && i === S.active;
    ch.root.visible = ch.shadow.visible = on;
    if (on) { placeCharacter(ch); animate(ch, now / 1000, dt); }
  });
  if (visible !== S.shown) { S.shown = visible; updateHud(); }
  renderer.render(scene, camera);
}

function updateHud() {
  $('#hint').hidden = S.shown || S.mode === 'photo';
  $('#tapHint').hidden = !S.shown;
  $('#freezeBtn').hidden = S.mode !== 'live';
  $('#retakeBtn').hidden = S.mode !== 'photo';
}

// ============================================================ screens
function show(id) {
  document.querySelectorAll('.screen').forEach(s => { s.hidden = s.id !== id; });
  document.body.classList.toggle('ar', id === 'arScreen');
}
function camErrorKey(e) {
  const n = e && (e.name || e.message) || '';
  if (n === 'insecure') return 'insecure';
  if (n === 'no-gum') return inAppBrowser ? 'inApp' : (isIOS && iosMajor && iosMajor < 14) ? 'oldIOS' : 'noCam';
  if (n === 'NotAllowedError' || n === 'PermissionDeniedError' || n === 'SecurityError')
    return inAppBrowser ? 'inApp' : isIOS ? 'deniedIOS' : 'denied';
  if (n === 'NotReadableError' || n === 'TrackStartError' || n === 'AbortError') return 'busy';
  return inAppBrowser ? 'inApp' : 'noCam';
}
function setCamNote(key) {
  camNoteKey = key;
  $('#camNote').textContent = T[lang][key];
  $('#camNote').hidden = false;
}
async function getCamera() {
  const tries = [
    { audio: false, video: { facingMode: { ideal: 'environment' }, width: { ideal: 1280 }, height: { ideal: 720 } } },
    { audio: false, video: { facingMode: 'environment' } },
    { audio: false, video: true }
  ];
  let err;
  for (const c of tries) {
    try { return await navigator.mediaDevices.getUserMedia(c); }
    catch (e) {
      err = e;
      // a refusal or a busy camera will not change with looser constraints
      if (e && /NotAllowed|PermissionDenied|Security|NotReadable|TrackStart/.test(e.name)) throw e;
    }
  }
  throw err;
}
function playVideo() {
  // iOS Safari only plays camera video inline when muted + playsinline are set as properties too
  video.muted = true; video.defaultMuted = true; video.playsInline = true;
  video.setAttribute('playsinline', ''); video.setAttribute('webkit-playsinline', ''); video.setAttribute('muted', '');
  return video.play();
}
async function startLive() {
  if (S.starting) return;
  if (!window.isSecureContext && location.protocol !== 'file:') { setCamNote('insecure'); toast(T[lang].insecure); return; }
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) { const k = camErrorKey({ name: 'no-gum' }); setCamNote(k); toast(T[lang][k]); return; }
  S.starting = true;
  const gen = ++S.gen;
  const cancelled = () => gen !== S.gen;
  show('arScreen'); resetAR('live');
  $('#hintText').textContent = T[lang].loading;
  try {
    // getUserMedia is the first await so it stays inside the tap gesture (iOS needs that)
    const stream = await getCamera();
    if (cancelled()) { stream.getTracks().forEach(t => t.stop()); return; }
    S.stream = stream;
    video.srcObject = S.stream; video.hidden = false; still.hidden = true;
    try { await playVideo(); }
    catch (pe) {
      // Low Power Mode or a lost gesture can block play(); the stream is fine, so ask for one more tap
      console.warn(pe);
      $('#hintText').textContent = T[lang].tapStart;
      await new Promise(res => $('#arScreen').addEventListener('click', res, { once: true }));
      if (cancelled()) return;
      await playVideo();
    }
    $('#hintText').textContent = T[lang].find;
    document.body.classList.remove('photoMode');
    $('#camNote').hidden = true; camNoteKey = null;
    S.running = true; lastT = performance.now(); loop();
  } catch (e) {
    console.warn(e);
    if (cancelled()) return;
    stopAR(); show('home');
    const k = camErrorKey(e);
    setCamNote(k); toast(T[lang][k]);
  } finally { S.starting = false; }
}
function resetAR(mode) {
  S.mode = mode; S.active = -1; S.H = null; S.smooth = null; S.frozen = false; S.shown = false; S.lastSeen = 0;
  $('#freezeBtn').querySelector('span').textContent = T[lang].freeze;
  $('#freezeBtn').classList.remove('on');
  updateHud();
}
function stopAR() {
  S.running = false; S.gen++;
  if (S.stream) { S.stream.getTracks().forEach(t => t.stop()); S.stream = null; }
  video.srcObject = null;
}
$('#scanBtn').addEventListener('click', startLive);
$('#backBtn').addEventListener('click', () => { stopAR(); show('home'); });
$('#freezeBtn').addEventListener('click', () => {
  S.frozen = !S.frozen;
  $('#freezeBtn').classList.toggle('on', S.frozen);
  $('#freezeBtn').querySelector('span').textContent = S.frozen ? T[lang].live : T[lang].freeze;
});
const fileIn = $('#fileIn');
$('#photoBtn').addEventListener('click', () => fileIn.click());
$('#retakeBtn').addEventListener('click', () => fileIn.click());
fileIn.addEventListener('change', () => {
  const f = fileIn.files && fileIn.files[0]; if (!f) return;
  const img = new Image();
  img.onload = () => {
    const k = Math.min(1, 1600 / Math.max(img.naturalWidth, img.naturalHeight));
    still.width = Math.round(img.naturalWidth * k); still.height = Math.round(img.naturalHeight * k);
    still.getContext('2d').drawImage(img, 0, 0, still.width, still.height);
    URL.revokeObjectURL(img.src); fileIn.value = '';
    runPhoto();
  };
  img.src = URL.createObjectURL(f);
});
function runPhoto() {
  stopAR(); show('arScreen'); resetAR('photo');
  document.body.classList.add('photoMode');
  video.hidden = true; still.hidden = false;
  setupSource(still, still.width, still.height, false);
  let res = detectFrame(still, still.width, still.height, 960);
  if (!res || res.n < 1) res = detectFrame(still, still.width, still.height, 640);
  if (!res) { $('#hint').hidden = false; $('#hintText').textContent = T[lang].notFound; S.running = true; loop(); return; }
  trackUpdate(res, false);
  S.tex.needsUpdate = true; unwarp(chars[S.active]);
  S.running = true; lastT = performance.now(); loop();
}
// tap character to jump
$('#arScreen').addEventListener('pointerdown', e => {
  if (e.target.closest('button')) return;
  if (S.shown && S.active >= 0) chars[S.active].jump = 0;
});
$('#snapBtn').addEventListener('click', () => {
  const c = document.createElement('canvas'); c.width = glCanvas.width; c.height = glCanvas.height;
  const g = c.getContext('2d');
  g.drawImage(S.mode === 'photo' ? still : video, 0, 0, c.width, c.height);
  g.drawImage(glCanvas, 0, 0);
  g.font = `800 ${Math.round(c.height / 22)}px 'Baloo Bhaijaan 2', sans-serif`;
  g.fillStyle = '#fff'; g.strokeStyle = 'rgba(11,58,110,.85)'; g.lineWidth = c.height / 120;
  g.strokeText('Lawwen · لوّن', c.width * 0.03, c.height * 0.95); g.fillText('Lawwen · لوّن', c.width * 0.03, c.height * 0.95);
  c.toBlob(b => { saveBlob(b, 'lawwen-' + Date.now() + '.jpg'); toast(T[lang].saved); }, 'image/jpeg', 0.9);
});
document.addEventListener('visibilitychange', () => { if (document.hidden && S.mode === 'live') { stopAR(); show('home'); } });

// test hook: ?demo=<url> is not used; expose for automated checks
window.__lawwen = {
  runPhotoFromCanvas: (cnv) => { still.width = cnv.width; still.height = cnv.height; still.getContext('2d').drawImage(cnv, 0, 0); runPhoto(); },
  // live-path detection on one frame at a given processing width (400 or 640 like the live loop)
  detect: (cnv, procW) => { const r = detectFrame(cnv, cnv.width, cnv.height, procW); return r && { pi: r.pi, key: LAWWEN.PAGES[r.pi].key, n: r.n, H: r.H }; },
  S,
};

if (inFrame) $('#snapBtn').hidden = true;
if (inAppBrowser) camNoteKey = 'inApp';
applyLang();
if (inAppBrowser) $('#camNote').hidden = false;
show('home');
}
