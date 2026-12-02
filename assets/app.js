(function () {
  var C = window.DEMO_CONFIG;
  if (!C) { console.error('demo.config.js did not load'); return; }

  var P = C.storagePrefix || 'demo';
  var K = { persona: P + '_persona', identity: P + '_messenger_identity', reset: P + '_reset_messenger', pending: P + '_pending_prompt', lang: P + '_lang' };
  var REGIONS = { us: 'https://api-iam.intercom.io', eu: 'https://api-iam.eu.intercom.io', au: 'https://api-iam.au.intercom.io' };
  var REGION = String(C.region || 'us').toLowerCase();
  var APP_ID = C.appId;
  var API_BASE = C.apiBase || REGIONS[REGION] || REGIONS.us;
  var BRAND = C.brand || {};
  var LANGS = (C.languages && C.languages.length) ? C.languages : [{ code: 'en', label: 'EN' }];
  var DEFAULT_LANG = C.defaultLanguage || LANGS[0].code;
  var CH = C.channels || {};
  var EMAIL = CH.email && CH.email.address ? CH.email : null;
  var VOICE = CH.voice && CH.voice.callUrl ? CH.voice : null;

  var PERSONAS = {}, ORDER = [];
  (C.personas || []).forEach(function (p) {
    if (!p.initials) p.initials = p.name.split(/\s+/).map(function (w) { return w.charAt(0); }).join('').slice(0, 2).toUpperCase();
    PERSONAS[p.id] = p; ORDER.push(p.id);
  });

  function store(k, v) { try { if (v == null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) {} }
  function load(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }

  var LANG = (function () {
    var s = load(K.lang);
    return LANGS.some(function (l) { return l.code === s; }) ? s : DEFAULT_LANG;
  })();
  function langObj() { return LANGS.filter(function (l) { return l.code === LANG; })[0] || LANGS[0]; }

  function L(v) {
    if (v == null) return '';
    if (typeof v !== 'object') return String(v);
    if (v[LANG] != null) return v[LANG];
    if (v[DEFAULT_LANG] != null) return v[DEFAULT_LANG];
    var k = Object.keys(v)[0];
    return k ? v[k] : '';
  }
  function t(key) {
    var s = C.strings || {};
    var v = s[LANG] && s[LANG][key];
    if (v == null && s[DEFAULT_LANG]) v = s[DEFAULT_LANG][key];
    return v == null ? '' : v;
  }

  var BASE = { app_id: APP_ID, api_base: API_BASE, alignment: 'right', horizontal_padding: 24, vertical_padding: 24 };
  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;'); }
  function firstName(key) { return PERSONAS[key].name.split(' ')[0]; }

  function settingsFor(key) {
    var s = {}; for (var k in BASE) s[k] = BASE[k];
    var loc = langObj().intercomLocale || (LANGS.length > 1 ? LANG : null);
    if (loc) s.language_override = loc;
    var p = key && PERSONAS[key];
    if (p) {
      s.user_id = p.userId; s.email = p.email; s.name = p.name;
      for (var a in (p.attributes || {})) s[a] = p.attributes[a];
      // Fin only trusts profile attributes for verified users.
      if (window.PERSONA_JWTS && window.PERSONA_JWTS[key]) s.intercom_user_jwt = window.PERSONA_JWTS[key];
    }
    return s;
  }
  function jwtSigned(key) { return !!(window.PERSONA_JWTS && window.PERSONA_JWTS[key]); }
  function currentPersona() { var k = load(K.persona); return (k && PERSONAS[k]) ? k : null; }
  function isAccount() { return /\/account\.html$/i.test(location.pathname); }
  function setIdentity(key) { store(K.identity, key || 'visitor'); }
  function parsePersonaParam(search) {
    var m = /[?&]persona=([^&]+)/.exec(search || '');
    var key = m && decodeURIComponent(m[1]);
    return (key && PERSONAS[key]) ? key : null;
  }
  function cleanUrl() {
    var u = new URL(location.href);
    u.searchParams.delete('persona');
    // In test mode the Messenger only activates on URLs carrying intercomTest=true; harmless when live.
    u.searchParams.set('intercomTest', 'true');
    return u.toString();
  }
  function reloadClean() { location.replace(cleanUrl()); }

  // Intercom sets cookies with a Domain attribute on real hostnames; a host-only delete never matches them.
  function clearIntercomCookies() {
    var parts = location.hostname.split('.');
    var domains = [''];
    for (var i = 0; i < parts.length - 1; i++) domains.push(parts.slice(i).join('.'));
    document.cookie.split(';').forEach(function (c) {
      var n = c.split('=')[0].trim();
      if (n.indexOf('intercom-') !== 0) return;
      domains.forEach(function (d) {
        document.cookie = n + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/' + (d ? '; domain=' + d : '');
      });
    });
  }
  function clearMessengerStorage() {
    [localStorage, sessionStorage].forEach(function (s) {
      try { Object.keys(s).forEach(function (k) { if (k.indexOf('intercom.') === 0) s.removeItem(k); }); } catch (e) {}
    });
  }
  // Storage is cleared on the next load, not here: the Messenger re-saves its screen and drafts while this page unloads.
  function endSession() {
    if (window.Intercom) window.Intercom('shutdown');
    clearIntercomCookies();
    store(K.reset, '1');
  }
  // One identity for the whole site, applied by the page load that follows: header, presenter bar and Fin always agree.
  function signIn(key) {
    if (!PERSONAS[key]) return;
    endSession();
    store(K.persona, key);
    setIdentity(key);
    location.href = 'account.html?intercomTest=true';
  }
  function signOut() {
    endSession();
    store(K.persona, null); store(K.pending, null);
    setIdentity(null);
    location.href = 'index.html?intercomTest=true';
  }
  function newConversation() { endSession(); reloadClean(); }
  function setLang(code) {
    if (code === LANG || !LANGS.some(function (l) { return l.code === code; })) return;
    endSession();
    store(K.lang, code);
    reloadClean();
  }

  function composer() {
    try {
      var f = document.querySelector('iframe[name="intercom-messenger-frame"]');
      return (f && f.contentDocument && f.contentDocument.querySelector('[contenteditable="true"]')) || null;
    } catch (e) { return null; }
  }
  function composerHas(text) { var el = composer(); return !!el && el.textContent.indexOf(text) >= 0; }
  // The composer is a Lexical editor: it only picks up a programmatic selection on the next
  // selectionchange event, so the edit that relies on it has to wait a tick.
  function replaceComposer(el, text, cb) {
    var doc = el.ownerDocument;
    el.focus();
    doc.execCommand('selectAll', false, null);
    setTimeout(function () {
      if (text) doc.execCommand('insertText', false, text); else doc.execCommand('delete', false, null);
      setTimeout(cb, 250);
    }, 120);
  }

  // Starts a NEW conversation. showNewMessage is dropped while the Messenger boots and ignored over a draft, hence clear + retry.
  function say(text, cb) {
    var retries = 0;
    function fire() {
      if (window.Intercom) window.Intercom('showNewMessage', text);
      var polls = 0;
      (function poll() {
        if (composerHas(text)) return cb && cb(true);
        if (++polls < 8) return setTimeout(poll, 200);
        if (++retries < 6) return prepare();
        if (cb) cb(false);
      })();
    }
    function prepare() {
      var el = composer();
      if (el && el.textContent.trim() && !composerHas(text)) replaceComposer(el, '', fire); else fire();
    }
    prepare();
  }
  // A hand-off replaces the composer with an email field, so an email follow-up is filled in there.
  function emailField(text) {
    if (!/^\S+@\S+\.\S+$/.test(text)) return null;
    try {
      var f = document.querySelector('iframe[name="intercom-messenger-frame"]');
      var list = f && f.contentDocument ? f.contentDocument.querySelectorAll('input[type="email"]') : [];
      for (var i = 0; i < list.length; i++) if (!list[i].disabled && !list[i].readOnly) return list[i];
    } catch (e) {}
    return null;
  }
  // The field is a React input: only the native setter plus an input event updates its state.
  function fillField(el, text) {
    var win = el.ownerDocument.defaultView;
    el.focus();
    Object.getOwnPropertyDescriptor(win.HTMLInputElement.prototype, 'value').set.call(el, text);
    el.dispatchEvent(new win.Event('input', { bubbles: true }));
    el.dispatchEvent(new win.Event('change', { bubbles: true }));
    return el.value === text;
  }
  // Types a follow-up into the OPEN conversation (showNewMessage would start a new one); false when there is no composer.
  function reply(text, cb) {
    var field = emailField(text);
    if (field) return cb && cb(fillField(field, text));
    var el = composer();
    if (!el) return cb && cb(false);
    replaceComposer(el, text, function () {
      if (window.Intercom) window.Intercom('show');
      if (cb) cb(composerHas(text));
    });
  }
  function show() { if (window.Intercom) window.Intercom('show'); }

  function copyText(text, cb) {
    var done = function (ok) { if (cb) cb(ok); };
    var fallback = function () {
      var ta = document.createElement('textarea');
      ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      var ok = false;
      try { ok = document.execCommand('copy'); } catch (e) {}
      document.body.removeChild(ta);
      done(ok);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(function () { done(true); }, fallback); else fallback();
  }
  function mailtoHref() {
    if (!EMAIL) return '';
    var subject = L(EMAIL.subject);
    return 'mailto:' + EMAIL.address + (subject ? '?subject=' + encodeURIComponent(subject) : '');
  }

  // The Messenger shows a blank panel when it rejects a signed-in user (user traffic off, bad JWT); the ping says why.
  var identityResult = null, identityWaiters = [];
  function identityStatus(cb) {
    var key = currentPersona();
    if (!key) return cb({ level: 'visitor', who: 'Visitor · logged out', detail: 'Fin sees an anonymous visitor. Sign in to run the signed-in prompts.' });
    var who = PERSONAS[key].name + ' · logged in';
    if (!jwtSigned(key)) return cb({ level: 'warn', who: who, detail: 'No identity token for "' + key + '" in persona_jwt.js: Fin will not trust this profile or run lookups. Generate persona_jwt.js and reload.' });
    if (identityResult) return cb(identityResult);
    identityWaiters.push(cb);
    if (identityWaiters.length > 1) return;
    var s = window.intercomSettings || {};
    // Mirror the Messenger's own ping: the JWT travels inside user_data, and the edge
    // answers a bare ping (no v/g/s/platform) with a generic 403 whatever the identity.
    var hex = Array.from(crypto.getRandomValues(new Uint8Array(20))).map(function (b) { return ('0' + b.toString(16)).slice(-2); }).join('');
    var fd = new URLSearchParams();
    fd.append('app_id', s.app_id);
    fd.append('v', '3');
    fd.append('g', hex);
    fd.append('s', (crypto.randomUUID ? crypto.randomUUID() : hex));
    fd.append('r', location.href);
    fd.append('platform', 'web');
    fd.append('installation_type', 'js-snippet');
    fd.append('source', 'apiBoot');
    fd.append('page_title', document.title);
    fd.append('referer', location.href);
    fd.append('user_data', JSON.stringify({ intercom_user_jwt: s.intercom_user_jwt }));
    fetch(s.api_base + '/messenger/web/ping', { method: 'POST', body: fd }).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (j) {
        var code = j && j.errors && j.errors[0] && j.errors[0].code;
        if (r.status === 403) return { level: 'bad', who: who, detail: 'Identity rejected (403' + (code ? ', ' + code : '') + '): the Messenger refuses this signed-in user. Re-check the Messenger secret that signed persona_jwt.js, then the Messenger security settings (trusted domains, enforcement), and reload.' };
        if (r.ok && j.user && j.user.role === 'user_role') return { level: 'ok', who: who, detail: 'Identity JWT accepted: Fin knows this customer and can run lookups.' };
        if (r.ok) return { level: 'warn', who: who, detail: 'The Messenger ping answered but treated this persona as a visitor (' + (j.user && j.user.role) + '). Re-check persona_jwt.js and reload.' };
        return { level: 'warn', who: who, detail: 'The Messenger ping answered ' + r.status + '. Reload and check the drawer footer again.' };
      });
    }).catch(function () {
      return { level: 'warn', who: who, detail: 'Could not reach the Messenger API to check the identity.' };
    }).then(function (res) {
      identityResult = res;
      identityWaiters.splice(0).forEach(function (f) { f(res); });
    });
  }

  var BAR_CSS = '\
.presenter-bar{position:fixed;left:16px;bottom:16px;z-index:160;display:flex;align-items:center;gap:8px;padding:7px 8px 7px 14px;border-radius:999px;background:rgba(30,30,30,.94);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);color:#d8d8d8;font:12px Inter,system-ui,sans-serif;box-shadow:0 10px 30px rgba(0,0,0,.3);transition:left .25s cubic-bezier(.2,.7,.2,1)}\
.presenter-bar.hidden{display:none}\
.presenter-bar .pb-label{font-weight:700;letter-spacing:.08em;text-transform:uppercase;font-size:10.5px;color:#f0b541}\
.presenter-bar .pb-status{display:inline-flex;align-items:center;gap:6px;padding:0 6px;font-size:11.5px;color:#c9c9c9;white-space:nowrap;cursor:help}\
.presenter-bar .pb-status .dot{width:8px;height:8px;border-radius:50%;background:#8a8a8a;flex:none}\
.presenter-bar .pb-status.ok .dot{background:#4fcf7a;box-shadow:0 0 0 3px rgba(79,207,122,.25)}\
.presenter-bar .pb-status.ok{color:#9fe8b7}\
.presenter-bar .pb-status.warn .dot{background:#f0b541}\
.presenter-bar .pb-status.warn{color:#f0b541}\
.presenter-bar .pb-status.bad .dot{background:#ff5a73;box-shadow:0 0 0 3px rgba(255,90,115,.25)}\
.presenter-bar .pb-status.bad{color:#ff8a9a}\
.presenter-bar select,.presenter-bar button{font:inherit;font-size:12.5px;color:#fff;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.14);border-radius:999px;padding:5px 12px;cursor:pointer}\
.presenter-bar select option{color:#1e1e1e}\
.presenter-bar button:hover,.presenter-bar select:hover{background:rgba(255,255,255,.2)}\
.presenter-bar button,.presenter-bar a.pb-link{white-space:nowrap}\
.presenter-bar a.pb-link{font-size:12.5px;color:#fff;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.14);border-radius:999px;padding:5px 12px;text-decoration:none}\
.presenter-bar a.pb-link:hover{background:rgba(255,255,255,.2)}\
.presenter-bar button.on{background:rgba(240,181,65,.25);border-color:rgba(240,181,65,.6)}\
.presenter-bar .kbd{color:#9a9a9a;font-size:11px;padding:0 6px}\
.pb-pop{position:fixed;z-index:170;width:380px;max-width:calc(100vw - 32px);background:#1e2a2e;color:#e8ecee;border:1px solid rgba(255,255,255,.12);border-top:3px solid #f0b541;border-radius:12px;padding:14px 16px;font:13px/1.45 Inter,system-ui,sans-serif;box-shadow:0 14px 40px rgba(0,0,0,.4)}\
.pb-pop[hidden]{display:none}\
.pb-pop *{box-sizing:border-box}\
.pb-pop h4{margin:0;font-size:14.5px;font-weight:600;color:#fff;display:flex;justify-content:space-between;align-items:center}\
.pb-pop .x{background:none;border:0;color:#9aa5aa;font-size:22px;line-height:1;cursor:pointer;padding:0 2px}\
.pb-pop .x:hover{color:#fff}\
.pb-pop .lbl{font-size:10.5px;letter-spacing:.08em;text-transform:uppercase;color:#f0b541;font-weight:600;margin:12px 0 6px}\
.pb-pop .addr{display:flex;align-items:center;gap:8px;background:#26343a;border:1px solid rgba(240,181,65,.3);border-radius:8px;padding:8px 8px 8px 10px}\
.pb-pop .addr code{flex:1;min-width:0;font:12.5px ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;color:#fff;overflow-wrap:anywhere;user-select:all}\
.pb-pop .cp{flex:none;font:600 11px Inter,system-ui,sans-serif;color:#1e2a2e;background:#f0b541;border:0;border-radius:999px;padding:4px 11px;cursor:pointer}\
.pb-pop .cp:hover{background:#f6c868}\
.pb-pop a.mail{display:inline-block;margin-top:8px;color:#f0b541;font-size:12.5px;text-decoration:underline;text-underline-offset:2px}\
.pb-pop .ex{display:block;width:100%;text-align:left;font:inherit;font-size:12.5px;color:#fff;background:#26343a;border:1px solid rgba(255,255,255,.08);border-radius:8px;padding:8px 10px;margin:0 0 6px;cursor:pointer}\
.pb-pop .ex:hover{border-color:rgba(240,181,65,.55);background:#2d3d44}\
.pb-pop .note{margin:8px 0 0;font-size:12px;color:#b7c0c4}\
.pb-pop .said{font-size:11.5px;color:#4fcf7a;min-height:17px;margin-top:6px}\
.pb-pop .said.bad{color:#ff8a9a}';

  var closeEmailPop = null;
  function buildEmailPopover(btn) {
    var examples = (EMAIL.examples || []).map(L).filter(Boolean);
    var pop = document.createElement('div');
    pop.className = 'pb-pop';
    pop.id = 'presenter-email-pop';
    pop.hidden = true;
    pop.setAttribute('role', 'dialog');
    pop.setAttribute('aria-label', 'Test Fin over email');
    pop.innerHTML = '<h4>Test Fin over email<button class="x" type="button" aria-label="Close">&times;</button></h4>' +
      '<div class="lbl">Send your question to</div>' +
      '<div class="addr"><code>' + esc(EMAIL.address) + '</code><button class="cp" type="button" data-copy="' + esc(EMAIL.address) + '" data-what="Address">Copy</button></div>' +
      '<a class="mail" href="' + esc(mailtoHref()) + '">Open in mail app</a>' +
      (examples.length ? '<div class="lbl">Example questions · click to copy</div>' + examples.map(function (x) {
        return '<button class="ex" type="button" data-copy="' + esc(x) + '" data-what="Question">' + esc(x) + '</button>';
      }).join('') : '') +
      (L(EMAIL.expect) ? '<p class="note">' + esc(L(EMAIL.expect)) + '</p>' : '') +
      '<div class="said" aria-live="polite"></div>';
    document.body.appendChild(pop);

    var said = pop.querySelector('.said');
    // Intercom's frames sit above every page element, so the card keeps to the left of whichever is showing.
    function place() {
      var r = btn.getBoundingClientRect(), limit = window.innerWidth - 16;
      document.querySelectorAll('iframe[name^="intercom-"]').forEach(function (f) {
        var fr = f.getBoundingClientRect();
        if (fr.width > 0 && fr.height > 0 && fr.left > window.innerWidth / 2) limit = Math.min(limit, fr.left - 12);
      });
      pop.style.left = Math.max(16, Math.min(r.left, limit - pop.offsetWidth)) + 'px';
      pop.style.bottom = (window.innerHeight - r.top + 12) + 'px';
    }
    function open(on) {
      pop.hidden = !on;
      btn.classList.toggle('on', on);
      btn.setAttribute('aria-expanded', on ? 'true' : 'false');
      said.textContent = '';
      if (on) place();
    }
    closeEmailPop = function () { if (!pop.hidden) open(false); };
    btn.addEventListener('click', function () { open(pop.hidden); });
    pop.addEventListener('click', function (e) {
      var b = e.target.closest('button');
      if (!b) return;
      if (b.classList.contains('x')) return open(false);
      if (b.dataset.copy == null) return;
      copyText(b.dataset.copy, function (ok) {
        said.className = 'said' + (ok ? '' : ' bad');
        said.textContent = ok ? b.dataset.what + ' copied.' : 'Could not copy. Select the text and press ⌘C.';
      });
    });
    document.addEventListener('click', function (e) { if (!pop.hidden && !pop.contains(e.target) && !btn.contains(e.target)) open(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeEmailPop(); });
    window.addEventListener('resize', function () { if (!pop.hidden) place(); });
  }

  function buildPresenterBar() {
    var style = document.createElement('style');
    style.textContent = BAR_CSS;
    document.head.appendChild(style);

    var key = currentPersona();
    var bar = document.createElement('div');
    bar.className = 'presenter-bar';
    bar.id = 'presenter-bar';
    bar.innerHTML = '<span class="pb-label">Presenter</span>' +
      '<select id="presenter-persona" title="Who the whole site, and Fin, treat you as">' +
        '<option value="">Visitor · logged out</option>' +
        ORDER.map(function (k) { var p = PERSONAS[k]; return '<option value="' + esc(k) + '">' + esc(p.name) + ' · ' + esc(L(p.short)) + '</option>'; }).join('') +
      '</select>' +
      '<span class="pb-status" id="pb-status"><span class="dot"></span><span class="pb-text">checking identity…</span></span>' +
      (key ? '<button id="presenter-logout" type="button">Log out</button>' : '') +
      '<button id="presenter-new-conv" type="button" title="Forget the Messenger session and reload as the same identity">New conversation</button>' +
      (EMAIL ? '<button id="presenter-email" type="button" title="How to test Fin over email" aria-haspopup="dialog" aria-expanded="false">Email</button>' : '') +
      (VOICE ? '<a class="pb-link" id="presenter-voice" href="voice.html" target="_blank" rel="noopener" title="Open the Fin Voice demo page in a new tab">Voice demo</a>' : '') +
      '<button id="presenter-hide-messenger" type="button">Hide Messenger</button>' +
      '<span class="kbd">h hides</span>';
    document.body.appendChild(bar);

    var select = bar.querySelector('#presenter-persona');
    select.value = key || '';
    select.addEventListener('change', function (e) { if (e.target.value) signIn(e.target.value); else signOut(); });
    var logout = bar.querySelector('#presenter-logout');
    if (logout) logout.addEventListener('click', signOut);
    bar.querySelector('#presenter-new-conv').addEventListener('click', newConversation);
    bar.querySelector('#presenter-hide-messenger').addEventListener('click', function () { if (window.Intercom) window.Intercom('hide'); });
    var emailBtn = bar.querySelector('#presenter-email');
    if (emailBtn) buildEmailPopover(emailBtn);
    document.addEventListener('keydown', function (e) {
      var tg = e.target;
      if (tg && (tg.tagName === 'INPUT' || tg.tagName === 'TEXTAREA' || tg.tagName === 'SELECT' || tg.isContentEditable)) return;
      if (e.key === 'h' && !e.metaKey && !e.ctrlKey && !e.altKey) {
        bar.classList.toggle('hidden');
        if (closeEmailPop) closeEmailPop();
      }
    });

    var status = bar.querySelector('#pb-status');
    var LABEL = { visitor: 'anonymous to Fin', ok: 'identity verified', warn: 'no identity token', bad: 'identity rejected' };
    identityStatus(function (st) {
      status.className = 'pb-status ' + st.level;
      status.title = st.detail;
      status.querySelector('.pb-text').textContent = LABEL[st.level] || st.level;
    });
  }

  // Fills text, brand, nav, title and the language toggle from the config. Each page calls it once.
  function applyPage(page) {
    document.documentElement.lang = LANG;
    document.querySelectorAll('[data-i18n]').forEach(function (n) { var v = t(n.getAttribute('data-i18n')); if (v) n.textContent = v; });
    document.querySelectorAll('[data-i18n-ph]').forEach(function (n) { var v = t(n.getAttribute('data-i18n-ph')); if (v) n.placeholder = v; });
    document.querySelectorAll('[data-brand]').forEach(function (n) { n.textContent = BRAND.name || ''; });
    document.querySelectorAll('[data-assistant]').forEach(function (n) { n.textContent = BRAND.assistantName || 'the assistant'; });
    document.querySelectorAll('[data-area]').forEach(function (n) { n.textContent = L(BRAND.accountArea); });
    document.querySelectorAll('[data-footer-note]').forEach(function (n) { n.textContent = '© ' + new Date().getFullYear() + ' ' + (BRAND.name || '') + ' · ' + L(BRAND.footerNote); });
    document.querySelectorAll('img[data-logo]').forEach(function (n) { n.src = BRAND.logo || 'assets/logo-placeholder.svg'; n.alt = ''; });
    document.querySelectorAll('a.brand').forEach(function (n) { n.setAttribute('aria-label', BRAND.name || ''); });
    var tk = t(page === 'account' ? 'pageTitleAccount' : 'pageTitleFaq');
    if (tk) document.title = tk + ' | ' + (BRAND.name || '');

    var nav = document.getElementById('nav');
    if (nav) nav.innerHTML = (C.nav || []).map(function (n) {
      var href = n.href || '#';
      return '<a href="' + esc(href) + '"' + (n.active === page ? ' class="active"' : '') + (href === '#' ? ' onclick="return false"' : '') + '>' + esc(L(n.label)) + '</a>';
    }).join('');

    var langs = document.getElementById('langs');
    if (langs) {
      if (LANGS.length < 2) langs.style.display = 'none';
      else {
        langs.innerHTML = LANGS.map(function (l) { return '<button type="button" data-lang="' + esc(l.code) + '"' + (l.code === LANG ? ' class="active"' : '') + '>' + esc(l.label || l.code) + '</button>'; }).join('');
        langs.addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) setLang(b.dataset.lang); });
      }
    }
  }

  window.DemoSite = { config: C, APP_ID: APP_ID, REGION: REGION, BRAND: BRAND, LANG: LANG, LANGS: LANGS, PERSONAS: PERSONAS, ORDER: ORDER, K: K,
    EMAIL: EMAIL, VOICE: VOICE, copyText: copyText,
    L: L, t: t, esc: esc, firstName: firstName, store: store, load: load, settingsFor: settingsFor, jwtSigned: jwtSigned, currentPersona: currentPersona,
    isAccount: isAccount, signIn: signIn, signOut: signOut, newConversation: newConversation, setLang: setLang, say: say, reply: reply, show: show,
    composer: composer, identityStatus: identityStatus, clearIntercomCookies: clearIntercomCookies, reloadClean: reloadClean, parsePersonaParam: parsePersonaParam,
    applyPage: applyPage };

  // Read the persona before cleanUrl() drops it, or account.html?persona=x without intercomTest boots as a visitor.
  var urlPersona = parsePersonaParam(location.search);
  if (urlPersona) store(K.persona, urlPersona);
  if (urlPersona || !/[?&]intercomTest=true\b/.test(location.search)) history.replaceState(null, '', cleanUrl());

  var bootPersona = currentPersona();
  if (isAccount() && !bootPersona) { location.replace('index.html?intercomTest=true'); return; }
  var identityChanged = load(K.identity) !== (bootPersona || 'visitor');
  if (identityChanged) clearIntercomCookies();
  if (identityChanged || load(K.reset)) {
    store(K.reset, null);
    clearMessengerStorage();
  }
  setIdentity(bootPersona);
  window.intercomSettings = settingsFor(bootPersona);
  (function(){var w=window;var ic=w.Intercom;if(typeof ic==="function"){ic('reattach_activator');ic('update',w.intercomSettings);}else{var d=document;var i=function(){i.c(arguments);};i.q=[];i.c=function(args){i.q.push(args);};w.Intercom=i;var l=function(){var s=d.createElement('script');s.type='text/javascript';s.async=true;s.src='https://widget.intercom.io/widget/'+APP_ID;var x=d.getElementsByTagName('script')[0];x.parentNode.insertBefore(s,x);};if(document.readyState==='complete'){l();}else{w.addEventListener('load',l,false);}}})();

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', buildPresenterBar); else buildPresenterBar();
})();
