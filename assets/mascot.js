/* ============================================================
   极地小企鹅船长 · 纯 SVG 吉祥物与装饰组件（离线可用，适配深浅主题）
   ============================================================ */
(function (w) {
  'use strict';

  var SCARVES = {
    '1': '#e8a13c', // 西欧 · 琥珀咖啡
    '2': '#4fb3a5', // 北欧与东欧 · 极光青
    '3': '#db6d5c', // 北美 · 枫叶红
    '5': '#a882dd', // 俄罗斯与中亚 · 雪原紫
    '6': '#ef8354', // 东亚与东南亚 · 灯笼橘
    '9': '#6fa8dc'  // 大洋洲 · 海洋蓝
  };

  var PENG_LINES = [
    '别慌，先把会做的拿下！',
    '慢慢来，每天喝一点墨水（不是海水）。',
    '案例四段式：冲突、观点、Tool、解决！',
    '做错的题都是还没驯服的小鱼干。',
    '一起加油，期末稳稳上岸～',
    '喝口热水，休息 30 秒再看下一题！'
  ];

  /* 基础小企鹅（viewBox 0 0 120 120）
   * kind: normal | explorer | cheer | think | book | fish | cool | sleepy
   */
  function peng(kind, size, scarfColor, extraClass) {
    kind = kind || 'normal';
    size = size || 72;
    var scarf = scarfColor || '#e8a13c';
    var eyes = '', beak = '', wings = '', hat = '', prop = '', extra = '';

    if (kind === 'cheer') {
      eyes = '<path d="M44 48 Q50 41 56 48" fill="none" stroke="#111c28" stroke-width="3" stroke-linecap="round"/>' +
             '<path d="M64 48 Q70 41 76 48" fill="none" stroke="#111c28" stroke-width="3" stroke-linecap="round"/>';
      beak = '<path d="M53 53 Q60 51 67 53 L60 63 Z" fill="#f59e0b" stroke="#c9780a" stroke-width="1.4" stroke-linejoin="round"/>' +
             '<ellipse cx="60" cy="58" rx="3.2" ry="2" fill="#e26d5c"/>';
      wings = '<path d="M31 52 C12 44 10 24 21 19 C30 25 34 38 37 48 Z" fill="#1f3044" stroke="#14202e" stroke-width="1.8" stroke-linejoin="round"/>' +
              '<path d="M89 52 C108 44 110 24 99 19 C90 25 86 38 83 48 Z" fill="#1f3044" stroke="#14202e" stroke-width="1.8" stroke-linejoin="round"/>';
      extra = '<g fill="#e8a13c"><circle cx="20" cy="10" r="2.5"/><circle cx="101" cy="10" r="2.5"/></g>';
    } else if (kind === 'think') {
      eyes = '<circle cx="50" cy="48" r="3.8" fill="#111c28"/><circle cx="71" cy="48" r="3.2" fill="#111c28"/>' +
             '<path d="M44 41 L55 39" stroke="#26384d" stroke-width="2.4" stroke-linecap="round"/>';
      beak = '<ellipse cx="60" cy="58" rx="5" ry="3.6" fill="#f59e0b" stroke="#c9780a" stroke-width="1.2"/>';
      wings = '<path d="M30 50 C17 58 16 78 26 84 C31 78 33 66 35 54 Z" fill="#1f3044" stroke="#14202e" stroke-width="1.8"/>' +
              '<path d="M90 50 C100 52 106 58 98 66 C94 63 88 60 86 56 Z" fill="#1f3044" stroke="#14202e" stroke-width="1.8"/>';
      prop = '<g transform="rotate(28 95 56)"><rect x="92" y="36" width="6" height="32" rx="2" fill="#f2b84b" stroke="#b87b14" stroke-width="1.2"/><path d="M92 68 L98 68 L95 75 Z" fill="#f7f3ea" stroke="#b87b14" stroke-width="1"/></g>';
      extra = '<path d="M88 24 C92 30 91 35 87 35 C83 35 82 30 88 24 Z" fill="#7cc4e8" opacity=".85"/>';
    } else if (kind === 'book') {
      eyes = '<circle cx="50" cy="48" r="3" fill="#111c28"/><circle cx="70" cy="48" r="3" fill="#111c28"/>' +
             '<circle cx="50" cy="48" r="9" fill="none" stroke="#d99b2b" stroke-width="2.2"/><circle cx="70" cy="48" r="9" fill="none" stroke="#d99b2b" stroke-width="2.2"/><path d="M59 48 L61 48" stroke="#d99b2b" stroke-width="2.2"/>';
      beak = '<path d="M53 54 Q60 52 67 54 Q64 61 60 61 Q56 61 53 54 Z" fill="#f59e0b"/>';
      wings = '<path d="M30 50 C17 58 16 78 28 86 L34 76 L35 54 Z" fill="#1f3044" stroke="#14202e" stroke-width="1.8"/><path d="M90 50 C103 58 104 78 92 86 L86 76 L85 54 Z" fill="#1f3044" stroke="#14202e" stroke-width="1.8"/>';
      prop = '<path d="M32 78 Q48 74 60 80 Q72 74 88 78 L88 98 Q72 94 60 100 Q48 94 32 98 Z" fill="#e8a13c" stroke="#b87319" stroke-width="1.6" stroke-linejoin="round"/>' +
             '<path d="M37 81 Q49 78 59 83 L59 96 Q49 91 37 94 Z" fill="#fffaf0"/><path d="M83 81 Q71 78 61 83 L61 96 Q71 91 83 94 Z" fill="#fffaf0"/>';
    } else if (kind === 'fish') {
      eyes = '<path d="M45 48 Q50 43 55 48" fill="none" stroke="#111c28" stroke-width="2.6" stroke-linecap="round"/><circle cx="70" cy="48" r="3.6" fill="#111c28"/>';
      beak = '<path d="M53 54 Q60 52 67 54 Q64 61 60 61 Q56 61 53 54 Z" fill="#f59e0b"/>';
      wings = '<path d="M30 50 C17 58 16 78 26 84 C31 78 33 66 35 54 Z" fill="#1f3044" stroke="#14202e" stroke-width="1.8"/><path d="M90 50 C103 58 102 78 90 84 C87 76 86 64 85 54 Z" fill="#1f3044" stroke="#14202e" stroke-width="1.8"/>';
      prop = '<g transform="translate(60 86) rotate(-10)"><ellipse cx="0" cy="0" rx="18" ry="9" fill="#6fa8dc" stroke="#3f78ad" stroke-width="1.5"/><path d="M16 0 L27 -8 L27 8 Z" fill="#6fa8dc" stroke="#3f78ad" stroke-width="1.5" stroke-linejoin="round"/><circle cx="-9" cy="-2" r="1.8" fill="#111c28"/></g>';
    } else if (kind === 'cool') {
      eyes = '<rect x="38" y="41" width="20" height="12" rx="5" fill="#111c28"/><rect x="62" y="41" width="20" height="12" rx="5" fill="#111c28"/><rect x="56" y="44" width="8" height="3" fill="#111c28"/><path d="M41 44 L47 44" stroke="#ffffff" stroke-width="1.6" stroke-linecap="round" opacity=".7"/><path d="M65 44 L71 44" stroke="#ffffff" stroke-width="1.6" stroke-linecap="round" opacity=".7"/>';
      beak = '<path d="M54 55 L67 55 Q64 60 57 59 Z" fill="#f59e0b" stroke="#c9780a" stroke-width="1.1"/>';
      wings = '<path d="M30 50 C17 58 16 78 26 84 C31 78 33 66 35 54 Z" fill="#1f3044" stroke="#14202e" stroke-width="1.8"/><path d="M90 50 C103 58 104 78 94 84 C89 78 87 66 85 54 Z" fill="#1f3044" stroke="#14202e" stroke-width="1.8"/>';
    } else {
      // normal / explorer
      eyes = '<circle cx="50" cy="47" r="4.6" fill="#111c28"/><circle cx="70" cy="47" r="4.6" fill="#111c28"/><circle cx="51.5" cy="45.5" r="1.4" fill="#ffffff"/><circle cx="71.5" cy="45.5" r="1.4" fill="#ffffff"/>';
      beak = '<path d="M53 54 Q60 52 67 54 Q64 61 60 61 Q56 61 53 54 Z" fill="#f59e0b" stroke="#c9780a" stroke-width="1.2"/>';
      wings = '<path d="M30 50 C17 58 16 78 26 84 C31 78 33 66 35 54 Z" fill="#1f3044" stroke="#14202e" stroke-width="1.8"/>' +
              '<path d="M90 50 C103 58 104 78 94 84 C89 78 87 66 85 54 Z" fill="#1f3044" stroke="#14202e" stroke-width="1.8"/>';
      if (kind === 'explorer') {
        hat = '<path d="M34 27 C34 7 86 7 86 27 Z" fill="#e8a13c" stroke="#b87319" stroke-width="2"/>' +
              '<rect x="31" y="24" width="58" height="8.5" rx="4.2" fill="#c97d20" stroke="#9e5f11" stroke-width="1.2"/>' +
              '<circle cx="60" cy="7" r="7" fill="#f7f3ea" stroke="#c9bfa8" stroke-width="1.5"/>';
        prop = '<g transform="translate(60 84)"><circle cx="0" cy="0" r="13" fill="#f7f3ea" stroke="#c9780a" stroke-width="2.2"/><path d="M0 -10 L4 2 L0 0 L-4 2 Z" fill="#db6d5c"/><circle cx="0" cy="0" r="1.8" fill="#26384d"/></g>';
      }
    }

    return '<svg class="peng-svg ' + (extraClass || '') + '" width="' + size + '" height="' + size + '" viewBox="0 0 120 120" fill="none" aria-hidden="true">' +
      '<ellipse cx="60" cy="108" rx="30" ry="5.5" fill="#6fa8dc" opacity=".2"/>' +
      '<ellipse cx="45" cy="103" rx="11" ry="5.5" fill="#f59e0b" stroke="#c9780a" stroke-width="1.4"/>' +
      '<ellipse cx="75" cy="103" rx="11" ry="5.5" fill="#f59e0b" stroke="#c9780a" stroke-width="1.4"/>' +
      wings +
      '<path d="M28 62 C28 30 43 20 60 20 C77 20 92 30 92 62 C92 88 79 104 60 104 C41 104 28 88 28 62 Z" fill="#26384d" stroke="#14202e" stroke-width="2"/>' +
      '<ellipse cx="60" cy="76" rx="23" ry="25" fill="#f7f3ea"/>' +
      '<path d="M37 48 C37 35 52 33 60 40 C68 33 83 35 83 48 C83 60 74 65 60 63 C46 65 37 60 37 48 Z" fill="#f7f3ea"/>' +
      hat +
      '<ellipse cx="41" cy="55" rx="4.8" ry="2.8" fill="#f28b8b" opacity=".6"/>' +
      '<ellipse cx="79" cy="55" rx="4.8" ry="2.8" fill="#f28b8b" opacity=".6"/>' +
      eyes + beak +
      '<rect x="32" y="62" width="56" height="11" rx="5.5" fill="' + scarf + '"/>' +
      '<path d="M44 63 V72 M76 63 V72" stroke="rgba(0,0,0,.18)" stroke-width="2"/>' +
      '<path d="M68 71 H80 L82 89 L67 88 Z" fill="' + scarf + '" stroke="rgba(0,0,0,.12)" stroke-width="1"/>' +
      '<path d="M69 85 L80 86" stroke="rgba(255,255,255,.35)" stroke-width="1.6" stroke-linecap="round"/>' +
      prop + extra +
    '</svg>';
  }

  function tinyMark(uid) {
    switch (uid) {
      case '1': return '<path d="M-5 -3 H5 V3 A5 5 0 0 1 -5 3 Z" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M5 -2 H8 A2 2 0 0 1 8 2 H5" fill="none" stroke="currentColor" stroke-width="1.8"/>';
      case '2': return '<path d="M0 -7 V7 M-6 -3.5 L6 3.5 M-6 3.5 L6 -3.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>';
      case '3': return '<path d="M0 -7 L2 -2 L7 -3 L4 2 L7 5 L1.5 5 L0 8 L-1.5 5 L-7 5 L-4 2 L-7 -3 L-2 -2 Z" fill="currentColor"/>';
      case '5': return '<path d="M-6 4 V-2 A6 5 0 0 1 6 -2 V4 Z M-8 6 H8" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><circle cx="0" cy="-8" r="1.6" fill="currentColor"/>';
      case '6': return '<ellipse cx="0" cy="0" rx="6" ry="6.5" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M-4 -8 H4 M-4 8 H4 M-3 -5 V5 M3 -5 V5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>';
      case '9': return '<path d="M-8 1 Q-4 -4 0 1 T8 1 M-8 6 Q-4 1 0 6 T8 6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>';
      default: return '<circle cx="0" cy="0" r="4" fill="currentColor"/>';
    }
  }

  function unitBadge(uid, cover) {
    var color = SCARVES[uid] || '#e8a13c';
    return '<div class="u-peng-badge" style="--scarf:' + color + '" title="本单元小企鹅 · 掌握度 ' + cover + '%">' +
      '<svg width="52" height="52" viewBox="-26 -26 52 52" aria-hidden="true">' +
        '<circle cx="0" cy="0" r="23" fill="' + color + '" fill-opacity=".14" stroke="' + color + '" stroke-opacity=".45" stroke-width="1.5"/>' +
        '<g transform="translate(0,3)">' +
          '<path d="M-12 -1 C-12 -13 -5 -17 0 -17 C5 -17 12 -13 12 -1 C12 10 8 16 0 16 C-8 16 -12 10 -12 -1 Z" fill="#26384d" stroke="#14202e" stroke-width="1.4"/>' +
          '<ellipse cx="0" cy="7" rx="8" ry="8.5" fill="#f7f3ea"/>' +
          '<path d="M-8 -1 C-8 -7 -2 -8 0 -5 C2 -8 8 -7 8 -1 C8 4 4 6 0 5 C-4 6 -8 4 -8 -1 Z" fill="#f7f3ea"/>' +
          '<circle cx="-3.6" cy="0" r="1.5" fill="#111c28"/><circle cx="3.6" cy="0" r="1.5" fill="#111c28"/>' +
          '<path d="M-2 3 Q0 2 2 3 L0 5.5 Z" fill="#f59e0b"/>' +
          '<rect x="-11" y="5" width="22" height="5" rx="2.5" fill="' + color + '"/>' +
        '</g>' +
        '<g transform="translate(14,-13)" style="color:' + color + '"><circle cx="0" cy="0" r="9.5" fill="#fffaf0"/><g transform="scale(0.85)">' + tinyMark(uid) + '</g></g>' +
      '</svg></div>';
  }

  function heroScene(line) {
    var tags = '<span class="sym s1">CQ</span><span class="sym s2">1–3</span><span class="sym s3">5·6·9</span><span class="sym s4">A/B</span><span class="sym s5">100</span>';
    var mini = peng('explorer', 210, '#e8a13c').replace('width="210" height="210"', 'x="55" y="48" width="210" height="210"');
    var miniFish = peng('normal', 56, '#4fb3a5').replace('width="56" height="56"', 'x="246" y="196" width="56" height="56"');
    return '<div class="hero-peng-wrap" data-act="peng-poke" title="点一下小企鹅船长">' +
      '<div class="hero-bubble" id="heroBubble">' + (line || PENG_LINES[0]) + '<i></i></div>' +
      '<svg class="hero-peng-svg" viewBox="0 0 320 300" aria-hidden="true">' +
        '<circle cx="160" cy="156" r="112" fill="none" stroke="var(--line)" stroke-width="1.5" stroke-dasharray="4 6"/>' +
        '<circle cx="160" cy="156" r="88" fill="none" stroke="var(--line-soft)" stroke-width="1"/>' +
        '<g fill="var(--accent)" opacity=".7">' +
          '<path d="M42 52 L44 59 L51 61 L44 63 L42 70 L40 63 L33 61 L40 59 Z"/>' +
          '<circle cx="276" cy="64" r="3"/><circle cx="48" cy="188" r="2.5"/><circle cx="290" cy="156" r="2.5"/>' +
        '</g>' +
        '<g fill="var(--teal)" opacity=".55">' +
          '<circle cx="70" cy="92" r="2.5"/><circle cx="254" cy="112" r="2"/><circle cx="110" cy="34" r="2"/><circle cx="218" cy="38" r="2.5"/>' +
        '</g>' +
        // 冰浮岛
        '<path d="M50 258 L270 258 L246 286 L74 286 Z" fill="rgba(111,168,220,.38)"/>' +
        '<ellipse cx="160" cy="256" rx="112" ry="20" fill="#d9edf7" opacity=".95"/>' +
        '<ellipse cx="160" cy="253" rx="92" ry="13" fill="#eef7fc"/>' +
        // 小浪花
        '<path d="M24 286 Q34 279 44 286 T64 286 M256 290 Q266 283 276 290 T296 290" fill="none" stroke="var(--teal)" stroke-width="2.5" stroke-linecap="round" opacity=".7"/>' +
        mini + miniFish +
      '</svg>' +
      tags +
      '</div>';
  }

  function footprints(width) {
    var w = width || 110;
    var pair = function (x, y, r) {
      return '<g transform="translate(' + x + ',' + y + ') rotate(' + r + ')" fill="var(--accent)" opacity=".55">' +
        '<ellipse cx="-3" cy="0" rx="2" ry="3"/><ellipse cx="3" cy="0" rx="2" ry="3"/><ellipse cx="0" cy="-4" rx="1.6" ry="2.4"/></g>';
    };
    var out = '<svg class="peng-tracks" width="' + w + '" height="22" viewBox="0 0 ' + w + ' 22" aria-hidden="true">';
    for (var x = 8; x < w - 8; x += 20) out += pair(x, x % 40 < 20 ? 13 : 8, -14);
    return out + '</svg>';
  }

  function logoMark() {
    return '<span class="brand-peng" aria-hidden="true">' + peng('normal', 30, '#e8a13c') + '</span>';
  }

  window.Mascot = {
    peng: peng,
    unitBadge: unitBadge,
    heroScene: heroScene,
    footprints: footprints,
    logoMark: logoMark,
    lines: PENG_LINES
  };
})(window);
