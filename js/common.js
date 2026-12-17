/* 공통 유틸 */
(function () {
  'use strict';

  var esc = function (s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };

  var category = function (key) {
    return (window.CATEGORIES || []).filter(function (c) { return c.key === key; })[0];
  };

  // 프로젝트 + 이미지(assets.js)를 합쳐서 반환
  var list = function (key) {
    var assets = (window.ASSETS || {})[key] || {};
    return ((window.PROJECTS || {})[key] || []).map(function (p, i) {
      var a = assets[p.slug] || {};
      return Object.assign({ cat: key, index: i }, p, {
        cover: a.cover, images: a.images || [], thumbs: a.thumbs || [], pdfs: a.pdfs || []
      });
    });
  };

  var detailHref = function (cat, slug) {
    return 'project.html?cat=' + encodeURIComponent(cat) + '&id=' + encodeURIComponent(slug);
  };

  var pad2 = function (n) { return (n < 10 ? '0' : '') + n; };

  var img = function (a, alt, opts) {
    if (!a) return '';
    opts = opts || {};
    return '<img src="' + esc(a.src) + '" width="' + a.w + '" height="' + a.h + '" alt="' + esc(alt || '') + '"' +
      (opts.eager ? ' fetchpriority="high"' : ' loading="lazy"') + ' decoding="async"' +
      (opts.cls ? ' class="' + opts.cls + '"' : '') + '>';
  };

  var toastTimer;
  var toast = function (msg) {
    var el = document.querySelector('.toast');
    if (!el) {
      el = document.createElement('div');
      el.className = 'toast'; el.setAttribute('role', 'status');
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.add('is-show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove('is-show'); }, 2200);
  };

  // 스크롤 등장 효과
  var reveal = function (root) {
    var items = (root || document).querySelectorAll('.reveal:not(.is-in)');
    if (!('IntersectionObserver' in window)) {
      items.forEach(function (el) { el.classList.add('is-in'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px' });
    items.forEach(function (el) { io.observe(el); });
  };

  window.PF = {
    esc: esc, category: category, list: list, detailHref: detailHref,
    pad2: pad2, img: img, toast: toast, reveal: reveal,
    arrowSvg: '<svg viewBox="0 0 14 14" fill="none" aria-hidden="true"><path d="M3 11L11 3M4.5 3H11V9.5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>'
  };

  document.addEventListener('DOMContentLoaded', function () { reveal(); });
})();
