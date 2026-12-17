/* 메인 화면 : 마우스가 지나가면 그 방향으로 살짝 밀렸다가 부드럽게 제자리로 (튕김 없는 이징 방식) */
(function () {
  'use strict';
  var stage = document.getElementById('stage');
  if (!stage) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  var items = Array.prototype.map.call(stage.querySelectorAll('.is-wiggle'), function (el) {
    return {
      el: el,
      depth: parseFloat(el.dataset.depth) || 15,
      mass: parseFloat(el.dataset.mass) || 1,
      tx: 0, ty: 0, tr: 0,   // 목표 위치 (마우스가 밀어낸 만큼)
      x: 0, y: 0, r: 0,      // 실제 위치 (목표를 천천히 따라감)
      px: 0, py: 0           // 패럴랙스
    };
  });

  var MAX = 7, MAX_R = 1.2;   // 최대 이동(px), 최대 회전(deg)
  var PUSH = 0.09;            // 마우스 움직임 → 밀림 비율
  var FOLLOW = 0.07;          // 따라가는 속도 (작을수록 부드럽고 느림)
  var RETURN = 0.035;         // 제자리로 돌아오는 속도
  var pointer = { x: 0, y: 0, nx: 0, ny: 0, has: false };

  function clamp(v, m) { return Math.max(-m, Math.min(m, v)); }

  function hit(it, x, y) {
    var b = it.el.getBoundingClientRect();
    var m = 14;
    return x > b.left - m && x < b.right + m && y > b.top - m && y < b.bottom + m ? b : null;
  }

  function push(x, y, dx, dy) {
    items.forEach(function (it) {
      var b = hit(it, x, y);
      if (!b) return;
      var k = PUSH / it.mass;
      it.tx = clamp(it.tx + dx * k, MAX);
      it.ty = clamp(it.ty + dy * k, MAX);
      var cx = b.left + b.width / 2, cy = b.top + b.height / 2;
      var torque = ((x - cx) * dy - (y - cy) * dx) / Math.max(b.width, b.height);
      it.tr = clamp(it.tr + torque * 0.05 / it.mass, MAX_R);
    });
  }

  window.addEventListener('pointermove', function (e) {
    if (pointer.has) {
      var dx = clamp(e.clientX - pointer.x, 40);
      var dy = clamp(e.clientY - pointer.y, 40);
      push(e.clientX, e.clientY, dx, dy);
    }
    pointer.x = e.clientX; pointer.y = e.clientY; pointer.has = true;
    pointer.nx = e.clientX / window.innerWidth - 0.5;
    pointer.ny = e.clientY / window.innerHeight - 0.5;
  }, { passive: true });

  // 터치 : 탭한 위치의 이미지를 살짝 건드리기
  window.addEventListener('pointerdown', function (e) {
    if (e.pointerType === 'mouse') return;
    pointer.x = e.clientX; pointer.y = e.clientY; pointer.has = true;
    push(e.clientX, e.clientY, (Math.random() - 0.5) * 30, -20);
  }, { passive: true });

  document.addEventListener('pointerleave', function () { pointer.has = false; pointer.nx = 0; pointer.ny = 0; });

  // 프레임 속도와 상관없이 같은 느낌이 나도록 시간 보정
  function ease(rate, f) { return 1 - Math.pow(1 - rate, f); }

  var last = performance.now();
  function tick(now) {
    var f = Math.min((now - last) / 16.667, 4);
    last = now;
    var follow = ease(FOLLOW, f), back = ease(RETURN, f), par = ease(0.05, f);
    items.forEach(function (it) {
      // 목표는 천천히 0으로, 실제 위치는 목표를 부드럽게 따라감 → 튕김 없음
      it.tx -= it.tx * back; it.ty -= it.ty * back; it.tr -= it.tr * back;
      it.x += (it.tx - it.x) * follow;
      it.y += (it.ty - it.y) * follow;
      it.r += (it.tr - it.r) * follow;
      it.px += (-pointer.nx * it.depth * 0.3 - it.px) * par;
      it.py += (-pointer.ny * it.depth * 0.3 - it.py) * par;
      it.el.style.transform = 'translate3d(' + (it.x + it.px).toFixed(3) + 'px,' + (it.y + it.py).toFixed(3) + 'px,0) rotate(' + it.r.toFixed(3) + 'deg)';
    });
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
})();
