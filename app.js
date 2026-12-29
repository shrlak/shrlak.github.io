(function () {
  'use strict';

  var P = (window.PROJECTS || []).slice();
  var byId = {};
  P.forEach(function (p, i) { p._i = i; byId[p.id] = p; });

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  var CATS = [
    { id: 'all', label: 'All' },
    { id: 'games', label: 'Games' },
    { id: 'web', label: 'Web apps' },
    { id: 'church', label: 'Church' },
    { id: 'desktop', label: 'Desktop' },
    { id: 'hardware', label: 'Hardware' }
  ];
  var MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  var state = { cat: 'all', q: '', tag: null, sort: 'featured', view: 'grid' };
  try {
    var saved = JSON.parse(localStorage.getItem('view') || 'null');
    if (saved === 'list' || saved === 'grid') state.view = saved;
  } catch (e) {}

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function host(u) { return u ? u.replace(/^https?:\/\//, '').replace(/\/$/, '') : ''; }
  function fmtDate(d) { var x = d.split('-'); return MONTHS[+x[1] - 1] + ' ' + x[0]; }
  function hasCat(p, c) { return c === 'all' || p.cats.indexOf(c) !== -1; }
  function title(p) { return p.name + (p.en ? ' (' + p.en + ')' : ''); }

  function cover(p, cls) {
    if (p.shot) {
      return '<img class="' + (cls || '') + '" src="' + esc(p.shot) + '" width="1280" height="800" loading="lazy" alt="' + esc('Screenshot of ' + p.name) + '" />';
    }
    var a = p.art || { icon: '✨', from: '#333', to: '#777' };
    return '<div class="art ' + (cls || '') + '" style="--from:' + a.from + ';--to:' + a.to + '" role="img" aria-label="' + esc(p.name + ' cover') + '">' +
      '<span class="art-grid" aria-hidden="true"></span>' +
      '<span class="art-icon" aria-hidden="true">' + a.icon + '</span>' +
      '<span class="art-name">' + esc(p.name) + '</span>' +
      (p.en ? '<span class="art-en">' + esc(p.en) + '</span>' : '') +
      '</div>';
  }

  /* ---------- Filters ---------- */
  var filtersEl = $('#filters');
  filtersEl.innerHTML = CATS.map(function (c) {
    var n = P.filter(function (p) { return hasCat(p, c.id); }).length;
    return '<button type="button" class="chip' + (c.id === 'all' ? ' is-on' : '') + '" data-cat="' + c.id + '" aria-pressed="' + (c.id === 'all') + '">' +
      esc(c.label) + ' <span class="n">' + n + '</span></button>';
  }).join('');
  filtersEl.addEventListener('click', function (e) {
    var b = e.target.closest('.chip'); if (!b) return;
    state.cat = b.getAttribute('data-cat');
    $$('.chip', filtersEl).forEach(function (c) {
      var on = c === b; c.classList.toggle('is-on', on); c.setAttribute('aria-pressed', on);
    });
    render();
  });

  var qEl = $('#q');
  qEl.addEventListener('input', function () { state.q = qEl.value.trim().toLowerCase(); render(); });

  $('#sort').addEventListener('change', function (e) { state.sort = e.target.value; render(); });

  $$('.seg-btn[data-view]').forEach(function (b) {
    b.addEventListener('click', function () { setView(b.getAttribute('data-view')); });
  });
  function setView(v) {
    state.view = v;
    try { localStorage.setItem('view', JSON.stringify(v)); } catch (e) {}
    $$('.seg-btn[data-view]').forEach(function (b) {
      var on = b.getAttribute('data-view') === v; b.classList.toggle('is-on', on); b.setAttribute('aria-pressed', on);
    });
    grid.classList.toggle('is-list', v === 'list');
  }

  function setTag(t) {
    state.tag = t;
    var box = $('#active-tag');
    if (t) {
      box.hidden = false;
      box.innerHTML = 'Built with <b>' + esc(t) + '</b> <button type="button" class="x" aria-label="Clear technology filter">✕</button>';
    } else {
      box.hidden = true; box.innerHTML = '';
    }
    $$('.cloud-tag').forEach(function (c) { c.classList.toggle('is-on', c.getAttribute('data-tag') === t); });
    render();
  }
  $('#active-tag').addEventListener('click', function (e) { if (e.target.closest('.x')) setTag(null); });

  $('#clear').addEventListener('click', function () {
    state.q = ''; qEl.value = ''; setTag(null);
    $('.chip[data-cat="all"]').click();
  });

  /* ---------- Grid ---------- */
  var grid = $('#grid');
  var current = [];

  function visible() {
    var list = P.filter(function (p) {
      if (!hasCat(p, state.cat)) return false;
      if (state.tag && p.tags.indexOf(state.tag) === -1) return false;
      if (state.q) {
        var hay = [p.name, p.en, p.tagline, p.desc, p.platform, p.tags.join(' '), p.points.join(' ')].join(' ').toLowerCase();
        return state.q.split(/\s+/).every(function (w) { return hay.indexOf(w) !== -1; });
      }
      return true;
    });
    if (state.sort === 'recent') list.sort(function (a, b) { return b.updated.localeCompare(a.updated); });
    else if (state.sort === 'name') list.sort(function (a, b) { return (a.en || a.name).localeCompare(b.en || b.name); });
    else list.sort(function (a, b) { return (b.featured ? 1 : 0) - (a.featured ? 1 : 0) || a._i - b._i; });
    return list;
  }

  function card(p) {
    var actions = [];
    if (p.embed && p.live) actions.push('<button type="button" class="btn primary" data-try="' + p.id + '">Try it here <span aria-hidden="true">▶</span></button>');
    else if (p.synth) actions.push('<button type="button" class="btn primary" data-try="' + p.id + '">Play a demo <span aria-hidden="true">♪</span></button>');
    if (p.live) actions.push('<a class="btn' + (p.embed ? '' : ' primary') + '" href="' + esc(p.live) + '" rel="noopener">' + esc(p.cta || 'Open app') + ' <span aria-hidden="true">↗</span></a>');
    if (p.download) actions.push('<a class="btn primary" href="' + esc(p.download) + '" rel="noopener">Download <span aria-hidden="true">↓</span></a>');
    if (p.source) actions.push('<a class="btn ghost" href="' + esc(p.source) + '" rel="noopener">Source</a>');
    if (!actions.length) actions.push('<button type="button" class="btn" data-open="' + p.id + '">See the snapshot</button>');

    var badge = p.live ? '<span class="live-dot" title="Live on the web">Live</span>' : (p.download ? '<span class="live-dot dl">Download</span>' : (p.private ? '<span class="live-dot priv" title="The code is private">Private</span>' : '<span class="live-dot src">Source</span>'));

    return '<article class="card" data-id="' + p.id + '" style="--accent:' + p.accent + '">' +
      '<button type="button" class="shot" data-open="' + p.id + '" aria-label="' + esc('Show details for ' + p.name) + '">' +
        '<span class="bar" aria-hidden="true"><i></i><i></i><i></i><b>' + esc(p.live ? host(p.live) : p.platform) + '</b></span>' +
        '<span class="shot-img">' + cover(p) + '<span class="glare" aria-hidden="true"></span></span>' +
        '<span class="peek" aria-hidden="true">' + (p.embed && p.live ? 'Try it here' : 'See details') + '</span>' +
      '</button>' +
      '<div class="body">' +
        '<div class="title-row"><h3>' + esc(p.name) + (p.en ? ' <span class="en">' + esc(p.en) + '</span>' : '') + '</h3>' + badge + '</div>' +
        '<p class="tagline">' + esc(p.tagline) + '</p>' +
        '<p class="desc">' + esc(p.desc) + '</p>' +
        '<ul class="points">' + p.points.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' +
        '<ul class="tags" aria-label="Built with">' + p.tags.map(function (t) { return '<li><button type="button" class="tag" data-tag="' + esc(t) + '">' + esc(t) + '</button></li>'; }).join('') + '</ul>' +
        '<p class="meta"><span>' + esc(p.platform) + '</span><span>Updated ' + fmtDate(p.updated) + '</span>' + (p.note ? '<span>' + esc(p.note) + '</span>' : '') + '</p>' +
        '<div class="actions">' + actions.join('') + '</div>' +
      '</div>' +
    '</article>';
  }

  function render() {
    current = visible();
    grid.innerHTML = current.map(card).join('');
    $('#empty').hidden = current.length !== 0;
    $('#result-count').textContent = current.length === P.length ? P.length + ' projects' : current.length + ' of ' + P.length + ' projects';
    reveal();
  }

  grid.addEventListener('click', function (e) {
    var t = e.target.closest('[data-try],[data-open]');
    if (t) { openViewer(t.getAttribute('data-try') || t.getAttribute('data-open'), !!t.getAttribute('data-try')); return; }
    var tag = e.target.closest('.tag');
    if (tag) { setTag(tag.getAttribute('data-tag')); $('#work').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' }); }
  });

  /* Tilt + glare on cards */
  if (fine && !reduce) {
    grid.addEventListener('pointermove', function (e) {
      var s = e.target.closest('.shot'); if (!s) return;
      var r = s.getBoundingClientRect();
      var x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      s.style.setProperty('--rx', ((0.5 - y) * 7).toFixed(2) + 'deg');
      s.style.setProperty('--ry', ((x - 0.5) * 9).toFixed(2) + 'deg');
      s.style.setProperty('--gx', (x * 100).toFixed(1) + '%');
      s.style.setProperty('--gy', (y * 100).toFixed(1) + '%');
    });
    grid.addEventListener('pointerout', function (e) {
      var s = e.target.closest('.shot'); if (!s || s.contains(e.relatedTarget)) return;
      s.style.removeProperty('--rx'); s.style.removeProperty('--ry');
    });
  }

  /* Reveal on scroll */
  var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) {
    es.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
  }, { rootMargin: '0px 0px -6% 0px', threshold: 0.05 }) : null;
  function reveal() {
    $$('.card:not(.in)').forEach(function (c, i) {
      c.style.transitionDelay = Math.min(i, 6) * 40 + 'ms';
      if (io && !reduce) io.observe(c); else c.classList.add('in');
    });
  }

  /* ---------- Hero deck ---------- */
  var deck = $('#deck');
  var feat = P.filter(function (p) { return p.featured; });
  deck.innerHTML = feat.map(function (p, i) {
    return '<button type="button" class="deck-card" data-i="' + i + '" style="--accent:' + p.accent + '" aria-label="' + esc('Open ' + title(p)) + '">' +
      cover(p) + '<span class="deck-label"><b>' + esc(p.name) + '</b><span>' + esc(p.tagline) + '</span></span></button>';
  }).join('') + '<div class="deck-dots" role="tablist" aria-label="Featured project">' +
    feat.map(function (p, i) { return '<button type="button" role="tab" data-dot="' + i + '" aria-label="' + esc(p.name) + '"></button>'; }).join('') + '</div>';
  var top = 0, deckTimer = null;
  function layoutDeck() {
    $$('.deck-card', deck).forEach(function (el) {
      var i = +el.getAttribute('data-i');
      var d = (i - top + feat.length) % feat.length;
      el.style.setProperty('--d', d);
      el.classList.toggle('is-top', d === 0);
      el.tabIndex = d === 0 ? 0 : -1;
      el.setAttribute('aria-hidden', d === 0 ? 'false' : 'true');
    });
    $$('[data-dot]', deck).forEach(function (b) { b.setAttribute('aria-selected', +b.getAttribute('data-dot') === top); });
  }
  function nextDeck(step) { top = (top + (step || 1) + feat.length) % feat.length; layoutDeck(); }
  function startDeck() { if (!reduce && !deckTimer) deckTimer = setInterval(nextDeck, 3800); }
  function stopDeck() { clearInterval(deckTimer); deckTimer = null; }
  deck.addEventListener('click', function (e) {
    var dot = e.target.closest('[data-dot]');
    if (dot) { top = +dot.getAttribute('data-dot'); layoutDeck(); return; }
    var c = e.target.closest('.deck-card'); if (!c) return;
    var i = +c.getAttribute('data-i');
    if (i === top) openViewer(feat[i].id, !!feat[i].embed); else { top = i; layoutDeck(); }
  });
  deck.addEventListener('pointerenter', stopDeck);
  deck.addEventListener('pointerleave', startDeck);
  deck.addEventListener('focusin', stopDeck);
  // swipe on touch
  var sx = null;
  deck.addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; stopDeck(); }, { passive: true });
  deck.addEventListener('touchend', function (e) {
    if (sx == null) return; var dx = e.changedTouches[0].clientX - sx; sx = null;
    if (Math.abs(dx) > 40) nextDeck(dx < 0 ? 1 : -1);
  });
  layoutDeck(); startDeck();

  /* ---------- Rotating word ---------- */
  var words = ['party games', 'photo booths', 'church tools', 'map apps', 'desktop apps', 'sensor monitors', 'board games'];
  var rot = $('#rotate'), wi = 0;
  if (!reduce) setInterval(function () {
    rot.classList.add('out');
    setTimeout(function () { wi = (wi + 1) % words.length; rot.textContent = words[wi]; rot.classList.remove('out'); }, 260);
  }, 2400);

  /* ---------- Stats ---------- */
  var techSet = {};
  P.forEach(function (p) { p.tags.forEach(function (t) { techSet[t] = (techSet[t] || 0) + 1; }); });
  var counts = {
    projects: P.length,
    live: P.filter(function (p) { return p.live; }).length,
    desktop: P.filter(function (p) { return hasCat(p, 'desktop'); }).length,
    tech: Object.keys(techSet).length
  };
  function countUp(el) {
    var target = counts[el.getAttribute('data-count')];
    if (reduce) { el.textContent = target; return; }
    var t0 = performance.now();
    (function step(t) {
      var k = Math.max(0, Math.min(1, (t - t0) / 900)); k = 1 - Math.pow(1 - k, 3);
      el.textContent = Math.round(target * k);
      if (k < 1) requestAnimationFrame(step);
    })(t0);
  }
  var statIO = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) {
    es.forEach(function (en) { if (en.isIntersecting) { countUp(en.target); statIO.unobserve(en.target); } });
  }) : null;
  $$('[data-count]').forEach(function (el) { if (statIO) statIO.observe(el); else countUp(el); });

  /* ---------- Tech cloud ---------- */
  var tags = Object.keys(techSet).sort(function (a, b) { return techSet[b] - techSet[a] || a.localeCompare(b); });
  var maxN = techSet[tags[0]] || 1;
  $('#cloud').innerHTML = tags.map(function (t) {
    var n = techSet[t], s = 0.86 + (n / maxN) * 0.7;
    return '<button type="button" class="cloud-tag" data-tag="' + esc(t) + '" style="--s:' + s.toFixed(2) + '">' + esc(t) + ' <span>' + n + '</span></button>';
  }).join('');
  $('#cloud').addEventListener('click', function (e) {
    var b = e.target.closest('.cloud-tag'); if (!b) return;
    var t = b.getAttribute('data-tag');
    setTag(state.tag === t ? null : t);
    $('#work').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
  });

  /* ---------- Timeline: how long each project took ---------- */
  var ACTIVE_DAYS = 30;
  var DAY = 864e5;
  var today = new Date(); today = Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), today.getUTCDate());
  function toT(d) { var x = d.split('-'); return Date.UTC(+x[0], +x[1] - 1, +x[2]); }
  function shortDate(t, withYear) {
    var d = new Date(t); return MONTHS[d.getUTCMonth()] + ' ' + d.getUTCDate() + (withYear ? ', ' + d.getUTCFullYear() : '');
  }
  function span(days) {
    if (days < 14) return days + (days === 1 ? ' day' : ' days');
    if (days < 60) { var w = Math.round(days / 7); return w + ' weeks'; }
    var m = Math.round(days / 30.4); return m + (m === 1 ? ' month' : ' months');
  }
  function isActive(p) { return today - toT(p.end) <= ACTIVE_DAYS * DAY; }
  var ganttFilter = 'all';

  function renderGantt() {
    var rows = P.filter(function (p) { return p.start && p.end; });
    var recent = rows.filter(function (p) { return today - toT(p.end) < 730 * DAY; });
    var older = rows.filter(function (p) { return recent.indexOf(p) === -1; });
    var minT = Math.min.apply(null, recent.map(function (p) { return toT(p.start); }));
    var a = new Date(minT); var axis0 = Date.UTC(a.getUTCFullYear(), a.getUTCMonth(), 1);
    var b = new Date(today); var axis1 = Date.UTC(b.getUTCFullYear(), b.getUTCMonth() + 1, 1);
    var total = axis1 - axis0;
    function pct(t) { return ((t - axis0) / total * 100).toFixed(3); }

    var months = '', grid = '';
    for (var t = axis0; t < axis1;) {
      var d = new Date(t), next = Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 1);
      var label = MONTHS[d.getUTCMonth()] + (d.getUTCMonth() === 0 || t === axis0 ? '<em> \u2019' + String(d.getUTCFullYear()).slice(2) + '</em>' : '');
      months += '<span style="left:' + pct(t) + '%;width:' + ((next - t) / total * 100).toFixed(3) + '%">' + label + '</span>';
      grid += '<i style="left:' + pct(t) + '%"></i>';
      t = next;
    }
    var nowPos = pct(today + DAY / 2);

    var list = recent.slice().sort(function (x, y) { return x.start.localeCompare(y.start) || x.end.localeCompare(y.end); });
    var activeN = list.filter(isActive).length;
    if (ganttFilter === 'active') list = list.filter(isActive);
    if (ganttFilter === 'done') list = list.filter(function (p) { return !isActive(p); });

    var html = '<div class="g-head"><div class="g-label"></div><div class="g-axis">' + months + '</div></div>';
    html += list.map(function (p) {
      var s = toT(p.start), e = toT(p.end), days = Math.round((e - s) / DAY) + 1, act = isActive(p);
      var left = pct(s), width = Math.max(((e + DAY - s) / total * 100), 0.9).toFixed(3);
      var range = shortDate(s) + (days > 1 ? ' \u2013 ' + shortDate(e) : '');
      var right = +left + +width > 70;
      return '<div class="g-row' + (act ? ' is-active' : '') + '" style="--accent:' + p.accent + '">' +
        '<button type="button" class="g-label" data-open="' + p.id + '"><b>' + esc(p.name) + '</b>' +
          '<span>' + (act ? '<em class="g-badge">Active</em>' : '') + span(days) + '</span></button>' +
        '<div class="g-track">' + grid + '<i class="g-now" style="left:' + nowPos + '%"></i>' +
          '<button type="button" class="g-bar" data-open="' + p.id + '" style="left:' + left + '%;width:' + width + '%" ' +
            'aria-label="' + esc(p.name) + ', ' + range + ', ' + span(days) + (act ? ', still being updated' : '') + '">' +
            '<span class="g-tip' + (right ? ' to-left' : '') + '">' + range + (act ? ' \u00b7 still updating' : '') + '</span></button>' +
        '</div></div>';
    }).join('');
    if (!list.length) html += '<p class="empty">Nothing here right now.</p>';
    if (older.length && ganttFilter !== 'active') {
      html += '<p class="g-older">Earlier: ' + older.map(function (p) {
        var s = toT(p.start), e = toT(p.end), days = Math.round((e - s) / DAY) + 1;
        return '<button type="button" class="linkish" data-open="' + p.id + '">' + esc(p.name) + '</button> (' + shortDate(s, true) + ', ' + span(days) + ')';
      }).join(' \u00b7 ') + '</p>';
    }
    $('#gantt').innerHTML = html;
    $('#g-count').textContent = activeN + ' of ' + rows.length + ' projects were pushed to GitHub in the last ' + ACTIVE_DAYS + ' days.';
  }
  renderGantt();
  $('#gantt').addEventListener('click', function (e) {
    var b = e.target.closest('[data-open]'); if (b) openViewer(b.getAttribute('data-open'), false);
  });
  $$('#g-filter [data-g]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      ganttFilter = btn.getAttribute('data-g');
      $$('#g-filter [data-g]').forEach(function (x) { var on = x === btn; x.classList.toggle('is-on', on); x.setAttribute('aria-pressed', on); });
      renderGantt();
    });
  });
  /* Refresh last-update dates from GitHub so "Active" stays current. Falls back to the dates in projects.js. */
  if (window.fetch) {
    fetch('https://api.github.com/users/shrlak/repos?per_page=100').then(function (r) { return r.ok ? r.json() : null; }).then(function (repos) {
      if (!repos || !repos.forEach) return;
      var byName = {}; repos.forEach(function (r) { if (r.pushed_at) byName[r.name.toLowerCase()] = r.pushed_at.slice(0, 10); });
      var changed = false;
      P.forEach(function (p) {
        var d = p.repo && byName[p.repo.toLowerCase()];
        if (d && d > p.end) { p.end = d; p.updated = d; changed = true; }
      });
      if (changed) renderGantt();
    }).catch(function () {});
  }

  function setInert(on) {
    ['main', '.top', '.foot'].forEach(function (s) { var el = $(s); if (el) { if (on) el.setAttribute('inert', ''); else el.removeAttribute('inert'); } });
  }

  /* ---------- Viewer ---------- */
  var viewer = $('#viewer'), stage = $('#v-stage'), info = $('#v-info');
  var vIndex = -1, vList = [], lastFocus = null, vSize = 'desktop';
  var phoneFirst = { stampquest: 1, digitaldetox: 1, 'retreat-game': 1, monopoly: 1 };

  function openViewer(id, tryIt) {
    vList = current.length && current.some(function (p) { return p.id === id; }) ? current : P;
    vIndex = vList.findIndex(function (p) { return p.id === id; });
    if (vIndex < 0) return;
    if (viewer.hidden) lastFocus = document.activeElement;
    vSize = (window.innerWidth < 760 || phoneFirst[id]) ? 'phone' : 'desktop';
    showProject(tryIt);
    viewer.hidden = false;
    document.body.classList.add('locked');
    setInert(true);
    requestAnimationFrame(function () { viewer.classList.add('open'); });
    $('[data-close].icon-btn', viewer).focus();
    if (location.hash !== '#p/' + id) history.replaceState(null, '', '#p/' + id);
    stopDeck();
  }

  function showProject(tryIt) {
    var p = vList[vIndex];
    viewer.style.setProperty('--accent', p.accent);
    $('#v-url').textContent = p.live ? host(p.live) : (p.source ? host(p.source) : p.platform + ' \u00b7 private code');
    var open = $('#v-open');
    var openHref = p.live || p.download || p.source;
    open.hidden = !openHref;
    if (openHref) open.href = openHref;
    open.setAttribute('aria-label', 'Open ' + p.name + ' in a new tab');
    var canEmbed = p.embed && p.live;
    $('#v-size').hidden = !canEmbed;
    setSizeButtons();

    if (canEmbed) {
      stage.innerHTML = '<div class="frame-wrap ' + vSize + '"><div class="loading"><span class="spinner" aria-hidden="true"></span>Loading ' + esc(p.name) + '…</div>' +
        '<iframe title="' + esc(p.name + ' live preview') + '" src="' + esc(p.live) + '" allow="camera; microphone; geolocation; fullscreen; clipboard-write; autoplay; screen-wake-lock" referrerpolicy="no-referrer"></iframe></div>';
      var f = $('iframe', stage);
      f.addEventListener('load', function () { var l = $('.loading', stage); if (l) l.remove(); });
    } else if (p.synth) {
      stage.innerHTML = '<div class="synth"><p class="synth-hint">Click the keys or type <kbd>A</kbd> to <kbd>K</kbd>. This is a tiny demo of the idea; the real app has six voices, chords and backing patterns.</p><div class="keys" id="keys"></div></div>';
      buildSynth();
    } else {
      stage.innerHTML = '<div class="still">' + cover(p, 'still-img') +
        (p.live ? '<a class="btn primary still-cta" href="' + esc(p.live) + '" rel="noopener" target="_blank">Open ' + esc(p.name) + ' <span aria-hidden="true">↗</span></a>' : '') +
        (p.download ? '<a class="btn primary still-cta" href="' + esc(p.download) + '" rel="noopener" target="_blank">Download ' + esc(p.name) + ' <span aria-hidden="true">↓</span></a>' : '') +
        '</div>';
    }

    info.innerHTML =
      '<p class="v-kicker">' + esc(p.platform) + ' · Updated ' + fmtDate(p.updated) + '</p>' +
      '<h2 id="v-title">' + esc(p.name) + (p.en ? ' <span class="en">' + esc(p.en) + '</span>' : '') + '</h2>' +
      '<p class="tagline">' + esc(p.tagline) + '</p>' +
      '<p class="desc">' + esc(p.desc) + '</p>' +
      '<ul class="points">' + p.points.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' +
      '<ul class="tags" aria-label="Built with">' + p.tags.map(function (t) { return '<li><button type="button" class="tag" data-vtag="' + esc(t) + '">' + esc(t) + '</button></li>'; }).join('') + '</ul>' +
      (p.note ? '<p class="note">' + esc(p.note) + '</p>' : '') +
      '<div class="actions">' +
        (p.live ? '<a class="btn primary" href="' + esc(p.live) + '" rel="noopener" target="_blank">' + esc(p.cta || 'Open app') + ' ↗</a>' : '') +
        (p.download ? '<a class="btn primary" href="' + esc(p.download) + '" rel="noopener" target="_blank">Download ↓</a>' : '') +
        (p.source ? '<a class="btn ghost" href="' + esc(p.source) + '" rel="noopener" target="_blank">Source</a>' : '') +
      '</div>' +
      (canEmbed ? '<p class="tiny muted">Some features, like the camera or sign-in, work best in a new tab.</p>' : '') +
      '<p class="tiny muted v-count">' + (vIndex + 1) + ' of ' + vList.length + ' · use ← → to browse</p>';
  }

  function setSizeButtons() {
    $$('#v-size .seg-btn').forEach(function (b) {
      var on = b.getAttribute('data-size') === vSize; b.classList.toggle('is-on', on); b.setAttribute('aria-pressed', on);
    });
  }
  $('#v-size').addEventListener('click', function (e) {
    var b = e.target.closest('.seg-btn'); if (!b) return;
    vSize = b.getAttribute('data-size'); setSizeButtons();
    var w = $('.frame-wrap', stage); if (w) { w.classList.remove('desktop', 'phone'); w.classList.add(vSize); }
  });

  function step(d) {
    if (viewer.hidden) return;
    vIndex = (vIndex + d + vList.length) % vList.length;
    var p = vList[vIndex];
    vSize = (window.innerWidth < 760 || phoneFirst[p.id]) ? 'phone' : 'desktop';
    showProject(false);
    history.replaceState(null, '', '#p/' + p.id);
  }
  $('#v-prev').addEventListener('click', function () { step(-1); });
  $('#v-next').addEventListener('click', function () { step(1); });

  function closeViewer() {
    if (viewer.hidden) return;
    viewer.classList.remove('open');
    stopSynth();
    setTimeout(function () { viewer.hidden = true; stage.innerHTML = ''; }, reduce ? 0 : 200);
    document.body.classList.remove('locked');
    setInert(false);
    history.replaceState(null, '', location.pathname + location.search);
    if (lastFocus && lastFocus.focus) lastFocus.focus();
    startDeck();
  }
  viewer.addEventListener('click', function (e) {
    if (e.target.closest('[data-close]')) { closeViewer(); return; }
    var t = e.target.closest('[data-vtag]');
    if (t) { closeViewer(); setTag(t.getAttribute('data-vtag')); $('#work').scrollIntoView(); }
  });

  // Keep Tab inside the dialog
  function trap(e, box) {
    if (e.key !== 'Tab') return;
    var f = $$('a[href],button:not([disabled]),input,select,iframe,[tabindex]:not([tabindex="-1"])', box).filter(function (x) { return x.offsetParent !== null; });
    if (!f.length) return;
    var first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }

  /* ---------- Tiny synth demo ---------- */
  var ac = null, voices = {};
  var KEYS = [
    { n: 'C', k: 'a', f: 261.63 }, { n: 'C#', k: 'w', f: 277.18, b: 1 }, { n: 'D', k: 's', f: 293.66 }, { n: 'D#', k: 'e', f: 311.13, b: 1 },
    { n: 'E', k: 'd', f: 329.63 }, { n: 'F', k: 'f', f: 349.23 }, { n: 'F#', k: 't', f: 369.99, b: 1 }, { n: 'G', k: 'g', f: 392.0 },
    { n: 'G#', k: 'y', f: 415.3, b: 1 }, { n: 'A', k: 'h', f: 440.0 }, { n: 'A#', k: 'u', f: 466.16, b: 1 }, { n: 'B', k: 'j', f: 493.88 }, { n: 'C', k: 'k', f: 523.25 }
  ];
  function buildSynth() {
    var el = $('#keys');
    el.innerHTML = KEYS.map(function (x, i) {
      return '<button type="button" class="key' + (x.b ? ' black' : '') + '" data-k="' + i + '" aria-label="' + x.n + '"><span>' + x.k.toUpperCase() + '</span></button>';
    }).join('');
    el.addEventListener('pointerdown', function (e) { var b = e.target.closest('.key'); if (b) { e.preventDefault(); noteOn(+b.getAttribute('data-k')); } });
    el.addEventListener('pointerup', function (e) { var b = e.target.closest('.key'); if (b) noteOff(+b.getAttribute('data-k')); });
    el.addEventListener('pointerleave', function () { Object.keys(voices).forEach(function (k) { noteOff(+k); }); });
  }
  function noteOn(i) {
    if (voices[i]) return;
    ac = ac || new (window.AudioContext || window.webkitAudioContext)();
    if (ac.state === 'suspended') ac.resume();
    var t = ac.currentTime, f = KEYS[i].f;
    var g = ac.createGain(), lp = ac.createBiquadFilter();
    lp.type = 'lowpass'; lp.frequency.setValueAtTime(600, t); lp.frequency.exponentialRampToValueAtTime(3200, t + 0.08); lp.frequency.exponentialRampToValueAtTime(1400, t + 0.6);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.22, t + 0.02); g.gain.exponentialRampToValueAtTime(0.12, t + 0.4);
    var o1 = ac.createOscillator(), o2 = ac.createOscillator();
    o1.type = 'sawtooth'; o1.frequency.value = f; o1.detune.value = -7;
    o2.type = 'triangle'; o2.frequency.value = f; o2.detune.value = 7;
    o1.connect(lp); o2.connect(lp); lp.connect(g); g.connect(ac.destination);
    o1.start(t); o2.start(t);
    voices[i] = { g: g, o: [o1, o2] };
    var b = $('.key[data-k="' + i + '"]'); if (b) b.classList.add('down');
  }
  function noteOff(i) {
    var v = voices[i]; if (!v) return;
    var t = ac.currentTime;
    v.g.gain.cancelScheduledValues(t); v.g.gain.setValueAtTime(v.g.gain.value, t); v.g.gain.exponentialRampToValueAtTime(0.0001, t + 0.5);
    v.o.forEach(function (o) { o.stop(t + 0.55); });
    delete voices[i];
    var b = $('.key[data-k="' + i + '"]'); if (b) b.classList.remove('down');
  }
  function stopSynth() { Object.keys(voices).forEach(function (k) { noteOff(+k); }); }
  var keyIndex = {}; KEYS.forEach(function (x, i) { keyIndex[x.k] = i; });

  /* ---------- Command palette ---------- */
  var pal = $('#palette'), pq = $('#p-q'), plist = $('#p-list'), pSel = 0, pItems = [];
  function openPalette() {
    pal.hidden = false; document.body.classList.add('locked'); setInert(true);
    requestAnimationFrame(function () { pal.classList.add('open'); });
    pq.value = ''; drawPalette(); pq.focus();
  }
  function closePalette() {
    pal.classList.remove('open'); pal.hidden = true;
    if (viewer.hidden) { document.body.classList.remove('locked'); setInert(false); }
  }
  function drawPalette() {
    var q = pq.value.trim().toLowerCase();
    pItems = P.filter(function (p) {
      if (!q) return true;
      var hay = [p.name, p.en, p.tagline, p.tags.join(' ')].join(' ').toLowerCase();
      return q.split(/\s+/).every(function (w) { return hay.indexOf(w) !== -1; });
    });
    pSel = 0;
    plist.innerHTML = pItems.map(function (p, i) {
      return '<li role="option" id="po-' + i + '" data-i="' + i + '" aria-selected="' + (i === 0) + '" style="--accent:' + p.accent + '">' +
        '<span class="p-swatch" aria-hidden="true"></span><span class="p-name">' + esc(p.name) + (p.en ? ' <em>' + esc(p.en) + '</em>' : '') + '</span>' +
        '<span class="p-meta">' + esc(p.platform) + '</span></li>';
    }).join('') || '<li class="p-none">No matches</li>';
    pq.setAttribute('aria-activedescendant', pItems.length ? 'po-0' : '');
  }
  function movePalette(d) {
    if (!pItems.length) return;
    pSel = (pSel + d + pItems.length) % pItems.length;
    $$('li[role="option"]', plist).forEach(function (li, i) { li.setAttribute('aria-selected', i === pSel); if (i === pSel) li.scrollIntoView({ block: 'nearest' }); });
    pq.setAttribute('aria-activedescendant', 'po-' + pSel);
  }
  function choosePalette(i) {
    var p = pItems[i]; if (!p) return;
    closePalette(); openViewer(p.id, !!(p.embed && p.live));
  }
  pq.addEventListener('input', drawPalette);
  pq.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowDown') { e.preventDefault(); movePalette(1); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); movePalette(-1); }
    else if (e.key === 'Enter') { e.preventDefault(); choosePalette(pSel); }
  });
  plist.addEventListener('click', function (e) { var li = e.target.closest('li[data-i]'); if (li) choosePalette(+li.getAttribute('data-i')); });
  pal.addEventListener('click', function (e) { if (e.target.closest('[data-pclose]')) closePalette(); });
  $('#open-palette').addEventListener('click', openPalette);

  /* ---------- Global keys ---------- */
  document.addEventListener('keydown', function (e) {
    var typing = /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName);
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); pal.hidden ? openPalette() : closePalette(); return; }
    if (!pal.hidden) { if (e.key === 'Escape') closePalette(); else trap(e, $('.palette-box')); return; }
    if (!viewer.hidden) {
      if (e.key === 'Escape') { closeViewer(); return; }
      if (!typing && e.key === 'ArrowRight') { step(1); return; }
      if (!typing && e.key === 'ArrowLeft') { step(-1); return; }
      if (!typing && $('#keys') && keyIndex[e.key.toLowerCase()] != null && !e.repeat && !e.metaKey && !e.ctrlKey) { noteOn(keyIndex[e.key.toLowerCase()]); return; }
      trap(e, $('.viewer-panel'));
      return;
    }
    if (!typing && e.key === '/') { e.preventDefault(); qEl.focus(); }
  });
  document.addEventListener('keyup', function (e) {
    if (!viewer.hidden && $('#keys') && keyIndex[e.key.toLowerCase()] != null) noteOff(keyIndex[e.key.toLowerCase()]);
  });

  /* ---------- Surprise ---------- */
  $('#surprise').addEventListener('click', function () {
    var pool = P.filter(function (p) { return p.live && p.embed; });
    var p = pool[Math.floor(Math.random() * pool.length)];
    openViewer(p.id, true);
  });

  /* ---------- Theme ---------- */
  $('#theme').addEventListener('click', function () {
    var cur = document.documentElement.getAttribute('data-theme') ||
      (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    var next = cur === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    try { localStorage.setItem('theme', next); } catch (e) {}
  });

  /* ---------- Scroll progress, header, spotlight ---------- */
  var bar = $('.progress span'), topbar = $('.top');
  function onScroll() {
    var h = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = 'scaleX(' + (h > 0 ? scrollY / h : 0) + ')';
    topbar.classList.toggle('scrolled', scrollY > 8);
  }
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  if (fine && !reduce) {
    var spot = $('.spot');
    addEventListener('pointermove', function (e) {
      spot.style.setProperty('--x', e.clientX + 'px'); spot.style.setProperty('--y', e.clientY + 'px');
    }, { passive: true });
  }

  $('#year').textContent = new Date().getFullYear();

  /* ---------- Start ---------- */
  setView(state.view);
  render();
  function fromHash() {
    var m = location.hash.match(/^#p\/([\w-]+)/);
    if (m && byId[m[1]]) openViewer(m[1], !!byId[m[1]].embed);
  }
  fromHash();
  addEventListener('hashchange', fromHash);
})();
