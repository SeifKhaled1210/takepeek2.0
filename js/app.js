/* TakePeek store — rendering + cart. Content lives in content.js; you rarely need to edit this file. */
(function () {
  var C = window.TAKEPEEK;
  var money = function (n) { return C.brand.currency + n.toFixed(2); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]; }); };
  var byId = function (id) { return C.products.filter(function (p) { return p.id === id; })[0]; };

  /* ---------- state ---------- */
  var store = {
    cart: {},
    filter: 'ALL',
    pay: 0,
    form: { name: '', email: '', address: '', city: '', zip: '', card: '', exp: '', cvc: '' },
    order: null
  };
  try { store.cart = JSON.parse(localStorage.getItem('takepeek-cart')) || {}; } catch (e) {}
  var saveCart = function () { try { localStorage.setItem('takepeek-cart', JSON.stringify(store.cart)); } catch (e) {} };

  /* ---------- theme ---------- */
  function initTheme() {
    var saved = null;
    try { saved = localStorage.getItem('takepeek-theme'); } catch (e) {}
    var pref = C.brand.defaultTheme;
    var theme = saved || (pref === 'system'
      ? (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
      : pref);
    setTheme(theme);
  }
  function setTheme(t) {
    document.documentElement.setAttribute('data-theme', t);
    try { localStorage.setItem('takepeek-theme', t); } catch (e) {}
    var el = document.getElementById('theme-label');
    if (el) el.textContent = t === 'dark' ? 'DARK' : 'LIGHT';
  }

  /* ---------- reticle plate (proportions taken from the supplied 128px logo) ---------- */
  function plate(basis, opts) {
    opts = opts || {};
    var r = function (v) { return Math.max(2, Math.round(basis * v)); };
    var ins = r(0.094), bl = r(0.172), tl = r(0.172), ts = r(0.203), red = r(0.28), dot = Math.max(4, r(0.0625));
    var off = Math.max(4, Math.round(basis * 0.09));
    var brk = [
      ['left:' + ins + 'px;top:' + ins + 'px;width:' + bl + 'px;height:2px', -off, -off],
      ['left:' + ins + 'px;top:' + ins + 'px;width:2px;height:' + bl + 'px', -off, -off],
      ['right:' + ins + 'px;top:' + ins + 'px;width:' + bl + 'px;height:2px', off, -off],
      ['right:' + ins + 'px;top:' + ins + 'px;width:2px;height:' + bl + 'px', off, -off],
      ['left:' + ins + 'px;bottom:' + ins + 'px;width:' + bl + 'px;height:2px', -off, off],
      ['left:' + ins + 'px;bottom:' + ins + 'px;width:2px;height:' + bl + 'px', -off, off],
      ['right:' + ins + 'px;bottom:' + ins + 'px;width:' + bl + 'px;height:2px', off, off],
      ['right:' + ins + 'px;bottom:' + ins + 'px;width:2px;height:' + bl + 'px', off, off]
    ].map(function (b) {
      return '<i class="brk" style="' + b[0] + ';transform:translate(' + b[1] + 'px,' + b[2] + 'px)"></i>';
    }).join('');
    var arms =
      '<i style="left:50%;top:' + ts + 'px;width:2px;height:' + tl + 'px;margin-left:-1px"></i>' +
      '<i style="left:50%;bottom:' + ts + 'px;width:2px;height:' + tl + 'px;margin-left:-1px"></i>' +
      '<i style="top:50%;left:' + ts + 'px;width:' + tl + 'px;height:2px;margin-top:-1px"></i>' +
      '<i class="acc" style="top:50%;right:' + Math.round(ts * 0.7) + 'px;width:' + red + 'px;height:2px;margin-top:-1px"></i>';
    return '<div class="plate ' + (opts.cls || '') + '" style="' + (opts.style || '') + '">' +
      (opts.scan ? '<span class="scanline"></span>' : '') + brk + arms +
      '<span class="dot blink" style="width:' + dot + 'px;height:' + dot + 'px"></span>' +
      (opts.caption ? '<span class="plate-cap">' + esc(opts.caption) + '</span>' : '') +
      '</div>';
  }

  /* ---------- cart maths ---------- */
  function lines() {
    return Object.keys(store.cart).map(function (id) {
      var p = byId(id); if (!p) return null;
      var qty = store.cart[id];
      return { id: id, p: p, qty: qty, total: p.price * qty };
    }).filter(Boolean);
  }
  function totals() {
    var sub = lines().reduce(function (t, l) { return t + l.total; }, 0);
    var vat = sub * (C.brand.vatRate || 0);
    return { sub: sub, vat: vat, total: sub + vat };
  }
  function addToCart(id, n) {
    store.cart[id] = Math.max(0, (store.cart[id] || 0) + n);
    if (!store.cart[id]) delete store.cart[id];
    saveCart(); paintCount();
  }
  function paintCount() {
    var n = Object.keys(store.cart).reduce(function (t, k) { return t + store.cart[k]; }, 0);
    document.querySelectorAll('[data-cart-count]').forEach(function (el) { el.textContent = n; });
  }

  /* ---------- product card ---------- */
  function card(p) {
    return '<article class="card" data-reveal>' +
      plate(170, { style: 'height:170px' }) +
      '<div class="card-body">' +
        '<span class="card-tags"><span>' + esc(p.sku) + '</span><span>·</span><span>' + esc(p.category) + '</span></span>' +
        '<h3 class="h3">' + esc(p.name) + '</h3>' +
        '<p class="body" style="font-size:14px;flex:1">' + esc(p.blurb) + '</p>' +
        '<div class="card-foot"><span class="price">' + money(p.price) + '</span>' +
          '<span style="display:flex;gap:8px">' +
            '<button class="b b-sm b-out" data-add="' + p.id + '">ADD</button>' +
            '<button class="b b-sm b-fill" data-buy="' + p.id + '">BUY NOW</button>' +
          '</span>' +
        '</div>' +
      '</div></article>';
  }

  /* ---------- views ---------- */
  function viewHome() {
    var h = C.home;
    return '<div class="page">' +
      '<section class="wrap"><div class="hero"><div class="hero-copy">' +
        '<div style="display:flex;align-items:center;gap:12px;margin-bottom:40px"><span class="dash"></span><span class="kicker">' + esc(h.kicker) + '</span></div>' +
        '<h1>' + h.headline.map(function (l) { return '<span class="line"><span>' + esc(l) + '</span></span>'; }).join('') + '</h1>' +
        '<p class="body" style="max-width:46ch;margin:34px 0 0;font-size:17px">' + esc(h.intro) + '</p>' +
        '<div class="cta-row"><a class="b b-fill" href="#/products">' + esc(h.primaryCta) + '</a>' +
        '<a class="b b-out" href="#/about">' + esc(h.secondaryCta) + '</a></div>' +
      '</div>' + plate(440, { cls: 'hero-plate', caption: h.plateLabel, scan: true }) + '</div></section>' +
      (C.showMarquee ? marquee() : '') +
      '<section class="wrap"><div class="stats">' + h.stats.map(function (s) {
        return '<div data-reveal><div class="stat-big">' + esc(s.big) + '</div><div class="mono-label" style="margin-top:10px">' + esc(s.small) + '</div></div>';
      }).join('') + '</div></section>' +
      '<section class="wrap" style="padding-top:64px"><div class="section-head"><h2 class="h2">' + esc(h.featuredTitle) + '</h2>' +
        '<a class="b-link" href="#/products">ALL PRODUCTS →</a></div>' +
        '<div class="card-grid" style="padding-top:28px">' + h.featuredIds.map(byId).filter(Boolean).map(card).join('') + '</div></section>' +
      '<section class="wrap" style="padding:72px 32px"><div class="pay-split" data-reveal>' +
        '<div><h2 class="h2" style="font-size:26px">' + esc(h.paymentsTitle) + '</h2><p class="body" style="font-size:14px;margin:14px 0 0">' + esc(h.paymentsBlurb) + '</p></div>' +
        '<div class="pay-list">' + C.payments.map(function (m) {
          return '<div class="pay-item"><span class="sq"></span><b>' + esc(m.label) + '</b><small>' + esc(m.note) + '</small></div>';
        }).join('') + '</div></div></section>' +
      '<section class="poster"><div class="wrap in"><h2>' + h.poster.map(function (l) {
        return '<span class="line"><span data-reveal>' + esc(l) + '</span></span>';
      }).join('') + '</h2><a class="b b-inv" style="margin-top:44px" href="#/products">' + esc(h.posterCta) + '</a></div></section>' +
      '</div>';
  }

  function marquee() {
    var words = C.products.map(function (p) { return p.sku + ' ' + p.name.toUpperCase(); }).concat(C.marqueeExtras);
    var half = '<div class="marquee-half">' + words.map(function (w) { return '<span>' + esc(w) + '</span>'; }).join('') + '</div>';
    return '<section class="marquee"><div class="marquee-track">' + half + half + '</div></section>';
  }

  function viewProducts() {
    var pp = C.productsPage;
    var shown = store.filter === 'ALL' ? C.products : C.products.filter(function (p) { return p.category === store.filter; });
    return '<main class="wrap page">' +
      '<div class="rule-b" style="padding:64px 0 20px;display:flex;align-items:flex-end;justify-content:space-between;gap:32px;flex-wrap:wrap">' +
        '<div><div class="kicker" style="margin-bottom:18px">' + esc(pp.kicker) + '</div><h1 class="h1">' + esc(pp.title) + '</h1></div>' +
        '<div class="filters">' + pp.filters.map(function (f) {
          return '<button data-filter="' + esc(f) + '" aria-pressed="' + (store.filter === f) + '">' + esc(f) + '</button>';
        }).join('') + '</div></div>' +
      '<div class="mono-label" style="padding:18px 0">SHOWING ' + shown.length + ' OF ' + C.products.length + ' TOOLS</div>' +
      '<div class="card-grid" style="padding-bottom:80px">' + shown.map(card).join('') + '</div></main>';
  }

  function viewAbout() {
    var a = C.about;
    return '<main class="wrap page">' +
      '<div class="rule-b" style="padding:64px 0 48px"><div class="kicker" style="margin-bottom:18px">' + esc(a.kicker) + '</div>' +
      '<h1 class="h1" style="max-width:24ch">' + a.headline.map(function (l, i) {
        return '<span class="line" style="display:block;overflow:hidden"><span style="display:block;animation:tp-rise .8s ' + (i * 0.11 + 0.05) + 's cubic-bezier(.16,1,.3,1) both' + (i ? ';color:var(--color-accent)' : '') + '">' + esc(l) + '</span></span>';
      }).join('') + '</h1></div>' +
      '<div class="about-split"><div><h2 class="h2" style="font-size:24px;margin-bottom:16px">' + esc(a.leftTitle) + '</h2>' +
        a.leftParagraphs.map(function (p) { return '<p class="body" style="margin:0 0 14px">' + esc(p) + '</p>'; }).join('') + '</div>' +
        '<div><h2 class="h2" style="font-size:24px;margin-bottom:16px">' + esc(a.rightTitle) + '</h2><ul class="principles">' +
        a.principles.map(function (t, i) {
          return '<li><em>' + ('0' + (i + 1)).slice(-2) + '</em><span>' + esc(t) + '</span></li>';
        }).join('') + '</ul></div></div>' +
      '<div class="team">' + a.team.map(function (t) {
        return '<div><div class="bar"></div><div style="font-family:var(--font-heading,Archivo),sans-serif;font-size:19px;font-weight:800">' + esc(t.name) + '</div><div class="mono-label" style="margin-top:8px">' + esc(t.role) + '</div></div>';
      }).join('') + '</div>' +
      '<div style="padding:56px 0 88px"><a class="b b-fill" href="#/products">' + esc(a.cta) + '</a></div></main>';
  }

  function viewCart() {
    var c = C.cart, ls = lines(), t = totals();
    var head = '<div class="rule-b" style="padding:64px 0 20px"><div class="kicker" style="margin-bottom:18px">' + esc(c.kicker) + '</div><h1 class="h1">' + esc(c.title) + '</h1></div>';
    if (!ls.length) {
      return '<main class="wrap page" style="min-height:60vh">' + head +
        '<div style="padding:72px 0"><p class="body" style="font-size:17px;margin:0 0 28px">' + esc(c.emptyText) + '</p>' +
        '<a class="b b-fill" href="#/products">' + esc(c.emptyCta) + '</a></div></main>';
    }
    return '<main class="wrap page">' + head + '<div class="two-col" style="padding:32px 0 88px"><div>' +
      ls.map(function (l) {
        return '<div class="line-item">' + plate(64, { style: 'width:64px;height:64px' }) +
          '<div><div style="font-family:var(--font-heading,Archivo),sans-serif;font-size:18px;font-weight:800">' + esc(l.p.name) + '</div>' +
          '<div class="mono-label" style="margin-top:6px">' + esc(l.p.sku + ' · ' + l.p.category + ' · ' + money(l.p.price)) + '</div></div>' +
          '<div class="qty"><button data-dec="' + l.id + '">−</button><span>' + l.qty + '</span><button data-add="' + l.id + '">+</button></div>' +
          '<div style="display:flex;align-items:center;gap:18px"><span class="price" style="min-width:80px;text-align:right">' + money(l.total) + '</span>' +
          '<button class="remove" data-remove="' + l.id + '">REMOVE</button></div></div>';
      }).join('') + '</div>' +
      '<aside class="panel"><h2 class="h2" style="font-size:20px;margin-bottom:22px">' + esc(c.summaryTitle) + '</h2>' +
        '<div class="row"><span>Subtotal</span><b>' + money(t.sub) + '</b></div>' +
        (C.brand.vatRate ? '<div class="row"><span>VAT (' + Math.round(C.brand.vatRate * 100) + '%)</span><b>' + money(t.vat) + '</b></div>' : '') +
        '<div class="row-total"><span>Total</span><span style="font-family:var(--font-heading,Archivo),sans-serif">' + money(t.total) + '</span></div>' +
        '<a class="b b-fill b-block" href="#/checkout">' + esc(c.checkoutCta) + '</a>' +
        '<a class="b b-md b-out b-block" style="margin-top:10px" href="#/products">' + esc(c.keepShopping) + '</a></aside></div></main>';
  }

  function viewCheckout() {
    var k = C.checkout, t = totals(), ls = lines();
    if (!ls.length) { location.hash = '#/cart'; return ''; }
    var methods = C.payments.filter(function (m) { return m.checkout; });
    var sel = methods[store.pay] || methods[0];
    var detail = sel.detail === 'CARD_FIELDS'
      ? '<div class="grid-211">' + [['card', 'CARD NUMBER', '4242 4242 4242 4242'], ['exp', 'EXPIRY', 'MM / YY'], ['cvc', 'CVC', '123']].map(function (f) {
          return '<label class="field">' + f[1] + '<input data-field="' + f[0] + '" value="' + esc(store.form[f[0]]) + '" placeholder="' + f[2] + '"></label>';
        }).join('') + '</div>'
      : '<p class="body" style="font-size:14px;margin:0">' + esc(sel.detail) + '</p>';
    var ok = /.+@.+\..+/.test(store.form.email) && store.form.name.trim().length > 1;
    return '<main class="wrap page">' +
      '<div class="rule-b" style="padding:64px 0 20px"><div class="kicker" style="margin-bottom:18px">' + esc(k.kicker) + '</div><h1 class="h1">' + esc(k.title) + '</h1></div>' +
      '<div class="two-col" style="padding:40px 0 88px"><form style="display:flex;flex-direction:column;gap:36px" onsubmit="return false">' +
        '<fieldset><legend>CONTACT</legend><div class="grid-2">' +
          '<label class="field">FULL NAME<input data-field="name" value="' + esc(store.form.name) + '" placeholder="Juan Dela Cruz"></label>' +
          '<label class="field">EMAIL<input data-field="email" value="' + esc(store.form.email) + '" placeholder="you@studio.com"></label>' +
        '</div></fieldset>' +
        '<fieldset><legend>BILLING</legend><div class="grid-211">' +
          '<label class="field">ADDRESS<input data-field="address" value="' + esc(store.form.address) + '" placeholder="Street and number"></label>' +
          '<label class="field">CITY<input data-field="city" value="' + esc(store.form.city) + '" placeholder="City"></label>' +
          '<label class="field">POSTCODE<input data-field="zip" value="' + esc(store.form.zip) + '" placeholder="0000"></label>' +
        '</div></fieldset>' +
        '<fieldset><legend>PAYMENT METHOD</legend>' + methods.map(function (m, i) {
          return '<button type="button" class="radio-row" data-pay="' + i + '" aria-pressed="' + (i === store.pay) + '">' +
            '<span class="box"><i></i></span><b>' + esc(m.label) + '</b><small>' + esc(m.note) + '</small></button>';
        }).join('') + '<div class="radio-detail">' + detail + '</div></fieldset>' +
      '</form>' +
      '<aside class="panel"><h2 class="h2" style="font-size:20px;margin-bottom:22px">Order</h2>' +
        ls.map(function (l) { return '<div class="row" style="font-size:13px"><span>' + esc(l.p.name) + ' × ' + l.qty + '</span><b>' + money(l.total) + '</b></div>'; }).join('') +
        (C.brand.vatRate ? '<div class="row" style="font-size:13px"><span>VAT (' + Math.round(C.brand.vatRate * 100) + '%)</span><b>' + money(t.vat) + '</b></div>' : '') +
        '<div class="row-total"><span>Total</span><span style="font-family:var(--font-heading,Archivo),sans-serif">' + money(t.total) + '</span></div>' +
        '<button class="b b-fill b-block" id="place-order"' + (ok ? '' : ' disabled') + '>' + esc(k.placeOrder) + '</button>' +
        '<div class="mono-label" style="margin-top:14px">' + esc(ok ? k.okHint : k.blockedHint) + '</div>' +
        '<a class="b b-md b-out b-block" style="margin-top:14px" href="#/cart">' + esc(k.backToCart) + '</a></aside></div></main>';
  }

  function viewThanks() {
    var cf = C.confirmation, o = store.order;
    if (!o) { location.hash = '#/'; return ''; }
    return '<main class="wrap page" style="min-height:70vh">' +
      '<div class="rule-b" style="padding:64px 0 20px"><div class="kicker" style="color:var(--color-accent);margin-bottom:18px">' + esc(cf.kicker) + '</div>' +
      '<h1 class="h1" style="max-width:22ch"><span class="line" style="display:block;overflow:hidden"><span style="display:block;animation:tp-rise .8s .05s cubic-bezier(.16,1,.3,1) both">' + esc(cf.title) + '</span></span></h1></div>' +
      '<div class="two-col" style="grid-template-columns:1fr 1fr;padding:44px 0 96px"><div>' +
        '<div style="display:flex;gap:40px;padding-bottom:28px;border-bottom:2px solid var(--color-divider)">' +
          '<div><div class="mono-label">ORDER NUMBER</div><div style="margin-top:8px;font-family:var(--font-heading,Archivo),sans-serif;font-size:26px;font-weight:800">' + esc(o.no) + '</div></div>' +
          '<div><div class="mono-label">PAID WITH</div><div style="margin-top:8px;font-family:var(--font-heading,Archivo),sans-serif;font-size:26px;font-weight:800">' + esc(o.pay) + '</div></div>' +
        '</div><p class="body" style="margin:28px 0 0;max-width:46ch">' + esc(cf.body.replace('{email}', o.email)) + '</p>' +
        '<a class="b b-fill" style="margin-top:36px" href="#/">' + esc(cf.cta) + '</a></div>' +
        '<div class="panel" style="align-self:start"><h2 class="h2" style="font-size:18px;margin-bottom:18px">Receipt</h2>' +
        o.lines.map(function (l) { return '<div class="row" style="font-size:13px"><span>' + esc(l.name) + ' × ' + l.qty + '</span><b>' + money(l.total) + '</b></div>'; }).join('') +
        '<div class="row-total" style="padding-bottom:0"><span>Paid</span><span style="font-family:var(--font-heading,Archivo),sans-serif">' + money(o.total) + '</span></div></div>' +
      '</div></main>';
  }

  /* ---------- router ---------- */
  var routes = { '': viewHome, '#/': viewHome, '#/products': viewProducts, '#/about': viewAbout, '#/cart': viewCart, '#/checkout': viewCheckout, '#/thanks': viewThanks };
  function render(scroll) {
    var hash = location.hash || '#/';
    var view = routes[hash] || viewHome;
    document.getElementById('view').innerHTML = view();
    document.querySelectorAll('[data-route]').forEach(function (a) {
      if ('#' + '/' + a.getAttribute('data-route') === hash || (a.getAttribute('data-route') === '' && (hash === '#/' || hash === ''))) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });
    paintCount();
    reveal();
    if (scroll !== false) window.scrollTo(0, 0);
  }

  /* ---------- scroll reveal ---------- */
  var io, revealTimer;
  function revealAll() {
    document.querySelectorAll('[data-reveal]:not(.tp-in)').forEach(function (el) { el.classList.add('tp-in'); });
  }
  function revealVisible() {
    var h = window.innerHeight || 800;
    document.querySelectorAll('[data-reveal]:not(.tp-in)').forEach(function (el) {
      var r = el.getBoundingClientRect();
      if (r.top < h * 0.95 && r.bottom > 0) el.classList.add('tp-in');
    });
  }
  function reveal() {
    revealVisible();
    if ('IntersectionObserver' in window) {
      if (!io) io = new IntersectionObserver(function (es) {
        es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('tp-in'); io.unobserve(e.target); } });
      }, { rootMargin: '0px 0px -6% 0px' });
      requestAnimationFrame(function () {
        document.querySelectorAll('[data-reveal]:not(.tp-in)').forEach(function (el) { io.observe(el); });
      });
    }
    clearTimeout(revealTimer);
    revealTimer = setTimeout(revealAll, 900);
  }
  window.addEventListener('scroll', revealVisible, { passive: true });
  window.addEventListener('resize', revealVisible);

  /* ---------- cursor reticle ---------- */
  function cursor() {
    if (!C.cursorReticle || !window.matchMedia('(hover: hover)').matches) return;
    var layer = document.createElement('div');
    layer.className = 'cursor-layer';
    layer.innerHTML = '<i style="width:26px;height:1px;opacity:.85"></i><i style="width:1px;height:26px;opacity:.85"></i><i style="width:5px;height:5px"></i>';
    document.body.appendChild(layer);
    var k = layer.children, x = -100, y = -100, cx = -100, cy = -100;
    window.addEventListener('mousemove', function (e) { x = e.clientX; y = e.clientY; }, { passive: true });
    (function loop() {
      cx += (x - cx) * 0.22; cy += (y - cy) * 0.22;
      k[0].style.transform = 'translate(' + (cx - 13) + 'px,' + cy + 'px)';
      k[1].style.transform = 'translate(' + cx + 'px,' + (cy - 13) + 'px)';
      k[2].style.transform = 'translate(' + (cx - 2.5) + 'px,' + (cy - 2.5) + 'px)';
      requestAnimationFrame(loop);
    })();
  }

  /* ---------- events ---------- */
  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-add],[data-buy],[data-dec],[data-remove],[data-filter],[data-pay],#theme-toggle,#place-order');
    if (!t) return;
    if (t.id === 'theme-toggle') { setTheme(document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark'); return; }
    if (t.hasAttribute('data-add')) { addToCart(t.getAttribute('data-add'), 1); if (location.hash === '#/cart') render(false); return; }
    if (t.hasAttribute('data-buy')) { addToCart(t.getAttribute('data-buy'), 1); location.hash = '#/cart'; return; }
    if (t.hasAttribute('data-dec')) { addToCart(t.getAttribute('data-dec'), -1); render(false); return; }
    if (t.hasAttribute('data-remove')) { delete store.cart[t.getAttribute('data-remove')]; saveCart(); render(false); return; }
    if (t.hasAttribute('data-filter')) { store.filter = t.getAttribute('data-filter'); render(false); return; }
    if (t.hasAttribute('data-pay')) { store.pay = +t.getAttribute('data-pay'); render(false); return; }
    if (t.id === 'place-order') {
      var tt = totals(), methods = C.payments.filter(function (m) { return m.checkout; });
      store.order = {
        no: 'TP-' + Math.floor(100000 + Math.random() * 899999),
        pay: (methods[store.pay] || methods[0]).label,
        email: store.form.email,
        total: tt.total,
        lines: lines().map(function (l) { return { name: l.p.name, qty: l.qty, total: l.total }; })
      };
      store.cart = {}; saveCart();
      location.hash = '#/thanks';
    }
  });

  document.addEventListener('input', function (e) {
    var f = e.target.getAttribute && e.target.getAttribute('data-field');
    if (!f) return;
    store.form[f] = e.target.value;
    var btn = document.getElementById('place-order');
    if (btn) {
      var ok = /.+@.+\..+/.test(store.form.email) && store.form.name.trim().length > 1;
      btn.disabled = !ok;
      btn.nextElementSibling.textContent = ok ? C.checkout.okHint : C.checkout.blockedHint;
    }
  });

  window.addEventListener('hashchange', function () { render(true); });

  /* ---------- boot ---------- */
  function boot() {
    if (C.brand.accent) document.documentElement.style.setProperty('--color-accent', C.brand.accent);
    document.querySelectorAll('[data-brand-light]').forEach(function (el) { el.textContent = C.brand.nameLight; });
    document.querySelectorAll('[data-brand-bold]').forEach(function (el) { el.textContent = C.brand.nameBold; });
    document.querySelectorAll('[data-brand-version]').forEach(function (el) { el.textContent = C.brand.version; });
    document.querySelectorAll('[data-brand-tagline]').forEach(function (el) { el.textContent = C.brand.tagline; });
    document.querySelectorAll('[data-footer-note]').forEach(function (el) { el.textContent = C.brand.footerNote; });
    var badges = document.getElementById('foot-payments');
    if (badges) badges.innerHTML = C.payments.map(function (m) { return '<span>' + esc(m.label) + '</span>'; }).join('');
    var mark = document.getElementById('brand-mark');
    if (mark) mark.innerHTML = plate(40, { style: 'width:40px;height:40px' });
    initTheme();
    cursor();
    render(false);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
