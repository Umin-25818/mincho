// 라온이 그림 (오리지널 SVG). Raon.svg({stage, mood, items}) / Raon.icon(id) / Raon.face()
(function (global) {
  // 라온이: 애니 스타일, 회색(귀·앞머리·등·꼬리) + 베이지(얼굴·가슴·발) 두 가지 털
  var K = {
    line: '#4b3d35', grey: '#a3a4aa', greyShade: '#86878e', beige: '#e6cca6', beigeShade: '#d2b38b', muzzle: '#f3e2c6',
    ink: '#1d1714', pink: '#f59a9a', tongue: '#ef7f86', mouth: '#b9505a', tear: '#8fd0ff'
  };
  var LW = 2.4;  // 선 굵기

  // ---------- 아이템 그림 (머리·목·옷 위치는 라온 몸 좌표 기준) ----------
  var ITEM_ART = {
    // 배경
    house: '<g><path d="M2 120 L34 92 L66 120 Z" fill="#c0704f"/><rect x="8" y="118" width="52" height="64" rx="4" fill="#f0c27a"/><path d="M24 182 v-24 a10 10 0 0 1 20 0 v24z" fill="#6b4329"/></g>',
    window: '<g><rect x="128" y="22" width="58" height="52" rx="6" fill="#fff4cf" stroke="#d9b56a" stroke-width="4"/><path d="M157 22 v52 M128 48 h58" stroke="#d9b56a" stroke-width="3"/><circle cx="172" cy="36" r="7" fill="#ffd25e"/></g>',
    brick: '<g opacity=".9"><rect x="0" y="0" width="200" height="150" fill="#e9b7a0"/><g stroke="#d49a80" stroke-width="2" fill="none"><path d="M0 25h200M0 50h200M0 75h200M0 100h200M0 125h200"/><path d="M30 0v25M90 0v25M150 0v25M60 25v25M120 25v25M180 25v25M30 50v25M90 50v25M150 50v25M60 75v25M120 75v25M180 75v25M30 100v25M90 100v25M150 100v25M60 125v25M120 125v25M180 125v25"/></g></g>',
    // 바닥
    cushion: '<ellipse cx="100" cy="186" rx="70" ry="13" fill="#f2a0b5"/><ellipse cx="100" cy="182" rx="62" ry="9" fill="#f7c1cf"/>',
    pot: '<g><path d="M162 168 h26 l-4 24 h-18z" fill="#c9764e"/><circle cx="168" cy="156" r="7" fill="#ff8fa3"/><circle cx="181" cy="154" r="7" fill="#ffd25e"/><circle cx="175" cy="146" r="7" fill="#b59cff"/><path d="M175 168 v-14" stroke="#4f9a59" stroke-width="3"/></g>',
    // 장난감
    ball: '<g><circle cx="160" cy="178" r="13" fill="#ff6b6b"/><path d="M147 178 a13 13 0 0 0 26 0" fill="#ffd25e"/><path d="M149 171 q11 6 22 0" stroke="#fff" stroke-width="2.5" fill="none"/></g>',
    bone: '<g transform="translate(150 178) rotate(-18)"><rect x="-16" y="-5" width="32" height="10" rx="5" fill="#fff5e1" stroke="#d8c29a" stroke-width="2"/><circle cx="-17" cy="-5" r="6" fill="#fff5e1" stroke="#d8c29a" stroke-width="2"/><circle cx="-17" cy="5" r="6" fill="#fff5e1" stroke="#d8c29a" stroke-width="2"/><circle cx="17" cy="-5" r="6" fill="#fff5e1" stroke="#d8c29a" stroke-width="2"/><circle cx="17" cy="5" r="6" fill="#fff5e1" stroke="#d8c29a" stroke-width="2"/></g>',
    // 옷 (몸통 위)
    padding: '<g><path d="M62 128 q38 -16 76 0 l6 40 q-44 14 -88 0z" fill="#f7c948"/><path d="M60 140 q40 10 80 0 M58 154 q42 10 84 0" stroke="#e0ac24" stroke-width="3" fill="none"/><path d="M100 126 v44" stroke="#e0ac24" stroke-width="3"/><path d="M64 126 q36 12 72 0 q-4 -8 -36 -10 q-32 2 -36 10z" fill="#ffd96a"/></g>',
    stripe: '<g><path d="M64 128 q36 -14 72 0 l5 38 q-41 12 -82 0z" fill="#fefefe"/><path d="M62 138 q38 8 76 0 M61 150 q39 8 78 0 M60 162 q40 8 80 0" stroke="#5b8def" stroke-width="5" fill="none"/></g>',
    cape: '<g><path d="M66 124 q34 -6 68 0 l16 50 q-50 14 -100 0z" fill="#5a4bd6"/><path d="M80 150 l3 6 7 1 -5 5 1 7 -6 -3 -6 3 1 -7 -5 -5 7 -1z M118 158 l2 4 5 1 -4 3 1 5 -4 -2 -4 2 1 -5 -4 -3 5 -1z" fill="#ffd25e"/></g>',
    tux: '<g><path d="M62 128 q38 -14 76 0 l6 40 q-44 14 -88 0z" fill="#2b2b33"/><path d="M88 124 l12 44 12 -44z" fill="#fff"/><circle cx="100" cy="146" r="2.5" fill="#2b2b33"/><circle cx="100" cy="156" r="2.5" fill="#2b2b33"/></g>',
    // 목
    bandana: '<g><path d="M70 122 q30 12 60 0 l-30 26z" fill="#e5484d"/><path d="M78 126 l8 6 M92 130 l8 6 M108 130 l8 -6 M120 126 l-6 6" stroke="#fff" stroke-width="2"/></g>',
    bowtie: '<g><path d="M100 128 l-16 -9 v18z M100 128 l16 -9 v18z" fill="#1f1f27"/><circle cx="100" cy="128" r="4" fill="#3a3a46"/></g>',
    medal: '<g><path d="M86 120 l14 22 14 -22" stroke="#e5484d" stroke-width="5" fill="none"/><circle cx="100" cy="148" r="10" fill="#f2c14e" stroke="#d29b1c" stroke-width="2.5"/><text x="100" y="152" font-size="10" text-anchor="middle" fill="#8a5a00" font-weight="700">1</text></g>',
    key: '<g><path d="M84 120 q16 14 32 0" stroke="#d9a93b" stroke-width="2.5" fill="none"/><circle cx="100" cy="138" r="6" fill="none" stroke="#e0b444" stroke-width="3"/><path d="M100 144 v12 h4 M100 151 h3" stroke="#e0b444" stroke-width="3" fill="none"/></g>',
    // 머리
    ribbon: '<g transform="translate(128 52)"><path d="M0 0 l-14 -9 v18z M0 0 l14 -9 v18z" fill="#ff5f7e"/><circle r="4.5" fill="#ff8aa1"/></g>',
    beanie: '<g><path d="M60 70 q40 -50 80 0 q-40 -10 -80 0z" fill="#6cc3a8"/><rect x="58" y="64" width="84" height="12" rx="6" fill="#4fa88d"/><circle cx="100" cy="32" r="8" fill="#fff"/></g>',
    crown: '<g><path d="M78 56 l6 -20 10 12 6 -16 6 16 10 -12 6 20z" fill="#f2c14e" stroke="#d29b1c" stroke-width="2"/><circle cx="100" cy="46" r="2.5" fill="#e5484d"/></g>',
    flower: '<g>' + [70, 84, 100, 116, 130].map(function (x, i) {
      var y = 60 - (i === 2 ? 10 : i % 2 ? 6 : 0);
      var col = ['#ff9ab0', '#ffd25e', '#ffffff', '#b59cff', '#ff9ab0'][i];
      return '<circle cx="' + x + '" cy="' + y + '" r="7" fill="' + col + '" stroke="#f08aa2" stroke-width="1.5"/><circle cx="' + x + '" cy="' + y + '" r="2" fill="#f2b33d"/>';
    }).join('') + '</g>',
    veil: '<g><path d="M64 60 q36 -32 72 0 l14 64 q-50 10 -100 0z" fill="#ffffff" stroke="#e8e2f0" stroke-width="2" opacity=".92"/></g>',
    veilband: '<path d="M68 54 q32 -22 64 0" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round"/><circle cx="100" cy="42" r="5" fill="#ffd6e0"/>'
  };
  var ITEM_LAYER = {
    house: 'bg', window: 'bg', brick: 'bg', cushion: 'floor', pot: 'floor', ball: 'toy', bone: 'toy',
    padding: 'body', stripe: 'body', cape: 'body', tux: 'body',
    bandana: 'neck', bowtie: 'neck', medal: 'neck', key: 'neck',
    ribbon: 'head', beanie: 'head', crown: 'head', flower: 'head', veil: 'headback'
  };

  function L(extra) {
    extra = extra || '';
    var w = LW, m = extra.match(/ stroke-width="([\d.]+)"/);
    if (m) { w = m[1]; extra = extra.replace(m[0], ''); }
    return ' stroke="' + K.line + '" stroke-width="' + w + '" stroke-linejoin="round" stroke-linecap="round"' + extra;
  }

  var DEFS = '<defs><linearGradient id="raonIris" x1="0" y1="0" x2="0" y2="1">' +
    '<stop offset="0" stop-color="#1e140f"/><stop offset=".6" stop-color="#4a2c1c"/><stop offset="1" stop-color="#8a5a37"/></linearGradient></defs>';

  function dog(mood) {
    var full = mood === 'full';
    var s = '';
    // 꼬리 (회색, 위로 말림)
    var tail = full ? 'M128 150 q28 -2 24 -30 q-2 -8 -10 -4' : 'M128 162 q22 2 22 -16';
    s += '<path d="' + tail + '" stroke="' + K.line + '" stroke-width="12" fill="none" stroke-linecap="round"/>';
    s += '<path d="' + tail + '" stroke="' + K.grey + '" stroke-width="7.5" fill="none" stroke-linecap="round"/>';
    // 몸: 회색 등 + 베이지 가슴
    s += '<path d="M66 160 C66 134 82 124 100 124 C118 124 134 134 134 160 C134 176 120 184 100 184 C80 184 66 176 66 160 Z" fill="' + K.grey + '"' + L() + '/>';
    s += '<path d="M78 134 C88 128 112 128 122 134 C124 156 114 174 100 180 C86 174 76 156 78 134 Z" fill="' + K.beige + '"/>';
    s += '<path d="M90 146 l3 5 l3 -5 M104 152 l3 5 l3 -5" stroke="' + K.beigeShade + '" stroke-width="1.6" fill="none" stroke-linecap="round"/>';
    // 앞발 (베이지)
    s += '<ellipse cx="86" cy="181" rx="11" ry="8" fill="' + K.beige + '"' + L() + '/><ellipse cx="114" cy="181" rx="11" ry="8" fill="' + K.beige + '"' + L() + '/>';
    s += '<path d="M83 185 v-3 M89 185 v-3 M111 185 v-3 M117 185 v-3" stroke="' + K.line + '" stroke-width="1.4" stroke-linecap="round"/>';
    return s;
  }

  function ears(sad) {
    var s = '';
    [-1, 1].forEach(function (k) {
      var X = function (x) { return (100 + k * (x - 100)).toFixed(1); };
      var d;
      if (sad) d = 'M' + X(58) + ' 64 C' + X(42) + ' 70 ' + X(34) + ' 90 ' + X(36) + ' 112 L' + X(42) + ' 104 L' + X(45) + ' 115 L' + X(51) + ' 104 L' + X(57) + ' 111 C' + X(58) + ' 94 ' + X(62) + ' 80 ' + X(68) + ' 72 Z';
      else d = 'M' + X(62) + ' 60 C' + X(48) + ' 38 ' + X(26) + ' 32 ' + X(14) + ' 40 C' + X(15) + ' 52 ' + X(22) + ' 60 ' + X(30) + ' 63 Q' + X(27) + ' 70 ' + X(36) + ' 71 Q' + X(36) + ' 78 ' + X(46) + ' 76 Q' + X(48) + ' 79 ' + X(52) + ' 78 Z';
      s += '<path d="' + d + '" fill="' + K.grey + '"' + L() + '/>';
      if (!sad) s += '<path d="M' + X(52) + ' 58 C' + X(42) + ' 48 ' + X(32) + ' 45 ' + X(24) + ' 46" stroke="' + K.greyShade + '" stroke-width="2" fill="none" stroke-linecap="round"/>';
    });
    return s;
  }

  function eyes(mood) {
    var s = '';
    if (mood === 'full') {
      s += '<path d="M69 98 Q80 85 91 98 M109 98 Q120 85 131 98"' + L(' fill="none" stroke-width="3.6"') + '/>';
      return s;
    }
    [80, 120].forEach(function (x, i) {
      s += '<ellipse cx="' + x + '" cy="97" rx="10.5" ry="13" fill="url(#raonIris)"' + L(' stroke-width="2"') + '/>';
      s += '<ellipse cx="' + x + '" cy="99" rx="5" ry="6.5" fill="#120b08"/>';
      s += '<ellipse cx="' + (x - 3.5) + '" cy="91.5" rx="4.2" ry="5" fill="#fff"/>';
      s += '<circle cx="' + (x + 4) + '" cy="104" r="2.2" fill="#fff" opacity=".9"/>';
      s += '<circle cx="' + (x + 5) + '" cy="92" r="1.2" fill="#fff" opacity=".8"/>';
      // 윗눈매 (굵은 선)
      s += '<path d="M' + (x - 10.5) + ' 95 Q' + x + ' 73 ' + (x + 10.5) + ' 95"' + L(' fill="none" stroke-width="3"') + '/>';
      if (mood === 'sad') {
        s += '<ellipse cx="' + x + '" cy="106" rx="9" ry="4" fill="' + K.tear + '" opacity=".75"/>';
        s += '<path d="M' + (x + (i ? 8 : -8)) + ' 108 q' + (i ? 3 : -3) + ' 10 0 18 q' + (i ? -4 : 4) + ' -6 0 -18z" fill="' + K.tear + '"/>';
      }
    });
    if (mood === 'sad') s += '<path d="M68 80 Q74 76 86 79 M132 80 Q126 76 114 79"' + L(' fill="none" stroke-width="2.4"') + '/>';
    return s;
  }

  function head(mood) {
    var sad = mood === 'sad', full = mood === 'full';
    var s = DEFS + ears(sad);
    // 얼굴 (베이지) + 볼 털
    s += '<path d="M100 46 C130 46 150 62 151 86 L159 95 L150 99 L157 110 L146 111 C140 126 122 135 100 135 C78 135 60 126 54 111 L43 110 L50 99 L41 95 L49 86 C50 62 70 46 100 46 Z" fill="' + K.beige + '"' + L() + '/>';
    // 앞머리 그림자
    s += '<path d="M56 84 Q100 70 144 84 L144 90 Q100 78 56 90 Z" fill="' + K.beigeShade + '" opacity=".55"/>';
    // 앞머리 (회색, 뾰족한 끝)
    s += '<path d="M51 84 C51 58 72 43 100 43 C128 43 149 58 149 84 Q144 74 137 80 Q129 67 119 76 Q111 63 100 72 Q89 63 81 76 Q71 67 63 80 Q56 74 51 84 Z" fill="' + K.grey + '"' + L() + '/>';
    s += '<path d="M80 52 Q90 48 98 50 M108 50 Q118 50 126 56" stroke="' + K.greyShade + '" stroke-width="2" fill="none" stroke-linecap="round"/>';
    // 바보털
    s += '<path d="M101 44 C96 32 103 24 112 22 C105 29 105 35 108 44 Z" fill="' + K.grey + '"' + L(' stroke-width="2"') + '/>';
    // 주둥이
    s += '<ellipse cx="100" cy="115" rx="17" ry="11.5" fill="' + K.muzzle + '"/>';
    s += eyes(mood);
    // 볼터치 (빗금)
    var blushOp = full ? '.85' : '.5';
    s += '<ellipse cx="66" cy="112" rx="8" ry="4.5" fill="' + K.pink + '" opacity="' + blushOp + '"/><ellipse cx="134" cy="112" rx="8" ry="4.5" fill="' + K.pink + '" opacity="' + blushOp + '"/>';
    s += '<path d="M62 113 l3 -3 M66 113 l3 -3 M130 113 l3 -3 M134 113 l3 -3" stroke="#e07a7a" stroke-width="1.3" stroke-linecap="round" opacity="' + blushOp + '"/>';
    // 코
    s += '<path d="M94 109 Q100 105.5 106 109 Q105 114.5 100 115.5 Q95 114.5 94 109 Z" fill="' + K.ink + '"/>';
    s += '<ellipse cx="97.6" cy="109" rx="1.8" ry="1" fill="#fff" opacity=".7"/>';
    // 입
    if (full) {
      s += '<path d="M91 118 Q100 132 109 118 Q100 121 91 118 Z" fill="' + K.mouth + '"' + L(' stroke-width="2"') + '/>';
      s += '<path d="M95 124 Q100 130 105 124 Q100 122 95 124 Z" fill="' + K.tongue + '"/>';
    } else if (sad) {
      s += '<path d="M93 123 Q96 119 100 121 Q104 119 107 123"' + L(' fill="none" stroke-width="2"') + '/>';
    } else {
      s += '<path d="M92 118 Q96 123 100 119 Q104 123 108 118"' + L(' fill="none" stroke-width="2"') + '/>';
      // 배고픔 땀방울
      s += '<path d="M146 66 q5 8 0 12 q-5 -4 0 -12z" fill="' + K.tear + '"' + L(' stroke-width="1.4"') + '/>';
    }
    return s;
  }

  function layer(items, name) {
    return (items || []).filter(function (id) { return ITEM_LAYER[id] === name; })
      .map(function (id) { return ITEM_ART[id] || ''; }).join('');
  }

  // stage: baby | teen | adult, mood: full | hungry | sad
  function svg(o) {
    o = o || {};
    var stage = o.stage || 'adult', mood = o.mood || 'hungry', items = o.items || [];
    var bodyScale = { baby: 0.62, teen: 0.8, adult: 1 }[stage];
    var headScale = { baby: 0.9, teen: 0.94, adult: 1 }[stage];
    // 몸은 바닥(y=188) 기준으로, 머리는 몸 위에 얹어요
    var bodyTop = 188 - (188 - 116) * bodyScale;
    var headDy = bodyTop - 116;               // 머리를 몸에 맞춰 내림
    var bodyT = 'translate(100 188) scale(' + bodyScale + ') translate(-100 -188)';
    var headT = 'translate(0 ' + headDy.toFixed(1) + ') translate(100 132) scale(' + headScale + ') translate(-100 -132)';
    var s = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" role="img" aria-label="라온이">';
    s += layer(items, 'bg');
    s += '<ellipse cx="100" cy="190" rx="' + (46 * bodyScale + 6) + '" ry="6" fill="#000" opacity=".08"/>';
    s += layer(items, 'floor');
    s += '<g transform="' + bodyT + '">' + dog(mood) + layer(items, 'body') + '</g>';
    s += '<g transform="' + headT + '">' + layer(items, 'headback') + layer(items, 'neck') + head(mood) + layer(items, 'head') +
      (items.indexOf('veil') >= 0 ? ITEM_ART.veilband : '') + '</g>';
    s += layer(items, 'toy');
    s += '</svg>';
    return s;
  }

  function face() { // 앱 아이콘용 얼굴
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><rect width="200" height="200" fill="#bfeee0"/>' +
      '<g transform="translate(100 104) scale(1.12) translate(-100 -88)">' + head('full') + '</g></svg>';
  }

  function icon(id) { // 상점 카드용 아이템 그림
    var box = {
      bg: '0 0 200 200', floor: '20 150 170 50', toy: '135 155 50 40', body: '50 105 100 75', neck: '62 108 76 56', head: '40 20 120 70', headback: '40 20 120 150'
    }[ITEM_LAYER[id]] || '0 0 200 200';
    if (id === 'house') box = '0 86 70 100';
    if (id === 'window') box = '120 14 74 68';
    if (id === 'pot') box = '155 136 40 60';
    if (id === 'ribbon') box = '108 38 40 30';
    if (id === 'veil') box = '36 22 128 150';
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="' + box + '">' + (ITEM_ART[id] || '') + '</svg>';
  }

  global.Raon = { svg: svg, face: face, icon: icon };
})(typeof window !== 'undefined' ? window : globalThis);
