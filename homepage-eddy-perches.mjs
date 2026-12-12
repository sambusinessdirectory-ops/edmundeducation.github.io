// Reuse the approved rigged models, camera and reduced-motion behavior.
const placements = [
  { selector: '.category.about-card', model: 'schedule-character-level/eddy-classic-3d-v1.glb?v=20261212-posture1', cameraTarget: [.0951, .6058, .0059], viewHeight: 1.48 },
  { selector: '#latest-courses .offer-card:nth-child(3)', model: 'schedule-character-level/eddy-upright-3d-v1.glb?v=20261212-posture1', cameraTarget: [.049, .671, -.110], viewHeight: 1.54 }
];
const lifetime = new AbortController();
const perches = [];
let pending = 0;
function position() {
  pending = 0;
  for (const { target, host } of perches) {
    const rect = target.getBoundingClientRect();
    const row = target.closest('.offer-row');
    const bounds = row?.getBoundingClientRect();
    const width = Math.min(96, Math.max(72, rect.width * .28));
    const height = width * 1.12;
    const center = rect.left + rect.width * .65;
    host.hidden = rect.width === 0 || rect.top < -height || rect.top > innerHeight + height || center < Math.max(0, bounds?.left || 0) || center > Math.min(innerWidth, bounds?.right || innerWidth);
    host.style.width = `${width}px`;
    host.style.height = `${height}px`;
    // The portrait's transparent lower margin places the hooves at 92% height.
    host.style.transform = `translate(${center - width / 2 + scrollX}px, ${rect.top - height * .92 + scrollY}px)`;
  }
}
function schedulePosition() { if (!pending) pending = requestAnimationFrame(position); }
const observer = new IntersectionObserver(async entries => {
  for (const entry of entries) {
    if (!entry.isIntersecting) continue;
    const perch = perches.find(item => item.target === entry.target);
    if (!perch || perch.started) continue;
    perch.started = true;
    observer.unobserve(perch.target);
    try {
      const { playEddyIdle } = await import('./schedule-character-3d.mjs?v=20261212-outfits2');
      if (!lifetime.signal.aborted) await playEddyIdle(perch.host, perch.asset, lifetime.signal);
    } catch (error) { if (!lifetime.signal.aborted) console.warn('Homepage Eddy could not start.', error); }
  }
}, { rootMargin: '180px' });
const resize = new ResizeObserver(schedulePosition);
for (const asset of placements) {
  const target = document.querySelector(asset.selector);
  if (!target) continue;
  const host = document.createElement('div');
  host.className = 'homepage-eddy-perch';
  host.setAttribute('aria-hidden', 'true');
  host.dataset.eddyPerch = asset.selector.includes('about') ? 'classic' : 'upright';
  document.body.append(host);
  perches.push({ target, host, asset, started: false });
  observer.observe(target);
  resize.observe(target);
}
resize.observe(document.body);
addEventListener('scroll', schedulePosition, { capture: true, passive: true, signal: lifetime.signal });
addEventListener('resize', schedulePosition, { passive: true, signal: lifetime.signal });
// Keep perches attached during the cards' short hover transforms.
let followUntil = 0;
function follow(time) { position(); if (time < followUntil) requestAnimationFrame(follow); }
for (const { target } of perches) {
  for (const event of ['pointerenter', 'pointerleave', 'focus', 'blur']) {
    target.addEventListener(event, () => { followUntil = performance.now() + 400; requestAnimationFrame(follow); }, { signal: lifetime.signal });
  }
}
position();
addEventListener('pagehide', event => {
  if (event.persisted) return;
  lifetime.abort(); observer.disconnect(); resize.disconnect(); cancelAnimationFrame(pending);
}, { once: true });
