/* 프로젝트 상세 페이지 (project.html?cat=...&id=...) */
(function () {
  'use strict';
  var PF = window.PF;
  var root = document.getElementById('detail');
  var q = new URLSearchParams(location.search);
  var catKey = q.get('cat');
  var cat = PF.category(catKey);
  var items = cat ? PF.list(catKey) : [];
  var p = items.filter(function (x) { return x.slug === q.get('id'); })[0];

  if (!p) {
    root.innerHTML = '<section class="container detail-head"><h1 class="detail-title">프로젝트를 찾을 수 없습니다.</h1>' +
      '<p class="detail-desc" style="margin-top:20px"><a class="back-btn" href="projects.html">프로젝트 목록으로</a></p></section>';
    return;
  }

  document.title = p.title + ' | Hyun Kim Portfolio';
  var listHref = 'projects.html?cat=' + catKey;
  var total = items.length;
  var no = p.index + 1;

  /* ---------- 상단 ---------- */
  var side = '';
  if (catKey === 'web') {
    side = '<a class="btn-website' + (p.url ? '' : ' is-pending') + '" style="--brand:' + PF.esc(p.brand) + '" ' +
      (p.url ? 'href="' + PF.esc(p.url) + '" target="_blank" rel="noopener"' : 'href="#" data-pending="1"') + '>' +
      'View Website ' + PF.arrowSvg + '</a>';
  }
  if (catKey === 'editorial' && p.pdfs.length) {
    // PDF 열기 버튼 (새 탭). 여러 개면 작은 버튼으로 나란히
    side += '<div class="btn-pdfs' + (p.pdfs.length > 1 ? ' is-multi' : '') + '">' + p.pdfs.map(function (f) {
      return '<a class="btn-website" href="' + PF.esc(f.src) + '" target="_blank" rel="noopener">' +
        PF.esc(f.label) + ' ' + PF.arrowSvg + '</a>';
    }).join('') + '</div>';
  }
  side += '<span class="pill">Project ' + PF.pad2(no) + ' / ' + PF.pad2(total) + '</span>';

  var meta = '';
  if (catKey === 'product') {
    meta = '<div class="detail-meta">' + cat.tags.split(' · ').map(function (t) { return '<span>' + PF.esc(t) + '</span>'; }).join('') + '</div>';
  }

  var kicker = p.kicker || p.sub || '';
  var head = '<section class="container detail-head">' +
    '<div class="detail-top fade-up">' +
      '<a class="back-btn" href="' + listHref + '" id="backBtn">' +
        '<img class="back-ico" src="assets/icon/arrow-left-circle.svg" width="42" height="42" alt="">' + PF.esc(cat.label) + '</a>' +
      // 모바일에서만 보이는 프로젝트 번호 (뒤로가기 줄 오른쪽)
      '<span class="detail-no">Project ' + PF.pad2(no) + ' / ' + PF.pad2(total) + '</span>' +
    '</div>' +
    (kicker ? '<p class="detail-kicker fade-up d1">' + PF.esc(kicker) + '</p>' : '') +
    '<h1 class="detail-title fade-up d1">' + PF.esc(p.title) + '</h1>' +
    '<div class="detail-row fade-up d2"><div>' +
      (p.desc ? '<p class="detail-desc">' + PF.esc(p.desc) + '</p>' : '') + meta +
    '</div><div class="detail-side">' + side + '</div></div>' +
  '</section>';

  /* ---------- 본문 ---------- */
  var body = '';
  if (catKey === 'product') {
    body =
      (p.thumbs.length ? '<section class="pd-section reveal"><div class="pd-label"><h2>Thumbnail</h2><span class="cat-line"></span><small>' + p.thumbs.length + ' images</small></div>' +
        '<div class="pd-thumbs" id="pdThumbs">' + p.thumbs.map(function (t, i) { return '<figure>' + PF.img(t, p.title + ' 썸네일 ' + (i + 1)) + '</figure>'; }).join('') + '</div>' +
        '<div class="pd-dots" id="pdDots">' + p.thumbs.map(function (t, i) { return '<button type="button" aria-label="썸네일 ' + (i + 1) + '"></button>'; }).join('') + '</div></section>' : '') +
      '<section class="pd-section"><div class="pd-label reveal"><h2>Detail Page</h2><span class="cat-line"></span><small>' + p.images.length + ' cuts</small></div>' +
        '<div class="pd-body">' +
          '<dl class="pd-aside reveal">' +
            '<div><dt>PROJECT</dt><dd>' + PF.esc(p.title) + '</dd></div>' +
            '<div><dt>CATEGORY</dt><dd>상세페이지 디자인</dd></div>' +
            '<div><dt>NO.</dt><dd>' + PF.pad2(no) + ' / ' + PF.pad2(total) + '</dd></div>' +
          '</dl>' +
          '<div class="pd-long">' + p.images.map(function (im, i) { return PF.img(im, i ? '' : p.title + ' 상세페이지', { eager: i < 2 }); }).join('') + '</div>' +
          '<a class="pd-top" href="#top" id="toTop">↑ TOP</a>' +
        '</div></section>';
  } else if (p.images.length) {
    var gap = catKey === 'editorial';
    body = '<section class="detail-images' + (gap ? ' is-gap' : '') + '">' +
      p.images.map(function (im, i) { return PF.img(im, i ? '' : p.title, { eager: i < 1 }); }).join('') + '</section>';
  } else {
    // 상세 이미지가 아직 없는 경우 대표 이미지 표시
    body = '<section class="detail-empty">' + PF.img(p.cover, p.title, { eager: true }) + '</section>';
  }

  /* ---------- 이전 / 다음 ---------- */
  var prev = items[(p.index - 1 + total) % total];
  var next = items[(p.index + 1) % total];
  var nav = '<nav class="detail-nav" aria-label="프로젝트 이동">' +
    '<a class="dn-prev" href="' + PF.detailHref(catKey, prev.slug) + '">← PREV<strong>' + PF.esc(prev.title) + '</strong></a>' +
    '<a class="dn-list" href="' + listHref + '">목록으로</a>' +
    '<a class="dn-next" href="' + PF.detailHref(catKey, next.slug) + '">NEXT →<strong>' + PF.esc(next.title) + '</strong></a>' +
  '</nav>';

  root.innerHTML = head + body + nav;
  PF.reveal(root);

  /* ---------- 모바일 썸네일 : 자동 슬라이드 + 점 표시 ---------- */
  (function () {
    var track = document.getElementById('pdThumbs');
    var dotsEl = document.getElementById('pdDots');
    if (!track || !dotsEl) return;
    var dots = dotsEl.querySelectorAll('button');
    var mq = window.matchMedia('(max-width: 768px)');
    var timer = null, cur = 0, paused = false;
    function index() { return Math.round(track.scrollLeft / track.clientWidth); }
    function mark() {
      cur = index();
      dots.forEach(function (d, i) { d.classList.toggle('is-on', i === cur); });
    }
    function go(i) { track.scrollTo({ left: i * track.clientWidth, behavior: 'smooth' }); }
    function start() {
      stop();
      if (!mq.matches || dots.length < 2) return;
      timer = setInterval(function () { if (!paused && !document.hidden) go((cur + 1) % dots.length); }, 3000);
    }
    function stop() { if (timer) { clearInterval(timer); timer = null; } }
    track.addEventListener('scroll', mark, { passive: true });
    // 손으로 넘기는 동안은 멈췄다가 손을 떼고 잠시 뒤 다시 재생
    var resume;
    track.addEventListener('pointerdown', function () { paused = true; clearTimeout(resume); });
    track.addEventListener('touchstart', function () { paused = true; clearTimeout(resume); }, { passive: true });
    function later() { clearTimeout(resume); resume = setTimeout(function () { paused = false; }, 4000); }
    track.addEventListener('pointerup', later);
    track.addEventListener('touchend', later);
    dots.forEach(function (d, i) { d.addEventListener('click', function () { go(i); paused = true; later(); }); });

    // 마우스로 이미지를 끌어서 넘기기 (터치는 기본 스와이프로 넘어감)
    track.querySelectorAll('img').forEach(function (im) { im.draggable = false; });
    var drag = null;
    track.addEventListener('pointerdown', function (e) {
      if (e.pointerType !== 'mouse' || !mq.matches || e.button !== 0) return;
      drag = { x: e.clientX, left: track.scrollLeft, from: index() };
      track.classList.add('is-dragging');
      e.preventDefault();
    });
    window.addEventListener('pointermove', function (e) {
      if (!drag) return;
      track.scrollLeft = drag.left - (e.clientX - drag.x);
    });
    window.addEventListener('pointerup', function (e) {
      if (!drag) return;
      var dx = e.clientX - drag.x, to = drag.from;
      // 조금만 끌어도(40px) 끈 방향으로 한 장 넘김
      if (dx < -40) to = Math.min(drag.from + 1, dots.length - 1);
      else if (dx > 40) to = Math.max(drag.from - 1, 0);
      drag = null;
      track.classList.remove('is-dragging');
      go(to);
      later();
    });
    (mq.addEventListener ? mq.addEventListener('change', start) : mq.addListener(start));
    mark(); start();
  })();

  /* 뒤로가기 : 사이트 안에서 들어왔으면 history.back (스크롤/필터 위치 유지) */
  document.getElementById('backBtn').addEventListener('click', function (e) {
    var ref = document.referrer;
    if (ref && ref.indexOf(location.origin) === 0 && /projects\.html/.test(ref) && history.length > 1) {
      e.preventDefault();
      history.back();
    }
  });

  var pending = root.querySelector('[data-pending]');
  if (pending) pending.addEventListener('click', function (e) {
    e.preventDefault();
    PF.toast('웹사이트 링크는 준비 중입니다.');
  });

  var top = document.getElementById('toTop');
  if (top) top.addEventListener('click', function (e) { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); });
})();
