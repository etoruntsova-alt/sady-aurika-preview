/* Local-only, no tracking, no network or visitor data storage. */
(function () {
  'use strict';
  var hero = document.getElementById('экран-1');
  if (!hero) return;
  var frame = hero.querySelector('.первый-экран__картинка');
  var primary = hero.querySelector('.первый-экран__действие .кнопка--главная');
  var pending = false;

  function fitHero() {
    pending = false;
    if (!frame || !primary) return;
    if (window.innerWidth >= 900) {
      hero.style.removeProperty('--высота-арки-по-окну');
      return;
    }
    var viewport = Math.min(window.innerHeight,
      window.visualViewport ? window.visualViewport.height : window.innerHeight);
    var preferred = Math.max(144, Math.min(420, Math.round(viewport * 0.46)));
    hero.style.setProperty('--высота-арки-по-окну', preferred + 'px');
    var bottom = primary.getBoundingClientRect().bottom;
    var target = viewport - 20;
    if (bottom > target) {
      var fitted = Math.max(144, preferred - Math.ceil(bottom - target));
      hero.style.setProperty('--высота-арки-по-окну', fitted + 'px');
    }
  }
  function scheduleFit() {
    if (!pending) { pending = true; requestAnimationFrame(fitHero); }
  }
  window.addEventListener('load', scheduleFit);
  window.addEventListener('resize', scheduleFit);
  if (window.visualViewport) window.visualViewport.addEventListener('resize', scheduleFit);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(scheduleFit);
  scheduleFit();

  var video = frame && frame.querySelector('video');
  if (!video) return;
  var controls = document.createElement('div');
  controls.className = 'управление-аркой';
  controls.setAttribute('role', 'group');
  controls.setAttribute('aria-label', 'Управление видео');
  var sound = frame.querySelector('.звук-арки');
  if (sound) controls.appendChild(sound);
  var pause = document.createElement('button');
  pause.type = 'button';
  pause.className = 'пауза-арки';
  pause.innerHTML = '<svg class="значок-пауза" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4h4v16H6zm8 0h4v16h-4z"/></svg>' +
    '<svg class="значок-плей" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3v18l15-9z"/></svg>';
  controls.appendChild(pause);
  frame.appendChild(controls);
  function sync() {
    pause.setAttribute('aria-pressed', video.paused ? 'true' : 'false');
    pause.setAttribute('aria-label', video.paused ? 'Продолжить видео' : 'Приостановить видео');
  }
  pause.addEventListener('click', function () {
    if (!video.paused) { video.pause(); sync(); return; }
    var playing = video.play();
    if (playing && playing.catch) playing.catch(sync);
  });
  video.addEventListener('play', sync);
  video.addEventListener('pause', sync);
  video.addEventListener('ended', sync);
  sync();
})();
