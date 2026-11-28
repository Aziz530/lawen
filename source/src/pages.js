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


  function star(cx, cy, r) {
    var d = '';
    for (var i = 0; i < 10; i++) {
      var a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.45 : r;
      d += (i ? 'L' : 'M') + (cx + Math.cos(a) * rr).toFixed(1) + ' ' + (cy + Math.sin(a) * rr).toFixed(1);
    }
    return '<path d="' + d + 'Z"/>';
  }
  function sunAt(cx, cy, r) {
    return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '"/>' +
      [0, 45, 90, 135, 180, 225, 270, 315].map(function (a) {
        var q = a * Math.PI / 180, c = Math.cos(q), s = Math.sin(q);
        return '<path d="M' + (cx + c * (r + 4)).toFixed(1) + ' ' + (cy + s * (r + 4)).toFixed(1) + 'L' + (cx + c * (r + 9)).toFixed(1) + ' ' + (cy + s * (r + 9)).toFixed(1) + '"/>';
      }).join('');
  }
  function E(cx, cy, rx, ry, a, d, z, g, pv) { var p = { cx: cx, cy: cy, rx: rx, ry: ry, a: a || 0, d: d, z: z || 0 }; if (g) p.g = g; if (pv) p.pv = pv; return p; }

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


  var FENNEC = {
    key: 'fennec', mode: 'stand', ids: { tl: 100, tr: 101, bl: 103, br: 113 },
    title: { ar: 'فنك الصحراء', fr: 'Le fennec du Sahara' },
    tagline: { ar: 'أذنين كبار باش يسمع الكل', fr: 'De grandes oreilles pour tout entendre' },
    ground: [105, 232], place: [105, 175], scale: 0.75,
    groups: { legA: { anim: 'legA' }, legB: { anim: 'legB' }, tail: { pivot: [70, 162], anim: 'tail' }, head: { pivot: [128, 158], anim: 'head' } },
    parts: [
      E(80, 204, 5, 26, 0, 5, -8, 'legB', [80, 180]), E(82, 230, 7, 3.5, 0, 5, -8, 'legB', [80, 180]),
      E(130, 204, 5, 26, 0, 5, -8, 'legA', [130, 180]), E(132, 230, 7, 3.5, 0, 5, -8, 'legA', [130, 180]),
      E(45, 175, 30, 13, -30, 11, 0, 'tail'),
      E(103, 172, 38, 21, 0, 17, 0),
      E(128, 96, 8, 22, -15, 3, 0, 'head'), E(150, 98, 8, 22, 15, 3, 0, 'head'),
      E(140, 130, 20, 17, 0, 15, 0, 'head'), E(160, 138, 12, 7, 5, 7, 0, 'head'),
      E(72, 206, 5.5, 26, 0, 5.5, 8, 'legA', [72, 182]), E(74, 231, 7.5, 3.5, 0, 5.5, 8, 'legA', [72, 182]),
      E(122, 206, 5.5, 26, 0, 5.5, 8, 'legB', [122, 182]), E(124, 231, 7.5, 3.5, 0, 5.5, 8, 'legB', [122, 182])
    ],
    bg: '<path d="M170 56 A15 15 0 1 0 186 80 A12 12 0 1 1 170 56Z"/>' + star(40, 62, 5) + star(70, 78, 3.5) + star(150, 60, 3) + star(185, 110, 4) +
      '<path d="M14 240 Q55 228 95 240 T170 238 T198 236"/><path d="M14 251 Q45 244 80 251 T150 249 T198 248"/>' +
      '<path d="M176 236 V196 M176 210 Q168 210 168 200 V192 M176 204 Q184 204 184 196 V186"/>',
    deco: '<path d="M130 82 L127 106 M150 84 L152 108"/><circle cx="146" cy="126" r="2.2" fill="#000"/><circle cx="171" cy="137" r="2" fill="#000"/>' +
      '<path d="M158 145 Q163 147 167 144"/><path d="M24 181 Q30 190 26 198"/><path d="M90 164 Q100 168 110 164"/>'
  };

  var FLAMINGO = {
    key: 'flamingo', mode: 'stand', ids: { tl: 133, tr: 134, bl: 145, br: 146 },
    title: { ar: 'نحّام بحيرة تونس', fr: 'Le flamant rose du lac de Tunis' },
    tagline: { ar: 'يوقف على ساق وحدة', fr: 'Il tient sur une seule patte' },
    ground: [105, 232], place: [105, 170], scale: 0.7,
    groups: { legA: { anim: 'legS' }, legB: { anim: 'legS2' }, wing: { pivot: [110, 130], anim: 'wing' }, head: { pivot: [124, 138], anim: 'head' }, tail: { pivot: [76, 136], anim: 'tail' } },
    parts: [
      E(98, 194, 2.4, 36, 0, 2.4, -5, 'legB', [98, 160]), E(102, 231, 6, 2.5, 0, 3, -5, 'legB', [98, 160]),
      E(66, 134, 11, 6, 20, 5, 0, 'tail'),
      E(100, 140, 32, 20, -10, 16, 0),
      E(130, 116, 5.5, 19, 20, 5.5, 0, 'head'), E(127, 88, 5.5, 16, -15, 5.5, 0, 'head'),
      E(137, 70, 10, 8, 0, 8, 0, 'head'), E(150, 77, 8, 4, 30, 4, 0, 'head'),
      E(94, 137, 22, 12, -10, 4, 15, 'wing'),
      E(110, 196, 2.8, 36, 0, 2.8, 5, 'legA', [110, 160]), E(114, 232, 6.5, 2.6, 0, 3, 5, 'legA', [110, 160])
    ],
    bg: sunAt(40, 66, 10) + '<path d="M14 238 Q30 233 46 238 T78 238 M120 238 Q136 233 152 238 T198 238"/><path d="M14 249 Q40 244 66 249 T118 249 T198 248"/>' +
      '<path d="M22 236 Q24 212 20 196 M28 236 Q26 214 32 200 M34 236 Q36 220 34 208"/>' +
      '<path d="M176 232 V150 H192 V232 M174 150 H194 L194 142 H174 Z M178 142 Q184 126 190 142 M184 126 V120"/><path d="M180 170 h8 M180 190 h8 M180 210 h8"/>',
    deco: '<circle cx="139" cy="67" r="1.7" fill="#000"/><path d="M152 79 L157 84"/><path d="M80 138 Q94 146 110 136 M84 132 Q96 140 108 130"/><path d="M107 196 Q110 198 113 196"/>'
  };

  var CAT = {
    key: 'cat', mode: 'stand', motion: 'still', ids: { tl: 152, tr: 154, bl: 280, br: 282 },
    title: { ar: 'قطّوس سيدي بوسعيد', fr: 'Le chat de Sidi Bou Saïd' },
    tagline: { ar: 'يستنّى قدّام الباب الأزرق', fr: 'Il attend devant la porte bleue' },
    ground: [110, 232], place: [110, 175], scale: 0.75,
    groups: { tail: { pivot: [86, 222], anim: 'tail' }, head: { pivot: [112, 168], anim: 'head' } },
    parts: [
      E(68, 220, 22, 5, -12, 4, -4, 'tail'),
      E(106, 196, 28, 34, 0, 20, 0),
      E(112, 220, 17, 12, 0, 9, 13),
      E(112, 210, 5, 22, 0, 5, -9), E(114, 231, 7, 3.2, 0, 4, -9),
      E(124, 211, 5.5, 22, 0, 5.5, 9), E(126, 232, 7.5, 3.4, 0, 4.5, 9),
      E(100, 124, 6.5, 11, -22, 3, 0, 'head'), E(132, 124, 6.5, 11, 22, 3, 0, 'head'),
      E(116, 145, 24, 20, 0, 18, 0, 'head')
    ],
    bg: '<path d="M18 232 V118 A27 27 0 0 1 72 118 V232"/><path d="M26 232 V120 A19 19 0 0 1 64 120 V232"/><path d="M45 101 V232"/>' +
      '<circle cx="35" cy="150" r="1.6"/><circle cx="55" cy="150" r="1.6"/><circle cx="35" cy="180" r="1.6"/><circle cx="55" cy="180" r="1.6"/><circle cx="35" cy="210" r="1.6"/><circle cx="55" cy="210" r="1.6"/>' +
      '<path d="M14 232 H198"/>' +
      '<path d="M160 232 L164 206 H188 L192 232"/><circle cx="170" cy="198" r="6"/><circle cx="182" cy="196" r="6"/><circle cx="176" cy="188" r="6"/><circle cx="186" cy="185" r="5"/>' +
      '<path d="M150 60 Q170 50 190 60 V96 H150 Z M150 78 H190 M163 60 V96 M177 60 V96"/>',
    deco: '<ellipse cx="108" cy="142" rx="2.5" ry="3.6" fill="#000"/><ellipse cx="124" cy="142" rx="2.5" ry="3.6" fill="#000"/>' +
      '<path d="M113 151 L119 151 L116 155 Z" fill="#000"/><path d="M116 155 Q112 160 108 157 M116 155 Q120 160 124 157"/>' +
      '<path d="M104 152 L88 149 M104 155 L89 158 M128 152 L144 149 M128 155 L143 158"/>' +
      '<path d="M86 176 Q92 180 90 188 M84 196 Q92 200 90 208 M126 176 Q120 180 122 188"/>'
  };

  var GOLDFINCH = {
    key: 'goldfinch', mode: 'stand', motion: 'hop', ids: { tl: 289, tr: 293, bl: 305, br: 308 },
    title: { ar: 'المقنين', fr: 'Le chardonneret' },
    tagline: { ar: 'العصفور اللي يغنّي أحلى غناية', fr: 'L’oiseau qui chante le plus joliment' },
    ground: [104, 178], place: [105, 170], scale: 0.9,
    groups: { tail: { pivot: [78, 146], anim: 'tail' }, wing: { pivot: [112, 134], anim: 'wing' }, head: { pivot: [124, 128], anim: 'head' } },
    parts: [
      E(98, 170, 2, 9, 0, 2, -4), E(110, 170, 2, 9, 0, 2, 4),
      E(62, 156, 19, 6, -25, 4, 0, 'tail'),
      E(100, 140, 30, 22, -10, 18, 0),
      E(132, 112, 16, 15, 0, 14, 0, 'head'), E(148, 115, 6.5, 3.6, 8, 3.5, 0, 'head'),
      E(95, 142, 22, 11, -15, 4, 16, 'wing')
    ],
    bg: '<path d="M14 186 Q80 176 130 180 T198 172"/><path d="M14 192 Q80 183 130 186 T198 178"/>' +
      '<ellipse cx="40" cy="200" rx="9" ry="4" transform="rotate(30 40 200)"/><ellipse cx="150" cy="194" rx="9" ry="4" transform="rotate(-25 150 194)"/><ellipse cx="176" cy="168" rx="9" ry="4" transform="rotate(-40 176 168)"/>' +
      '<g transform="translate(0 16)"><path d="M158 108 V56 Q176 36 194 56 V108 Z M164 108 V52 M170 108 V45 M176 108 V42 M182 108 V45 M188 108 V52 M158 82 H194 M156 108 H196 M176 42 V36"/></g>' +
      sunAt(36, 62, 9) + '<path d="M30 240 Q60 228 90 240 T150 240 T198 238"/>',
    deco: '<circle cx="136" cy="108" r="2.2" fill="#000"/><path d="M141 100 Q152 110 141 124"/><path d="M80 140 L104 134 M82 146 L106 142"/><path d="M95 172 L100 176 L104 172 M107 172 L112 176 L116 172"/>'
  };

  var HEDGEHOG = {
    key: 'hedgehog', mode: 'stand', ids: { tl: 328, tr: 330, bl: 352, br: 353 },
    title: { ar: 'القنفود', fr: 'Le hérisson' },
    tagline: { ar: 'صغير وعندو برشا شوك', fr: 'Petit, mais plein de piquants' },
    ground: [105, 224], place: [105, 172], scale: 0.85,
    groups: { legA: { anim: 'legA' }, legB: { anim: 'legB' }, head: { pivot: [130, 192], anim: 'head' } },
    parts: [
      E(82, 214, 4.5, 9, 0, 4, -10, 'legB', [82, 205]), E(122, 214, 4.5, 9, 0, 4, -10, 'legA', [122, 205]),
      E(100, 186, 42, 28, 0, 27, 0),
      E(134, 176, 4.5, 5.5, 0, 3, 0, 'head'), E(144, 196, 17, 11, 15, 10, 0, 'head'),
      E(88, 216, 5, 9, 0, 4.5, 10, 'legA', [88, 207]), E(128, 216, 5, 9, 0, 4.5, 10, 'legB', [128, 207])
    ],
    bg: sunAt(40, 66, 10) + '<path d="M14 226 H198"/><path d="M24 226 l4 -10 l4 10 M150 226 l4 -12 l4 12 l4 -9 l4 9 M60 226 l3 -8 l3 8"/>' +
      '<circle cx="170" cy="90" r="9"/><path d="M170 81 Q172 74 176 72"/><circle cx="150" cy="70" r="7"/><path d="M150 63 Q151 58 155 56"/>' +
      '<path d="M30 160 V196 M24 166 Q30 156 36 166 M24 176 Q30 166 36 176"/><circle cx="30" cy="150" r="6"/><circle cx="30" cy="150" r="2"/>' +
      '<path d="M14 240 Q60 232 105 240 T198 238"/>',
    deco: '<path d="M64 186 L70 172 L74 184 L80 166 L86 182 L92 162 L98 180 L104 160 L110 180 L116 164 L120 182 L126 170 L130 186"/>' +
      '<path d="M72 198 L78 190 L84 198 L90 188 L96 198 L102 188 L108 198 L114 190 L120 198"/>' +
      '<circle cx="146" cy="191" r="2.2" fill="#000"/><circle cx="159" cy="202" r="2.6" fill="#000"/><path d="M146 204 Q151 207 155 205"/>'
  };

  var FISH = {
    key: 'fish', mode: 'stand', motion: 'swim', hover: 34, ids: { tl: 354, tr: 356, bl: 366, br: 368 },
    title: { ar: 'حوتة قرقنة', fr: 'Le poisson de Kerkennah' },
    tagline: { ar: 'يعوم ويلعب في البحر', fr: 'Il nage et joue dans la mer' },
    ground: [105, 182], place: [105, 160], scale: 0.75,
    groups: { tail: { pivot: [58, 145], anim: 'fin' }, fin: { pivot: [112, 150], anim: 'wing' } },
    parts: [
      E(102, 112, 22, 9, -8, 3, 0), E(98, 178, 13, 6, 10, 3, 0),
      E(42, 145, 18, 22, 0, 4, 0, 'tail'),
      E(106, 145, 52, 30, 0, 18, 0),
      E(116, 154, 12, 6, 25, 2.5, 18, 'fin')
    ],
    bg: '<circle cx="168" cy="86" r="4"/><circle cx="176" cy="72" r="2.6"/><circle cx="172" cy="60" r="1.6"/><circle cx="34" cy="96" r="3"/><circle cx="40" cy="84" r="2"/>' +
      '<path d="M22 254 Q18 230 26 212 M30 254 Q34 236 28 222 M184 254 Q190 232 182 214"/>' +
      '<path d="M60 254 L60 214 M75 254 L75 214 M90 254 L90 214 M105 254 L105 214 M120 254 L120 214 M135 254 L135 214 M150 254 L150 214 M60 224 H150 M60 240 H150"/>' +
      '<path d="M16 56 Q26 50 36 56 T56 56 M150 52 Q160 46 170 52 T190 52"/>',
    deco: '<circle cx="138" cy="136" r="6"/><circle cx="139" cy="136" r="2.6" fill="#000"/><path d="M152 152 Q156 155 158 151"/><path d="M128 120 Q120 145 128 170"/>' +
      '<path d="M98 128 Q104 134 98 140 M110 128 Q116 134 110 140 M86 140 Q92 146 86 152 M98 150 Q104 156 98 162 M110 150 Q116 156 110 162 M74 132 Q80 138 74 144"/>' +
      '<path d="M30 132 L50 145 L30 158"/>'
  };

  var BOAT = {
    key: 'boat', mode: 'stand', motion: 'rock', ids: { tl: 378, tr: 393, bl: 414, br: 452 },
    title: { ar: 'فلوكة المهدية', fr: 'La barque de Mahdia' },
    tagline: { ar: 'تخرج للصيد مع الفجر', fr: 'Elle part pêcher à l’aube' },
    ground: [105, 214], place: [105, 165], scale: 0.75,
    groups: { flag: { pivot: [97, 84], anim: 'flag' } },
    parts: [
      E(97, 140, 2.2, 54, 0, 2.2, -2),
      E(122, 136, 22, 40, 12, 2, 4),
      E(106, 89, 9, 4.5, 0, 1.2, 0, 'flag'),
      E(126, 184, 14, 10, 0, 10, 0),
      E(105, 202, 58, 16, 0, 18, 0)
    ],
    bg: sunAt(44, 66, 10) + '<path d="M150 70 q5 -5 10 0 q5 -5 10 0 M164 90 q4 -4 8 0 q4 -4 8 0"/>' +
      '<path d="M14 222 Q30 215 46 222 T78 222 T110 222 T142 222 T174 222 T198 220"/><path d="M14 236 Q34 229 54 236 T94 236 T134 236 T174 236 T198 234"/><path d="M14 249 Q40 243 66 249 T118 249 T198 247"/>' +
      '<path d="M22 214 V150 H38 V214 M20 150 H40 V142 H20 Z M24 142 V128 H36 V142 M30 128 V120"/><path d="M26 170 H34 M26 190 H34"/>',
    deco: '<path d="M122 100 L134 170 M110 120 L140 115 M108 140 L138 140 M108 158 L136 162"/>' +
      '<circle cx="120" cy="184" r="3"/><circle cx="132" cy="184" r="3"/>' +
      '<path d="M60 202 Q72 194 84 202 Q72 210 60 202 Z M60 202 L54 197 L54 207 Z"/><path d="M100 196 V210 M104 196 V210 M108 196 V210 M112 196 V210 M98 196 Q106 188 114 196"/>' +
      '<path d="M52 196 H158"/>'
  };

  var OLIVE = {
    key: 'olive', mode: 'stand', motion: 'still', ids: { tl: 464, tr: 474, bl: 530, br: 536 },
    title: { ar: 'زيتونة صفاقس', fr: 'L’olivier de Sfax' },
    tagline: { ar: 'تعطينا الزيتون والزيت', fr: 'Il nous donne olives et huile' },
    ground: [105, 234], place: [105, 172], scale: 0.62,
    groups: { canopy: { pivot: [105, 175], anim: 'sway' } },
    parts: [
      E(105, 190, 10, 44, 0, 9, 0),
      E(105, 140, 42, 22, 0, 16, 0, 'canopy'), E(78, 118, 32, 24, 0, 14, 0, 'canopy'),
      E(132, 116, 32, 24, 0, 15, 0, 'canopy'), E(105, 94, 32, 23, 0, 15, 0, 'canopy'),
      E(70, 132, 3.2, 4.6, 0, 3, 15, 'canopy'), E(92, 106, 3.2, 4.6, 0, 3, 16, 'canopy'), E(120, 92, 3.2, 4.6, 0, 3, 16, 'canopy'),
      E(140, 128, 3.2, 4.6, 0, 3, 16, 'canopy'), E(110, 146, 3.2, 4.6, 0, 3, 17, 'canopy'), E(152, 108, 3.2, 4.6, 0, 3, 15, 'canopy'),
      E(84, 146, 3.2, 4.6, 0, 3, 16, 'canopy')
    ],
    bg: sunAt(176, 60, 10) + '<path d="M14 236 H198"/><path d="M14 248 Q50 241 90 248 T160 247 T198 246"/>' +
      '<path d="M156 236 Q148 214 160 198 H176 Q188 214 180 236 Z M162 198 V188 H174 V198 M158 188 H178"/>' +
      '<path d="M26 236 L30 214 H62 L66 236 Z M30 214 Q46 196 62 214"/><circle cx="38" cy="210" r="3"/><circle cx="46" cy="208" r="3"/><circle cx="54" cy="210" r="3"/>',
    deco: '<path d="M60 116 L70 110 M88 128 L98 122 M118 108 L128 102 M140 120 L150 116 M96 86 L106 82 M120 136 L130 132 M74 140 L82 136 M150 130 L158 126 M100 146 L94 140"/>' +
      '<path d="M102 180 Q106 196 102 212 M108 190 Q111 204 108 222 M98 230 L105 222 L112 230"/>'
  };

  var PAGES = [CAMEL, TURTLE, FENNEC, FLAMINGO, CAT, GOLDFINCH, HEDGEHOG, FISH, BOAT, OLIVE];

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
    // header: Arabic title, French title, instruction
    s += '<g font-family="' + f + '" text-anchor="middle" fill="#000">' +
      '<text x="105" y="17" font-size="8.5" font-weight="800">' + page.title.ar + '</text>' +
      '<text x="105" y="26" font-size="6" font-weight="800">' + page.title.fr + '</text>' +
      '<text x="105" y="33" font-size="3.6" font-weight="500">لوّن ثمّ صوّر بالتطبيق  ·  Colorie, puis scanne avec l’appli</text>' +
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
