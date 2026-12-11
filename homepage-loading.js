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
  const elsieSound = variant === 'elsie' ? new Audio('/ui-sounds/elsie-loading.mp3') : null;
  if (elsieSound) { elsieSound.preload = 'auto'; elsieSound.playsInline = true; }
  let pageReady = document.readyState !== 'loading';
  let animationReady = false;
  let playbackStart = 0;
  let hideTimer;
  let mediaTimer;
  let soundPending = false;
  let soundPlaying = false;
  let finished = false;
  let audioUnavailable = false;
  const gestureEvents = ['pointerdown', 'touchend', 'keydown'];

  function soundsEnabled() {
    try { return localStorage.getItem('edmund-answer-sounds-v1') !== 'off'; } catch { return true; }
  }

  function hide() {
    finished = true;
    gestureEvents.forEach(type => document.removeEventListener(type, playElsieSound, true));
    window.clearTimeout(mediaTimer);
    elsieSound?.pause();
    loader.classList.add('is-hidden');
    loader.setAttribute('aria-busy', 'false');
    window.setTimeout(() => {
      loader.remove();
      document.body.classList.remove('is-homepage-loading');
    }, 200);
  }

  function scheduleHide() {
    if (!pageReady || !animationReady || soundPending || soundPlaying) return;
    window.clearTimeout(hideTimer);
    const remaining = Math.max(0, playbackStart + minimumPlaybackMs - performance.now());
    hideTimer = window.setTimeout(hide, remaining);
  }

  function stopSound() {
    window.clearTimeout(mediaTimer);
    elsieSound?.pause();
    soundPending = false;
    soundPlaying = false;
    audioUnavailable = true;
    scheduleHide();
  }

  function playElsieSound() {
    if (!elsieSound || finished || !animationReady || audioUnavailable || soundPending || soundPlaying || !soundsEnabled()) return;
    // Start automatically alongside the visible animation. Never queue a late effect.
    window.clearTimeout(hideTimer);
    soundPending = true;
    mediaTimer = window.setTimeout(stopSound, 8000);
    let attempt;
    try { attempt = elsieSound.play(); }
    catch (error) { playbackFailed(error); return; }
    Promise.resolve(attempt).then(() => {
      soundPending = false;
      if (finished || audioUnavailable) { elsieSound.pause(); return; }
      soundPlaying = true;
    }).catch(playbackFailed);
  }

  function playbackFailed(error) {
    soundPending = false;
    window.clearTimeout(mediaTimer);
    if (error?.name !== 'NotAllowedError') audioUnavailable = true;
    // A browser refusal must never pause the animation or require a button.
    // Normal interactions can retry only during this animation's visible lifetime.
    scheduleHide();
  }

  if (elsieSound) {
    elsieSound.addEventListener('ended', () => {
      soundPlaying = false;
      audioUnavailable = true;
      window.clearTimeout(mediaTimer);
      scheduleHide();
    });
    elsieSound.addEventListener('error', stopSound);
    gestureEvents.forEach(type => document.addEventListener(type, playElsieSound, { capture: true, passive: true }));
  }

  function startPlayback() {
    // The animation always starts immediately, independently of audio permission.
    loader.classList.add('has-animation');
    animationReady = true;
    playbackStart = performance.now();
    playElsieSound();
    scheduleHide();
  }

  function usePlainFallback() {
    audioUnavailable = true;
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
