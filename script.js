(function () {
  var topbar = document.querySelector('.topbar');

  function setStuck() {
    if (!topbar) return;
    topbar.classList.toggle('is-stuck', window.scrollY > 40);
  }

  /* keep the hero frame clear of the fixed top bar */
  function syncTopbarHeight() {
    if (!topbar) return;
    var stuck = topbar.classList.contains('is-stuck');
    if (stuck) topbar.classList.remove('is-stuck');
    var height = topbar.offsetHeight;
    if (stuck) topbar.classList.add('is-stuck');
    document.documentElement.style.setProperty('--topbar-h', height + 'px');
  }

  setStuck();
  syncTopbarHeight();
  window.addEventListener('scroll', setStuck, { passive: true });
  window.addEventListener('resize', syncTopbarHeight);

  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var items = document.querySelectorAll('[data-reveal]');

  if ('IntersectionObserver' in window && !reduced) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('in');
        io.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0.08 });

    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('in'); });
  }

  /* hero reel: autoplay muted, user pause, pause while offscreen */
  var reel = document.getElementById('reel');
  var toggle = document.querySelector('[data-reel-toggle]');

  if (reel && toggle) {
    var label = toggle.querySelector('[data-reel-toggle-text]');
    var userPaused = reduced;

    function play() {
      var attempt = reel.play();
      if (attempt && typeof attempt.catch === 'function') attempt.catch(function () {});
    }

    function sync() {
      var paused = reel.paused;
      if (label) label.textContent = paused ? 'Play' : 'Pause';
      toggle.setAttribute('aria-pressed', paused ? 'false' : 'true');
    }

    if (reduced) reel.pause();
    sync();

    toggle.addEventListener('click', function () {
      if (reel.paused) {
        userPaused = false;
        play();
      } else {
        userPaused = true;
        reel.pause();
      }
    });

    reel.addEventListener('play', sync);
    reel.addEventListener('pause', sync);

    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) reel.pause();
          else if (!userPaused) play();
        });
      }, { threshold: 0.12 }).observe(reel);
    }
  }

  var year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());
})();
