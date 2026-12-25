// One volume setting per lesson. Do not carry a boosted level across students.
export function createListeningBoost(toast, selectedAudio) {
  const Context = window.AudioContext || window.webkitAudioContext;
  const graphs = new WeakMap();
  const bound = new WeakSet();
  const players = 'audio[data-dse-audio-task], audio[data-audio-part], audio[data-row-audio], .isc-player audio';
  let context;
  let percent = 100;

  function sync() {
    for (const bar of document.querySelectorAll('[data-listening-boost]')) {
      const audio = bar.parentElement.querySelector(players) || selectedAudio();
      bar.hidden = !audio?.hasAttribute('crossorigin');
      const slider = bar.querySelector('input');
      slider.value = String(percent);
      slider.setAttribute('aria-valuetext', percent + '%');
      bar.querySelector('output').textContent = percent + '%';
      bar.querySelector('button').disabled = percent === 100;
    }
  }

  function apply(audio) {
    if (!audio?.isConnected || !audio.hasAttribute('crossorigin')) return;
    let graph = graphs.get(audio);
    if (!graph) {
      if (percent === 100 || !audio.readyState || context?.state !== 'running') return;
      const gain = context.createGain();
      const limiter = context.createDynamicsCompressor();
      limiter.ratio.value = 20;
      limiter.attack.value = 0.003;
      limiter.release.value = 0.15;
      const source = context.createMediaElementSource(audio);
      source.connect(gain).connect(limiter).connect(context.destination);
      graph = { source, gain, limiter };
      graphs.set(audio, graph);
    }
    // Ease gain changes to avoid clicks. Relax compression at the normal level.
    graph.limiter.threshold.value = percent === 100 ? 0 : -4;
    graph.limiter.knee.value = percent === 100 ? 0 : 3;
    graph.gain.gain.setTargetAtTime(percent / 100, context.currentTime, 0.015);
  }

  async function change(value, target) {
    if (!Context || !target?.hasAttribute('crossorigin')) return;
    percent = value;
    sync();
    try {
      if (percent === 100 && !context) return;
      context ||= new Context();
      if (context.state !== 'running') await context.resume();
      for (const audio of document.querySelectorAll(players)) {
        if (audio === target || !audio.paused || graphs.has(audio)) apply(audio);
      }
    } catch {
      reset();
      toast('無法啟用音量增強，請使用原有音量控制。');
    }
  }

  function addBar(container, getAudio) {
    if (!container || container.querySelector('[data-listening-boost]')) return;
    const bar = document.createElement('section');
    bar.dataset.listeningBoost = '';
    bar.hidden = true;
    bar.innerHTML = `<label>音量增強<input type="range" min="100" max="300" step="10" value="100" aria-label="錄音音量增強"></label>
      <output>100%</output><button type="button" aria-label="回復原音量 100%">重設</button>`;
    bar.querySelector('input').addEventListener('input', event => change(event.target.valueAsNumber, getAudio()));
    bar.querySelector('button').addEventListener('click', () => change(100, getAudio()));
    container.append(bar);
  }

  function reset() {
    percent = 100;
    document.querySelectorAll(players).forEach(apply);
    sync();
  }

  // Only release players whose DOM elements are about to be replaced.
  function release(container) {
    for (const audio of container.querySelectorAll(players)) {
      audio.pause();
      const graph = graphs.get(audio);
      if (graph) for (const node of Object.values(graph)) node.disconnect();
    }
  }

  function bind(audio) {
    if (!audio || !Context || bound.has(audio)) return;
    bound.add(audio);
    addBar(audio.parentElement, () => audio);
    if (!audio.hasAttribute("data-row-audio")) addBar(document.querySelector('[data-floating-audio]'), selectedAudio);
    sync();
    const restore = () => {
      if (percent > 100 || graphs.has(audio)) void change(percent, audio);
    };
    audio.addEventListener('loadedmetadata', restore);
    audio.addEventListener('play', restore);
    if (audio.readyState) restore();
    // If a host blocks cross-origin processing, retry with the native player.
    audio.addEventListener('error', () => {
      if (!audio.isConnected || graphs.has(audio) || !audio.hasAttribute('crossorigin')) return;
      const playing = !audio.paused;
      audio.removeAttribute('crossorigin');
      sync();
      audio.load();
      if (playing) audio.play().catch(() => toast('請再按一次播放。'));
    }, { once: true });
  }

  return { bind, release, reset, sync };
}
