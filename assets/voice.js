// Fin Voice demo page, built from DEMO_CONFIG.channels.voice. The Messenger does not load here.
(function () {
  var C = window.DEMO_CONFIG || {};
  var BRAND = C.brand || {};
  var V = (C.channels && C.channels.voice) || {};
  var root = document.getElementById('vd-root');
  if (!root) return;

  function L(v) {
    if (v == null) return '';
    if (typeof v !== 'object') return String(v);
    var d = C.defaultLanguage;
    if (d && v[d] != null) return v[d];
    var k = Object.keys(v)[0];
    return k ? v[k] : '';
  }
  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;'); }
  function list(a) { return Array.isArray(a) ? a : []; }

  var COMPANY = L(V.company) || BRAND.name || 'this company';
  var SCN = list(V.scenarios).filter(function (s) { return s && s.id; });
  var TIPS = list(V.tips).map(function (t) { return typeof t === 'string' ? { tip: t } : t; })
    .filter(function (t) { return t && L(t.tip) && (V.pushToTalk || !t.pushToTalk); });
  var FLOW = list(V.flow);

  var I = {
    chat: '<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/>',
    bolt: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
    doc: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/>',
    card: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18"/>',
    box: '<path d="M21 8 12 3 3 8v8l9 5 9-5z"/><path d="m3 8 9 5 9-5M12 13v8"/>',
    calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>',
    speaker: '<path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/>',
    mute: '<path d="M9 9v2a3 3 0 0 0 5.1 2.1M15 9.3V6a3 3 0 0 0-5.7-1.3"/><path d="M5 11a7 7 0 0 0 11.5 5.4M19 11a7 7 0 0 1-.6 2.8M12 18v3M3 3l18 18"/>',
    wave: '<path d="M4 10v4M8 6v12M12 3v18M16 7v10M20 10v4"/>',
    caret: '<path d="m6 9 6 6 6-6"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    x: '<path d="M6 6l12 12M18 6 6 18"/>'
  };
  function icon(name) {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (I[name] || I.chat) + '</svg>';
  }
  function iconFor(s) { return I[s.icon] ? s.icon : (s.kind === 'action' ? 'bolt' : 'chat'); }
  function link(s) { return '#/s/' + encodeURIComponent(s.id); }
  function firstOf(kind) { for (var i = 0; i < SCN.length; i++) if (SCN[i].kind === kind) return SCN[i]; return null; }

  function route() {
    var h = location.hash.replace(/^#\/?/, '');
    if (h === 'tips' && (TIPS.length || FLOW.length)) return { view: 'tips' };
    var m = /^s\/(.+)$/.exec(h);
    if (m) {
      var id = decodeURIComponent(m[1]);
      for (var i = 0; i < SCN.length; i++) if (SCN[i].id === id) return { view: 'scenario', s: SCN[i] };
    }
    return { view: 'menu' };
  }

  function topHtml(r) {
    var menu = '';
    if (V.callUrl) {
      if (SCN.length) menu += '<div class="vd-dd"><button class="vd-mi" type="button" data-act="scenarios" aria-haspopup="true" aria-expanded="false">Scenarios' + icon('caret') + '</button>' +
        '<div class="vd-dd-list" hidden>' + SCN.map(function (s) {
          return '<a href="' + link(s) + '"' + (r.s === s ? ' class="on"' : '') + '>' + icon(iconFor(s)) + '<span>' + esc(L(s.title)) + '</span></a>';
        }).join('') + '</div></div>';
      if (TIPS.length || FLOW.length) menu += '<a class="vd-mi' + (r.view === 'tips' ? ' on' : '') + '" href="#/tips">Tips</a>';
    }
    menu += '<a class="vd-mi" href="index.html">Back to site</a>';
    if (r.view === 'scenario' || r.view === 'tips') menu += '<a class="vd-mi vd-close" href="#/">Close' + icon('x') + '</a>';
    return '<header class="vd-top"><a class="vd-brand" href="#/" title="Voice demo menu">' + (BRAND.logo ? '<img src="' + esc(BRAND.logo) + '" alt="">' : '') +
      '<span class="n">' + esc(BRAND.name || '') + '</span><span class="sep"></span><span class="p">Fin Voice demo</span></a>' +
      '<nav class="vd-menu" aria-label="Voice demo">' + menu + '</nav></header>';
  }

  function menuHtml() {
    var wide = SCN.some(function (s) { return L(s.title).length > 14; });
    return '<section class="vd-landing"><div class="vd-hero"><h1 class="vd-h1"><span>Fin</span><span>Voice</span></h1>' +
      (L(V.intro) ? '<p class="vd-sub">' + esc(L(V.intro)) + '</p>' : '') +
      '<p class="vd-sub">A live call in the browser, on made-up data for ' + esc(COMPANY) + '.</p></div>' +
      '<div class="vd-pick"><div class="vd-orb" aria-hidden="true"></div><p class="vd-see">See how Fin handles calls about:</p>' +
      '<div class="vd-tiles' + (wide ? ' wide' : '') + '">' + SCN.map(function (s) {
        return '<a class="vd-tile" href="' + link(s) + '"><span>' + esc(L(s.title)) + '</span>' + icon(iconFor(s)) + '</a>';
      }).join('') + '</div></div>' +
      '<div class="vd-badge"><i></i><i></i><i></i><i></i>' + icon('wave') + '<div><b>Fin Voice · live demo</b><span>' + esc(COMPANY) + ' · made-up data</span></div></div></section>';
  }

  function idHtml(set, n) {
    return '<div class="vd-id' + (n ? ' alt' : '') + '"><div class="vd-id-h"><b>' + esc(L(set.name)) + '</b>' + (L(set.note) ? '<span>' + esc(L(set.note)) + '</span>' : '') + '</div><dl>' +
      list(set.fields).map(function (f) {
        return '<div><dt>' + esc(L(f.label)) + '</dt><dd><code>' + esc(f.value) + '</code>' + (L(f.say) ? '<span class="say">say “' + esc(L(f.say)) + '”</span>' : '') + '</dd></div>';
      }).join('') + '</dl>' + (L(set.expect) ? '<p class="exp">' + esc(L(set.expect)) + '</p>' : '') + '</div>';
  }
  function leftHtml(s) {
    var html = '<p class="vd-copy">This is an interactive demo of <b>' + esc(COMPANY) + '</b> using Fin Voice.</p>';
    if (s.kind === 'action') {
      var a = s.action || {}, sets = list(s.identifiers);
      html += '<p class="vd-copy"><b>Try taking an action.</b> Say:</p><p class="vd-copy vd-say"><span class="vd-hl">' + esc(L(a.opener)) + '</span></p>';
      if (sets.length) html += '<p class="vd-small">Fin asks for these. Read them out as shown.</p><div class="vd-ids">' + sets.map(idHtml).join('') + '</div>';
      var q = firstOf('questions'), qa = q && list(q.ask).map(L).filter(Boolean)[0];
      if (qa) html += '<p class="vd-small">Or <b>try asking questions</b> e.g. <a href="' + link(q) + '">' + esc(qa) + '</a></p>';
    } else {
      html += '<p class="vd-copy"><b>Try asking questions</b> e.g.</p><ul class="vd-asks">' +
        list(s.ask).map(L).filter(Boolean).map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>';
      var act = firstOf('action');
      if (act && act.action && L(act.action.label)) html += '<p class="vd-copy">Or <b>try taking an action</b> like <a class="vd-hl" href="' + link(act) + '">' + esc(L(act.action.label)) + '</a></p>';
    }
    return html;
  }
  function phoneHtml() {
    var off = ' disabled title="Speaker and mute are in the call window"';
    return '<div class="vd-phone" id="vd-phone" data-state="idle"><div class="vd-notch"></div><div class="vd-timer" id="vd-timer">00:00</div>' +
      '<div class="vd-avatar">' + icon('wave') + '</div><div class="vd-co">' + esc(COMPANY) + '</div><div class="vd-fv">Fin Voice</div><div class="vd-status" id="vd-status"></div>' +
      '<div class="vd-ctrl">' +
        '<div class="vd-cb"><button type="button"' + off + '>' + icon('speaker') + '</button><span>Speaker</span></div>' +
        '<div class="vd-cb"><button type="button" class="vd-call" id="vd-call" data-act="call">' + icon('phone') + '</button><span id="vd-call-label">Call</span></div>' +
        '<div class="vd-cb"><button type="button"' + off + '>' + icon('mute') + '</button><span>Mute</span></div>' +
      '</div></div>' +
      (V.pushToTalk
        ? '<p class="vd-note">The call opens in its own window. Switch on push to talk in its ⋯ menu, press <b>Call Fin now</b>, then talk.</p>' +
          '<p class="vd-note">Hold <kbd>Space</kbd> to speak, release to let Fin answer. Push to talk has to be switched on again each time the call page is opened.</p>'
        : '<p class="vd-note">The call opens in its own window. Press <b>Call Fin now</b> there, then talk.</p>') +
      '<p class="vd-note vd-blocked" id="vd-blocked" hidden>The browser blocked the call window. <a href="' + esc(V.callUrl) + '" target="_blank" rel="noopener">Open the call page</a> instead.</p>';
  }
  function consoleHtml(s) {
    return '<aside class="vd-console" aria-label="What Fin does on this call"><div class="c">// what Fin does on this call</div>' +
      '<div class="c">// expected behaviour, not live data</div><div class="c">// click a line to keep your place</div>' +
      '<ol class="vd-steps" id="vd-steps">' + list(s.steps).map(L).filter(Boolean).map(function (x, i) {
        return '<li><button type="button" data-step="' + i + '">' + esc(x) + '</button></li>';
      }).join('') + '</ol>' +
      (L(s.outcome) ? '<div class="vd-out">= ' + esc(L(s.outcome)) + '</div>' : '') +
      (TIPS.length ? '<div class="vd-ctipswrap"><div class="c">// tips</div><ul class="vd-ctips">' + TIPS.map(function (t) { return '<li>' + esc(L(t.tip)) + '</li>'; }).join('') + '</ul></div>' : '') + '</aside>';
  }
  function scenarioHtml(s) {
    return '<section class="vd-scn" data-kind="' + (s.kind === 'action' ? 'action' : 'questions') + '"><div class="vd-left">' + leftHtml(s) + '</div>' +
      '<div class="vd-mid">' + phoneHtml() + '</div>' + consoleHtml(s) + '</section>';
  }
  function tipsHtml() {
    return '<section class="vd-tips"><div><h2 class="vd-h2"><span>Presenting</span><span>a voice demo</span></h2>' +
      (FLOW.length ? '<ol class="vd-flow">' + FLOW.map(function (f) { return '<li><b>' + esc(L(f.title)) + '</b><span>' + esc(L(f.text)) + '</span></li>'; }).join('') + '</ol>' : '') + '</div>' +
      '<div>' + (TIPS.length ? '<p class="vd-kicker">// on the call</p><ul class="vd-tiplist">' + TIPS.map(function (t) {
        return '<li><b>' + esc(L(t.tip)) + '</b>' + (L(t.why) ? '<span>' + esc(L(t.why)) + '</span>' : '') + '</li>';
      }).join('') + '</ul>' : '') + '</div></section>';
  }
  function emptyHtml() {
    return '<section class="vd-empty"><h1 class="vd-h1"><span>Fin</span><span>Voice</span></h1>' +
      '<p class="vd-sub">The voice demo is not set up for this site.</p><a class="vd-tile" href="index.html"><span>Back to site</span>' + icon('arrow') + '</a></section>';
  }

  // The call lives in its own window, so its state has to survive a switch between scenarios.
  var call = { win: null, since: 0, tick: null, blocked: false };
  function two(n) { return (n < 10 ? '0' : '') + n; }
  function paintCall() {
    var phone = document.getElementById('vd-phone');
    if (!phone) return;
    var live = !!call.win;
    var secs = live ? Math.floor((Date.now() - call.since) / 1000) : 0;
    phone.setAttribute('data-state', live ? 'live' : 'idle');
    document.getElementById('vd-timer').textContent = two(Math.floor(secs / 60)) + ':' + two(secs % 60);
    document.getElementById('vd-status').textContent = live ? 'Call window open' : (call.blocked ? 'Call window blocked' : 'Ready when you are');
    document.getElementById('vd-call-label').textContent = live ? 'End' : 'Call';
    document.getElementById('vd-call').setAttribute('aria-label', live ? 'End the call' : 'Call Fin');
    document.getElementById('vd-blocked').hidden = !call.blocked;
  }
  function endCall() {
    if (call.win) { try { call.win.close(); } catch (e) {} }
    clearInterval(call.tick);
    call.win = null; call.since = 0;
    paintCall();
  }
  function startCall() {
    var left = Math.max(0, window.screenX + window.outerWidth - 440), top = window.screenY + 90, w = null;
    try { w = window.open(V.callUrl, 'finVoiceCall', 'popup=yes,width=420,height=760,left=' + left + ',top=' + top); } catch (e) {}
    call.blocked = !w;
    if (w) {
      // The new window still holds a blank same-origin document here, so the opener link can be cut before the call page loads.
      try { w.opener = null; } catch (e) {}
      call.win = w; call.since = Date.now();
      call.tick = setInterval(function () { if (!call.win || call.win.closed) endCall(); else paintCall(); }, 500);
    }
    paintCall();
  }

  var current = null, stepAt = {};
  function paintSteps() {
    var ol = document.getElementById('vd-steps');
    if (!ol || !current) return;
    var cur = stepAt[current.id] == null ? -1 : stepAt[current.id];
    Array.prototype.forEach.call(ol.children, function (li, i) { li.className = i < cur ? 'done' : i === cur ? 'now' : ''; });
  }

  function render() {
    var r = V.callUrl ? route() : { view: 'empty' };
    current = r.s || null;
    document.body.setAttribute('data-view', r.view);
    root.innerHTML = topHtml(r) + '<main>' + (r.view === 'empty' ? emptyHtml() : r.view === 'tips' ? tipsHtml() : r.view === 'scenario' ? scenarioHtml(r.s) : menuHtml()) + '</main>';
    paintCall();
    paintSteps();
    window.scrollTo(0, 0);
  }
  function closeMenu() {
    var l = root.querySelector('.vd-dd-list');
    if (!l || l.hidden) return false;
    l.hidden = true;
    root.querySelector('[data-act="scenarios"]').setAttribute('aria-expanded', 'false');
    return true;
  }

  document.addEventListener('click', function (e) {
    var b = e.target.closest ? e.target.closest('[data-act],[data-step]') : null;
    if (!b || b.dataset.act !== 'scenarios') closeMenu();
    if (!b) return;
    if (b.dataset.act === 'scenarios') {
      var l = root.querySelector('.vd-dd-list');
      l.hidden = !l.hidden;
      b.setAttribute('aria-expanded', l.hidden ? 'false' : 'true');
    } else if (b.dataset.act === 'call') {
      if (call.win) endCall(); else startCall();
      b.blur();
    } else if (b.dataset.step != null && current) {
      var i = +b.dataset.step;
      stepAt[current.id] = stepAt[current.id] === i ? -1 : i;
      paintSteps();
    }
  });
  // Space is push-to-talk in the call window; pressed here by mistake it must not end the call.
  ['keydown', 'keyup'].forEach(function (type) {
    root.addEventListener(type, function (e) {
      if (e.key === ' ' && e.target.closest && e.target.closest('[data-act="call"]')) e.preventDefault();
    });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape' || closeMenu()) return;
    var view = document.body.getAttribute('data-view');
    if (view === 'scenario' || view === 'tips') location.hash = '#/';
  });
  window.addEventListener('hashchange', render);

  document.title = (BRAND.name ? BRAND.name + ' · ' : '') + 'Fin Voice demo';
  render();
})();
