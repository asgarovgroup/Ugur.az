/* UĞURGROUP.AZ — page zoom off, pinch-zoom only on photos ([data-zoom]) */
(function () {
  var stop = function (e) { e.preventDefault(); };
  // iOS Safari pinch gestures
  document.addEventListener('gesturestart', stop, { passive: false });
  document.addEventListener('gesturechange', stop, { passive: false });
  document.addEventListener('gestureend', stop, { passive: false });
  // block double-tap zoom on the page
  var lastTap = 0;
  document.addEventListener('touchend', function (e) {
    var now = Date.now();
    if (now - lastTap < 300 && !(e.target.closest && e.target.closest('input,textarea,select'))) e.preventDefault();
    lastTap = now;
  }, { passive: false });

  // photo zoom
  var el = null, scale = 1, x = 0, y = 0, startDist = 0, startScale = 1, startX = 0, startY = 0, px = 0, py = 0, tapT = 0;
  var dist = function (t) { var dx = t[0].clientX - t[1].clientX, dy = t[0].clientY - t[1].clientY; return Math.sqrt(dx * dx + dy * dy); };
  var apply = function (anim) {
    if (!el) return;
    el.style.transition = anim ? 'transform .22s cubic-bezier(.2,.8,.2,1), background-color .2s ease' : 'background-color .2s ease';
    el.style.transform = scale === 1 ? '' : 'translate(' + x + 'px,' + y + 'px) scale(' + scale + ')';
  };
  var clamp = function () {
    if (!el) return;
    var r = el.parentNode.getBoundingClientRect();
    var mx = (r.width * (scale - 1)) / 2, my = (r.height * (scale - 1)) / 2;
    x = Math.max(-mx, Math.min(mx, x)); y = Math.max(-my, Math.min(my, y));
  };
  var reset = function () { scale = 1; x = 0; y = 0; apply(true); };

  document.addEventListener('touchstart', function (e) {
    var z = e.target.closest && e.target.closest('[data-zoom]');
    if (!z) { if (e.touches.length > 1) e.preventDefault(); return; }
    if (z !== el) { el = z; scale = 1; x = 0; y = 0; }
    if (e.touches.length === 2) {
      startDist = dist(e.touches); startScale = scale; e.preventDefault();
    } else if (e.touches.length === 1) {
      startX = x; startY = y; px = e.touches[0].clientX; py = e.touches[0].clientY;
      var now = Date.now();
      if (now - tapT < 300) { if (scale > 1) reset(); else { scale = 2.2; x = 0; y = 0; apply(true); } e.preventDefault(); }
      tapT = now;
    }
  }, { passive: false });

  document.addEventListener('touchmove', function (e) {
    var z = e.target.closest && e.target.closest('[data-zoom]');
    if (!z || z !== el) { if (e.touches.length > 1) e.preventDefault(); return; }
    e.preventDefault();
    if (e.touches.length === 2 && startDist) {
      scale = Math.max(1, Math.min(4, startScale * dist(e.touches) / startDist)); clamp(); apply(false);
    } else if (e.touches.length === 1 && scale > 1) {
      x = startX + e.touches[0].clientX - px; y = startY + e.touches[0].clientY - py; clamp(); apply(false);
    }
  }, { passive: false });

  document.addEventListener('touchend', function (e) {
    if (!el) return;
    if (e.touches.length < 2) startDist = 0;
    if (e.touches.length === 1) { startX = x; startY = y; px = e.touches[0].clientX; py = e.touches[0].clientY; }
    if (scale < 1.05 && scale !== 1) reset();
  });

  // new photo or closed gallery -> reset zoom
  new MutationObserver(function () {
    if (el && (!document.contains(el) || (scale === 1 && el.style.transform))) { el = null; scale = 1; x = 0; y = 0; }
  }).observe(document.documentElement, { childList: true, subtree: true });
  document.addEventListener('click', function (e) {
    if (el && e.target.closest && e.target.closest('button') && !e.target.closest('[data-zoom]')) { scale = 1; x = 0; y = 0; if (el) el.style.transform = ''; }
  }, true);
})();
