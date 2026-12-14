(function () {
  'use strict';

  var thirdPartyLoaded = false;
  var lightboxLoaded = false;

  function setCookie(name, value, days) {
    var expires = '';
    if (days) {
      var date = new Date();
      date.setTime(date.getTime() + days * 24 * 60 * 60 * 1000);
      expires = '; expires=' + date.toUTCString();
    }
    document.cookie = name + '=' + (value || '') + expires + '; path=/';
  }

  function getCookie(name) {
    var nameEQ = name + '=';
    var ca = document.cookie.split(';');
    for (var i = 0; i < ca.length; i++) {
      var c = ca[i].trim();
      if (c.indexOf(nameEQ) === 0) return c.substring(nameEQ.length);
    }
    return '';
  }

  function getParam(param) {
    try {
      return new URLSearchParams(window.location.search).get(param);
    } catch (e) {
      return null;
    }
  }

  var utmSource = getParam('utm_source');
  var utmMedium = getParam('utm_medium');
  var utmCampaign = getParam('utm_campaign');
  if (utmSource) setCookie('utm_source', utmSource, 30);
  if (utmMedium) setCookie('utm_medium', utmMedium, 30);
  if (utmCampaign) setCookie('utm_campaign', utmCampaign, 30);

  function loadScript(src, attrs) {
    return new Promise(function (resolve) {
      var s = document.createElement('script');
      s.src = src;
      s.async = true;
      if (attrs) {
        Object.keys(attrs).forEach(function (k) {
          s.setAttribute(k, attrs[k]);
        });
      }
      s.onload = function () { resolve(); };
      s.onerror = function () { resolve(); };
      document.body.appendChild(s);
    });
  }

  function activateSellDo() {
    if (window.__sellDoStarted) return;
    window.__sellDoStarted = true;

    var base = document.createElement('script');
    base.src = 'https://forms.cdn.sell.do/t/60d5d009ed23e9203e3db96c.js';
    base.onload = function () {
      document.querySelectorAll('.selldo-form').forEach(function (box) {
        if (box.getAttribute('data-loaded')) return;
        box.setAttribute('data-loaded', '1');
        var s = document.createElement('script');
        s.src = 'https://forms.cdn.sell.do/t/forms/60d5d009ed23e9203e3db96c/6458f4bbc825615d6eaa5971.js';
        s.setAttribute('data-form-id', '6458f4bbc825615d6eaa5971');
        box.appendChild(s);
      });
    };
    base.onerror = function () {
      window.__sellDoStarted = false;
    };
    document.body.appendChild(base);
  }

  function activateEmbeds() {
    document.querySelectorAll('iframe.lazy-embed[data-src]').forEach(function (frame) {
      if (frame.src && frame.src.indexOf('http') === 0) return;
      frame.src = frame.getAttribute('data-src');
    });
  }

  function loadThirdParty() {
    if (thirdPartyLoaded) return;
    thirdPartyLoaded = true;

    activateEmbeds();
    activateSellDo();

    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
    loadScript('https://www.googletagmanager.com/gtm.js?id=GTM-M9VNDWC');

    var chat = document.createElement('script');
    chat.src = 'https://cwc.livserv.in/chat.js?lid=1488';
    chat.id = 'lp_cwc_xqzyihjdskw';
    chat.async = true;
    document.body.appendChild(chat);
    loadScript('https://cw1.livserv.in?did=1488&ampid=1');
  }

  ['keydown', 'mousedown', 'touchstart', 'touchmove', 'click'].forEach(function (evt) {
    window.addEventListener(evt, loadThirdParty, { once: true, passive: true });
  });

  function bindFacades() {
    document.querySelectorAll('.yt-facade').forEach(function (el) {
      el.addEventListener('click', function () {
        var id = el.getAttribute('data-id');
        if (!id) return;
        el.innerHTML = '<iframe width="100%" height="100%" src="https://www.youtube.com/embed/' + id + '?autoplay=1" title="Video" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen loading="lazy"></iframe>';
        el.classList.add('is-playing');
      });
    });

    var map = document.querySelector('.map-facade');
    if (map) {
      map.addEventListener('click', function () {
        map.innerHTML = '<iframe src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d7611.591977218802!2d78.259668!3d17.469476!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcbedb728e8da31%3A0xf263a5f96a579a11!2sMy%20Home%20Tridasa!5e0!3m2!1sen!2sin!4v1771234150503!5m2!1sen!2sin" width="600" height="450" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade" title="My Home Tridasa location"></iframe>';
        map.classList.add('is-loaded');
      });
    }
  }

  function bindModal() {
    var modal = document.getElementById('exampleModal');
    if (!modal) return;
    var dialog = modal.querySelector('.modal-dialog');

    function openModal() {
      loadThirdParty();
      modal.classList.add('show');
      modal.style.display = 'block';
      modal.removeAttribute('aria-hidden');
      document.body.classList.add('modal-open');
      if (!document.querySelector('.modal-backdrop')) {
        var back = document.createElement('div');
        back.className = 'modal-backdrop fade show';
        document.body.appendChild(back);
      }
    }

    function closeModal() {
      modal.classList.remove('show');
      modal.style.display = 'none';
      modal.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('modal-open');
      var back = document.querySelector('.modal-backdrop');
      if (back) back.remove();
    }

    document.addEventListener('click', function (e) {
      if (e.target.closest('[data-open-modal="exampleModal"]')) {
        e.preventDefault();
        openModal();
      }
    });

    modal.querySelectorAll('[data-close-modal]').forEach(function (btn) {
      btn.addEventListener('click', closeModal);
    });
    modal.addEventListener('click', function (e) {
      if (dialog && !dialog.contains(e.target)) closeModal();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && modal.classList.contains('show')) closeModal();
    });
  }

  function bindLightbox() {
    document.addEventListener('click', function (e) {
      var link = e.target.closest('a[data-fslightbox]');
      if (!link) return;
      if (lightboxLoaded) return;
      e.preventDefault();
      lightboxLoaded = true;
      loadScript('https://www.myhomeconstructions.com/uploads/fslightbox.js').then(function () {
        if (typeof refreshFsLightbox === 'function') refreshFsLightbox();
        link.click();
      });
    });
  }

  function bindAccordion() {
    document.querySelectorAll('.accordion-button').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var sel = btn.getAttribute('data-bs-target');
        var panel = sel ? document.querySelector(sel) : null;
        if (!panel) return;
        var parent = btn.closest('.accordion');
        var opening = !panel.classList.contains('show');
        if (parent) {
          parent.querySelectorAll('.accordion-collapse.show').forEach(function (openPanel) {
            if (openPanel !== panel) {
              openPanel.classList.remove('show');
              var openBtn = parent.querySelector('[data-bs-target="#' + openPanel.id + '"]');
              if (openBtn) {
                openBtn.classList.add('collapsed');
                openBtn.setAttribute('aria-expanded', 'false');
              }
            }
          });
        }
        panel.classList.toggle('show', opening);
        btn.classList.toggle('collapsed', !opening);
        btn.setAttribute('aria-expanded', opening ? 'true' : 'false');
      });
    });
  }

  function bindSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(function (a) {
      a.addEventListener('click', function (e) {
        var id = a.getAttribute('href');
        if (!id || id === '#') return;
        var target = document.querySelector(id);
        if (!target) return;
        e.preventDefault();
        var header = document.querySelector('.header-one');
        var offset = header ? header.offsetHeight : 0;
        var top = target.getBoundingClientRect().top + window.pageYOffset - offset;
        window.scrollTo({ top: top, behavior: 'smooth' });
      });
    });
  }

  function startPage() {
    bindFacades();
    bindModal();
    bindLightbox();
    bindAccordion();
    bindSmoothScroll();
    activateEmbeds();
    activateSellDo();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', startPage);
  } else {
    startPage();
  }
})();
