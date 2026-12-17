/* Projects 목록 : 필터 + 가로 슬라이더(드래그/버튼) + hover 정보 */
(function () {
  'use strict';
  var PF = window.PF;
  var cats = window.CATEGORIES;
  var filtersEl = document.getElementById('filters');
  var sectionsEl = document.getElementById('sections');

  /* ---------- 렌더링 ---------- */
  function cardHtml(p) {
    var title = p.cardTitle || p.title;
    var sub = p.cat === 'product' ? 'Product Detail Page'
      : p.cat === 'package' ? 'Package Design'
      : (p.sub || '');
    var desc = p.summary || p.desc || '';
    return '<a class="card' + (p.light ? ' is-light' : '') + '" href="' + PF.detailHref(p.cat, p.slug) + '">' +
      PF.img(p.cover, title, { cls: 'card-img' }) +
      '<div class="card-info">' +
        '<h3 class="card-title">' + PF.esc(title) + '</h3>' +
        (sub ? '<p class="card-sub">' + PF.esc(sub) + '</p>' : '') +
        (desc ? '<p class="card-desc">' + PF.esc(desc) + '</p>' : '') +
        '<span class="card-more">VIEW PROJECT ' + PF.arrowSvg + '</span>' +
      '</div></a>';
  }

  filtersEl.innerHTML = '<button type="button" class="filter-btn" role="tab" data-filter="all">ALL</button>' +
    cats.map(function (c) {
      return '<button type="button" class="filter-btn" role="tab" data-filter="' + c.key + '">' + PF.esc(c.filter) + '</button>';
    }).join('');

  sectionsEl.innerHTML = cats.map(function (c) {
    var items = PF.list(c.key);
    return '<section class="cat-section reveal" data-cat="' + c.key + '" aria-label="' + PF.esc(c.label) + '">' +
      '<div class="cat-head"><span class="cat-num">' + c.num + '</span>' +
        '<h2 class="cat-title">' + PF.esc(c.label) + '</h2><span class="cat-line"></span>' +
        '<span class="cat-count">' + items.length + ' Projects</span></div>' +
      '<p class="cat-tags">' + PF.esc(c.tags) + '</p>' +
      '<div class="slider">' +
        '<button type="button" class="slider-btn prev" aria-label="이전"><img src="assets/icon/chevron-left.svg" width="57" height="59" alt=""></button>' +
        '<div class="slider-track">' + items.map(cardHtml).join('') + '</div>' +
        '<button type="button" class="slider-btn next" aria-label="다음"><img src="assets/icon/chevron-right.svg" width="57" height="59" alt=""></button>' +
      '</div></section>';
  }).join('');

  /* ---------- 필터 ---------- */
  var validKeys = ['all'].concat(cats.map(function (c) { return c.key; }));
  function applyFilter(key, push) {
    if (validKeys.indexOf(key) < 0) key = 'all';
    filtersEl.querySelectorAll('.filter-btn').forEach(function (b) {
      var on = b.dataset.filter === key;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-selected', on);
    });
    sectionsEl.classList.toggle('is-filtered', key !== 'all');
    sectionsEl.querySelectorAll('.cat-section').forEach(function (s) {
      s.hidden = key !== 'all' && s.dataset.cat !== key;
      if (!s.hidden) s.classList.add('is-in');
    });
    if (push) {
      var url = key === 'all' ? 'projects.html' : 'projects.html?cat=' + key;
      history.replaceState(null, '', url);
    }
    sectionsEl.querySelectorAll('.slider').forEach(updateButtons);
  }
  var filterDragged = false;
  filtersEl.addEventListener('click', function (e) {
    if (filterDragged) { e.preventDefault(); return; }
    var b = e.target.closest('.filter-btn');
    if (!b) return;
    applyFilter(b.dataset.filter, true);
    // 누른 버튼이 화면 안으로 오도록 부드럽게 이동 (모바일 슬라이드)
    if (filtersEl.scrollWidth > filtersEl.clientWidth) {
      var left = b.offsetLeft - (filtersEl.clientWidth - b.offsetWidth) / 2;
      filtersEl.scrollTo({ left: left, behavior: 'smooth' });
    }
  });

  /* 필터 버튼 줄 : 마우스로도 끌어서 넘기기 + 끝에 닿으면 흐림 힌트 제거 */
  function updateFilterEnd() {
    filtersEl.classList.toggle('is-end', filtersEl.scrollLeft + filtersEl.clientWidth >= filtersEl.scrollWidth - 4);
  }
  filtersEl.addEventListener('scroll', updateFilterEnd, { passive: true });
  window.addEventListener('resize', updateFilterEnd);
  updateFilterEnd();
  (function () {
    var down = false, sx = 0, sl = 0;
    filtersEl.addEventListener('pointerdown', function (e) {
      if (e.pointerType !== 'mouse' || filtersEl.scrollWidth <= filtersEl.clientWidth) return;
      down = true; filterDragged = false; sx = e.clientX; sl = filtersEl.scrollLeft;
    });
    window.addEventListener('pointermove', function (e) {
      if (!down) return;
      var dx = e.clientX - sx;
      if (!filterDragged && Math.abs(dx) > 5) { filterDragged = true; filtersEl.classList.add('is-dragging'); }
      if (filterDragged) filtersEl.scrollLeft = sl - dx;
    });
    window.addEventListener('pointerup', function () {
      if (!down) return;
      down = false;
      filtersEl.classList.remove('is-dragging');
      setTimeout(function () { filterDragged = false; }, 0);
    });
  })();

  /* ---------- 슬라이더 ---------- */
  function step(track) {
    var card = track.querySelector('.card');
    return card ? card.getBoundingClientRect().width + 28 : track.clientWidth * 0.8;
  }
  function updateButtons(slider) {
    var t = slider.querySelector('.slider-track');
    var max = t.scrollWidth - t.clientWidth - 2;
    slider.querySelector('.prev').disabled = t.scrollLeft <= 2;
    slider.querySelector('.next').disabled = t.scrollLeft >= max;
  }

  var cursor = document.getElementById('dragCursor');
  var fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  var cx = -200, cy = -200, tx = -200, ty = -200, cScale = 0, cTarget = 0;

  sectionsEl.querySelectorAll('.slider').forEach(function (slider) {
    var track = slider.querySelector('.slider-track');
    slider.querySelector('.prev').addEventListener('click', function () { track.scrollBy({ left: -step(track), behavior: 'smooth' }); });
    slider.querySelector('.next').addEventListener('click', function () { track.scrollBy({ left: step(track), behavior: 'smooth' }); });
    track.addEventListener('scroll', function () { updateButtons(slider); }, { passive: true });

    // 마우스 드래그로 넘기기
    var down = false, moved = false, startX = 0, startLeft = 0, lastX = 0, vel = 0, raf;
    track.addEventListener('pointerdown', function (e) {
      if (e.pointerType !== 'mouse' || e.button !== 0) return;
      down = true; moved = false; startX = lastX = e.clientX; startLeft = track.scrollLeft; vel = 0;
      cancelAnimationFrame(raf);
      cursor.classList.add('is-pressing');
    });
    window.addEventListener('pointermove', function (e) {
      if (!down) return;
      var dx = e.clientX - startX;
      if (!moved && Math.abs(dx) > 6) { moved = true; track.classList.add('is-dragging'); }
      if (moved) {
        track.scrollLeft = startLeft - dx;
        vel = e.clientX - lastX; lastX = e.clientX;
      }
    });
    window.addEventListener('pointerup', function () {
      if (!down) return;
      down = false;
      cursor.classList.remove('is-pressing');
      if (!moved) return;
      // 관성 후 스냅
      (function glide() {
        vel *= 0.92;
        track.scrollLeft -= vel;
        if (Math.abs(vel) > 0.5) raf = requestAnimationFrame(glide);
        else track.classList.remove('is-dragging');
      })();
    });
    // 드래그 후 클릭으로 상세 이동되는 것 방지
    track.addEventListener('click', function (e) {
      if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; }
    }, true);
    track.addEventListener('dragstart', function (e) { e.preventDefault(); });

    // 커스텀 커서
    if (fine) {
      track.classList.add('has-cursor');
      track.addEventListener('pointerenter', function () { cTarget = 1; });
      track.addEventListener('pointerleave', function () { cTarget = 0; });
      track.addEventListener('pointerover', function (e) { cursor.classList.toggle('on-card', !!e.target.closest('.card')); });
    }
  });

  if (fine) {
    window.addEventListener('pointermove', function (e) { tx = e.clientX; ty = e.clientY; }, { passive: true });
    (function loop() {
      cx += (tx - cx) * 0.22; cy += (ty - cy) * 0.22;
      cScale += (cTarget - cScale) * 0.2;
      cursor.style.transform = 'translate3d(' + cx + 'px,' + cy + 'px,0) scale(' + cScale.toFixed(3) + ')';
      requestAnimationFrame(loop);
    })();
  }

  window.addEventListener('resize', function () { sectionsEl.querySelectorAll('.slider').forEach(updateButtons); });

  var initial = new URLSearchParams(location.search).get('cat') || 'all';
  applyFilter(initial, false);
  PF.reveal(sectionsEl);
})();
