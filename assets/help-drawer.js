// Left-hand demo guide drawer, built entirely from DEMO_CONFIG. Include after app.js on both pages.
(function () {
  var site = window.DemoSite;
  if (!site) return;
  var C = site.config, L = site.L, esc = site.esc, K = site.K, P = (C.storagePrefix || 'demo');
  var KEY_CLOSED = P + '_help_closed', KEY_SCROLL = P + '_help_scroll', KEY_ASKED = P + '_last_asked';
  var FONT = 'Inter,system-ui,-apple-system,"Segoe UI",Roboto,sans-serif';

  var CSS = '\
.td-help{position:fixed;top:0;left:0;bottom:0;width:320px;background:#1e2a2e;color:#e8ecee;z-index:150;display:flex;flex-direction:column;font-family:' + FONT + ';transform:translateX(-100%);transition:transform .25s cubic-bezier(.2,.7,.2,1);border-right:3px solid #f0b541;box-shadow:2px 0 12px rgba(0,0,0,.25)}\
.td-help *{box-sizing:border-box}\
body.td-help-open .td-help{transform:none}\
body.td-help-open{padding-left:320px}\
.td-help-head{display:flex;align-items:center;justify-content:space-between;padding:20px 20px 16px;border-bottom:1px solid rgba(255,255,255,.1)}\
.td-help-head h2{margin:0;font-size:17px;font-weight:600;display:flex;align-items:center;gap:10px;color:#fff}\
.td-help-head h2:before{content:"";width:8px;height:8px;border-radius:50%;background:#f0b541;box-shadow:0 0 0 4px rgba(240,181,65,.22)}\
.td-help-close{background:none;border:0;color:#9aa5aa;font-size:22px;line-height:1;cursor:pointer;padding:0 2px}\
.td-help-close:hover{color:#fff}\
.td-help-body{flex:1;overflow-y:auto;padding:16px 16px 8px}\
.td-help-section{font-size:11px;letter-spacing:.12em;text-transform:uppercase;color:#9aa5aa;font-weight:600;margin:4px 0 12px;display:flex;align-items:center;gap:10px}\
.td-help-section:after{content:"";flex:1;height:1px;background:rgba(255,255,255,.12)}\
.td-help-fan{display:flex;gap:10px;align-items:flex-start;background:#26343a;border:1px solid rgba(240,181,65,.3);border-left:3px solid #f0b541;border-radius:10px;padding:10px 12px 11px 11px;margin:0 0 12px}\
.td-help-fan.on{border-color:rgba(79,207,122,.45);border-left-color:#4fcf7a}\
.td-help-fan .av{width:32px;height:32px;border-radius:50%;background:#f0b541;color:#1e2a2e;font-weight:700;font-size:12px;display:flex;align-items:center;justify-content:center;flex:none;margin-top:1px}\
.td-help-fan .av.vis{background:rgba(255,255,255,.14);color:#e8ecee}\
.td-help-fan .av svg{width:16px;height:16px}\
.td-help-fan .fb{flex:1;min-width:0}\
.td-help-fan .nm{display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:14px;font-weight:600;color:#fff;line-height:1.3}\
.td-help-fan .sub{font-size:11.5px;color:#b7c0c4;margin:1px 0 7px}\
.td-help-fan .kv{display:grid;grid-template-columns:56px 1fr;gap:3px 8px;font-size:11.5px;line-height:1.4;color:#e8ecee}\
.td-help-fan .kv b{color:#f0b541;font-weight:600;text-transform:uppercase;font-size:9.5px;letter-spacing:.07em;padding-top:2px}\
.td-help-fan .oc{color:#f0b541;font-weight:500}\
.td-help-fan .oc.resolved{color:#4fcf7a}\
.td-help-fan .si{flex:none;font:600 10.5px ' + FONT + ';letter-spacing:.04em;text-transform:uppercase;color:#1e2a2e;background:#f0b541;border:0;border-radius:999px;padding:3px 9px;cursor:pointer;white-space:nowrap}\
.td-help-fan .si:hover{background:#f6c868}\
.td-help-fan .si.lo{background:rgba(255,138,154,.14);border:1px solid rgba(255,138,154,.5);color:#ffb3bd;text-transform:none;letter-spacing:0}\
.td-help-fan .si.lo:hover{background:rgba(255,138,154,.3);color:#fff}\
.td-help-fan .st{flex:none;font-size:10.5px;font-weight:600;color:#4fcf7a;white-space:nowrap}\
.td-help-group{margin-bottom:22px}\
.td-help-group h3{margin:0 0 4px;font-size:11.5px;letter-spacing:.08em;text-transform:uppercase;color:#f0b541;font-weight:600}\
.td-help-group p{margin:0 0 10px;font-size:12.5px;color:#b7c0c4;line-height:1.45}\
.td-help-card{display:flex;flex-wrap:wrap;align-items:flex-start;gap:6px;background:#26343a;border:1px solid rgba(255,255,255,.08);border-radius:10px;padding:11px 8px 11px 12px;margin-bottom:8px;transition:background .15s,border-color .15s}\
.td-help-card:hover{background:#2d3d44;border-color:rgba(240,181,65,.55)}\
.td-help-card.active{border-color:#f0b541;box-shadow:inset 3px 0 0 #f0b541}\
.td-help-card button{background:none;border:0;color:inherit;font:inherit;cursor:pointer;text-align:left;padding:0}\
.td-help-send{flex:1;display:flex;flex-direction:column;gap:6px}\
.td-help-send .p{font-size:14px;line-height:1.38;color:#fff}\
.td-help-send .w{font-size:12px;line-height:1.4;color:#b7c0c4}\
.td-help-send .w b{color:#f0b541;font-weight:600}\
.td-help-send .row{display:flex;align-items:center;gap:8px}\
.td-help-send .k{font-size:10.5px;color:#cfd6d9;background:rgba(255,255,255,.1);border-radius:5px;padding:1px 6px;font-variant-numeric:tabular-nums}\
.td-help-send .lock{font-size:10.5px;letter-spacing:.04em;text-transform:uppercase;color:#1e2a2e;background:#f0b541;border-radius:999px;padding:3px 9px;white-space:nowrap;font-weight:600}\
.td-help-then{flex-basis:100%;display:flex;flex-wrap:wrap;align-items:center;gap:6px;padding-top:2px}\
.td-help-then .l{font-size:11.5px;color:#f0b541;font-weight:600}\
.td-help-then button{font-size:12px;line-height:1.3;color:#fff;background:rgba(240,181,65,.14);border:1px solid rgba(240,181,65,.5);border-radius:999px;padding:3px 9px;cursor:pointer}\
.td-help-then button:hover{background:rgba(240,181,65,.3)}\
.td-help-then button.done{opacity:.5}\
.td-help-then.locked button{opacity:.45;border-style:dashed}\
.td-help-copy{color:#9aa5aa;padding:3px 6px;border-radius:6px;font-size:13px}\
.td-help-copy:hover{background:rgba(255,255,255,.1);color:#fff}\
.td-help-chan{display:flex;gap:10px;align-items:flex-start;background:#26343a;border:1px solid rgba(255,255,255,.08);border-radius:10px;padding:10px 10px 11px 11px;margin-bottom:8px}\
.td-help-chan .ic{width:30px;height:30px;border-radius:50%;background:rgba(240,181,65,.16);color:#f0b541;display:flex;align-items:center;justify-content:center;flex:none;margin-top:1px}\
.td-help-chan .ic svg{width:15px;height:15px}\
.td-help-chan .cb{flex:1;min-width:0}\
.td-help-chan .ct{font-size:14px;font-weight:600;color:#fff;line-height:1.3}\
.td-help-chan .cs{font-size:12px;color:#b7c0c4;line-height:1.4;margin-top:2px}\
.td-help-chan code{display:block;font:12px ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;color:#f0b541;overflow-wrap:anywhere;margin-top:5px;user-select:all}\
.td-help-chan .go{flex:none;font:600 10.5px ' + FONT + ';letter-spacing:.04em;text-transform:uppercase;color:#1e2a2e;background:#f0b541;border:0;border-radius:999px;padding:3px 9px;cursor:pointer;white-space:nowrap;text-decoration:none}\
.td-help-chan .go:hover{background:#f6c868}\
.td-help-foot{padding:14px 20px;border-top:1px solid rgba(255,255,255,.1);font-size:12.5px;color:#b7c0c4;display:flex;flex-direction:column;gap:8px}\
.td-help-foot strong{color:#fff;font-weight:600}\
.td-help-foot .who{display:flex;align-items:center;gap:7px;color:#fff}\
.td-help-foot .who .dot{width:8px;height:8px;border-radius:50%;background:#8a8a8a;flex:none}\
.td-help-foot .who.ok .dot{background:#4fcf7a;box-shadow:0 0 0 3px rgba(79,207,122,.25)}\
.td-help-foot .who.warn .dot{background:#f0b541}\
.td-help-foot .who.bad .dot{background:#ff5a73;box-shadow:0 0 0 3px rgba(255,90,115,.25)}\
.td-help-foot .why{font-size:12px;line-height:1.4}\
.td-help-foot .why.bad{color:#ff8a9a}\
.td-help-foot .hint{display:flex;gap:6px;flex-wrap:wrap}\
.td-help-foot .hint span{background:#26343a;border-radius:999px;padding:4px 10px;font-size:11.5px;color:#cfd6d9}\
.td-help-tab{position:fixed;top:120px;left:0;z-index:150;background:#1e2a2e;color:#fff;border:0;border-left:3px solid #f0b541;border-radius:0 999px 999px 0;padding:9px 14px 9px 12px;font:600 13px ' + FONT + ';cursor:pointer;box-shadow:0 2px 8px rgba(0,0,0,.25)}\
.td-help-tab:hover{background:#26343a}\
body.td-help-open .td-help-tab{display:none}\
body.td-help-open .presenter-bar{left:336px}\
.td-help-toast{position:fixed;left:50%;bottom:76px;transform:translateX(-50%);background:#1e2a2e;color:#fff;padding:10px 16px;border-radius:999px;font:13px ' + FONT + ';z-index:300;opacity:0;transition:opacity .2s;pointer-events:none;max-width:90vw;text-align:center;box-shadow:0 2px 12px rgba(0,0,0,.3)}\
.td-help-toast.show{opacity:1}\
.td-help-toast.bad{background:#7a1f2e}\
@media (max-width:1100px){body.td-help-open{padding-left:0}}\
@media (prefers-reduced-motion:reduce){.td-help,.td-help-card{transition:none}}';

  var SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">';
  var USER_ICON = SVG + '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>';
  var MAIL_ICON = SVG + '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>';
  var MIC_ICON = SVG + '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>';

  var current = site.currentPersona();
  var signedIn = !!current;
  var flat = [], follows = [], keyMap = {};
  var lastAsked = null, nextFollow = 0;

  function isVisitor(p) { return !p || p === 'visitor' || p === 'any'; }
  function needsSwitch(persona) { return !isVisitor(persona) && current !== persona; }

  var toastEl, toastTimer;
  function toast(msg, bad) {
    toastEl.textContent = msg;
    toastEl.className = 'td-help-toast show' + (bad ? ' bad' : '');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('show'); }, bad ? 5000 : 2800);
  }

  function remember() { try { sessionStorage.setItem(KEY_ASKED, JSON.stringify([lastAsked, nextFollow])); } catch (e) {} }
  // Sign-in and New conversation reload the page, so the list scrolls back to the top unless the card is brought back.
  function reveal(i) {
    var body = document.querySelector('.td-help-body'), c = document.querySelector('.td-help-card[data-i="' + i + '"]');
    if (!body || !c) return;
    var b = body.getBoundingClientRect(), r = c.getBoundingClientRect();
    if (r.top < b.top || r.bottom > b.bottom) body.scrollTop += r.top - b.top - 48;
  }
  function markAsked(i) {
    lastAsked = i; nextFollow = 0;
    remember();
    document.querySelectorAll('.td-help-card').forEach(function (c) { c.classList.toggle('active', +c.dataset.i === i); });
    document.querySelectorAll('.td-help-then button').forEach(function (b) { b.classList.remove('done'); });
    reveal(i);
  }

  function send(item, i) {
    if (needsSwitch(item.persona)) {
      site.store(K.pending, item.text);
      toast('Signing in as ' + site.firstName(item.persona) + '. The question is asked once the account page opens.');
      site.signIn(item.persona);
      return;
    }
    markAsked(i);
    toast('Question prefilled in a new conversation. Press send.');
    site.say(item.text, function (ok) {
      if (!ok) toast('The Messenger did not take the question. Click New conversation on the presenter bar and try again.', true);
    });
  }

  // Follow-ups go into the conversation that is already open; starting a new one would lose Fin's context.
  function followUp(f, btn) {
    if (needsSwitch(f.persona)) {
      var k = flat[f.card].key;
      toast('This is a reply to Fin. Sign in as ' + site.firstName(f.persona) + ' and ask ' + (k ? '⌥' + k : 'its question') + ' first.', true);
      return;
    }
    site.reply(f.text, function (ok) {
      if (ok) {
        toast('Reply typed into the conversation. Press send.');
        if (btn) btn.classList.add('done');
        lastAsked = f.card; nextFollow = f.n + 1; remember();
      } else {
        copy(f.text, 'No open conversation to type into. Copied instead: click the Messenger composer and paste.');
      }
    });
  }

  function copy(text, okMsg) {
    site.copyText(text, function (ok) {
      if (ok) toast(okMsg || 'Copied to clipboard'); else toast('Could not copy. Select the text in the card and press ⌘C.', true);
    });
  }

  function setOpen(open) {
    document.body.classList.toggle('td-help-open', open);
    site.store(KEY_CLOSED, open ? '0' : '1');
  }

  function cardHtml(card, persona) {
    var i = flat.length;
    var text = L(card.prompt);
    var key = card._key;
    flat.push({ text: text, persona: persona, follows: [], key: key });
    if (key) keyMap[key] = i;
    var locked = needsSwitch(persona);
    var title = locked ? 'Sign in as ' + esc(site.firstName(persona)) + ' and ask this' : 'Ask Fin in a new conversation' + (key ? ' (⌥' + key + ')' : '');
    var html = '<div class="td-help-card" data-i="' + i + '"><button class="td-help-send" data-i="' + i + '" title="' + title + '">' +
      '<span class="p">' + esc(text) + '</span>' +
      (card.watch ? '<span class="w"><b>Watch:</b> ' + esc(L(card.watch)) + '</span>' : '') +
      (key || locked ? '<span class="row">' + (key ? '<span class="k">⌥' + key + '</span>' : '') +
        (locked ? '<span class="lock">Sign in as ' + esc(site.firstName(persona)) + '</span>' : '') + '</span>' : '') + '</button>' +
      '<button class="td-help-copy" data-i="' + i + '" title="Copy the question">&#x2398;</button>';
    if (card.then && card.then.length) {
      html += '<span class="td-help-then' + (locked ? ' locked' : '') + '"><span class="l">Then say:</span>' + card.then.map(function (th, n) {
        var ft = L(th);
        follows.push({ text: ft, persona: persona, card: i, n: n });
        flat[i].follows.push(follows.length - 1);
        return '<button data-f="' + (follows.length - 1) + '" title="Types this reply into the open conversation · ⇧click copies it">' + esc(ft) + '</button>';
      }).join('') + '</span>';
    }
    return html + '</div>';
  }
  function groupHtml(g, n) {
    var persona = isVisitor(g.persona) ? 'any' : g.persona;
    return '<div class="td-help-group"><h3>' + n + ' · ' + esc(L(g.title)) + '</h3>' + (g.note ? '<p>' + esc(L(g.note)) + '</p>' : '') +
      (g.cards || []).map(function (c) { return cardHtml(c, isVisitor(c.persona || persona) ? 'any' : (c.persona || persona)); }).join('') + '</div>';
  }
  function visitorHtml() {
    var v = C.visitor || {};
    var kind = v.outcomeKind === 'resolved' ? 'resolved' : '';
    return '<div class="td-help-fan' + (signedIn ? '' : ' on') + '"><span class="av vis">' + USER_ICON + '</span><div class="fb">' +
      '<div class="nm"><span>Visitor</span>' + (signedIn
        ? '<button class="si lo" type="button" title="You are signed in as ' + esc(site.PERSONAS[current].name) + '; Fin knows you on every page">Log out to run as a visitor</button>'
        : '<span class="st">● current</span>') + '</div>' +
      '<div class="sub">' + esc(L(v.subtitle)) + '</div>' +
      '<div class="kv"><b>Fin sees</b><span>' + esc(L(v.fins)) + '</span>' +
      '<b>Answers</b><span>' + esc(L(v.answers)) + '</span>' +
      '<b>Outcome</b><span class="oc ' + kind + '">' + esc(L(v.outcome)) + '</span></div></div></div>';
  }
  function personaHtml(p) {
    var on = current === p.id;
    var o = p.outcome || {};
    return '<div class="td-help-fan' + (on ? ' on' : '') + '"><span class="av">' + esc(p.initials) + '</span><div class="fb">' +
      '<div class="nm"><span>' + esc(p.name) + '</span>' + (on
        ? '<span class="st">● signed in</span>'
        : '<button class="si" type="button" data-persona="' + esc(p.id) + '" title="Open the account page as ' + esc(p.name) + '">Sign in as ' + esc(site.firstName(p.id)) + '</button>') + '</div>' +
      '<div class="sub">' + esc(L(p.subtitle)) + '</div>' +
      '<div class="kv"><b>Account</b><span>' + esc(L(p.accountNote)) + '</span>' +
      '<b>Lookup</b><span>' + esc(L(p.lookup)) + '</span>' +
      '<b>Outcome</b><span class="oc ' + (o.kind === 'resolved' ? 'resolved' : '') + '">' + esc(L(o.text)) + '</span></div></div></div>';
  }
  function channelsHtml() {
    var e = site.EMAIL, v = site.VOICE, html = '';
    if (e) html += '<div class="td-help-chan"><span class="ic">' + MAIL_ICON + '</span><div class="cb"><div class="ct">Email Fin</div>' +
      '<div class="cs">Send a question from your own mailbox. Fin answers by email.</div><code>' + esc(e.address) + '</code></div>' +
      '<button class="go" type="button" data-channel="email" title="Copy the address">Copy</button></div>';
    if (v) {
      var titles = (v.scenarios || []).map(function (s) { return L(s.title); }).filter(Boolean).join(' · ');
      html += '<div class="td-help-chan"><span class="ic">' + MIC_ICON + '</span><div class="cb"><div class="ct">Voice demo</div>' +
        '<div class="cs">Talk to Fin in the browser.' + (titles ? ' ' + esc(titles) : '') + '</div></div>' +
        '<a class="go" href="voice.html" target="_blank" rel="noopener" title="Open the Fin Voice demo page in a new tab">Open</a></div>';
    }
    return html ? '<div class="td-help-section">Other channels</div>' + html : '';
  }

  function build() {
    var style = document.createElement('style');
    style.textContent = CSS;
    document.head.appendChild(style);

    var groups = C.groups || [];
    var order = [];
    groups.filter(function (g) { return isVisitor(g.persona); }).forEach(function (g) { order.push(g); });
    site.ORDER.forEach(function (id) { groups.forEach(function (g) { if (g.persona === id) order.push(g); }); });
    var taken = {};
    order.forEach(function (g) { (g.cards || []).forEach(function (c) { if (c.key) taken[c.key] = true; }); });
    var nextKey = 1;
    order.forEach(function (g) { (g.cards || []).forEach(function (c) {
      if (c.key) c._key = c.key;
      else if (c.key === undefined) {
        while (taken[nextKey]) nextKey++;
        c._key = nextKey <= 9 ? nextKey++ : null;
      } else c._key = null;
    }); });

    var v = C.visitor || {};
    var html = '<div class="td-help-head"><h2>Fin demo guide</h2><button class="td-help-close" aria-label="Close" title="Close (?)">&times;</button></div><div class="td-help-body">';
    html += '<div class="td-help-section">' + esc(L(v.section) || 'Visitor') + '</div>' + visitorHtml();
    var n = 0;
    order.forEach(function (g) { if (isVisitor(g.persona)) html += groupHtml(g, ++n); });
    if (site.ORDER.length) html += '<div class="td-help-section">' + esc(L(v.signedInSection) || 'Signed-in customers') + '</div>';
    site.ORDER.forEach(function (id) {
      html += personaHtml(site.PERSONAS[id]);
      order.forEach(function (g) { if (g.persona === id) html += groupHtml(g, ++n); });
    });
    html += channelsHtml();
    var region = site.REGION.toUpperCase();
    html += '</div><div class="td-help-foot"><div><strong>Fin for ' + esc(site.BRAND.name || '') + '</strong> · ' + esc(site.APP_ID) + ' (' + esc(region) + ')</div>' +
      '<div class="who"><span class="dot"></span><span class="who-text">checking identity…</span></div><div class="why"></div>' +
      '<div class="hint"><span>⌥ 1–9 ask</span><span>⌥ 0 next reply</span><span>⇧ click copies</span><span>? guide</span><span>h bar</span></div></div>';

    var panel = document.createElement('aside');
    panel.className = 'td-help';
    panel.innerHTML = html;
    document.body.appendChild(panel);

    var who = panel.querySelector('.who'), why = panel.querySelector('.why');
    site.identityStatus(function (st) {
      who.className = 'who ' + st.level;
      who.querySelector('.who-text').textContent = st.who;
      why.className = 'why ' + (st.level === 'bad' ? 'bad' : '');
      why.textContent = st.detail;
    });

    var tab = document.createElement('button');
    tab.className = 'td-help-tab';
    tab.innerHTML = '&#9776;&nbsp; Demo guide';
    document.body.appendChild(tab);

    toastEl = document.createElement('div');
    toastEl.className = 'td-help-toast';
    document.body.appendChild(toastEl);

    panel.addEventListener('click', function (e) {
      var b = e.target.closest('button');
      if (!b) return;
      if (b.classList.contains('td-help-close')) return setOpen(false);
      if (b.classList.contains('lo')) return site.signOut();
      if (b.dataset.channel === 'email') return copy(site.EMAIL.address, 'Email address copied');
      if (b.classList.contains('si')) {
        toast('Signing in as ' + site.firstName(b.dataset.persona) + '. The account page opens with that customer.');
        return site.signIn(b.dataset.persona);
      }
      if (b.dataset.f !== undefined) {
        var f = follows[+b.dataset.f];
        return e.shiftKey ? copy(f.text) : followUp(f, b);
      }
      var i = +b.dataset.i, item = flat[i];
      if (!item) return;
      if (b.classList.contains('td-help-copy')) copy(item.text); else send(item, i);
    });
    tab.addEventListener('click', function () { setOpen(true); });

    function onKey(e) {
      var t = e.target;
      var editing = t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.tagName === 'SELECT' || t.isContentEditable);
      if (e.altKey && /^Digit[0-9]$/.test(e.code)) {
        var digit = +e.code.slice(5);
        if (digit === 0) {
          e.preventDefault();
          var card = lastAsked === null ? null : flat[lastAsked];
          if (!card || !card.follows.length) return toast('No follow-ups for the last question. Ask a card with "Then say" replies first.', true);
          var fi = card.follows[nextFollow];
          if (fi === undefined) return toast('All replies for this question have been used.', true);
          return followUp(follows[fi], panel.querySelector('[data-f="' + fi + '"]'));
        }
        var idx = keyMap[digit];
        if (idx !== undefined) { e.preventDefault(); send(flat[idx], idx); }
        return;
      }
      if (editing) return;
      if (e.key === '?') setOpen(!document.body.classList.contains('td-help-open'));
    }
    document.addEventListener('keydown', onKey);
    // The Messenger's composer lives in a same-origin iframe, so the ⌥ shortcuts need a listener there too once it exists.
    setInterval(function () {
      try {
        var f = document.querySelector('iframe[name="intercom-messenger-frame"]');
        var d = f && f.contentDocument;
        if (d && !d.__tdKeys) { d.__tdKeys = true; d.addEventListener('keydown', onKey, true); }
      } catch (err) {}
    }, 1000);

    setOpen(site.load(KEY_CLOSED) !== '1');
    var body = panel.querySelector('.td-help-body');
    try { body.scrollTop = +sessionStorage.getItem(KEY_SCROLL) || 0; } catch (e) {}
    body.addEventListener('scroll', function () { try { sessionStorage.setItem(KEY_SCROLL, body.scrollTop); } catch (e) {} });
    try {
      var saved = JSON.parse(sessionStorage.getItem(KEY_ASKED) || 'null');
      if (saved && flat[saved[0]]) {
        lastAsked = saved[0]; nextFollow = saved[1];
        document.querySelector('.td-help-card[data-i="' + lastAsked + '"]').classList.add('active');
        flat[lastAsked].follows.slice(0, nextFollow).forEach(function (fi) { panel.querySelector('[data-f="' + fi + '"]').classList.add('done'); });
        reveal(lastAsked);
      }
    } catch (e) {}

    var pending = site.load(K.pending);
    if (pending && signedIn) {
      site.store(K.pending, null);
      var pi = -1;
      // Two personas can share a prompt, so the card has to belong to the persona now signed in.
      flat.forEach(function (it, i) { if (it.text === pending && !needsSwitch(it.persona) && (pi < 0 || it.persona === current)) pi = i; });
      if (pi >= 0) markAsked(pi);
      setTimeout(function () {
        toast('Asking Fin: ' + pending);
        site.say(pending, function (ok) {
          if (!ok) toast('The Messenger did not take the question. Press ' + (pi >= 0 && flat[pi].key ? '⌥' + flat[pi].key : 'the card') + ' again once it has loaded.', true);
        });
      }, 1500);
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build); else build();
})();
