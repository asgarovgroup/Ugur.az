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

  // keep the listing position when coming back from an ad
  var path = location.pathname, isHome = /(\/|index\.html)$/.test(path), isAd = /elan\.html$/.test(path);
  if (isHome) {
    try { history.scrollRestoration = 'manual'; } catch (e) {}
    var saveY = function () { try { sessionStorage.setItem('ug_y', String(window.scrollY || 0)); } catch (e) {} };
    var yRaf = 0;
    window.addEventListener('scroll', function () { if (yRaf) return; yRaf = requestAnimationFrame(function () { yRaf = 0; saveY(); }); }, { passive: true });
    window.addEventListener('pagehide', saveY);
    var nav = (performance.getEntriesByType && performance.getEntriesByType('navigation')[0]) || {};
    var want = false, y = 0;
    try { want = sessionStorage.getItem('ug_restore') === '1' || nav.type === 'back_forward'; sessionStorage.removeItem('ug_restore'); y = +sessionStorage.getItem('ug_y') || 0; } catch (e) {}
    if (want && y > 0) {
      var tries = 0;
      var go = function () {
        tries++;
        var max = document.documentElement.scrollHeight - window.innerHeight;
        try { window.scrollTo({ top: Math.min(y, Math.max(0, max)), behavior: 'instant' }); } catch (e) { window.scrollTo(0, Math.min(y, Math.max(0, max))); }
        if (max < y && tries < 40) setTimeout(go, 50);
      };
      go(); requestAnimationFrame(go);
    }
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
      if (!isBack) return;
      var ref = document.referrer || '';
      if (ref.indexOf(location.origin) === 0 && /(\/|index\.html)(\?.*)?$/.test(ref.split('#')[0]) && history.length > 1) {
        e.preventDefault(); e.stopImmediatePropagation(); history.back();
      }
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
