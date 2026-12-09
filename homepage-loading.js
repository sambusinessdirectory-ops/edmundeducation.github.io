(() => {
  const loader = document.querySelector('[data-homepage-loader]');
  const scene = loader?.querySelector('[data-homepage-loading-scene]');
  if (!loader || !scene) return;

  const minimumPlaybackMs = 1500;
  const variant = document.documentElement.dataset.homepageLoadingVariant;
  const animationUrls = {
    eddy: 'homepage-eddy-loading-animated.svg',
    phoebe: 'homepage-phoebe-loading-animated.svg?v=20261102-phoebe6',
    noir: 'homepage-noir-loading-animated.svg?v=20261102-noir1',
    celeste: 'homepage-celeste-loading-animated.svg?v=20261102-celeste2',
    elsie: 'homepage-elsie-loading-animated.svg?v=20261102-elsie1'
  };
  const animationUrl = animationUrls[variant] || animationUrls.eddy;
  // Loading effects must never wait in the shared queue after the loader ends.
  const elsieSound = variant === 'elsie' ? new Audio('/ui-sounds/elsie-loading.mp3') : null;
  if (elsieSound) { elsieSound.preload = 'auto'; elsieSound.playsInline = true; }
  let loaderVisible = false;
  let soundStarted = false;
  let soundPending = false;
  function playElsieSound() {
    if (!elsieSound || !loaderVisible || soundStarted || soundPending) return;
    try { if (localStorage.getItem('edmund-answer-sounds-v1') === 'off') return; } catch {}
    soundPending = true;
    const attempt = elsieSound.play();
    Promise.resolve(attempt).then(() => {
      soundPending = false;
      soundStarted = true;
      if (!loaderVisible) elsieSound.pause();
    }).catch(() => { soundPending = false; });
  }
  // Autoplay may be blocked; retry only while the animation is still visible.
  const gestureEvents = ['pointerdown', 'touchend', 'keydown'];
  if (elsieSound) gestureEvents.forEach(type => document.addEventListener(type, playElsieSound, { capture: true, passive: true }));
  let pageReady = document.readyState !== 'loading';
  let animationReady = false;
  let playbackStart = 0;
  let hideTimer;

  function hide() {
    loaderVisible = false;
    gestureEvents.forEach(type => document.removeEventListener(type, playElsieSound, true));
    elsieSound?.pause();
    loader.classList.add('is-hidden');
    loader.setAttribute('aria-busy', 'false');
    window.setTimeout(() => {
      loader.remove();
      document.body.classList.remove('is-homepage-loading');
    }, 200);
  }

  function scheduleHide() {
    if (!pageReady || !animationReady) return;
    window.clearTimeout(hideTimer);
    const remaining = Math.max(0, playbackStart + minimumPlaybackMs - performance.now());
    hideTimer = window.setTimeout(hide, remaining);
  }

  function startPlayback() {
    loader.classList.add('has-animation');
    window.requestAnimationFrame(() => window.requestAnimationFrame(() => {
      animationReady = true;
      playbackStart = performance.now();
      loaderVisible = true;
      playElsieSound();
      scheduleHide();
    }));
  }

  function usePlainFallback() {
    animationReady = true;
    playbackStart = performance.now();
    scheduleHide();
  }

  fetch(animationUrl, { cache: 'force-cache' })
    .then(response => {
      if (!response.ok) throw new Error('Animated loader unavailable');
      return response.text();
    })
    .then(source => {
      const parsed = new DOMParser().parseFromString(source, 'image/svg+xml');
      if (parsed.querySelector('parsererror') || parsed.documentElement.localName !== 'svg') {
        throw new Error('Animated loader invalid');
      }
      scene.replaceChildren(document.importNode(parsed.documentElement, true));
      startPlayback();
    })
    .catch(usePlainFallback);

  if (!pageReady) {
    document.addEventListener('DOMContentLoaded', () => {
      pageReady = true;
      scheduleHide();
    }, { once: true });
  }
})();
