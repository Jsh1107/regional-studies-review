/* ============================================================
   区域国别 · 期末复习室 —— 应用逻辑（纯原生 JS，无依赖）
   ============================================================ */
(function () {
  'use strict';

  var COURSE = window.COURSE || { units: [], qLianxitong: [], qVocab: [], qReading: [], cases: [], notes: {}, types: {}, examBlueprint: { sections: [] } };
  var UNITS = {}, NOTES = COURSE.notes || {}, TYPES = COURSE.types || {};
  COURSE.units.forEach(function (u) { UNITS[u.id] = u; });

  var TYPE_ORDER = { mcq: 0, tf: 1, vocab: 2, reading: 3, case: 4 };
  var KIND_ORDER = { '\u5355\u9009': 0, '\u591a\u9009': 1 };
  function typeRank(t) { return TYPE_ORDER[t] != null ? TYPE_ORDER[t] : 9; }
  function canonRank(q) {
    var kr = KIND_ORDER[q.kind] != null ? KIND_ORDER[q.kind] : 0;
    return typeRank(q.type) * 100000 + Number(q.unit || 0) * 1000 + kr;
  }
  var RAW_BANK = [].concat(COURSE.qLianxitong || [], COURSE.qVocab || [], COURSE.qReading || [], COURSE.cases || []);
  var BANK = RAW_BANK.map(function (q, i) { return { q: q, i: i }; }).sort(function (a, b) {
    return canonRank(a.q) - canonRank(b.q) || a.i - b.i;
  }).map(function (x) { return x.q; });
  var Q = {};
  BANK.forEach(function (q) { Q[q.id] = q; });

  var STATUS = {
    known:   { label: '会了',     hint: '能独立做对 / 讲清', key: '1' },
    fuzzy:   { label: '有点模糊', hint: '见过但拿不准',     key: '2' },
    unknown: { label: '不会',     hint: '完全没思路',       key: '3' }
  };
  var STATUS_CLS = { known: 'green', fuzzy: 'amber', unknown: 'red' };
  var STORE_KEY = 'region-studies-review.v1';
  var SESSION_KEY = 'region-studies-review.session.v1';
  var EXAM_KEY = 'region-studies-review.exam.v1';

  /* ---------------- 存储 ---------------- */
  function normalizeStore(d) {
    d = (d && typeof d === 'object') ? d : {};
    var records = {};
    if (d.records && typeof d.records === 'object') {
      Object.keys(d.records).forEach(function (id) {
        var r = d.records[id];
        if (Q[id] && r && STATUS[r.status]) records[id] = { status: r.status, ts: Number(r.ts) || 0, n: Math.max(1, Number(r.n) || 1) };
      });
    }
    var favs = [];
    if (Array.isArray(d.favs)) d.favs.forEach(function (id) { if (Q[id] && favs.indexOf(id) < 0) favs.push(id); });
    var best = null;
    if (d.examBest && typeof d.examBest === 'object' && typeof d.examBest.score === 'number') {
      best = { score: d.examBest.score, total: d.examBest.total || 100, ts: d.examBest.ts || 0 };
    }
    return { records: records, favs: favs, theme: d.theme === 'light' ? 'light' : 'dark', examBest: best };
  }
  function loadStore() { try { return normalizeStore(JSON.parse(localStorage.getItem(STORE_KEY) || 'null')); } catch (e) { return normalizeStore(null); } }
  var store = loadStore();
  function saveStore() { try { localStorage.setItem(STORE_KEY, JSON.stringify(store)); } catch (e) {} updateMini(); }

  function loadSession() {
    try {
      var s = JSON.parse(sessionStorage.getItem(SESSION_KEY) || 'null');
      if (!s || !Array.isArray(s.queue)) return null;
      s.queue = s.queue.filter(function (id) { return Q[id]; });
      if (!s.queue.length) return null;
      s.idx = Math.min(Math.max(0, Number(s.idx) || 0), s.queue.length - 1);
      s.results = (s.results && typeof s.results === 'object') ? s.results : {};
      s.answers = (s.answers && typeof s.answers === 'object') ? s.answers : {};
      s.shown = (s.shown && typeof s.shown === 'object') ? s.shown : {};
      s.title = String(s.title || '练习');
      s.back = String(s.back || '#/bank');
      s.done = !!s.done;
      return s;
    } catch (e) { return null; }
  }
  function saveSession() {
    try { if (ui.session) sessionStorage.setItem(SESSION_KEY, JSON.stringify(ui.session)); else sessionStorage.removeItem(SESSION_KEY); } catch (e) {}
  }
  function loadExam() {
    try {
      var e = JSON.parse(sessionStorage.getItem(EXAM_KEY) || 'null');
      if (!e || !e.paper || !Array.isArray(e.paper.sections)) return null;
      var ok = true;
      e.paper.sections.forEach(function (s) { (s.items || []).forEach(function (id) { if (!Q[id]) ok = false; }); });
      if (!ok) return null;
      e.answers = (e.answers && typeof e.answers === 'object') ? e.answers : {};
      e.ratings = (e.ratings && typeof e.ratings === 'object') ? e.ratings : {};
      return e;
    } catch (err) { return null; }
  }
  function saveExam() { try { if (ui.exam) sessionStorage.setItem(EXAM_KEY, JSON.stringify(ui.exam)); else sessionStorage.removeItem(EXAM_KEY); } catch (e) {} }

  /* ---------------- 状态 ---------------- */
  var ui = {
    bank: { q: '', unit: 'all', type: 'all', status: 'all', order: 'seq' },
    scope: { unit: null, type: null },
    custom: { units: null, types: null, order: 'random', count: 'all' },
    session: loadSession(),
    exam: loadExam(),
    pick: [],
    advanceTimer: null,
    examTimer: null,
    lastKey: null
  };
  ui.custom.units = new Set(COURSE.units.map(function (u) { return u.id; }));
  ui.custom.types = new Set(Object.keys(TYPES));

  /* ---------------- 工具 ---------------- */
  function pad2(n) { return (n < 10 ? '0' : '') + n; }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function stripTags(html) { return String(html || '').replace(/<[^>]*>/g, ' ').replace(/&[a-z#0-9]+;/gi, ' '); }
  var searchCache = {};
  function searchText(q) {
    if (!searchCache[q.id]) {
      var parts = [q.id, q.title, q.stem, q.stemZh, q.word, q.explainZh, q.source, q.topic, q.titleZh, q.context];
      if (q.options) q.options.forEach(function (o) { parts.push(o.en, o.zh); });
      if (q.story) parts = parts.concat(q.story);
      if (q.conflict) parts.push(q.conflict);
      if (q.keypoints) parts.push(q.keypoints);
      searchCache[q.id] = stripTags(parts.join(' ')).toLowerCase();
    }
    return searchCache[q.id];
  }
  function rec(id) { return store.records[id] || null; }
  function isFav(id) { return store.favs.indexOf(id) >= 0; }
  function toggleFav(id) {
    var i = store.favs.indexOf(id);
    if (i >= 0) { store.favs.splice(i, 1); saveStore(); return false; }
    store.favs.unshift(id); saveStore(); return true;
  }
  function shuffle(arr) {
    for (var i = arr.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = arr[i]; arr[i] = arr[j]; arr[j] = t; }
    return arr;
  }
  function pct(a, b) { return b ? Math.round(a / b * 1000) / 10 : 0; }
  function toast(msg) {
    var el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg; el.classList.add('show');
    clearTimeout(toast._t);
    toast._t = setTimeout(function () { el.classList.remove('show'); }, 1800);
  }
  function currentHash() { return location.hash || '#/'; }
  function go(hash) { if (location.hash === hash) render(); else location.hash = hash; }
  function parseRoute() {
    var raw = (location.hash || '#/').replace(/^#\/?/, '');
    var p = raw.split('/').filter(Boolean);
    try { return p.map(decodeURIComponent); } catch (e) { return p; }
  }
  function unitName(u) { return UNITS[u] ? UNITS[u].name : ('Unit ' + u); }
  function typeLabel(t) { return TYPES[t] ? TYPES[t].label : t; }
  function typeChip(q) {
    var t = TYPES[q.type] || { label: q.type, cls: '' };
    return '<span class="chip ' + t.cls + '">' + esc(t.label) + '</span>';
  }
  function statusChip(r) {
    if (!r) return '<span class="chip">未评</span>';
    return '<span class="chip ' + STATUS_CLS[r.status] + '">' + STATUS[r.status].label + '</span>';
  }
  function qDisplayTitle(q) {
    if (q.type === 'case') return q.title || q.id;
    if (q.type === 'vocab') return q.word || q.stem || q.id;
    return q.stem || q.title || q.id;
  }
  ui.zhOpen = {};
  ui.showAllZh = false;
  function hasQuestionZh(q) {
    if (q.type === 'case') return false;
    return !!(q.stemZh || (q.options && q.options.some(function (o) { return !!o.zh; })));
  }
  function isZhShown(qid) { return !!(ui.showAllZh || ui.zhOpen[qid]); }
  function zhToggleBtn(q) {
    if (!hasQuestionZh(q)) return '';
    var open = isZhShown(q.id);
    return '<div class="zh-toggle-row"><button type="button" class="zh-toggle' + (open ? ' on' : '') + '" data-act="toggle-zh" data-q="' + esc(q.id) + '">' +
      (open ? '▾ 收起中文翻译' : '▸ 显示中文翻译') + '</button></div>';
  }
  function zhAllBtn() {
    return '<button type="button" class="zh-all-btn' + (ui.showAllZh ? ' on' : '') + '" data-act="toggle-zh-all">' +
      (ui.showAllZh ? '中文翻译：全部显示' : '中文翻译：默认隐藏') + '</button>';
  }
  function sameSet(a, b) {
    if (!a || !b || a.length !== b.length) return false;
    var x = a.slice().sort(), y = b.slice().sort();
    for (var i = 0; i < x.length; i++) if (x[i] !== y[i]) return false;
    return true;
  }

  /* ---------------- 统计 ---------------- */
  function totals() {
    var t = { total: BANK.length, rated: 0, known: 0, fuzzy: 0, unknown: 0 };
    Object.keys(store.records).forEach(function (id) { var st = store.records[id].status; t.rated++; t[st]++; });
    t.unrated = t.total - t.rated;
    t.mastery = t.rated ? Math.round(t.known / t.rated * 100) : 0;
    t.coverage = pct(t.rated, t.total);
    return t;
  }
  function groupStats(qs) {
    var g = { total: qs.length, rated: 0, known: 0, fuzzy: 0, unknown: 0 };
    qs.forEach(function (q) { var r = rec(q.id); if (r) { g.rated++; g[r.status]++; } });
    g.unrated = g.total - g.rated;
    g.cover = pct(g.rated, g.total);
    g.mastery = g.rated ? Math.round(g.known / g.rated * 100) : 0;
    return g;
  }
  function unitQs(u) { return BANK.filter(function (q) { return q.unit === u; }); }
  function typeQs(t) { return BANK.filter(function (q) { return q.type === t; }); }
  function wrongList() { return BANK.filter(function (q) { var r = rec(q.id); return r && r.status !== 'known'; }); }
  function favList() { return BANK.filter(function (q) { return isFav(q.id); }); }

  /* ---------------- 顶栏 ---------------- */
  function updateMini() {
    var el = document.getElementById('miniProg');
    if (!el) return;
    var t = totals();
    el.innerHTML = '已评 <b>' + t.rated + '</b> / ' + t.total;
  }
  function navKey(route) {
    if (!route.length) return 'home';
    if (route[0] === 'review' || route[0] === 'unit') return 'review';
    if (route[0] === 'bank' || route[0] === 'practice') return 'bank';
    if (route[0] === 'exam') return 'exam';
    if (route[0] === 'stats') return 'stats';
    return '';
  }
  function updateChrome(route) {
    var key = navKey(route);
    Array.prototype.forEach.call(document.querySelectorAll('.nav a'), function (a) { a.classList.toggle('on', a.getAttribute('data-nav') === key); });
    updateMini();
  }
  function applyTheme() {
    document.documentElement.setAttribute('data-theme', store.theme);
    var btn = document.getElementById('themeBtn');
    if (btn) { btn.textContent = store.theme === 'dark' ? '☀' : '☾'; btn.title = store.theme === 'dark' ? '切换到浅色' : '切换到深色'; }
  }

  function wrap(inner) { return '<div class="container">' + inner + '</div>'; }
  function pageHead(eyebrow, title, desc) {
    return '<header class="page-head"><div class="eyebrow">' + esc(eyebrow) + '</div><h1>' + esc(title) + '</h1><p>' + desc + '</p></header>';
  }


  /* ---------------- 小企鹅伙伴 ---------------- */
  ui.buddyOpen = (function () { try { return sessionStorage.getItem('region-studies-review.buddyOpen') === '1'; } catch (e) { return false; } })();
  function decorateFooter() {
    if (!window.Mascot) return;
    var fi = document.querySelector('.footer-inner');
    if (fi && !fi.querySelector('.peng-tracks')) {
      var span = document.createElement('span');
      span.className = 'footer-peng-note';
      span.innerHTML = Mascot.footprints(100) + '<span>小企船长祝你顺利上岸</span>';
      fi.appendChild(span);
    }
  }
  decorateFooter();
  function setBuddyOpen(v) {
    ui.buddyOpen = v;
    try { sessionStorage.setItem('region-studies-review.buddyOpen', v ? '1' : '0'); } catch (e) {}
  }
  function buddyMessage(route) {
    var w = wrongList().length;
    if (!route.length) return '我是小企船长，陪你把这 ' + BANK.length + ' 题刷上岸！点我可换一句话～';
    if (route[0] === 'bank' || route[0] === 'review') return '先易后难慢慢来。' + (w ? '错题本里还有 ' + w + ' 条小鱼干等你收～' : '错题本是空的，继续保持！');
    if (route[0] === 'exam') return ui.exam && ui.exam.phase === 'done' ? '对照解析复盘一下，下次冲 90+' : '模拟卷 90 分钟，单选圈好关键词，先易后难！';
    if (route[0] === 'practice') return '看清题干再选～案例题记得用四段式英文思路。';
    if (route[0] === 'unit') return '每单元的三条 Tool 记住名字，案例直接套！';
    if (route[0] === 'stats') return w ? '错题本还剩 ' + w + ' 题，清完就是胜利！' : '错题本空空如也，太棒啦！';
    return '喝口水，伸个懒腰，继续加油～';
  }
  function updateBuddy(route, changed) {
    var box = document.getElementById('pengBuddy');
    if (!box || !window.Mascot) return;
    var inExamActive = route[0] === 'exam' && ui.exam && ui.exam.phase === 'active';
    if (inExamActive) { box.style.display = 'none'; return; }
    box.style.display = '';
    var key = route.join('/');
    if (changed || !ui.buddyText) {
      ui.buddyText = (ui.buddyTexts && ui.buddyTexts[key]) || buddyMessage(route);
      ui.buddyTexts = ui.buddyTexts || {};
      ui.buddyTexts[key] = ui.buddyText;
    }
    var bubble = ui.buddyOpen ?
      '<div class="buddy-bubble"><div class="bb-head"><span>小企船长</span><button class="bb-close" data-act="buddy-close" title="收起气泡" aria-label="收起气泡">×</button></div>' +
      '<div class="bb-text">' + esc(ui.buddyText) + '</div>' +
      '<div class="bb-links"><a href="#/exam">期末模拟卷</a><a href="#/bank">去刷题</a><a href="#/stats">错题本</a></div></div>' : '';
    box.innerHTML = bubble + '<button class="buddy-btn" data-act="buddy-toggle" title="和小企船长聊聊" aria-label="小企鹅助手">' +
      Mascot.peng(inExamActive ? 'think' : 'normal', 50, '#e8a13c') + '</button>';
  }

  /* ============================================================
     首页
     ============================================================ */
  function viewHome() {
    var t = totals(), s = ui.session;
    var resume = (s && !s.done) ? '<a class="btn ghost lg" href="#/practice">继续上次 · ' + esc(s.title) + '（' + Math.min(s.idx + 1, s.queue.length) + '/' + s.queue.length + '）</a>' : '';
    var cards = COURSE.units.map(function (u, i) {
      var g = groupStats(unitQs(u.id));
      return '<article class="unit-card" data-uid="' + u.id + '">' +
        (window.Mascot ? Mascot.unitBadge(u.id, g.cover) : '') +
        '<a class="card-main" href="#/unit/' + u.id + '">' +
          '<div class="num">' + esc(u.tag) + '</div>' +
          '<h3>' + esc(u.name) + '</h3>' +
          '<div class="en">' + esc(u.en) + '</div>' +
          '<p class="blurb">' + esc(u.blurb) + '</p>' +
        '</a>' +
        '<div class="meta"><span class="chip uc-chip">' + g.total + ' 道题</span><span class="chip green">已评 ' + g.rated + '</span><span class="chip pink">3 个案例</span></div>' +
        '<div class="prog-row"><div class="progress"><i style="width:' + g.cover + '%"></i></div><span>掌握 ' + g.mastery + '%</span></div>' +
        '<div class="actions"><a class="link" href="#/unit/' + u.id + '">单元复习 →</a><a class="link" href="#/bank/u/' + u.id + '">刷本单元题 →</a></div>' +
      '</article>';
    }).join('');
    var examRows = COURSE.examInfo.map(function (x) {
      return '<tr><td class="ek">' + esc(x.k) + '</td><td>' + esc(x.v) + '</td><td class="et">' + esc(x.tag) + '</td></tr>';
    }).join('');
    var best = store.examBest ? '<span class="chip accent">历史最好 ' + store.examBest.score + ' / ' + store.examBest.total + '</span>' : '';

    return '' +
      '<section class="hero"><div class="container hero-grid">' +
        '<div>' +
          '<div class="eyebrow">REGIONAL STUDIES · FINAL REVIEW</div>' +
          '<h1>区域国别<br><em>期末复习室</em></h1>' +
          '<p class="lead">' + COURSE.units.length + ' 个单元 · ' + COURSE.qLianxitong.length + ' 道学习通单选/判断题 · ' + COURSE.qVocab.length + ' 道词汇题 · ' + COURSE.qReading.length + ' 道阅读题 · ' + COURSE.cases.length + ' 个跨文化案例。按单元复习，最后用一份完整期末卷收口。</p>' +
          '<div class="hero-actions"><a class="btn lg" href="#/review">开始复习 →</a><a class="btn ghost lg" href="#/bank">浏览题库</a><a class="btn ghost lg" href="#/exam">期末模拟卷</a>' + resume + '</div>' +
        '</div>' +
        '<div class="hero-art">' + (window.Mascot ? Mascot.heroScene(ui.pengLine || Mascot.lines[0]) : '') + '</div>' +
      '</div><div class="container"><div class="stats-strip">' +
        '<div class="stat-cell"><div class="k">已评题目</div><div class="v">' + t.rated + '<small>/ ' + t.total + '</small></div></div>' +
        '<div class="stat-cell"><div class="k">掌握率</div><div class="v green">' + t.mastery + '<small>%</small></div></div>' +
        '<div class="stat-cell"><div class="k">错题本</div><div class="v red">' + wrongList().length + '<small>题</small></div></div>' +
        '<div class="stat-cell"><div class="k">我的收藏</div><div class="v amber">' + favList().length + '<small>题</small></div></div>' +
      '</div></div></section>' +

      '<section class="container"><div class="section-head"><div><h2>按单元复习</h2><p>每个单元都按同一结构整理：概览 → 视角与工具 → 阅读 → 案例。</p></div><a class="link" href="#/review">单元总览 →</a></div><div class="unit-grid">' + cards + '</div></section>' +

      '<section class="container"><div class="section-head"><div><h2>期末考试怎么考</h2><p>来自课程 PPT「Final Examination / 期末笔试」。</p></div>' + best + '</div>' +
        '<div class="panel" style="margin-bottom:14px"><table class="exam-table"><tbody>' + examRows + '</tbody></table></div>' +
        '<div style="display:flex;gap:12px;flex-wrap:wrap;align-items:center"><a class="btn" href="#/exam">进入期末模拟卷 →</a><span class="muted" style="font-size:13.5px">90 分钟 · 满分 100 · 按真实题型组卷，可重复组卷。</span></div>' +
      '</section>' +

      '<section class="container"><div class="section-head"><div><h2>怎么用</h2><p>三步把“看过”变成“会做”。</p></div></div><div class="steps">' +
        '<div class="step"><div class="n">STEP 01</div><h4>过单元</h4><p>先看每单元的概览、跨文化视角和三条 Tool，再看阅读与案例，把套路捋顺。</p><a class="link" href="#/review">单元复习 →</a></div>' +
        '<div class="step"><div class="n">STEP 02</div><h4>刷题自评</h4><p>选择/判断/词汇/阅读自动判分；案例先自己写四段英文分析（冲突 / 双方观点 / 适用 Tool / 解决方法），再对照英文范文自评。</p><a class="link" href="#/bank">浏览题库 →</a></div>' +
        '<div class="step"><div class="n">STEP 03</div><h4>期末卷收口</h4><p>按真实题型组一份 100 分卷：选择、判断、词汇、阅读、案例，限时 90 分钟，交卷即出分。</p><a class="link" href="#/exam">期末模拟卷 →</a></div>' +
      '</div></section>';
  }

  /* ============================================================
     单元总览 & 单元页
     ============================================================ */
  function viewReview() {
    var html = pageHead('UNIT REVIEW', '单元复习', '按单元过一遍：Regional Overview 与 Country Profiles 的考点、Intercultural Lens 的理论、三条 Toolkit、Cultural Reading 原文与 3 个 Blind Box 案例。');
    COURSE.units.forEach(function (u) {
      var g = groupStats(unitQs(u.id));
      html += '<section class="unit-banner" data-num="' + u.id + '" data-uid="' + u.id + '">' +
        '<div class="tag">' + esc(u.tag) + '</div><h1>' + esc(u.name) + ' <span class="muted" style="font-size:.5em;font-family:var(--sans);font-weight:400">' + esc(u.full) + '</span></h1>' +
        '<div class="en">' + esc(u.en) + '</div>' +
        '<p class="sub">' + esc(u.blurb) + '</p>' +
        '<div class="countries">' + esc(u.countries) + '</div>' +
        '<div class="u-actions"><a class="btn sm" href="#/unit/' + u.id + '">进入单元 →</a>' +
        '<a class="btn ghost sm" href="#/unit/' + u.id + '/lens">视角与工具</a>' +
        '<a class="btn ghost sm" href="#/unit/' + u.id + '/reading">Cultural Reading</a>' +
        '<a class="btn ghost sm" href="#/unit/' + u.id + '/cases">3 个案例</a>' +
        '<a class="btn ghost sm" href="#/bank/u/' + u.id + '">刷题（' + g.total + '）</a></div>' +
      '</section>';
    });
    return wrap(html);
  }

  var UNIT_TABS = [
    { k: 'overview', label: '单元概览' },
    { k: 'lens', label: '视角与工具' },
    { k: 'reading', label: 'Cultural Reading' },
    { k: 'cases', label: '案例分析' }
  ];

  function viewUnit(uid, tab) {
    var u = UNITS[uid], n = NOTES[uid];
    if (!n) return wrap(pageHead('UNIT', u.name, '暂无内容'));
    if (!UNIT_TABS.some(function (t) { return t.k === tab; })) tab = 'overview';
    var g = groupStats(unitQs(uid));
    var html = '<div class="unit-banner" data-num="' + uid + '" data-uid="' + uid + '">' +
      '<div class="tag">' + esc(u.tag) + '</div><h1>' + esc(u.name) + ' <span class="muted" style="font-size:.5em;font-family:var(--sans);font-weight:400">' + esc(u.full) + '</span></h1>' +
      '<div class="en">' + esc(u.en) + '</div>' +
      '<p class="sub">' + esc(u.blurb) + '</p>' +
      '<div class="u-actions"><a class="btn sm" href="#/bank/u/' + uid + '">刷本单元题（' + g.total + '）</a><a class="btn ghost sm" href="#/bank/u/' + uid + '/case">练案例分析（3）</a></div>' +
    '</div>';
    html += '<nav class="tabs">' + UNIT_TABS.map(function (t) {
      return '<a href="#/unit/' + uid + '/' + t.k + '" class="' + (t.k === tab ? 'on' : '') + '">' + t.label + '</a>';
    }).join('') + '</nav>';

    if (tab === 'overview') {
      html += '<div class="section-head" style="margin-top:8px"><div><h2>Regional Overview</h2><p>单元概览：地理、历史、政治、经济与文化的核心考点。</p></div></div>';
      n.overview.forEach(function (o, i) {
        html += '<div class="note-card"><h3><span class="no">' + pad2(i + 1) + '</span>' + o.h + '</h3><p>' + o.p + '</p></div>';
      });
      html += '<div class="section-head"><div><h2>Country Profiles</h2><p>国别名片：选择题与判断题的高频出处。</p></div></div><div class="profile-grid">';
      n.profiles.forEach(function (p) {
        html += '<div class="profile"><h4>' + esc(p.name) + '<small>' + esc(p.en) + '</small></h4><ul>' + p.points.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul></div>';
      });
      html += '</div>';
    } else if (tab === 'lens') {
      html += '<div class="lens-box"><div class="eyebrow">INTERCULTURAL LENS</div><h2>' + esc(n.lens.title) + '</h2><div class="zh">' + esc(n.lens.zh) + '</div>';
      n.lens.points.forEach(function (p, i) {
        html += '<div class="lens-point"><h4><span>' + pad2(i + 1) + '</span>' + esc(p.h) + '</h4><p>' + p.p + '</p></div>';
      });
      html += '</div>';
      html += '<div class="section-head"><div><h2>Intercultural Toolkit</h2><p>三条可操作的跨文化沟通工具：每条都有 Action Map（核心关注 → 可观察行为 → 建议回应）。</p></div></div>';
      n.toolkit.forEach(function (t) {
        html += '<div class="tool-card"><div class="tool-head"><div class="tool-num">' + t.n + '</div><div><h3>' + esc(t.name) + '</h3><div class="zh">' + esc(t.zh) + '</div></div></div>' +
          '<p class="tool-goal"><b>目标：</b>' + esc(t.goal) + '</p>' +
          (t.text ? '<p class="tool-text">' + esc(t.text) + '</p>' : '') +
          '<div class="tbl-wrap"><table class="action-map"><thead><tr><th>Core Focus</th><th>Observable Behavior</th><th>Recommended Response</th></tr></thead><tbody>' +
          t.map.map(function (m) { return '<tr><td class="f">' + esc(m.focus) + '</td><td>' + esc(m.behavior) + '</td><td class="r">' + esc(m.response) + '</td></tr>'; }).join('') +
          '</tbody></table></div>' + (t.reflect ? '<div class="tool-reflect"><b>Reflection：</b>' + esc(t.reflect) + '</div>' : '') + '</div>';
      });
      html += '<div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:6px"><a class="btn" href="#/bank/u/' + uid + '/vocab">练本单元词汇题 →</a><a class="btn ghost" href="#/unit/' + uid + '/cases">看本单元案例 →</a></div>';
    } else if (tab === 'reading') {
      var r = n.reading;
      html += '<div class="reading-head"><div class="k">CULTURAL READING · UNIT ' + pad2(Number(uid)) + '</div><h2>' + esc(r.title) + '</h2><div class="zh">' + esc(r.zh) + '</div>' + (r.author ? '<div class="by">' + esc(r.author) + '</div>' : '') + '</div>';
      if (r.intro) html += '<div class="reading-intro">' + esc(r.intro) + '</div>';
      html += '<div class="passage">' + r.paragraphs.map(function (p, i) {
        return '<p><span class="pn">' + pad2(i + 1) + '</span>' + esc(p) + '</p>';
      }).join('') + '</div>';
      html += '<div style="display:flex;gap:10px;flex-wrap:wrap;margin:16px 0 6px"><a class="btn" href="#/bank/u/' + uid + '/reading">做本篇阅读题（5 题）→</a><a class="btn ghost" href="#/bank/u/' + uid + '/vocab">练本篇词汇（' + COURSE.qVocab.filter(function (q) { return q.unit === uid; }).length + ' 题）</a></div>';
      var vs = COURSE.qVocab.filter(function (q) { return q.unit === uid; });
      html += '<div class="section-head"><div><h2>Words &amp; Expressions</h2><p>本单元阅读与 Tool 的核心词，全部来自课文与工具箱页面。</p></div></div>';
      html += '<div class="panel" style="padding:14px 18px"><div class="tbl-wrap"><table class="vocab-table"><thead><tr><th>Word</th><th>词性</th><th>释义</th><th>出处</th></tr></thead><tbody>' +
        vs.map(function (v) { return '<tr><td class="w">' + esc(v.word) + '<small>' + esc(v.ph || '') + '</small></td><td>' + esc(v.pos || '') + '</td><td>' + esc(v.options.filter(function (o) { return v.answer.indexOf(o.k) >= 0; })[0].zh) + '</td><td>' + esc(v.topic) + '</td></tr>'; }).join('') +
        '</tbody></table></div></div>';
    } else {
      var cs = COURSE.cases.filter(function (c) { return c.unit === uid; });
      html += '<div class="section-head" style="margin-top:8px"><div><h2>Blind Box Case Analysis</h2><p>每个案例都按考试要求拆成四块：矛盾点 · 双方观点 · 适用 Tool · 解决方法，并附课本 Analysis Questions 的参考思路。</p></div><a class="link" href="#/bank/u/' + uid + '/case">作为练习题做 →</a></div>';
      cs.forEach(function (c) { html += '<div class="case-card" id="case-' + c.id + '">' + caseCardHTML(c) + '</div>'; });
    }
    return wrap(html);
  }

  /* ---------------- 案例展示块（单元页与练习页共用） ---------------- */
  function modelAnswerHTML(c) {
    if (!c.essay || !c.essay.length) return '';
    return '<div class="model-answer">' +
      '<div class="ma-bar"><span class="ma-label">英文参考答案 · ENGLISH MODEL ANSWER</span>' +
      '<button class="btn ghost sm" data-act="copy-essay" data-id="' + esc(c.id) + '">复制范文</button></div>' +
      '<div class="ma-paper"><div class="ma-title-row">' + (window.Mascot ? Mascot.peng('book', 30, '#e8a13c') : '') + '<h4 class="ma-title">' + esc(c.essayTitle) + '</h4></div>' +
      c.essay.map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('') + '</div>' +
    '</div>';
  }
  function caseAnalysisHTML(c) {
    var html = modelAnswerHTML(c);
    html += '<details class="cn-breakdown"><summary>中文拆解与课本参考思路（点击展开 / 收起）</summary>';
    html += '<div class="case-grid">' +
      '<div class="case-block wide"><div class="k">① 矛盾点 CONFLICT</div><p>' + esc(c.conflict) + '</p></div>' +
      '<div class="case-block"><div class="k teal">② 双方观点 VIEWPOINTS</div>' +
        c.views.map(function (v) { return '<div class="view-row"><div class="who">' + esc(v.who) + '</div><div class="what">' + esc(v.view) + '</div></div>'; }).join('') +
      '</div>' +
      '<div class="case-block"><div class="k">③ 适用 Tool</div><p><b style="color:var(--ink)">' + esc(c.tool.name) + '</b></p><p style="margin-top:6px">' + esc(c.tool.why) + '</p></div>' +
      '<div class="case-block wide"><div class="k green">④ 解决方法 SOLUTIONS</div><ol class="case-sol">' + c.solution.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ol></div>' +
    '</div>';
    html += '<div class="case-qa"><div class="k mono" style="font-size:10.5px;letter-spacing:.18em;color:var(--accent);margin-bottom:8px">ANALYSIS QUESTIONS · 参考思路</div>' +
      c.questions.map(function (qa) { return '<div class="qa"><div class="q">Q：' + esc(qa.q) + '</div><div class="a"><b>参考思路：</b>' + esc(qa.a) + '</div></div>'; }).join('') + '</div>';
    html += '<div class="sol-block key" style="margin-top:12px"><div class="k">关键点</div><p>' + esc(c.keypoints) + '</p></div>';
    html += '</details>';
    return html;
  }
  function copyEssay(id) {
    var c = Q[id];
    if (!c || !c.essay) return;
    var text = c.essayTitle + '\n' + c.essay.join('\n\n');
    function ok() { toast('英文范文已复制（含标题）'); }
    function fallback() {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); ok(); } catch (e) { toast('复制失败，请手动选中复制'); }
      document.body.removeChild(ta);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(ok, fallback);
    } else fallback();
  }
  function caseCardHTML(c) {
    return '<div class="case-head"><div class="case-letter">' + esc(c.letter) + '</div><div><h2>' + esc(c.title) + '</h2><div class="zh">' + esc(c.titleZh) + ' · Context: ' + esc(c.context) + ' · ' + esc(c.id) + '</div></div></div>' +
      '<div class="case-story">' + c.story.map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('') + '</div>' +
      caseAnalysisHTML(c);
  }

  /* ============================================================
     题库
     ============================================================ */
  function hasFilter() {
    return !!(ui.bank.q || ui.bank.status !== 'all' || (ui.scope.unit === null && ui.bank.unit !== 'all') || (ui.scope.type === null && ui.bank.type !== 'all'));
  }
  function filtered() {
    var f = ui.bank, sc = ui.scope;
    var unit = sc.unit || f.unit, type = sc.type || f.type;
    var text = f.q.trim().toLowerCase();
    return BANK.filter(function (q) {
      if (unit !== 'all' && q.unit !== unit) return false;
      if (type !== 'all' && q.type !== type) return false;
      var r = rec(q.id);
      if (f.status === 'fav') { if (!isFav(q.id)) return false; }
      else if (f.status === 'none') { if (r) return false; }
      else if (f.status !== 'all') { if (!r || r.status !== f.status) return false; }
      if (text && searchText(q).indexOf(text) < 0) return false;
      return true;
    });
  }
  function scopeTitle() {
    var sc = ui.scope;
    if (sc.unit && sc.type) return unitName(sc.unit) + ' · ' + typeLabel(sc.type);
    if (sc.unit) return unitName(sc.unit) + ' · 专项练习';
    if (sc.type) return typeLabel(sc.type) + ' · 专项练习';
    return '题库练习';
  }
  function bankListHTML(list) {
    if (!list.length) return '<div class="empty">' + (window.Mascot ? '<span class="empty-peng">' + Mascot.peng('fish', 86, '#6fa8dc') + '</span>' : '') + '<b>没有符合条件的题目</b>换个关键词，或者清空筛选看看全部题目。</div>';
    return list.map(function (q, i) {
      var r = rec(q.id);
      return '<div class="qrow" data-act="open-q" data-id="' + q.id + '">' +
        '<div class="idx"><span class="dot ' + (r ? r.status : '') + '"></span>' + pad2(i + 1) + '</div>' +
        '<div><div class="title">' + esc(qDisplayTitle(q)) + '</div>' +
          (ui.showAllZh && q.stemZh && q.type !== 'case' ? '<div class="zh-sub">' + esc(q.stemZh) + '</div>' : '') +
          '<div class="sub"><span>' + esc(unitName(q.unit)) + '</span><span>·</span><span>' + esc(q.topic || typeLabel(q.type)) + '</span><span>·</span><span class="mono">' + q.id + '</span></div></div>' +
        '<div class="tags">' + statusChip(r) + typeChip(q) + '</div>' +
        '<button class="star ' + (isFav(q.id) ? 'on' : '') + '" data-act="fav" data-id="' + q.id + '" title="收藏本题">' + (isFav(q.id) ? '★' : '☆') + '</button>' +
      '</div>';
    }).join('');
  }
  function viewBank(scope) {
    ui.scope = { unit: scope.unit || null, type: scope.type || null };
    var f = ui.bank;
    var title, desc, crumb = '';
    if (scope.unit && scope.type) { title = unitName(scope.unit) + ' · ' + typeLabel(scope.type); desc = '本单元该题型的专项练习，共 ' + filtered().length + ' 题。'; }
    else if (scope.unit) { title = unitName(scope.unit); desc = esc(UNITS[scope.unit].blurb); }
    else if (scope.type) { title = typeLabel(scope.type); desc = '全部单元的' + typeLabel(scope.type) + '专项练习。'; }
    else { title = '练习题库'; desc = '共 ' + BANK.length + ' 道题：学习通单选/判断、词汇、阅读理解与 18 个跨文化案例。点击任意一题开始。'; }
    var html = pageHead('QUESTION BANK', title, desc);
    // 题库导航
    html += '<nav class="tabs"><a href="#/bank" class="' + (!scope.unit && !scope.type ? 'on' : '') + '">全部</a>' +
      COURSE.units.map(function (u) { return '<a href="#/bank/u/' + u.id + '" class="' + (scope.unit === u.id && !scope.type ? 'on' : '') + '">' + esc(u.name) + '</a>'; }).join('') +
      Object.keys(TYPES).map(function (t) { return '<a href="#/bank/type/' + t + '" class="' + (!scope.unit && scope.type === t ? 'on' : '') + '">' + esc(TYPES[t].label) + '</a>'; }).join('') +
      '<a href="#/bank/custom" class="' + (location.hash === '#/bank/custom' ? 'on' : '') + '">自选练习</a></nav>';

    html += '<div class="toolbar">';
    html += '<div class="search"><input id="bankSearch" type="search" placeholder="搜索题目、单词、案例…" value="' + esc(f.q) + '" autocomplete="off"></div>';
    if (!scope.unit) html += '<div class="select"><select data-change="bank-unit"><option value="all"' + (f.unit === 'all' ? ' selected' : '') + '>全部单元</option>' + COURSE.units.map(function (u) { return '<option value="' + u.id + '"' + (f.unit === u.id ? ' selected' : '') + '>' + esc(u.name) + '</option>'; }).join('') + '</select></div>';
    if (!scope.type) html += '<div class="select"><select data-change="bank-type"><option value="all"' + (f.type === 'all' ? ' selected' : '') + '>全部题型</option>' + Object.keys(TYPES).map(function (t) { return '<option value="' + t + '"' + (f.type === t ? ' selected' : '') + '>' + esc(TYPES[t].label) + '</option>'; }).join('') + '</select></div>';
    html += '<div class="select"><select data-change="bank-status">' + [['all', '全部状态'], ['none', '未评'], ['known', '会了'], ['fuzzy', '有点模糊'], ['unknown', '不会'], ['fav', '我的收藏']].map(function (o) { return '<option value="' + o[0] + '"' + (f.status === o[0] ? ' selected' : '') + '>' + o[1] + '</option>'; }).join('') + '</select></div>';
    html += '<div class="seg" role="group" aria-label="出题顺序"><button class="' + (f.order === 'seq' ? 'on' : '') + '" data-act="bank-order" data-v="seq">顺序</button><button class="' + (f.order === 'random' ? 'on' : '') + '" data-act="bank-order" data-v="random">随机</button></div>';
    html += '<button class="btn ghost sm" id="bankClearBtn" data-act="bank-clear" style="' + (hasFilter() ? '' : 'display:none') + '">清空筛选</button>';
    html += zhAllBtn();
    html += '<button class="btn sm" id="bankStartBtn" data-act="bank-start">开始练习 <span id="bankStartCount"></span></button>';
    html += '</div>';

    var list = filtered();
    html += '<div class="bank-meta"><span id="bankCount"></span><span>点击题目即可从该题开始；点 ☆ 收藏。</span></div>';
    html += '<div class="qlist" id="bankList">' + bankListHTML(list) + '</div>';
    return wrap(html);
  }
  function refreshBankList() {
    var wrapEl = document.getElementById('bankList');
    if (!wrapEl) return;
    var list = filtered();
    wrapEl.innerHTML = bankListHTML(list);
    var c = document.getElementById('bankCount'); if (c) c.innerHTML = '共 <b>' + list.length + '</b> 道题';
    var s = document.getElementById('bankStartCount'); if (s) s.textContent = list.length;
    var sb = document.getElementById('bankStartBtn'); if (sb) sb.disabled = !list.length;
    var cb = document.getElementById('bankClearBtn'); if (cb) cb.style.display = hasFilter() ? '' : 'none';
  }

  /* ============================================================
     自选练习
     ============================================================ */
  function customIds() {
    return BANK.filter(function (q) { return ui.custom.units.has(q.unit) && ui.custom.types.has(q.type); }).map(function (q) { return q.id; });
  }
  function viewCustom() {
    var c = ui.custom, ids = customIds();
    var html = pageHead('CUSTOM PRACTICE', '自选练习', '勾选单元与题型，选好题量和顺序，生成一组只属于你的练习。') +
      '<nav class="tabs"><a href="#/bank">全部</a>' + COURSE.units.map(function (u) { return '<a href="#/bank/u/' + u.id + '">' + esc(u.name) + '</a>'; }).join('') + '<a href="#/bank/custom" class="on">自选练习</a></nav>';
    html += '<div class="custom-card"><h3>一、单元范围</h3><p class="hint">点一下可以开关。</p><div class="topic-chips">' +
      COURSE.units.map(function (u) { return '<button class="tchip ' + (c.units.has(u.id) ? 'on' : '') + '" data-act="toggle-unit" data-id="' + u.id + '">' + esc(u.name) + ' <small>' + unitQs(u.id).length + '</small></button>'; }).join('') + '</div></div>';
    html += '<div class="custom-card"><h3>二、题型范围</h3><p class="hint">选择题与判断题来自学习通题库；词汇题与阅读理解来自 Cultural Reading / Lens / Toolkit；案例分析来自 18 个 Blind Box。</p><div class="topic-chips">' +
      Object.keys(TYPES).map(function (t) { return '<button class="tchip ' + (c.types.has(t) ? 'on' : '') + '" data-act="toggle-type" data-id="' + t + '">' + esc(TYPES[t].label) + ' <small>' + typeQs(t).length + '</small></button>'; }).join('') + '</div>' +
      '<div class="cb-head" style="margin-top:14px"><button class="btn ghost sm" data-act="custom-all">全选</button><button class="btn ghost sm" data-act="custom-none">全部清空</button><span style="flex:1"></span><span class="muted" style="font-size:12.5px">快捷：</span>' +
      '<button class="btn ghost sm" data-act="preset-wrong">重练错题（' + wrongList().length + '）</button><button class="btn ghost sm" data-act="preset-fav">练收藏（' + favList().length + '）</button></div></div>';
    html += '<div class="custom-card"><h3>三、出题方式</h3><p class="hint">顺序适合按单元过一遍；随机适合考前抽查。</p><div style="display:flex;gap:24px;flex-wrap:wrap;align-items:center">' +
      '<div style="display:flex;align-items:center;gap:10px"><span class="muted" style="font-size:13.5px">顺序</span><div class="seg"><button class="' + (c.order === 'seq' ? 'on' : '') + '" data-act="custom-order" data-v="seq">顺序</button><button class="' + (c.order === 'random' ? 'on' : '') + '" data-act="custom-order" data-v="random">随机</button></div></div>' +
      '<div style="display:flex;align-items:center;gap:10px"><span class="muted" style="font-size:13.5px">题量</span><div class="seg">' + [['all', '全部'], ['10', '10 题'], ['20', '20 题'], ['30', '30 题']].map(function (o) { return '<button class="' + (c.count === o[0] ? 'on' : '') + '" data-act="custom-count" data-v="' + o[0] + '">' + o[1] + '</button>'; }).join('') + '</div></div></div></div>';
    var n = c.count === 'all' ? ids.length : Math.min(ids.length, Number(c.count));
    html += '<div class="custom-bar"><span class="count">已选 <b>' + ids.length + '</b> 道题，本次练习 <b>' + n + '</b> 道</span><span class="grow"></span><a class="link" href="#/bank">返回题库</a><button class="btn" data-act="custom-start"' + (n ? '' : ' disabled') + '>开始练习 →</button></div>';
    return wrap(html);
  }

  /* ============================================================
     练习
     ============================================================ */
  function startSession(ids, opts) {
    ids = (ids || []).filter(function (id) { return Q[id]; });
    if (!ids.length) { toast('没有可练习的题目'); return; }
    if (opts.order === 'random') shuffle(ids);
    clearTimeout(ui.advanceTimer);
    ui.session = { title: opts.title || '练习', queue: ids, idx: 0, results: {}, answers: {}, shown: {}, done: false, back: opts.back || '#/bank', startedAt: Date.now() };
    ui.pick = [];
    saveSession();
    go('#/practice');
  }
  function setRecord(id, status) {
    var prev = store.records[id];
    store.records[id] = { status: status, ts: Date.now(), n: prev ? prev.n + 1 : 1 };
    saveStore();
  }
  function pNavHTML(s) {
    var hasPrev = s.idx > 0, hasNext = s.idx < s.queue.length - 1;
    return '<div class="p-nav"><div class="side"><button class="btn ghost sm" data-act="p-prev"' + (hasPrev ? '' : ' disabled') + '>← 上一题</button></div>' +
      '<div class="side">' + (hasNext ? '<button class="btn ghost sm" data-act="p-next">下一题 →</button>' : '<button class="btn ghost sm" data-act="p-finish">结束并查看总结</button>') + '</div></div>';
  }
  function optionKeyLabel(k) { return k === 'TRUE' ? 'T' : (k === 'FALSE' ? 'F' : k); }
  function readingPassageHTML(q) {
    var r = NOTES[q.unit] && NOTES[q.unit].reading;
    if (!r) return '';
    return '<details class="passage-ref"><summary>查看原文 · ' + esc(r.title) + '</summary><div class="inner">' +
      r.paragraphs.map(function (p, i) { return '<p><span class="pn">' + pad2(i + 1) + '</span>' + esc(p) + '</p>'; }).join('') + '</div></details>';
  }
  function solutionHTML(q) {
    if (q.type === 'mcq' || q.type === 'tf') {
      return '<div class="solution"><div class="sol-block"><div class="k">原文出处 SOURCE</div><p class="en">' + esc(q.source) + '</p></div>' +
        '<div class="sol-block"><div class="k">参考译文</div><p>' + esc(q.explainZh) + '</p></div></div>';
    }
    if (q.type === 'vocab') {
      var right = q.options.filter(function (o) { return q.answer.indexOf(o.k) >= 0; })[0];
      return '<div class="solution"><div class="sol-block"><div class="k">词义解析</div><p><b style="color:var(--ink);font-family:Georgia,serif">' + esc(q.word) + '</b> ' + esc(q.ph || '') + ' <i>' + esc(q.pos || '') + '</i> — ' + esc(right.zh) + '</p><p>' + esc(q.explainZh) + '</p></div></div>';
    }
    return '<div class="solution"><div class="sol-block"><div class="k">解析</div><p>' + esc(q.explainZh) + '</p></div></div>';
  }
  function viewPractice() {
    var s = ui.session;
    if (!s) {
      return wrap(pageHead('PRACTICE', '还没有进行中的练习', '去题库挑几道题，或者按单元开始练习。') +
        '<div class="empty"><b>题库里一共 ' + BANK.length + ' 道题</b>选一个单元，或者直接打开全部题库开始。<div style="margin-top:16px;display:flex;gap:10px;justify-content:center;flex-wrap:wrap"><a class="btn" href="#/bank">浏览题库</a><a class="btn ghost" href="#/bank/custom">自选练习</a><a class="btn ghost" href="#/exam">期末模拟卷</a></div></div>');
    }
    if (s.done) return viewSummary(s);

    var q = Q[s.queue[s.idx]];
    var isCase = q.type === 'case';
    var answered = isCase ? !!s.results[q.id] : !!s.answers[q.id];
    var picked = isCase ? [] : (answered ? s.answers[q.id].picked : ui.pick);
    var shown = isCase ? (!!s.shown[q.id] || answered) : answered;

    var segs = s.queue.map(function (id, i) {
      var cls = s.results[id] || '';
      if (i === s.idx) cls = (cls ? cls + ' ' : '') + 'cur';
      return '<button class="' + cls + '" data-act="p-jump" data-i="' + i + '" title="第 ' + (i + 1) + ' 题"></button>';
    }).join('');

    var pHeading = isCase ? (q.letter ? 'Blind Box ' + q.letter + '：' : '') + q.title : (q.type === 'reading' ? 'Cultural Reading · Unit ' + q.unit : (q.type === 'vocab' ? q.word : (q.type === 'tf' ? 'True or False' : 'Multiple Choice')));
    var body = '<div class="practice">' +
      '<div class="p-top"><a class="link" href="' + esc(s.back) + '">← 退出练习</a><span class="p-title">' + esc(s.title) + '</span>' +
        '<span class="p-count">第 <b>' + (s.idx + 1) + '</b> / ' + s.queue.length + ' 题</span>' + zhAllBtn() +
        '<button class="star ' + (isFav(q.id) ? 'on' : '') + '" data-act="fav" data-id="' + q.id + '" title="收藏本题（F）">' + (isFav(q.id) ? '★' : '☆') + '</button></div>' +
      '<div class="segs">' + segs + '</div>' +
      '<article class="p-card">' +
        '<div class="p-meta"><span class="chip accent">' + esc(unitName(q.unit)) + '</span>' + typeChip(q) + '<span class="chip">' + esc(q.topic || '') + '</span><span class="chip mono">' + q.id + '</span></div>' +
        '<h2>' + esc(pHeading) + '</h2>';

    if (isCase) {
      body += '<div class="story">' + q.story.map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('') + '</div>';
      if (shown) {
        body += '<div class="case-analysis">' + caseAnalysisHTML(q) + '</div>';
        var st = s.results[q.id] || null;
        body += assessHTML(st, '这道案例你掌握得怎么样？');
      } else {
        body += '<div class="reveal-zone"><button class="btn" data-act="p-reveal">显示分析 <span class="kbd">空格</span></button><span class="hint">先自己想：矛盾点是什么？双方各怎么看？该用哪条 Tool？怎么解决？</span></div>';
      }
    } else {
      if (q.type === 'reading') body += readingPassageHTML(q);
      body += '<div class="stem">' + esc(q.stem) + '</div>';
      if (isZhShown(q.id) && q.stemZh) body += '<div class="stem-zh">' + esc(q.stemZh) + '</div>';
      body += zhToggleBtn(q);
      body += '<div class="opts">' + q.options.map(function (o) {
        var cls = '', mark = '';
        if (answered) {
          var isAns = q.answer.indexOf(o.k) >= 0, isPick = picked.indexOf(o.k) >= 0;
          if (isAns) { cls = ' correct'; mark = '✓ 正确答案'; }
          else if (isPick) { cls = ' wrong'; mark = '✗ 你的选择'; }
        } else if (picked.indexOf(o.k) >= 0) cls = ' sel';
        return '<button class="opt' + cls + '" data-act="opt-pick" data-k="' + o.k + '"' + (answered ? ' disabled' : '') + '>' +
          '<span class="k">' + optionKeyLabel(o.k) + '</span><span class="t">' + esc(o.en) + (o.zh && isZhShown(q.id) ? '<small>' + esc(o.zh) + '</small>' : '') + '</span>' + (mark ? '<span class="mark">' + mark + '</span>' : '') + '</button>';
      }).join('') + '</div>';
      if (!answered) {
        var multi = q.kind === '多选';
        body += '<div class="submit-zone"><button class="btn" data-act="p-submit"' + (picked.length ? '' : ' disabled') + '>提交答案</button>' +
          '<span class="hint">' + (multi ? '多选题：选全所有正确选项再提交（可多选）' : '单选题：点击选项，再提交') + ' · 按 <span class="kbd">Enter</span> 提交</span></div>';
      } else {
        var ok = s.answers[q.id].correct;
        var ansText = (q.type === 'mcq' || q.type === 'tf') ? (q.answerText || q.answer.join('')) : q.answer.join('');
        var rbPeng = window.Mascot ? '<span class="rb-peng">' + Mascot.peng(ok ? 'cheer' : 'think', 44, ok ? '#5fb37e' : '#db6d5c') + '</span>' : '';
        body += '<div class="result-banner ' + (ok ? 'ok' : 'bad') + '">' + rbPeng + '<span>' + (ok ? '✓ 回答正确' : '✗ 回答错误') + '</span><span class="ans">正确答案：' + esc(ansText) + '　·　' + (ok ? '已记为「会了」' : '已记为「不会」，自动进入错题本') + '</span></div>' + solutionHTML(q);
      }
    }
    body += pNavHTML(s) + '</article></div>';
    return body;
  }
  function assessHTML(st, tip) {
    var btns = ['known', 'fuzzy', 'unknown'].map(function (k) {
      var d = STATUS[k];
      return '<button class="abtn ' + k + (st === k ? ' on' : '') + '" data-act="assess" data-v="' + k + '"><span class="t">' + d.label + ' <span class="kbd">' + d.key + '</span></span><span class="s">' + d.hint + '</span></button>';
    }).join('');
    var msg = st ? '已标记为「' + STATUS[st].label + '」，可以改评价；改成别的会跳到下一题' : (tip || '诚实自评：系统会记录进度，并把模糊、不会的题收进错题本');
    return '<div class="assess"><div class="q"><span>' + msg + '</span><span><span class="kbd">1</span><span class="kbd">2</span><span class="kbd">3</span> 也可以直接按键</span></div><div class="assess-btns">' + btns + '</div></div>';
  }
  function viewSummary(s) {
    var counts = { known: 0, fuzzy: 0, unknown: 0, none: 0 };
    s.queue.forEach(function (id) { var st = s.results[id]; if (st) counts[st]++; else counts.none++; });
    var rated = counts.known + counts.fuzzy + counts.unknown;
    var mastery = rated ? Math.round(counts.known / rated * 100) : 0;
    var wrongN = counts.fuzzy + counts.unknown;
    var items = s.queue.map(function (id, i) {
      var q = Q[id], st = s.results[id];
      return '<div class="sum-item" data-act="p-jump" data-i="' + i + '"><span class="idx">' + pad2(i + 1) + '</span><span class="dot ' + (st || '') + '"></span><span class="t">' + esc(qDisplayTitle(q)) + '</span>' + typeChip(q) + statusChip(st ? { status: st } : null) + '</div>';
    }).join('');
    return '<div class="practice"><div class="p-card"><div class="summary"><span class="eyebrow">SESSION COMPLETE</span>' +
      '<h2>' + (wrongN === 0 && counts.none === 0 && rated > 0 ? '这一组全拿下了' : '这组练完了') + '</h2>' +
      '<p class="sub">' + esc(s.title) + ' · 共 ' + s.queue.length + ' 题' + (rated ? ' · 掌握率 ' + mastery + '%' : ' · 还没有自评') + '</p>' +
      '<div class="sum-grid"><div class="sum-cell green"><div class="v">' + counts.known + '</div><div class="k">会了</div></div><div class="sum-cell amber"><div class="v">' + counts.fuzzy + '</div><div class="k">有点模糊</div></div><div class="sum-cell red"><div class="v">' + counts.unknown + '</div><div class="k">不会</div></div><div class="sum-cell"><div class="v">' + counts.none + '</div><div class="k">未评 / 未答</div></div></div>' +
      '<div class="sum-list">' + items + '</div><div class="summary-actions">' +
      (wrongN ? '<button class="btn" data-act="p-retry-wrong">重练错题（' + wrongN + '）</button>' : '') +
      '<button class="btn ghost" data-act="p-restart">再练一遍</button><a class="btn ghost" href="' + esc(s.back) + '">返回</a></div></div></div></div>';
  }

  /* ============================================================
     期末卷
     ============================================================ */
  function pickUnit(pool, counts) {
    var out = [];
    Object.keys(counts).forEach(function (u) {
      out = out.concat(shuffle(pool.filter(function (q) { return q.unit === u; })).slice(0, counts[u]));
    });
    return out;
  }
  function pickBalanced(pool, n) {
    var byUnit = {}, out = [];
    pool.forEach(function (q) { (byUnit[q.unit] = byUnit[q.unit] || []).push(q); });
    var units = shuffle(Object.keys(byUnit));
    units.forEach(function (u) { shuffle(byUnit[u]); });
    var added = true;
    while (out.length < n && added) {
      added = false;
      for (var i = 0; i < units.length && out.length < n; i++) {
        var arr = byUnit[units[i]];
        if (arr.length) { out.push(arr.pop()); added = true; }
      }
    }
    return out;
  }
  function buildExamPaper() {
    function byType(type, kind) { return BANK.filter(function (q) { return q.type === type && (!kind || q.kind === kind); }); }
    var singles = pickBalanced(byType('mcq', '单选'), 15);
    var mcq = shuffle(singles).map(function (q) { return q.id; });
    var tf = shuffle(pickBalanced(byType('tf'), 10)).map(function (q) { return q.id; });
    var vocab = shuffle(pickBalanced(byType('vocab'), 10)).map(function (q) { return q.id; });
    var ru = COURSE.units[Math.floor(Math.random() * COURSE.units.length)].id;
    var reading = COURSE.qReading.filter(function (q) { return q.unit === ru; }).map(function (q) { return q.id; });
    var cases = shuffle(COURSE.cases.slice()).slice(0, 2).map(function (q) { return q.id; });
    var sections = COURSE.examBlueprint.sections.map(function (s) {
      var items = s.key === 'mcq' ? mcq : s.key === 'tf' ? tf : s.key === 'vocab' ? vocab : s.key === 'reading' ? reading : cases;
      return { key: s.key, name: s.name, desc: s.desc, per: s.per, items: items, readingUnit: s.key === 'reading' ? ru : null };
    }).sort(function (a, b) { return typeRank(a.key) - typeRank(b.key); });
    return { sections: sections, created: Date.now() };
  }
  function startExam() {
    var paper = buildExamPaper();
    ui.exam = { phase: 'active', startedAt: Date.now(), paper: paper, answers: {}, ratings: {} };
    saveExam();
    render();
  }
  function examAnsweredCount(ex) {
    var n = 0;
    ex.paper.sections.forEach(function (sec) {
      sec.items.forEach(function (id) { var q = Q[id]; if (q.type === 'case') { if (ex.ratings[id]) n++; } else if (ex.answers[id] && ex.answers[id].length) n++; });
    });
    return n;
  }
  function examTotalCount(ex) {
    var n = 0;
    ex.paper.sections.forEach(function (sec) { n += sec.items.length; });
    return n;
  }
  function gradeExam(ex) {
    var detail = {}, objGot = 0, objMax = 0, secRes = [];
    ex.paper.sections.forEach(function (sec) {
      var got = 0, max = 0;
      sec.items.forEach(function (id) {
        var q = Q[id];
        if (q.type === 'case') { max += sec.per; return; }
        max += sec.per; objMax += sec.per;
        var ok = sameSet(ex.answers[id] || [], q.answer);
        detail[id] = ok;
        if (ok) { got += sec.per; objGot += sec.per; }
      });
      secRes.push({ key: sec.key, name: sec.name, got: got, max: max });
    });
    ex.result = { detail: detail, sections: secRes, objGot: objGot, objMax: objMax, submittedAt: Date.now() };
    ex.phase = 'done';
  }
  function examCaseScore(ex) {
    var s = 0, per = 10;
    ex.paper.sections.forEach(function (sec) { if (sec.key === 'case') per = sec.per; });
    Object.keys(ex.ratings).forEach(function (id) {
      var v = ex.ratings[id];
      s += v === 'known' ? per : (v === 'fuzzy' ? Math.round(per * 0.6) : Math.round(per * 0.2));
    });
    return s;
  }
  function examScore(ex) {
    var obj = ex.result ? ex.result.objGot : 0;
    var total = obj + examCaseScore(ex);
    return { obj: obj, objMax: ex.result ? ex.result.objMax : 80, caseScore: examCaseScore(ex), caseMax: 20, total: total };
  }
  function fmtTime(sec) {
    if (sec < 0) sec = 0;
    var m = Math.floor(sec / 60), s = sec % 60;
    return pad2(m) + ':' + pad2(s);
  }
  function examRemaining(ex) {
    return Math.max(0, COURSE.examBlueprint.minutes * 60 - Math.floor((Date.now() - ex.startedAt) / 1000));
  }
  function normalizeExamOrder(ex) {
    if (!ex || !ex.paper || !Array.isArray(ex.paper.sections)) return;
    ex.paper.sections.sort(function (a, b) { return typeRank(a.key) - typeRank(b.key); });
    ex.paper.sections.forEach(function (sec) {
      if (sec.key === 'mcq') {
        sec.items.sort(function (a, b) {
          var ka = KIND_ORDER[Q[a].kind] != null ? KIND_ORDER[Q[a].kind] : 0;
          var kb = KIND_ORDER[Q[b].kind] != null ? KIND_ORDER[Q[b].kind] : 0;
          return ka - kb;
        });
      }
    });
    if (ex.result && Array.isArray(ex.result.sections)) {
      ex.result.sections.sort(function (a, b) { return typeRank(a.key) - typeRank(b.key); });
    }
  }
  function viewExam() {
    var ex = ui.exam;
    normalizeExamOrder(ex);
    if (!ex) {
      var b = COURSE.examBlueprint;
      var rows = b.sections.map(function (s) { return '<tr><td class="ek">' + esc(s.name.replace(/^[一二三四五]、/, '')) + '</td><td>' + esc(s.desc) + '</td><td class="et">' + s.count + ' 题 · ' + (s.count * s.per) + ' 分</td></tr>'; }).join('');
      var best = store.examBest ? '<div style="margin-top:14px"><span class="chip accent">历史最好成绩：' + store.examBest.score + ' / ' + store.examBest.total + '</span></div>' : '';
      var introPeng = window.Mascot ? '<div class="exam-peng">' + Mascot.peng('cool', 84, '#4fb3a5') + '</div>' : '';
      return wrap('<div class="exam-intro">' + introPeng + '<div class="eyebrow">FINAL EXAMINATION · MOCK PAPER</div><h1>期末模拟卷</h1>' +
        '<p class="sub">按课程 PPT 的期末笔试结构组卷：选择题、判断题来自学习通题库，词汇题与阅读理解来自 Cultural Reading / Lens / Toolkit，案例分析来自课本 Blind Box。每次开始都会重新抽题。</p>' +
        '<div class="meta"><div><b>' + b.minutes + '</b><span>分钟</span></div><div><b>100</b><span>满分</span></div><div><b>' + b.sections.reduce(function (a, s) { return a + s.count; }, 0) + '</b><span>道题</span></div><div><b>5</b><span>个题型</span></div></div>' +
        '<div class="panel" style="text-align:left"><table class="exam-table"><tbody>' + rows + '</tbody></table></div>' + best +
        '<div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap;margin-top:20px"><button class="btn lg" data-act="exam-start">开始考试 →</button><a class="btn ghost lg" href="#/bank">先刷会儿题</a></div>' +
        '<p class="muted" style="font-size:13px;margin-top:18px">提示：案例分析题先自己按四段式写英文（main conflict / viewpoints / tool / solutions），交卷后对照英文范文自评，按「会了 10 分 / 有点模糊 6 分 / 不会 2 分」计入总分。</p></div>');
    }
    if (ex.phase === 'active') {
      var total = examTotalCount(ex), done = examAnsweredCount(ex);
      var html = '<div class="exam-wrap"><div class="exam-bar"><span class="ex-title">期末模拟卷</span><span class="timer" id="examTimer">' + fmtTime(examRemaining(ex)) + '</span><span class="prog" id="examProg">已答 ' + done + ' / ' + total + '</span><span class="grow"></span>' + zhAllBtn() + '<button class="btn sm" data-act="exam-submit">交卷</button></div>';
      var no = 0;
      ex.paper.sections.forEach(function (sec) {
        html += '<section class="exam-sec"><div class="exam-sec-head"><h2>' + esc(sec.name) + '</h2><span>' + esc(sec.desc) + '</span></div>';
        if (sec.key === 'reading' && sec.readingUnit) {
          var rr = NOTES[sec.readingUnit].reading;
          html += '<div class="passage-ref" style="margin-bottom:12px" open><details open><summary>阅读原文 · ' + esc(rr.title) + '（Unit ' + sec.readingUnit + ' Cultural Reading）</summary><div class="inner">' +
            rr.paragraphs.map(function (p, i) { return '<p><span class="pn">' + pad2(i + 1) + '</span>' + esc(p) + '</p>'; }).join('') + '</div></details></div>';
        }
        sec.items.forEach(function (id) {
          var q = Q[id]; no++;
          html += examQuestionHTML(q, no, ex, false);
        });
        html += '</section>';
      });
      html += '<div class="exam-submit"><button class="btn lg" data-act="exam-submit">交卷并查看成绩</button></div></div>';
      return html;
    }
    // done
    var sc = examScore(ex);
    var p = Math.round(sc.total / 100 * 100);
    var scPengKind = sc.total >= 85 ? 'cheer' : (sc.total >= 60 ? 'book' : 'think');
    var scPengCol = sc.total >= 85 ? '#5fb37e' : (sc.total >= 60 ? '#e8a13c' : '#db6d5c');
    var scMascot = window.Mascot ? '<div class="score-mascot">' + Mascot.peng(scPengKind, 86, scPengCol) + '</div>' : '';
    var html2 = '<div class="exam-wrap"><div class="p-card"><div class="score-hero">' + scMascot + '<div class="score-ring" style="--p:' + p + '"><div class="num">' + sc.total + '<small> / 100</small></div></div>' +
      '<h2>' + (sc.total >= 85 ? '稳了，继续保持' : sc.total >= 60 ? '及格线以上，再补短板' : '还有提升空间，回去刷错题') + '</h2>' +
      '<p>客观题 ' + sc.obj + ' / ' + sc.objMax + ' · 案例分析自评 ' + sc.caseScore + ' / ' + sc.caseMax + '（会了 10 / 模糊 6 / 不会 2）</p>' +
      '<div class="score-break">' + ex.result.sections.map(function (sr) {
        var val = sr.key === 'case' ? (sc.caseScore + ' / ' + sc.caseMax) : (sr.got + ' / ' + sr.max);
        return '<div><b>' + val + '</b><span>' + esc(sr.name.replace(/^[一二三四五]、/, '')) + '</span></div>';
      }).join('') + '</div>' +
      '<div class="summary-actions"><button class="btn" data-act="exam-restart">再组一套新卷</button><a class="btn ghost" href="#/stats">看错题本</a><a class="btn ghost" href="#/">返回首页</a></div></div>' +
      '<div class="section-head" style="margin-top:34px"><div><h2>逐题回顾</h2><p>客观题已自动判分；案例分析请对照参考答案自评，自评会更新总分。</p></div></div>';
    var no2 = 0;
    ex.paper.sections.forEach(function (sec) {
      html2 += '<section class="exam-sec"><div class="exam-sec-head"><h2>' + esc(sec.name) + '</h2><span>' + esc(sec.desc) + '</span></div>';
      sec.items.forEach(function (id) {
        var q = Q[id]; no2++;
        html2 += examQuestionHTML(q, no2, ex, true);
      });
      html2 += '</section>';
    });
    html2 += '</div>';
    return html2;
  }
  function examQuestionHTML(q, no, ex, reviewed) {
    var html = '<div class="exam-q" id="eq-' + q.id + '" data-qid="' + q.id + '">';
    html += '<div class="eq-head"><span class="eq-no">' + no + '.</span>' + typeChip(q) + '<span class="chip">' + esc(unitName(q.unit)) + '</span>' + (q.kind ? '<span class="chip">' + esc(q.kind) + '</span>' : '') +
      (reviewed && q.type !== 'case' ? (ex.result.detail[q.id] ? '<span class="eq-result ok">✓ 正确</span>' : '<span class="eq-result bad">✗ 错误</span>') : '') + '</div>';
    if (q.type === 'case') {
      html += '<div class="eq-stem"><b>' + esc(q.letter ? 'Blind Box ' + q.letter + '：' : '') + esc(q.title) + '</b> <span class="muted">· ' + esc(q.context) + '</span></div>';
      html += '<div class="story" style="margin-top:8px">' + q.story.map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('') + '</div>';
      if (reviewed) {
        html += '<div class="case-analysis">' + caseAnalysisHTML(q) + '</div>';
        var st = ex.ratings[q.id] || null;
        html += '<div class="assess" style="margin-top:14px"><div class="q"><span>对照参考答案，给自己这道案例打分（会了 10 分 / 有点模糊 6 分 / 不会 2 分）</span></div><div class="assess-btns">' +
          ['known', 'fuzzy', 'unknown'].map(function (k) {
            var d = STATUS[k], pts = k === 'known' ? 10 : (k === 'fuzzy' ? 6 : 2);
            return '<button class="abtn ' + k + (st === k ? ' on' : '') + '" data-act="exam-rate" data-q="' + q.id + '" data-v="' + k + '"><span class="t">' + d.label + ' · ' + pts + ' 分</span><span class="s">' + d.hint + '</span></button>';
          }).join('') + '</div></div>';
      } else {
        html += '<div class="eq-explain"><span class="k">作答提示</span><p>先在纸上按四段式写英文范文：① The main conflict… ② From … perspective… ③ Tool X (…) can explain… ④ To solve this problem… 交卷后可对照英文范文自评。</p></div>';
      }
    } else {
      if (q.type === 'reading') {
        var r = NOTES[q.unit].reading;
        html += '<div class="eq-explain" style="margin:0 0 10px"><span class="k">READING · ' + esc(r.title) + '</span><p class="muted" style="font-size:12.5px">' + (reviewed ? '原文见试卷阅读理解部分。' : '原文见本部分开头的阅读材料。') + '</p></div>';
      }
      html += '<div class="eq-stem">' + esc(q.stem) + '</div>';
      if (isZhShown(q.id) && q.stemZh) html += '<div class="stem-zh">' + esc(q.stemZh) + '</div>';
      html += zhToggleBtn(q);
      var picked = ex.answers[q.id] || [];
      html += '<div class="eq-opts">' + q.options.map(function (o) {
        var cls = '';
        if (reviewed) {
          var isAns = q.answer.indexOf(o.k) >= 0, isPick = picked.indexOf(o.k) >= 0;
          if (isAns) cls = ' correct'; else if (isPick) cls = ' wrong';
        } else if (picked.indexOf(o.k) >= 0) cls = ' sel';
        return '<button class="eq-opt' + cls + '" data-act="exam-pick" data-q="' + q.id + '" data-k="' + o.k + '"' + (reviewed ? ' disabled' : '') + '><b>' + optionKeyLabel(o.k) + '</b><span>' + esc(o.en) + (o.zh && isZhShown(q.id) ? '<small>' + esc(o.zh) + '</small>' : '') + '</span></button>';
      }).join('') + '</div>';
      if (reviewed) {
        var ansText = (q.type === 'mcq' || q.type === 'tf') ? (q.answerText || q.answer.join('')) : q.answer.join('');
        var exHtml = '';
        if (q.type === 'mcq' || q.type === 'tf') exHtml = '<p class="en">' + esc(q.source) + '</p><p>' + esc(q.explainZh) + '</p>';
        else if (q.type === 'vocab') exHtml = '<p>' + esc(q.explainZh) + '</p>';
        else exHtml = '<p>' + esc(q.explainZh) + '</p>';
        html += '<div class="eq-explain"><span class="k">正确答案：' + esc(ansText) + '</span>' + exHtml + '</div>';
      }
    }
    html += '</div>';
    return html;
  }
  function submitExam(auto) {
    var ex = ui.exam;
    if (!ex || ex.phase !== 'active') return;
    var total = examTotalCount(ex), done = examAnsweredCount(ex);
    if (!auto && done < total) {
      if (!window.confirm('还有 ' + (total - done) + ' 题未作答，确定交卷吗？')) return;
    }
    clearInterval(ui.examTimer);
    gradeExam(ex);
    var sc = examScore(ex);
    if (!store.examBest || sc.total > store.examBest.score) {
      store.examBest = { score: sc.total, total: 100, ts: Date.now() };
      saveStore();
    }
    saveExam();
    render();
    window.scrollTo(0, 0);
  }

  /* ============================================================
     统计
     ============================================================ */
  function listRows(qs, listName, emptyText) {
    if (!qs.length) return '<div class="empty" style="padding:26px 16px">' + (window.Mascot ? '<span class="empty-peng">' + Mascot.peng('fish', 76, '#4fb3a5') + '</span>' : '') + emptyText + '</div>';
    return '<div class="list">' + qs.map(function (q, i) {
      return '<div class="list-row" data-act="list-open" data-list="' + listName + '" data-id="' + q.id + '"><span class="idx">' + pad2(i + 1) + '</span><span class="t">' + esc(qDisplayTitle(q)) + '</span>' + typeChip(q) + statusChip(rec(q.id)) + '</div>';
    }).join('') + '</div>';
  }
  function viewStats() {
    var t = totals(), wrong = wrongList(), favs = favList();
    var html = pageHead('STATS & DATA', '学习统计', '所有记录只保存在本机浏览器里，换设备或清缓存前请先导出备份。');
    html += '<div class="stat-grid">' +
      '<div class="stat-card"><div class="k">已评题目</div><div class="v">' + t.rated + '<small> / ' + t.total + '</small></div><div class="progress bar"><i style="width:' + t.coverage + '%"></i></div></div>' +
      '<div class="stat-card"><div class="k">掌握率</div><div class="v" style="color:var(--green)">' + t.mastery + '<small>%</small></div><div class="progress bar"><i style="width:' + t.mastery + '%"></i></div></div>' +
      '<div class="stat-card"><div class="k">错题本</div><div class="v" style="color:var(--red)">' + wrong.length + '<small> 题</small></div><div class="progress bar"><i style="width:' + pct(wrong.length, t.total) + '%;background:var(--red)"></i></div></div>' +
      '<div class="stat-card"><div class="k">我的收藏</div><div class="v" style="color:var(--accent)">' + favs.length + '<small> 题</small></div><div class="progress bar"><i style="width:' + pct(favs.length, t.total) + '%"></i></div></div>' +
    '</div>';
    html += '<section class="panel"><h3>单元进度</h3><p class="hint">绿色 = 会了，黄色 = 有点模糊，红色 = 不会，灰色 = 未评。</p><div class="ch-bars">';
    COURSE.units.forEach(function (u) {
      var g = groupStats(unitQs(u.id));
      html += '<div class="ch-bar-row"><div class="nm">' + esc(u.name) + '</div><div class="stacked"><i class="k" style="width:' + pct(g.known, g.total) + '%"></i><i class="f" style="width:' + pct(g.fuzzy, g.total) + '%"></i><i class="u" style="width:' + pct(g.unknown, g.total) + '%"></i></div><div class="nums">已评 ' + g.rated + '/' + g.total + ' · 掌握 ' + g.mastery + '%</div></div>';
    });
    html += '</div><div class="legend"><span><i class="dot known"></i>会了 ' + t.known + '</span><span><i class="dot fuzzy"></i>有点模糊 ' + t.fuzzy + '</span><span><i class="dot unknown"></i>不会 ' + t.unknown + '</span><span><i class="dot"></i>未评 ' + t.unrated + '</span></div></section>';

    html += '<section class="panel"><h3>题型掌握</h3><p class="hint">按考试题型查看自评分布，点“练”直接进入该题型练习。</p><div class="tbl-wrap"><table class="topics"><thead><tr><th>题型</th><th>来源</th><th>已评</th><th>会了</th><th>模糊</th><th>不会</th><th>掌握率</th><th></th></tr></thead><tbody>';
    var srcMap = { mcq: '学习通题库', tf: '学习通题库', vocab: 'Cultural Reading / Lens / Toolkit', reading: 'Cultural Reading', case: 'Blind Box Case Analysis' };
    Object.keys(TYPES).forEach(function (tp) {
      var g = groupStats(typeQs(tp));
      html += '<tr><td class="tname">' + esc(TYPES[tp].label) + '<small>' + esc(TYPES[tp].en) + '</small></td><td class="muted" style="font-size:12.5px">' + esc(srcMap[tp] || '') + '</td><td class="n">' + g.rated + '/' + g.total + '</td><td class="n" style="color:var(--green)">' + g.known + '</td><td class="n" style="color:var(--amber)">' + g.fuzzy + '</td><td class="n" style="color:var(--red)">' + g.unknown + '</td><td><div class="mini"><div class="progress"><i style="width:' + g.mastery + '%"></i></div><span>' + g.mastery + '%</span></div></td><td><a href="#/bank/type/' + tp + '">练 →</a></td></tr>';
    });
    html += '</tbody></table></div></section>';

    html += '<section class="panel"><h3>错题本 <span class="chip red">' + wrong.length + ' 题</span>' + (wrong.length ? '<button class="btn sm" style="margin-left:auto" data-act="stats-practice" data-list="wrong">重练错题</button>' : '') + '</h3><p class="hint">客观题答错自动记为“不会”；案例题自评为“有点模糊 / 不会”也会进入这里；之后改成“会了”会自动移出。</p>' + listRows(wrong, 'wrong', '还没有错题。去题库练几道，把模糊和不会的题收进来。') + '</section>';
    html += '<section class="panel"><h3>我的收藏 <span class="chip accent">' + favs.length + ' 题</span>' + (favs.length ? '<button class="btn sm" style="margin-left:auto" data-act="stats-practice" data-list="fav">练收藏</button>' : '') + '</h3><p class="hint">在题库或练习页点 ☆ 就能收藏。</p>' + listRows(favs, 'fav', '还没有收藏。看到好题点一下 ☆ 吧。') + '</section>';
    html += '<section class="panel"><h3>数据管理</h3><p class="hint">记录保存在当前浏览器的 localStorage（键名 ' + STORE_KEY + '）；清除浏览器数据会丢失，换设备请先导出再导入。</p><div class="data-actions"><button class="btn sm" data-act="export">导出记录（JSON）</button><button class="btn ghost sm" data-act="import">导入记录</button><button class="btn ghost sm" data-act="reset">清空全部记录</button><input id="importFile" type="file" accept=".json,application/json" data-change="import-file" hidden></div></section>';
    return wrap(html);
  }

  /* ============================================================
     动作
     ============================================================ */
  function submitObjective() {
    var s = ui.session;
    if (!s || s.done) return;
    var qid = s.queue[s.idx], q = Q[qid];
    if (q.type === 'case' || s.answers[qid]) return;
    if (!ui.pick.length) return;
    var ok = sameSet(ui.pick, q.answer);
    s.answers[qid] = { picked: ui.pick.slice(), correct: ok };
    s.results[qid] = ok ? 'known' : 'unknown';
    setRecord(qid, s.results[qid]);
    ui.pick = [];
    saveSession();
    render(true);
  }
  function pickOption(k) {
    var s = ui.session;
    if (!s || s.done) return;
    var qid = s.queue[s.idx], q = Q[qid];
    if (q.type === 'case' || s.answers[qid]) return;
    if (q.kind === '多选') {
      var i = ui.pick.indexOf(k);
      if (i >= 0) ui.pick.splice(i, 1); else ui.pick.push(k);
    } else {
      ui.pick = [k];
    }
    render(true);
  }
  function doCaseAssess(status) {
    var s = ui.session;
    if (!s || s.done) return;
    var qid = s.queue[s.idx], q = Q[qid];
    if (q.type !== 'case') return;
    var was = s.results[qid];
    s.results[qid] = status;
    setRecord(qid, status);
    if (was) { saveSession(); render(true); return; }
    if (s.idx < s.queue.length - 1) {
      clearTimeout(ui.advanceTimer);
      ui.advanceTimer = setTimeout(function () {
        if (ui.session !== s || s.done) return;
        s.idx++; saveSession(); render(true);
      }, 190);
      saveSession(); render(true);
    } else {
      s.done = true; saveSession(); render(true);
    }
  }
  function download(name, text) {
    var blob = new Blob([text], { type: 'application/json;charset=utf-8' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url; a.download = name;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 1500);
  }
  function stamp() { var d = new Date(); return d.getFullYear() + pad2(d.getMonth() + 1) + pad2(d.getDate()) + '-' + pad2(d.getHours()) + pad2(d.getMinutes()); }
  function doExport() {
    var data = { app: 'region-studies-review', version: 1, exportedAt: new Date().toISOString(), course: COURSE.title, records: store.records, favs: store.favs, examBest: store.examBest };
    download('区域国别复习室-记录-' + stamp() + '.json', JSON.stringify(data, null, 2));
    toast('已导出记录文件');
  }
  function doImport(file) {
    if (!file) return;
    var reader = new FileReader();
    reader.onload = function () {
      var d;
      try { d = JSON.parse(String(reader.result)); } catch (e) { toast('文件不是有效的 JSON'); return; }
      if (!d || typeof d !== 'object' || (!d.records && !d.favs)) { toast('没有找到可导入的记录'); return; }
      var next = normalizeStore({ records: d.records, favs: d.favs, theme: store.theme, examBest: d.examBest });
      var n = Object.keys(next.records).length;
      if (!window.confirm('导入将用备份覆盖当前的全部自评记录与收藏（备份中有 ' + n + ' 条自评、' + next.favs.length + ' 个收藏）。确定继续吗？')) return;
      store.records = next.records; store.favs = next.favs;
      if (next.examBest) store.examBest = next.examBest;
      saveStore(); render(true); toast('已导入 ' + n + ' 条自评记录');
    };
    reader.onerror = function () { toast('读取文件失败'); };
    reader.readAsText(file);
  }
  function doReset() {
    if (!window.confirm('确定清空全部自评记录、错题本、收藏和历史成绩吗？此操作不可撤销，建议先导出备份。')) return;
    store.records = {}; store.favs = []; store.examBest = null;
    saveStore(); render(true); toast('已清空全部记录');
  }
  function openFromList(listName, id) {
    var qs = listName === 'fav' ? favList() : wrongList();
    var ids = qs.map(function (q) { return q.id; });
    var idx = ids.indexOf(id);
    if (idx < 0) { toast('这道题已经不在列表里了'); return; }
    var rotated = ids.slice(idx).concat(ids.slice(0, idx));
    startSession(rotated, { title: listName === 'fav' ? '收藏重练' : '错题重练', order: 'seq', back: '#/stats' });
  }

  function onAction(el) {
    var act = el.getAttribute('data-act'), s = ui.session;
    switch (act) {
      case 'toggle-theme':
        store.theme = store.theme === 'dark' ? 'light' : 'dark';
        saveStore(); applyTheme(); return;
      case 'fav': {
        var id = el.getAttribute('data-id'), added = toggleFav(id);
        el.classList.toggle('on', added); el.textContent = added ? '★' : '☆';
        toast(added ? '已加入收藏' : '已取消收藏'); return;
      }
      /* 题库 */
      case 'bank-order': ui.bank.order = el.getAttribute('data-v'); render(true); return;
      case 'bank-clear': ui.bank.q = ''; ui.bank.unit = 'all'; ui.bank.type = 'all'; ui.bank.status = 'all'; render(true); return;
      case 'bank-start': {
        var list = filtered();
        if (!list.length) { toast('没有符合条件的题目'); return; }
        startSession(list.map(function (q) { return q.id; }), { title: scopeTitle(), order: ui.bank.order, back: currentHash() });
        return;
      }
      case 'open-q': {
        var cur = filtered(), qid = el.getAttribute('data-id'), i0 = -1;
        for (var i = 0; i < cur.length; i++) if (cur[i].id === qid) { i0 = i; break; }
        if (i0 < 0) return;
        var rotated = cur.slice(i0).concat(cur.slice(0, i0));
        startSession(rotated.map(function (q) { return q.id; }), { title: scopeTitle(), order: 'seq', back: currentHash() });
        return;
      }
      /* 自选 */
      case 'toggle-unit': { var u = el.getAttribute('data-id'); if (ui.custom.units.has(u)) ui.custom.units.delete(u); else ui.custom.units.add(u); render(true); return; }
      case 'toggle-type': { var t = el.getAttribute('data-id'); if (ui.custom.types.has(t)) ui.custom.types.delete(t); else ui.custom.types.add(t); render(true); return; }
      case 'custom-all': ui.custom.units = new Set(COURSE.units.map(function (x) { return x.id; })); ui.custom.types = new Set(Object.keys(TYPES)); render(true); return;
      case 'custom-none': ui.custom.units = new Set(); ui.custom.types = new Set(); render(true); return;
      case 'custom-order': ui.custom.order = el.getAttribute('data-v'); render(true); return;
      case 'custom-count': ui.custom.count = el.getAttribute('data-v'); render(true); return;
      case 'custom-start': {
        var ids = customIds();
        if (!ids.length) { toast('先选至少一个单元和一个题型'); return; }
        if (ui.custom.order === 'random') shuffle(ids);
        if (ui.custom.count !== 'all') ids = ids.slice(0, Math.min(ids.length, Number(ui.custom.count)));
        startSession(ids, { title: '自选练习 · ' + ids.length + ' 题', order: 'seq', back: '#/bank/custom' });
        return;
      }
      case 'preset-wrong': startSession(wrongList().map(function (q) { return q.id; }), { title: '错题重练', order: 'seq', back: '#/bank/custom' }); return;
      case 'preset-fav': startSession(favList().map(function (q) { return q.id; }), { title: '收藏重练', order: 'seq', back: '#/bank/custom' }); return;
      /* 练习 */
      case 'opt-pick': pickOption(el.getAttribute('data-k')); return;
      case 'p-submit': submitObjective(); return;
      case 'p-reveal':
        if (!s || s.done) return;
        s.shown[s.queue[s.idx]] = true; saveSession(); render(true); return;
      case 'assess': doCaseAssess(el.getAttribute('data-v')); return;
      case 'p-prev': if (!s || s.done || s.idx <= 0) return; clearTimeout(ui.advanceTimer); s.idx--; ui.pick = []; saveSession(); render(true); return;
      case 'p-next': if (!s || s.done || s.idx >= s.queue.length - 1) return; clearTimeout(ui.advanceTimer); s.idx++; ui.pick = []; saveSession(); render(true); return;
      case 'p-finish': if (!s) return; clearTimeout(ui.advanceTimer); s.done = true; saveSession(); render(true); return;
      case 'p-jump': { if (!s) return; clearTimeout(ui.advanceTimer); var j = Number(el.getAttribute('data-i')); if (isNaN(j) || j < 0 || j >= s.queue.length) return; s.idx = j; s.done = false; ui.pick = []; saveSession(); render(true); return; }
      case 'p-restart': if (!s) return; clearTimeout(ui.advanceTimer); s.results = {}; s.answers = {}; s.shown = {}; s.idx = 0; s.done = false; ui.pick = []; saveSession(); render(true); return;
      case 'p-retry-wrong': {
        if (!s) return;
        var wids = s.queue.filter(function (id) { return s.results[id] && s.results[id] !== 'known'; });
        if (!wids.length) { toast('这组没有错题'); return; }
        startSession(wids, { title: s.title + ' · 错题', order: 'seq', back: s.back });
        return;
      }
      /* 统计 */
      case 'stats-practice': {
        var ln = el.getAttribute('data-list');
        var l2 = ln === 'fav' ? favList() : wrongList();
        startSession(l2.map(function (q) { return q.id; }), { title: ln === 'fav' ? '收藏重练' : '错题重练', order: 'seq', back: '#/stats' });
        return;
      }
      case 'list-open': openFromList(el.getAttribute('data-list'), el.getAttribute('data-id')); return;
      case 'copy-essay': copyEssay(el.getAttribute('data-id')); return;
      case 'toggle-zh': {
        var zqid = el.getAttribute('data-q');
        ui.zhOpen[zqid] = !ui.zhOpen[zqid];
        render(true);
        return;
      }
      case 'toggle-zh-all': ui.showAllZh = !ui.showAllZh; render(true); return;
      case 'buddy-toggle': setBuddyOpen(!ui.buddyOpen); if (ui.buddyOpen) { ui.buddyTexts = {}; } updateBuddy(parseRoute(), false); return;
      case 'buddy-close': setBuddyOpen(false); updateBuddy(parseRoute(), false); return;
      case 'peng-poke': {
        var lines = window.Mascot ? Mascot.lines : [];
        if (!lines.length) return;
        var cur = lines.indexOf(ui.pengLine || lines[0]);
        ui.pengLine = lines[(cur + 1) % lines.length];
        var bub = document.getElementById('heroBubble');
        if (bub) bub.innerHTML = esc(ui.pengLine) + '<i></i>';
        var wrapEl = el.closest ? el.closest('.hero-peng-wrap') : null;
        if (wrapEl) { wrapEl.classList.remove('poke'); void wrapEl.offsetWidth; wrapEl.classList.add('poke'); }
        return;
      }
      case 'export': doExport(); return;
      case 'import': { var inp = document.getElementById('importFile'); if (inp) { inp.value = ''; inp.click(); } return; }
      case 'reset': doReset(); return;
      /* 期末卷 */
      case 'exam-start': startExam(); return;
      case 'exam-pick': {
        var ex = ui.exam;
        if (!ex || ex.phase !== 'active') return;
        var qid2 = el.getAttribute('data-q'), k2 = el.getAttribute('data-k'), q2 = Q[qid2];
        var cur2 = ex.answers[qid2] || [];
        if (q2.kind === '多选') {
          var i2 = cur2.indexOf(k2);
          if (i2 >= 0) cur2.splice(i2, 1); else cur2.push(k2);
          ex.answers[qid2] = cur2;
        } else {
          ex.answers[qid2] = [k2];
        }
        saveExam();
        var card = el.closest('.exam-q');
        if (card) {
          Array.prototype.forEach.call(card.querySelectorAll('.eq-opt'), function (b) {
            b.classList.toggle('sel', (ex.answers[qid2] || []).indexOf(b.getAttribute('data-k')) >= 0);
          });
        }
        var pg = document.getElementById('examProg');
        if (pg) pg.textContent = '已答 ' + examAnsweredCount(ex) + ' / ' + examTotalCount(ex);
        return;
      }
      case 'exam-submit': submitExam(false); return;
      case 'exam-restart': startExam(); return;
      case 'exam-rate': {
        var ex2 = ui.exam;
        if (!ex2 || ex2.phase !== 'done') return;
        ex2.ratings[el.getAttribute('data-q')] = el.getAttribute('data-v');
        var qid3 = el.getAttribute('data-q');
        var wasR = ex2.ratings[qid3];
        saveExam();
        var sc2 = examScore(ex2);
        if (!store.examBest || sc2.total > store.examBest.score) { store.examBest = { score: sc2.total, total: 100, ts: Date.now() }; saveStore(); }
        render(true);
        return;
      }
    }
  }

  /* ============================================================
     渲染
     ============================================================ */
  function render(quiet) {
    var route = parseRoute();
    var key = route.join('/');
    var app = document.getElementById('app');
    var html;
    var changed = key !== ui.lastKey;
    if (changed && route[0] === 'bank') { ui.bank.unit = 'all'; ui.bank.type = 'all'; }

    if (!route.length) html = viewHome();
    else if (route[0] === 'review') html = viewReview();
    else if (route[0] === 'unit' && UNITS[route[1]]) html = viewUnit(route[1], route[2] || 'overview');
    else if (route[0] === 'bank') {
      if (route[1] === 'custom') html = viewCustom();
      else if (route[1] === 'u' && UNITS[route[2]]) html = viewBank({ unit: route[2], type: (route[3] && TYPES[route[3]]) ? route[3] : null });
      else if (route[1] === 'type' && TYPES[route[2]]) html = viewBank({ unit: null, type: route[2] });
      else html = viewBank({ unit: null, type: null });
    }
    else if (route[0] === 'exam') html = viewExam();
    else if (route[0] === 'stats') html = viewStats();
    else if (route[0] === 'practice') html = viewPractice();
    else html = viewHome();

    app.innerHTML = '<div class="' + (changed ? 'view' : '') + '">' + html + '</div>';
    if (changed) { window.scrollTo(0, 0); ui.lastKey = key; }
    updateChrome(route);
    updateBuddy(route, changed);

    if (route[0] === 'bank' && route[1] !== 'custom' && document.getElementById('bankList')) {
      var list = filtered();
      var c = document.getElementById('bankCount'); if (c) c.innerHTML = '共 <b>' + list.length + '</b> 道题';
      var sc = document.getElementById('bankStartCount'); if (sc) sc.textContent = list.length;
      var sb = document.getElementById('bankStartBtn'); if (sb) sb.disabled = !list.length;
    }

    // 考试计时器
    clearInterval(ui.examTimer);
    if (route[0] === 'exam' && ui.exam && ui.exam.phase === 'active') {
      ui.examTimer = setInterval(function () {
        var el = document.getElementById('examTimer');
        if (!el || !ui.exam || ui.exam.phase !== 'active') { clearInterval(ui.examTimer); return; }
        var left = examRemaining(ui.exam);
        el.textContent = fmtTime(left);
        el.classList.toggle('warn', left <= 300);
        if (left <= 0) { clearInterval(ui.examTimer); submitExam(true); }
      }, 1000);
    }
  }

  /* ============================================================
     事件
     ============================================================ */
  document.addEventListener('click', function (e) {
    var el = e.target && e.target.closest ? e.target.closest('[data-act]') : null;
    if (!el) return;
    if (el.tagName === 'A') e.preventDefault();
    onAction(el);
  });
  document.addEventListener('change', function (e) {
    var el = e.target;
    if (!el || !el.getAttribute) return;
    var k = el.getAttribute('data-change');
    if (!k) return;
    if (k === 'bank-unit') { ui.bank.unit = el.value; render(true); }
    else if (k === 'bank-type') { ui.bank.type = el.value; render(true); }
    else if (k === 'bank-status') { ui.bank.status = el.value; render(true); }
    else if (k === 'import-file') { doImport(el.files && el.files[0]); }
  });
  document.addEventListener('input', function (e) {
    if (e.target && e.target.id === 'bankSearch') { ui.bank.q = e.target.value; refreshBankList(); }
  });
  document.addEventListener('keydown', function (e) {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    var tg = e.target;
    if (tg && tg.closest && tg.closest('input, textarea, select')) return;
    var route = parseRoute();
    if (route[0] !== 'practice') return;
    var s = ui.session;
    if (!s) return;
    if (e.key === 'Escape') { location.hash = s.back; return; }
    if (s.done) return;
    if (tg && tg.closest && tg.closest('button, a') && (e.key === ' ' || e.key === 'Enter')) return;
    var q = Q[s.queue[s.idx]];
    if (q.type === 'case') {
      var shown = !!s.shown[q.id] || !!s.results[q.id];
      if ((e.key === ' ' || e.key === 'Enter') && !shown) { e.preventDefault(); s.shown[q.id] = true; saveSession(); render(true); }
      else if (shown && (e.key === '1' || e.key === '2' || e.key === '3')) { e.preventDefault(); doCaseAssess(e.key === '1' ? 'known' : (e.key === '2' ? 'fuzzy' : 'unknown')); }
    } else {
      var ans = s.answers[q.id];
      if (!ans) {
        if (e.key === 'Enter') { e.preventDefault(); submitObjective(); return; }
        var idx = 'ABCDEF'.indexOf(e.key.toUpperCase());
        if (idx >= 0 && q.options[idx]) { pickOption(q.options[idx].k); return; }
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (s.idx < s.queue.length - 1) { s.idx++; ui.pick = []; saveSession(); render(true); }
      }
    }
    if (e.key === 'ArrowRight') { if (s.idx < s.queue.length - 1) { clearTimeout(ui.advanceTimer); s.idx++; ui.pick = []; saveSession(); render(true); } }
    else if (e.key === 'ArrowLeft') { if (s.idx > 0) { clearTimeout(ui.advanceTimer); s.idx--; ui.pick = []; saveSession(); render(true); } }
    else if (e.key === 'f' || e.key === 'F') {
      var qid = s.queue[s.idx], added = toggleFav(qid);
      var btn = document.querySelector('.p-top .star');
      if (btn) { btn.classList.toggle('on', added); btn.textContent = added ? '★' : '☆'; }
      toast(added ? '已加入收藏' : '已取消收藏');
    }
  });
  window.addEventListener('hashchange', function () { render(); });

  /* ---------------- 启动 ---------------- */
  applyTheme();
  render();
})();
