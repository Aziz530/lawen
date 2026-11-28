// Lawwen — coloring page definitions. Single source of truth for the printed
// page (SVG) and the 3D character built from it. Units: millimetres, A4 portrait.
var LAWWEN = (function () {
  var PAGE_W = 210, PAGE_H = 297;
  var MS = 26;                       // marker size (mm), 7x7 ArUco cells
  var MPOS = { tl: [8, 8], tr: [176, 8], bl: [8, 263], br: [176, 263] };
  var REGION = { x: 12, y: 40, w: 186, h: 217 };
  // paper-white sample points (blank strips around the frame)
  var WHITE_PTS = [[6, 70], [6, 150], [6, 230], [204, 70], [204, 150], [204, 230]];

  var WORDS = [[1,0,0,0,0],[1,0,1,1,1],[0,1,0,0,1],[0,1,1,1,0]];
  function markerBits(id) { // 5x5 data bits, 1 = white
    var r = [];
    for (var i = 0; i < 5; i++) r.push(WORDS[(id >> (2 * (4 - i))) & 3]);
    return r;
  }
  function markerSVG(id, x, y, s) {
    var c = s / 7, out = '<rect x="' + x + '" y="' + y + '" width="' + s + '" height="' + s + '" fill="#000"/>';
    var b = markerBits(id);
    for (var i = 0; i < 5; i++) for (var j = 0; j < 5; j++) if (b[i][j])
      out += '<rect x="' + (x + (j + 1) * c).toFixed(3) + '" y="' + (y + (i + 1) * c).toFixed(3) +
        '" width="' + (c + 0.02).toFixed(3) + '" height="' + (c + 0.02).toFixed(3) + '" fill="#fff"/>';
    return out;
  }

  // ---- Characters ----------------------------------------------------------
  // part: cx,cy,rx,ry (mm), a (deg, svg rotate), d = half thickness, z = depth offset,
  // g = animation group. Parts are listed back-to-front.
  var CAMEL = {
    key: 'camel', mode: 'stand', ids: { tl: 26, tr: 29, bl: 37, br: 38 },
    title: { ar: 'جمل دوز', fr: 'Le chameau de Douz' },
    tagline: { ar: 'سفينة الصحراء', fr: 'Le vaisseau du désert' },
    ground: [105, 232], place: [105, 170], scale: 0.62,
    groups: {
      legA: { pivot: [0, 0], anim: 'legA' }, legB: { pivot: [0, 0], anim: 'legB' },
      tail: { pivot: [52, 138], anim: 'tail' }, head: { pivot: [140, 140], anim: 'head' }
    },
    parts: [
      { cx: 82, cy: 192, rx: 6.5, ry: 34, a: 4, d: 6, z: -10, g: 'legB', pv: [82, 162] },
      { cx: 84, cy: 228, rx: 9, ry: 4.5, a: 0, d: 7, z: -10, g: 'legB', pv: [82, 162] },
      { cx: 138, cy: 192, rx: 6.5, ry: 34, a: -4, d: 6, z: -10, g: 'legA', pv: [138, 162] },
      { cx: 136, cy: 228, rx: 9, ry: 4.5, a: 0, d: 7, z: -10, g: 'legA', pv: [138, 162] },
      { cx: 48, cy: 152, rx: 3.5, ry: 17, a: 18, d: 3, z: 0, g: 'tail' },
      { cx: 95, cy: 118, rx: 28, ry: 22, a: 0, d: 20, z: 0 },
      { cx: 100, cy: 148, rx: 52, ry: 28, a: 0, d: 25, z: 0 },
      { cx: 152, cy: 118, rx: 11, ry: 32, a: 35, d: 10, z: 0, g: 'head' },
      { cx: 172, cy: 88, rx: 18, ry: 11, a: 8, d: 10, z: 0, g: 'head' },
      { cx: 161, cy: 77, rx: 3.5, ry: 6, a: -20, d: 2.5, z: 0, g: 'head' },
      { cx: 72, cy: 194, rx: 7, ry: 34, a: -3, d: 6.5, z: 10, g: 'legA', pv: [72, 162] },
      { cx: 74, cy: 229, rx: 9.5, ry: 4.5, a: 0, d: 7.5, z: 10, g: 'legA', pv: [72, 162] },
      { cx: 128, cy: 194, rx: 7, ry: 34, a: 3, d: 6.5, z: 10, g: 'legB', pv: [128, 162] },
      { cx: 126, cy: 229, rx: 9.5, ry: 4.5, a: 0, d: 7.5, z: 10, g: 'legB', pv: [128, 162] }
    ],
    bg:
      // sun
      '<circle cx="38" cy="68" r="12"/>' +
      [0, 45, 90, 135, 180, 225, 270, 315].map(function (a) {
        var r = a * Math.PI / 180, c = Math.cos(r), s = Math.sin(r);
        return '<path d="M' + (38 + c * 16).toFixed(1) + ' ' + (68 + s * 16).toFixed(1) + 'L' + (38 + c * 21).toFixed(1) + ' ' + (68 + s * 21).toFixed(1) + '"/>';
      }).join('') +
      // dunes
      '<path d="M14 238 Q50 226 86 238 T158 238 T198 234" />' +
      '<path d="M14 250 Q40 242 70 250 T130 248 T198 246" />' +
      // little palm
      '<path d="M178 236 Q181 210 186 192"/><path d="M186 192 Q174 186 166 194 M186 192 Q196 184 198 196 M186 192 Q182 180 172 180 M186 192 Q192 178 198 182"/>' +
      '<circle cx="184" cy="196" r="2"/><circle cx="189" cy="196" r="2"/>',
    deco:
      // kilim saddle blanket
      '<path d="M68 132 Q95 96 124 132 L120 164 L71 164 Z"/>' +
      '<path d="M73 154 L80 146 L87 154 L94 146 L101 154 L108 146 L115 154"/>' +
      '<path d="M78 138 L95 124 L112 138"/>' +
      '<circle cx="74" cy="168" r="2.2"/><circle cx="84" cy="168" r="2.2"/><circle cx="95" cy="168" r="2.2"/><circle cx="106" cy="168" r="2.2"/><circle cx="117" cy="168" r="2.2"/>' +
      // face
      '<circle cx="176" cy="84" r="2.2" fill="#000"/><path d="M183 92 Q186 94 189 92"/><circle cx="187" cy="85" r="0.9" fill="#000"/>' +
      // knees
      '<path d="M66 200 Q72 203 78 200 M122 200 Q128 203 134 200"/>'
  };

  var TURTLE = {
    key: 'turtle', mode: 'flat', ids: { tl: 53, tr: 74, bl: 77, br: 98 },
    title: { ar: 'سلحفاة قوريا', fr: 'La tortue de Kuriat' },
    tagline: { ar: 'تسبح فوق الورقة', fr: 'Elle nage au-dessus de la page' },
    ground: [105, 150], place: [105, 150], scale: 0.9,
    groups: {
      flL: { pivot: [90, 112], anim: 'flL' }, flR: { pivot: [120, 112], anim: 'flR' },
      blL: { pivot: [92, 196], anim: 'blL' }, blR: { pivot: [118, 196], anim: 'blR' },
      head: { pivot: [105, 98], anim: 'thead' }, tail: { pivot: [105, 206], anim: 'ttail' }
    },
    parts: [
      { cx: 80, cy: 206, rx: 17, ry: 8, a: -35, d: 3, z: -2, g: 'blL' },
      { cx: 130, cy: 206, rx: 17, ry: 8, a: 35, d: 3, z: -2, g: 'blR' },
      { cx: 60, cy: 124, rx: 34, ry: 11, a: -22, d: 3.5, z: -2, g: 'flL' },
      { cx: 150, cy: 124, rx: 34, ry: 11, a: 22, d: 3.5, z: -2, g: 'flR' },
      { cx: 105, cy: 214, rx: 4.5, ry: 10, a: 0, d: 3, z: -2, g: 'tail' },
      { cx: 105, cy: 80, rx: 15, ry: 19, a: 0, d: 10, z: 2, g: 'head' },
      { cx: 105, cy: 152, rx: 44, ry: 58, a: 0, d: 20, z: 4 }
    ],
    bg:
      '<path d="M16 58 Q26 52 36 58 T56 58"/><path d="M150 60 Q160 54 170 60 T190 60"/>' +
      '<path d="M16 246 Q30 238 44 246 T72 246 T100 246"/><path d="M130 248 Q144 240 158 248 T186 248"/>' +
      '<circle cx="168" cy="84" r="3"/><circle cx="175" cy="74" r="2"/><circle cx="171" cy="66" r="1.3"/>' +
      '<circle cx="30" cy="186" r="2.5"/><circle cx="36" cy="177" r="1.6"/>' +
      // starfish
      '<path d="M36 222 L40 230 L49 230 L42 235 L45 244 L36 238 L27 244 L30 235 L23 230 L32 230 Z"/>' +
      // fish
      '<path d="M160 212 Q172 200 186 212 Q172 224 160 212 Z M160 212 L152 205 L152 219 Z"/><circle cx="179" cy="210" r="1.2" fill="#000"/>' +
      // seagrass
      '<path d="M22 254 Q18 236 24 222 M28 254 Q30 240 26 228 M188 254 Q192 238 186 226"/>',
    deco:
      // shell rim + scutes
      '<ellipse cx="105" cy="152" rx="37" ry="50"/>' +
      '<path d="M96 116 L114 116 L119 132 L105 142 L91 132 Z"/>' +
      '<path d="M91 132 L105 142 L119 132 L122 156 L105 166 L88 156 Z"/>' +
      '<path d="M88 156 L105 166 L122 156 L118 180 L105 190 L92 180 Z"/>' +
      '<path d="M96 116 L80 112 M114 116 L130 112 M91 132 L70 132 M119 132 L140 132 M88 156 L68 160 M122 156 L142 160 M92 180 L76 186 M118 180 L134 186"/>' +
      // face
      '<circle cx="98" cy="72" r="2.3" fill="#000"/><circle cx="112" cy="72" r="2.3" fill="#000"/>' +
      '<path d="M99 84 Q105 89 111 84"/>' +
      // flipper spots
      '<circle cx="52" cy="124" r="3"/><circle cx="66" cy="118" r="2.5"/><circle cx="158" cy="124" r="3"/><circle cx="144" cy="118" r="2.5"/>'
  };

  var PAGES = [CAMEL, TURTLE];

  function markerList(page) {
    return ['tl', 'tr', 'bl', 'br'].map(function (k) {
      return { id: page.ids[k], x: MPOS[k][0], y: MPOS[k][1], s: MS };
    });
  }

  function partEllipse(p, fill) {
    return '<ellipse cx="' + p.cx + '" cy="' + p.cy + '" rx="' + p.rx + '" ry="' + p.ry +
      '" transform="rotate(' + p.a + ' ' + p.cx + ' ' + p.cy + ')" fill="' + fill + '"/>';
  }

  function pageSVG(page, opts) {
    opts = opts || {};
    var f = "'Baloo Bhaijaan 2', 'Noto Sans Arabic', sans-serif";
    var s = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + PAGE_W + ' ' + PAGE_H + '"' +
      (opts.size ? ' width="' + PAGE_W + 'mm" height="' + PAGE_H + 'mm"' : '') + '>';
    s += '<rect width="' + PAGE_W + '" height="' + PAGE_H + '" fill="#fff"/>';
    markerList(page).forEach(function (m) { s += markerSVG(m.id, m.x, m.y, m.s); });
    // header
    s += '<g font-family="' + f + '" text-anchor="middle" fill="#000">' +
      '<text x="105" y="20" font-size="9" font-weight="800">' + page.title.ar + ' · ' + page.title.fr + '</text>' +
      '<text x="105" y="30" font-size="4.6" font-weight="500">لوّن ثمّ صوّر بالتطبيق  ·  Colorie, puis scanne avec l’appli</text>' +
      '</g>';
    // frame
    s += '<rect x="' + REGION.x + '" y="' + REGION.y + '" width="' + REGION.w + '" height="' + REGION.h +
      '" rx="6" fill="none" stroke="#000" stroke-width="0.8"/>';
    s += '<g fill="none" stroke="#000" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round">' + page.bg + '</g>';
    // body parts back-to-front: white fill hides lines of parts behind
    s += '<g stroke="#000" stroke-width="1.4">';
    page.parts.forEach(function (p) { s += partEllipse(p, '#fff'); });
    s += '</g>';
    s += '<g fill="none" stroke="#000" stroke-width="1" stroke-linecap="round" stroke-linejoin="round">' + page.deco + '</g>';
    // footer
    s += '<g font-family="' + f + '" text-anchor="middle" fill="#000">' +
      '<text x="105" y="276" font-size="7" font-weight="800">Lawwen · لوّن</text>' +
      '<text x="105" y="285" font-size="3.8" font-weight="500">لا تلوّن المربّعات السوداء في الزوايا  ·  Ne colorie pas les carrés noirs des coins</text>' +
      '</g>';
    s += '</svg>';
    return s;
  }

  return {
    PAGE_W: PAGE_W, PAGE_H: PAGE_H, REGION: REGION, WHITE_PTS: WHITE_PTS,
    PAGES: PAGES, markerList: markerList, pageSVG: pageSVG, markerBits: markerBits
  };
})();
if (typeof module !== 'undefined') module.exports = LAWWEN;
