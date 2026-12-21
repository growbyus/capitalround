/* Capital Round landing pages: form, attribution and tracking */
(function () {
  var CR = window.CR_CONFIG || {};
  CR.conversionLabels = CR.conversionLabels || {};
  CR.prices = CR.prices || {};
  CR.reviews = CR.reviews || [];
  window.dataLayer = window.dataLayer || [];

  function store(kind) {
    try { return window[kind]; } catch (e) { return null; }
  }
  var local = store('localStorage');
  var session = store('sessionStorage');
  function getJSON(s, k) { try { return JSON.parse(s.getItem(k) || 'null'); } catch (e) { return null; } }
  function setJSON(s, k, v) { try { s.setItem(k, JSON.stringify(v)); } catch (e) {} }

  /* ---------- Tags ---------- */
  function addScript(src) {
    var s = document.createElement('script');
    s.async = true; s.src = src; document.head.appendChild(s);
  }
  if (CR.gtmId) {
    window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
    addScript('https://www.googletagmanager.com/gtm.js?id=' + encodeURIComponent(CR.gtmId));
  }
  window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
  if (CR.googleAdsId) {
    addScript('https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(CR.googleAdsId));
    window.gtag('js', new Date());
    window.gtag('config', CR.googleAdsId);
  }

  // Sends an event to GTM (dataLayer) and, if set up, straight to Google Ads.
  // callback runs once the tags have fired (or after 3 seconds at most), e.g. before leaving the page.
  function track(eventName, labelKey, extra, callback) {
    var called = false;
    function cb() { if (!called) { called = true; if (callback) callback(); } }
    var waiting = 0;
    var data = { event: eventName };
    if (extra) for (var k in extra) data[k] = extra[k];
    if (callback && CR.gtmId) { data.eventCallback = cb; data.eventTimeout = 2000; waiting++; }
    window.dataLayer.push(data);
    var label = labelKey && CR.conversionLabels[labelKey];
    if (CR.googleAdsId && label) {
      var conv = { send_to: CR.googleAdsId + '/' + label };
      if (callback) { conv.event_callback = cb; waiting++; }
      window.gtag('event', 'conversion', conv);
    }
    if (callback) setTimeout(cb, waiting ? 3000 : 0);
  }
  window.crTrack = track;

  /* ---------- WhatsApp link with the lead's details typed in ---------- */
  function waLink(lead) {
    var lines = ['Hi Capital Round, I just requested a setup plan on your website.'];
    if (lead.full) lines.push('Name: ' + lead.full);
    if (lead.setup) lines.push('Setup: ' + lead.setup);
    if (lead.activity) lines.push('Business activity: ' + lead.activity);
    if (lead.email) lines.push('Email: ' + lead.email);
    return 'https://wa.me/' + (CR.whatsappNumber || '') + '?text=' + encodeURIComponent(lines.join('\n'));
  }
  window.crWaLink = waLink;

  /* ---------- Attribution (UTMs, gclid) ---------- */
  var KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'gclid', 'gbraid', 'wbraid'];
  var params = new URLSearchParams(location.search);
  var fresh = {};
  var hasFresh = false;
  KEYS.forEach(function (k) { var v = params.get(k); if (v) { fresh[k] = v; hasFresh = true; } });
  var attr = getJSON(local, 'cr_attr');
  var stale = attr && attr.t && (Date.now() - attr.t > 90 * 864e5);
  if (hasFresh || !attr || stale) {
    attr = fresh;
    attr.landing_page = location.origin + location.pathname;
    attr.referrer = document.referrer || '';
    attr.t = Date.now();
    setJSON(local, 'cr_attr', attr);
  }

  /* ---------- Click tracking ---------- */
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a');
    if (!a) return;
    var href = a.getAttribute('href') || '';
    if (href.indexOf('https://wa.me/') === 0) track('whatsapp_click', 'whatsapp', { link_location: a.dataset.loc || '' });
    else if (href.indexOf('tel:') === 0) track('phone_click', 'call', { link_location: a.dataset.loc || '' });
  });

  /* ---------- Hamburger menu ---------- */
  var menuBtn = document.querySelector('.menu-btn');
  var menu = document.getElementById('site-menu');
  if (menuBtn && menu) {
    var setMenu = function (open) {
      menu.hidden = !open;
      menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    };
    menuBtn.addEventListener('click', function () { setMenu(menu.hidden); });
    menu.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !menu.hidden) { setMenu(false); menuBtn.focus(); }
    });
    document.addEventListener('click', function (e) {
      if (!menu.hidden && !e.target.closest('.top')) setMenu(false);
    });
  }

  /* ---------- Optional prices and reviews ---------- */
  document.querySelectorAll('[data-price]').forEach(function (el) {
    var v = CR.prices[el.getAttribute('data-price')];
    if (v) { el.querySelector('.amt').textContent = v; el.hidden = false; }
  });
  var rv = document.getElementById('reviews');
  if (rv && CR.reviews.length) {
    var list = rv.querySelector('.rv-list');
    CR.reviews.slice(0, 3).forEach(function (r) {
      var fig = document.createElement('figure');
      var q = document.createElement('blockquote'); q.textContent = r.quote || '';
      var c = document.createElement('figcaption'); c.textContent = (r.name || '') + (r.detail ? ', ' + r.detail : '');
      fig.appendChild(q); fig.appendChild(c); list.appendChild(fig);
    });
    rv.hidden = false;
  }

  /* ---------- Logo: drop the image if it cannot load (the name stays) ---------- */
  document.querySelectorAll('img[data-logo]').forEach(function (img) {
    if (img.complete && !img.naturalWidth) img.remove();
    else img.addEventListener('error', function () { img.remove(); });
  });

  /* ---------- Footer year ---------- */
  document.querySelectorAll('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });

  /* ---------- Lead form ---------- */
  var form = document.getElementById('lead-form');
  if (!form) return;

  var steps = form.querySelectorAll('.step');
  var progress = form.querySelector('.f-progress');
  var bar = form.querySelector('.f-bar span');
  var notice = form.querySelector('.f-notice');
  var submitBtn = form.querySelector('button[type=submit]');
  var submitLabel = submitBtn.textContent;
  var started = false;

  var preset = form.getAttribute('data-setup');
  if (preset) {
    var pr = form.querySelector('input[name=setup_type][value="' + preset + '"]');
    if (pr) pr.checked = true;
  }

  form.addEventListener('input', function () {
    if (!started) { started = true; track('lead_form_start', null, { lead_page: form.dataset.page }); }
  });

  var total = steps.length;
  var current = 1;
  var formCard = document.getElementById('form');

  function showStep(n) {
    current = n;
    steps.forEach(function (st) { st.hidden = st.getAttribute('data-step') !== String(n); });
    progress.textContent = 'Step ' + n + ' of ' + total;
    bar.style.width = Math.round(n / total * 100) + '%';
    var step = form.querySelector('.step[data-step="' + n + '"]');
    if (step) {
      step.classList.remove('is-entering');
      void step.offsetWidth;
      step.classList.add('is-entering');
      step.focus({ preventScroll: true });
    }
    if (formCard && formCard.getBoundingClientRect().top < 0) {
      formCard.scrollIntoView({ block: 'start', behavior: 'smooth' });
    }
  }

  function setError(name, msg) {
    var el = form.querySelector('[data-err="' + name + '"]');
    if (el) el.textContent = msg || '';
    var input = form.querySelector('[name="' + name + '"]');
    if (input && input.type !== 'radio') input.setAttribute('aria-invalid', msg ? 'true' : 'false');
  }
  function val(name) {
    var el = form.querySelector('[name="' + name + '"]:checked') || form.querySelector('[name="' + name + '"]:not([type=radio])');
    return el ? (el.value || '').trim() : '';
  }

  function checkChoice(name, msg) {
    if (!val(name)) { setError(name, msg); return false; }
    setError(name, '');
    return true;
  }
  var MSG = { setup_type: 'Choose where you want to set up.' };

  function phoneFull() {
    var code = val('phone_code');
    var local = val('phone_local').replace(/[^\d+]/g, '');
    if (code === 'other') return local.indexOf('+') === 0 ? local : '+' + local;
    return code + local.replace(/^0+/, '');
  }
  function checkDetails() {
    var ok = true;
    if (val('full_name').length < 2) { setError('full_name', 'Enter your name.'); ok = false; } else setError('full_name', '');
    var digits = val('phone_local').replace(/\D/g, '');
    if (digits.length < 6) { setError('phone_local', 'Enter your WhatsApp number.'); ok = false; } else setError('phone_local', '');
    var email = val('email');
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setError('email', 'Check the email address, or leave it empty.'); ok = false; } else setError('email', '');
    if (!ok) {
      var bad = form.querySelector('[aria-invalid=true]');
      if (bad) bad.focus();
    }
    return ok;
  }

  // One question per slide: a tap on an answer moves to the next slide.
  var lastPointer = 0;
  form.addEventListener('pointerdown', function (e) {
    if (e.target.closest('.chips')) lastPointer = Date.now();
  });
  function advanceFrom(radio) {
    setError(radio.name, '');
    var n = Number(radio.closest('.step').getAttribute('data-step'));
    track('lead_form_step', null, { step: n + 1, lead_page: form.dataset.page });
    setTimeout(function () { showStep(n + 1); }, 220);
  }
  form.querySelectorAll('.step[data-auto] input[type=radio]').forEach(function (r) {
    r.addEventListener('click', function () {
      if (Date.now() - lastPointer < 1500) advanceFrom(r);
    });
    r.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') { e.preventDefault(); r.checked = true; advanceFrom(r); }
    });
  });
  form.querySelectorAll('.f-back').forEach(function (b) {
    b.addEventListener('click', function () { showStep(Math.max(1, current - 1)); });
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!checkChoice('setup_type', MSG.setup_type)) { showStep(1); return; }
    if (!checkDetails()) return;

    var full = val('full_name').replace(/\s+/g, ' ');
    var parts = full.split(' ');
    var first = parts.shift();
    var fields = {
      first_name: first,
      last_name: parts.join(' '),
      full_name: full,
      phone: phoneFull(),
      email: val('email'),
      setup_type: val('setup_type'),
      business_activity: val('business_activity'),
      lead_source: 'Google Ads landing page',
      lead_page: form.dataset.page || document.title,
      page_url: location.origin + location.pathname,
      submitted_at: new Date().toString()
    };
    var a = getJSON(local, 'cr_attr') || {};
    KEYS.concat(['landing_page', 'referrer']).forEach(function (k) { fields[k] = a[k] || ''; });
    var lead = { id: String(Date.now()), first: first, full: full, setup: fields.setup_type, activity: fields.business_activity, email: fields.email };

    function done() {
      setJSON(session, 'cr_lead', lead);
      track('lead_form_submit', null, { lead_page: fields.lead_page, setup_type: fields.setup_type });
      window.location.href = 'thank-you.html';
    }
    function failed() {
      notice.textContent = 'Your details were not sent. Check your connection and try again, or ';
      var link = document.createElement('a');
      link.href = waLink(lead);
      link.textContent = 'send them to us on WhatsApp';
      link.setAttribute('data-loc', 'form error');
      notice.appendChild(link);
      notice.appendChild(document.createTextNode('.'));
      notice.className = 'f-notice is-error';
      notice.hidden = false;
      submitBtn.disabled = false;
      submitBtn.textContent = submitLabel;
    }

    // Spam trap: a filled hidden field means a bot. Show the thank-you page without saving or counting anything.
    if (val('company_website')) { window.location.href = 'thank-you.html'; return; }

    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending…';
    notice.hidden = true;

    if (!CR.ghlWebhookUrl) {
      notice.textContent = 'Preview mode: the form is not connected to the CRM yet, so nothing was sent.';
      notice.className = 'f-notice is-info';
      notice.hidden = false;
      setTimeout(done, 1600);
      return;
    }

    // GoHighLevel Inbound Webhook: JSON over CORS, so we know the lead was received before moving on.
    fetch(CR.ghlWebhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(fields)
    })
      .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); done(); })
      .catch(failed);
  });
})();
