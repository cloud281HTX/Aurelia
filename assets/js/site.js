/* Aurelia — site behaviour. Progressive: every page works without this file; JS adds the editor, comparison, gallery and form handling. */

(function () {
  'use strict';

  // ---- Site configuration -------------------------------------------------
  // contactEmail: where inquiries go when no form endpoint is set (opens the visitor's mail app).
  // formEndpoint: optional URL that accepts a JSON POST (Formspree, Netlify Forms, your own API).
  //               Leave empty to use the mailto fallback. Never put secrets in this file.
  var CONFIG = {
    contactEmail: 'shumit@a5talent.com',
    formEndpoint: '',
    // paymentLinks: Stripe Payment Link URLs keyed by plan (create them in Stripe, paste here).
    // A plan with a link shows a "Buy" button; plans without one keep the enquiry form.
    paymentLinks: { starter: '', pro: '' }
  };

  var root = document.documentElement;
  root.classList.add('js');

  var $ = function (sel, ctx) { return (ctx || document).querySelector(sel); };
  var $$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); };

  // ---- Plan buy buttons ---------------------------------------------------
  var payLinks = CONFIG.paymentLinks || {};
  $$('[data-plan]').forEach(function (btn) {
    var url = payLinks[btn.getAttribute('data-plan')];
    if (url) {
      btn.setAttribute('href', url);
      btn.textContent = btn.getAttribute('data-buy-label');
    }
  });

  // ---- Footer year --------------------------------------------------------
  $$('[data-year]').forEach(function (el) { el.textContent = String(new Date().getFullYear()); });

  // ---- Mobile menu --------------------------------------------------------
  var menuBtn = $('[data-menu-toggle]');
  var mobileMenu = $('[data-mobile-menu]');
  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', function () {
      var open = mobileMenu.classList.toggle('is-open');
      menuBtn.setAttribute('aria-expanded', String(open));
      menuBtn.querySelector('.icon-open').style.display = open ? 'none' : '';
      menuBtn.querySelector('.icon-close').style.display = open ? '' : 'none';
    });
  }

  // ---- Scroll reveal ------------------------------------------------------
  var reveals = $$('.reveal');
  if ('IntersectionObserver' in window && reveals.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('in'); });
  }

  // ---- Photo editor card (home hero) -------------------------------------
  var studio = $('[data-studio]');
  if (studio) {
    var stage = $('[data-studio-stage]', studio);
    var motionRoot = $('[data-motion-root]', studio);
    $$('input[data-var]', studio).forEach(function (input) {
      var output = $('output[data-for="' + input.id + '"]', studio);
      var apply = function () {
        var v = input.value;
        stage.style.setProperty('--' + input.dataset.var, input.dataset.map ? (Number(v) * Number(input.dataset.map)).toFixed(3) : v);
        if (output) output.textContent = input.dataset.unit ? v + input.dataset.unit : v;
      };
      input.addEventListener('input', apply);
      apply();
    });
    var play = $('[data-play]', studio);
    var setPlaying = function (on) {
      motionRoot.classList.toggle('is-moving', on);
      if (play) {
        play.setAttribute('aria-pressed', String(on));
        play.setAttribute('aria-label', on ? 'Pause Rest Motion preview' : 'Play Rest Motion preview');
        play.innerHTML = on
          ? '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>'
          : '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 5v14l12-7z"/></svg>';
      }
    };
    if (play) {
      play.addEventListener('click', function () { setPlaying(!motionRoot.classList.contains('is-moving')); });
    }
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setPlaying(!reduce);
  }

  // ---- Before / after comparison (home + gallery) -------------------------
  $$('[data-compare]').forEach(function (cmp) {
    var range = $('[data-compare-range]', cmp);
    var divider = $('[data-compare-divider]', cmp);
    var handle = $('[data-compare-handle]', cmp);
    var rawImg = $('.raw img', cmp);
    var relitImg = $('.relit img', cmp);
    var scope = cmp.closest('section') || document;
    var modeBtns = $$('[data-mode]', scope);
    var looks = $$('[data-look]', scope);
    var mode = 'slider';

    var setSplit = function (pct) {
      cmp.style.setProperty('--split', pct + '%');
      if (range) range.value = String(pct);
    };

    var setMode = function (next) {
      mode = next;
      modeBtns.forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.mode === next)); });
      var motion = next === 'motion';
      cmp.classList.toggle('is-moving', motion);
      if (motion) {
        setSplit(0);
        if (divider) divider.style.display = 'none';
        if (handle) handle.style.display = 'none';
        if (range) range.disabled = true;
        var label = cmp.querySelector('.compare-label--l');
        if (label) label.textContent = 'Rest Motion loop';
      } else {
        setSplit(50);
        if (divider) divider.style.display = '';
        if (handle) handle.style.display = '';
        if (range) range.disabled = false;
        var l = cmp.querySelector('.compare-label--l');
        if (l) l.textContent = 'Raw input';
      }
    };

    if (range) {
      range.addEventListener('input', function () { setSplit(range.value); });
    }
    modeBtns.forEach(function (b) {
      b.addEventListener('click', function () { setMode(b.dataset.mode); });
    });
    looks.forEach(function (btn) {
      btn.addEventListener('click', function () {
        looks.forEach(function (x) { x.setAttribute('aria-pressed', String(x === btn)); });
        var src = btn.dataset.src;
        if (rawImg) rawImg.src = src;
        if (relitImg) relitImg.src = src;
        var title = document.querySelector('[data-look-title]');
        if (title) title.textContent = btn.dataset.title;
      });
    });
    setSplit(50);
    setMode('slider');
  });

  // ---- Gallery filters + lightbox ----------------------------------------
  var filterBtns = $$('[data-filter]');
  var tiles = $$('[data-cat]');
  if (filterBtns.length && tiles.length) {
    var empty = $('[data-empty]');
    filterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var f = btn.dataset.filter;
        filterBtns.forEach(function (x) { x.setAttribute('aria-pressed', String(x === btn)); });
        var shown = 0;
        tiles.forEach(function (t) {
          var cats = t.dataset.cat.split(' ');
          var match = f === 'all' || cats.indexOf(f) !== -1;
          t.hidden = !match;
          if (match) shown++;
        });
        if (empty) empty.hidden = shown !== 0;
      });
    });
  }

  var dialog = $('#lightbox');
  if (dialog && typeof dialog.showModal === 'function') {
    var dImg = $('[data-lightbox-img]', dialog);
    var dTitle = $('[data-lightbox-title]', dialog);
    var dNote = $('[data-lightbox-note]', dialog);
    tiles.forEach(function (t) {
      t.addEventListener('click', function (e) {
        e.preventDefault();
        dImg.src = t.dataset.full;
        dImg.alt = t.dataset.alt || '';
        dTitle.textContent = t.dataset.title || '';
        dNote.textContent = t.dataset.note || '';
        dialog.showModal();
      });
    });
    $('[data-lightbox-close]', dialog).addEventListener('click', function () { dialog.close(); });
    dialog.addEventListener('click', function (e) { if (e.target === dialog) dialog.close(); });
  }

  // ---- Thank-you page personalisation
  var thanksName = $('[data-thanks-name]');
  if (thanksName) {
    var who = new URLSearchParams(window.location.search).get('name');
    if (who) thanksName.textContent = ', ' + who.replace(/[^\p{L}\p{N} '-]/gu, '').slice(0, 40);
  }

  // ---- Contact form -------------------------------------------------------
  var form = $('[data-inquiry]');
  if (form) {
    var PLANS = {
      sample: 'Free Sample Batch (1-5 SKUs + 1 Rest Motion)',
      starter: 'Boutique Starter (up to 25 SKUs + 5 Rest Motions)',
      pro: 'Brand Catalog Pro (up to 75 SKUs + 18 Rest Motions)',
      enterprise: 'Enterprise Archive (200+ SKUs + 45 Rest Motions)'
    };
    var planSelect = $('#plan', form);
    var params = new URLSearchParams(window.location.search);
    var presetPlan = PLANS[params.get('plan')];
    if (presetPlan && planSelect) {
      for (var i = 0; i < planSelect.options.length; i++) {
        if (planSelect.options[i].value === presetPlan) { planSelect.selectedIndex = i; break; }
      }
    }

    var notice = $('[data-form-notice]', form);
    var showNotice = function (type, msg) {
      notice.hidden = false;
      notice.className = 'notice ' + (type === 'ok' ? 'notice--ok' : 'notice--err');
      notice.textContent = msg;
      notice.setAttribute('tabindex', '-1');
      notice.focus();
    };

    var EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    var rules = {
      name: function (v) { return v.trim().length >= 2 ? '' : 'Please enter your name.'; },
      email: function (v) { return EMAIL.test(v.trim()) ? '' : 'Please enter a valid email address.'; },
      notes: function (v) { return v.trim().length >= 10 ? '' : 'Tell us a little more (at least 10 characters).'; },
      consent: function (v, el) { return el.checked ? '' : 'Please confirm we can reply to you about this request.'; }
    };

    var validateField = function (el) {
      var rule = rules[el.name];
      if (!rule) return true;
      var msg = rule(el.type === 'checkbox' ? '' : el.value, el);
      var err = $('[data-error-for="' + el.name + '"]', form);
      el.setAttribute('aria-invalid', msg ? 'true' : 'false');
      if (err) err.textContent = msg;
      return !msg;
    };

    $$('input, textarea, select', form).forEach(function (el) {
      el.addEventListener('blur', function () { if (rules[el.name]) validateField(el); });
    });

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      notice.hidden = true;

      // Honeypot: real visitors never fill this in.
      if ($('[name="website"]', form).value) return;

      var fields = ['name', 'email', 'notes', 'consent'].map(function (n) { return form.elements[n]; });
      var ok = true;
      var firstBad = null;
      fields.forEach(function (el) {
        if (!validateField(el)) { ok = false; if (!firstBad) firstBad = el; }
      });
      if (!ok) {
        showNotice('err', 'Please fix the highlighted fields and try again.');
        firstBad.focus();
        return;
      }

      var payload = {
        name: form.elements.name.value.trim(),
        email: form.elements.email.value.trim(),
        business: form.elements.business.value,
        plan: planSelect ? planSelect.value : '',
        motion: form.elements.motion.value,
        notes: form.elements.notes.value.trim(),
        source: window.location.href,
        submittedAt: new Date().toISOString()
      };

      var submitBtn = $('button[type="submit"]', form);
      submitBtn.disabled = true;

      if (CONFIG.formEndpoint) {
        fetch(CONFIG.formEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(payload)
        }).then(function (res) {
          if (!res.ok) throw new Error('HTTP ' + res.status);
          window.location.href = 'thanks.html?name=' + encodeURIComponent(payload.name.split(' ')[0]);
        }).catch(function () {
          submitBtn.disabled = false;
          showNotice('err', 'We could not send your request just now. Please try again, or email ' + CONFIG.contactEmail + ' directly.');
        });
        return;
      }

      // No endpoint configured: open the visitor's mail app with the request filled in.
      var subject = 'Catalog quote request: ' + payload.plan;
      var body = [
        'Name: ' + payload.name,
        'Email: ' + payload.email,
        'Business: ' + payload.business,
        'Plan: ' + payload.plan,
        'Motion preference: ' + payload.motion,
        '',
        payload.notes
      ].join('\n');
      window.location.href = 'mailto:' + CONFIG.contactEmail +
        '?subject=' + encodeURIComponent(subject) +
        '&body=' + encodeURIComponent(body);
      submitBtn.disabled = false;
      showNotice('ok', 'Your email app should open with your request ready to send. If nothing opened, write to ' + CONFIG.contactEmail + ' and paste the details in.');
    });
  }
})();
