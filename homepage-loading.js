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
  let sceneReady = false;
  let audioUnavailable = false;
  let playButton;
  let skipButton;

  function soundsEnabled() {
    try { return localStorage.getItem('edmund-answer-sounds-v1') !== 'off'; } catch { return true; }
  }

  function clearPrompt() {
    playButton?.remove();
    skipButton?.remove();
    playButton = skipButton = null;
  }

  function hide() {
    finished = true;
    clearPrompt();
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
    if (!pageReady || !animationReady || soundPlaying) return;
    window.clearTimeout(hideTimer);
    const remaining = Math.max(0, playbackStart + minimumPlaybackMs - performance.now());
    hideTimer = window.setTimeout(hide, remaining);
  }

  function beginAnimation() {
    if (finished || animationReady) return;
    clearPrompt();
    scene.querySelectorAll('*').forEach(node => { node.style.animationPlayState = 'running'; });
    loader.classList.add('has-animation');
    animationReady = true;
    playbackStart = performance.now();
    scheduleHide();
  }

  function continueSilently() {
    window.clearTimeout(mediaTimer);
    elsieSound?.pause();
    soundPlaying = false;
    audioUnavailable = true;
    if (sceneReady) beginAnimation();
    scheduleHide();
  }

  function offerPlayback() {
    if (finished || playButton) return;
    window.clearTimeout(mediaTimer);
    playButton = document.createElement('button');
    playButton.type = 'button';
    playButton.className = 'homepage-loader__play';
    playButton.textContent = '▶ 播放 Elsie 動畫與音效';
    // play() runs directly inside the trusted click, including on iPhone/iPad.
    playButton.addEventListener('click', playElsieSound);
    skipButton = document.createElement('button');
    skipButton.type = 'button';
    skipButton.className = 'homepage-loader__skip';
    skipButton.textContent = '靜音繼續';
    skipButton.addEventListener('click', continueSilently);
    loader.append(playButton, skipButton);
  }

  function playElsieSound() {
    if (finished || animationReady || soundPending) return;
    if (!soundsEnabled()) { continueSilently(); return; }
    soundPending = true;
    // A slow media load must not consume the animation's 1.5-second lifetime.
    mediaTimer = window.setTimeout(offerPlayback, 8000);
    let attempt;
    try { attempt = elsieSound.play(); }
    catch (error) { playbackFailed(error); return; }
    Promise.resolve(attempt).then(() => {
      soundPending = false;
      window.clearTimeout(mediaTimer);
      if (finished || animationReady) { elsieSound.pause(); return; }
      soundPlaying = true;
      beginAnimation();
      // Recover if media stalls after playback starts.
      mediaTimer = window.setTimeout(continueSilently, 8000);
    }).catch(playbackFailed);
  }

  function playbackFailed(error) {
    soundPending = false;
    window.clearTimeout(mediaTimer);
    if (finished || animationReady) return;
    if (error?.name === 'NotAllowedError') offerPlayback();
    else continueSilently();
  }

  if (elsieSound) {
    elsieSound.addEventListener('ended', () => {
      soundPlaying = false;
      window.clearTimeout(mediaTimer);
      scheduleHide();
    });
    elsieSound.addEventListener('error', continueSilently);
  }

  function startPlayback() {
    sceneReady = true;
    if (elsieSound && !audioUnavailable && soundsEnabled()) {
      // Show Elsie ready at frame zero; start her animation only with the audio.
      scene.querySelectorAll('*').forEach(node => { node.style.animationPlayState = 'paused'; });
      loader.classList.add('has-animation');
      playElsieSound();
    } else {
      loader.classList.add('has-animation');
      window.requestAnimationFrame(() => window.requestAnimationFrame(beginAnimation));
    }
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
