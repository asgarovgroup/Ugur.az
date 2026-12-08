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

  // hero video: force muted autoplay (iOS)
  var heroPlay = function () {
    var all = document.querySelectorAll('video[data-hero]'); var v = all[0];
    if (!v || v.__ok) return; v.__ok = 1;
    for (var i = 0; i < all.length; i++) { all[i].muted = true; all[i].defaultMuted = true; all[i].playsInline = true; all[i].setAttribute('playsinline', ''); }
    var p = v.play(); if (p && p.catch) p.catch(function () {});
  };
  heroPlay(); new MutationObserver(heroPlay).observe(document.body, { childList: true, subtree: true });
  document.addEventListener('touchstart', function () { var a = document.querySelectorAll('video[data-hero]'); var v = a[0]; if (v && v.paused && (!a[1] || a[1].paused)) { var p = v.play(); if (p && p.catch) p.catch(function () {}); } }, { passive: true, once: true });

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
  scanImg(); new MutationObserver(scanImg).observe(document.body, { childList: true, subtree: true });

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
  new MutationObserver(scan).observe(document.body, { childList: true, subtree: true });
})();
