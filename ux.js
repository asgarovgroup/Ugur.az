/* UĞURGROUP.AZ — splash, page transitions, scroll reveal */
(function () {
  var EASE = 'cubic-bezier(.16,1,.3,1)';
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // splash (markup is in the page; shown once per visit)
  var sp = document.getElementById('ug-splash');
  if (sp) {
    var seen = false;
    try { seen = !!sessionStorage.getItem('ug_splash'); sessionStorage.setItem('ug_splash', '1'); } catch (e) {}
    if (seen || reduce) { sp.parentNode.removeChild(sp); }
    else {
      setTimeout(function () { sp.classList.add('out'); }, 1550);
      setTimeout(function () { if (sp.parentNode) sp.parentNode.removeChild(sp); }, 2150);
    }
  }

  // one shared DOM observer, at most once per frame
  var __ugScans = [scanImgLater], __ugRaf = 0;
  function scanImgLater() { if (typeof scanImg === 'function') scanImg(); }
  new MutationObserver(function () {
    if (__ugRaf) return;
    __ugRaf = requestAnimationFrame(function () { __ugRaf = 0; for (var i = 0; i < __ugScans.length; i++) __ugScans[i](); });
  }).observe(document.body, { childList: true, subtree: true });

  // slide direction for page transitions (like an app): forward = in from the right, back = out to the right
  window.addEventListener('click', function (e) {
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a || a.target === '_blank') return;
    var href = a.getAttribute('href') || '';
    if (/^(#|mailto:|tel:|https?:)/i.test(href)) return;
    var here = (location.pathname.split('/').pop() || 'index.html');
    var to = (href.split(/[?#]/)[0].split('/').pop() || 'index.html');
    if (!/\.html$/.test(to)) return;
    var dir = to === 'index.html' && here !== 'index.html' ? 'back' : (/qayıt/i.test(a.getAttribute('aria-label') || '') ? 'back' : (to !== here || to === 'elan.html' ? 'fwd' : ''));
    try { if (dir) sessionStorage.setItem('ug_dir', dir); } catch (x) {}
  }, true);


  // Haqqımızda: come back to the same place after a sheet opened from here is closed
  if (/haqqimizda\.html$/.test(location.pathname)) {
    var hy = null;
    try { hy = sessionStorage.getItem('ug_hy'); sessionStorage.removeItem('ug_hy'); } catch (e) {}
    var hyGo = function (y) {
      if (!(y > 0)) return;
      try { history.scrollRestoration = 'manual'; } catch (e) {}
      var n = 0, stop = false;
      window.addEventListener('touchstart', function () { stop = true; }, { passive: true, once: true });
      var go = function () { if (stop) return; n++; try { window.scrollTo({ top: y, left: 0, behavior: 'instant' }); } catch (e) { window.scrollTo(0, y); } if (n < 12) setTimeout(go, 80); };
      go();
    };
    if (hy) hyGo(+hy);
    window.addEventListener('pageshow', function (ev) { if (!ev.persisted) return; var v = null; try { v = sessionStorage.getItem('ug_hy'); sessionStorage.removeItem('ug_hy'); } catch (e) {} if (v) hyGo(+v); });
  }

  // keep the listing position when coming back from an ad
  var path = location.pathname, isHome = /(\/|index\.html)$/.test(path), isAd = /elan\.html$/.test(path);
  if (isHome) {
    var leftY = -1, curY = 0, touched = false;
    var saveY = function (v) { try { sessionStorage.setItem('ug_y', String(v)); } catch (e) {} };
    var yRaf = 0;
    window.addEventListener('scroll', function () { if (yRaf) return; yRaf = requestAnimationFrame(function () { yRaf = 0; curY = window.scrollY || 0; if (leftY < 0) saveY(curY); }); }, { passive: true });
    var markLeave = function () { if (leftY < 0) { leftY = window.scrollY || curY || 0; saveY(leftY); } };
    window.addEventListener('pagehide', markLeave);
    document.addEventListener('click', function (e) { var a = e.target.closest && e.target.closest('a[href*="elan.html"]'); if (a) markLeave(); }, true);
    window.addEventListener('touchstart', function () { touched = true; }, { passive: true });
    var jump = function (y) { try { window.scrollTo({ top: y, left: 0, behavior: 'instant' }); } catch (e) { window.scrollTo(0, y); } };
    var restore = function (y) {
      if (!(y > 0)) return;
      touched = false;
      var tries = 0;
      var go = function () {
        if (touched) return;
        tries++;
        var max = document.documentElement.scrollHeight - window.innerHeight;
        var t = Math.min(y, Math.max(0, max));
        if (Math.abs((window.scrollY || 0) - t) > 2) jump(t);
        if (tries < 40 && (max < y || tries < 4)) setTimeout(go, 60);
      };
      go(); requestAnimationFrame(go);
      setTimeout(go, 350); setTimeout(go, 800);
    };
    var nav = (performance.getEntriesByType && performance.getEntriesByType('navigation')[0]) || {};
    var want = false, y0 = 0;
    try { want = sessionStorage.getItem('ug_restore') === '1' || nav.type === 'back_forward'; sessionStorage.removeItem('ug_restore'); y0 = +sessionStorage.getItem('ug_y') || 0; } catch (e) {}
    window.__ugRestore = want;
    if (want) restore(y0);
    // page came back from the browser's memory (iOS back): put the list back where it was
    window.addEventListener('pageshow', function (ev) {
      if (!ev.persisted) return;
      var y = leftY >= 0 ? leftY : (+sessionStorage.getItem('ug_y') || 0);
      try { sessionStorage.removeItem('ug_restore'); } catch (e) {}
      leftY = -1;
      restore(y);
    });
  }
  if (isAd) {
    document.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('a[href]');
      if (!a) return;
      var href = a.getAttribute('href') || '';
      if (!/^(index\.html|\.\/?)?(\?.*)?$/.test(href) && href !== 'index.html') return;
      var label = a.getAttribute('aria-label') || '';
      var isTab = a.closest('nav[aria-label="Alt menyu"]') && a === a.parentNode.querySelector('a');
      var isBack = /qayıt/i.test(label) || a.closest('nav[aria-label="Yol"]');
      if (!isBack && !isTab) return;
      try { sessionStorage.setItem('ug_restore', '1'); } catch (x) {}
      // normal navigation (not history.back): iPhone then plays the slide-out animation reliably
    }, true);
  }

  // page leave fade
  var nativeVT = !!window.CSSViewTransitionRule;
  document.addEventListener('click', function (e) {
    if (nativeVT) return;
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a || a.target === '_blank') return;
    var href = a.getAttribute('href');
    if (!href || href.charAt(0) === '#' || /^(mailto:|tel:|https?:)/i.test(href) || !/\.html(\?|#|$)/.test(href)) return;
    e.preventDefault();
    document.body.style.transition = 'opacity .18s ease';
    document.body.style.opacity = '0';
    setTimeout(function () { window.location.href = a.href; }, 170);
  });
  window.addEventListener('pageshow', function () { document.body.style.opacity = ''; });

  // images: soft fade-in when they load
  var fadeImg = function (img) {
    if (img.__f) return; img.__f = 1;
    if (img.complete && img.naturalWidth) return;
    img.style.opacity = '0';
    img.addEventListener('load', function () { img.style.opacity = ''; }, { once: true });
    img.addEventListener('error', function () { img.style.opacity = ''; }, { once: true });
  };
  var scanImg = function () { var a = document.images; for (var i = 0; i < a.length; i++) fadeImg(a[i]); };
  scanImg();

  // scroll reveal for cards (Web Animations API: does not touch attributes)
  if (reduce || !('IntersectionObserver' in window) || !Element.prototype.animate) return;
  var done = new WeakSet(), start = Date.now();
  var io = new IntersectionObserver(function (list) {
    list.forEach(function (en) {
      if (!en.isIntersecting || done.has(en.target)) return;
      done.add(en.target); io.unobserve(en.target);
      if (Date.now() - start < 700) return; // first screen already animates via CSS
      en.target.animate([{ opacity: 0, transform: 'translateY(6px)' }, { opacity: 1, transform: 'none' }], { duration: 450, easing: EASE });
    });
  }, { threshold: 0.01 });
  var scan = function () {
    var els = document.querySelectorAll('article, .el-grid > *, section > h2, main > section');
    for (var i = 0; i < els.length; i++) if (!done.has(els[i])) io.observe(els[i]);
  };
  scan();
  __ugScans.push(scan);
})();
