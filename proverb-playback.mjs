// A clip is usable only for the exact approved line included in its build.
const root = 'https://ookkxzgpdclzrrhfmvqx.supabase.co/functions/v1/public-audio-relay/assets/proverb-system/kokoro/v1/';
export function clipURL(clip, text) {
  if (!clip || clip.text !== text || !/^[a-f0-9]{24}\.mp3$/.test(clip.file)) return null;
  return root + clip.file.slice(0,2) + '/' + clip.file;
}

export function createPlayback(env = globalThis, resolve = clipURL) {
  let active = null;
  function stop() {
    const previous = active;
    active = null;
    if (!previous) return;
    if (previous.audio) {
      previous.audio.pause();
      previous.audio.removeAttribute('src');
      previous.audio.load();
    }
    if (previous.voice) env.speechSynthesis?.cancel();
    previous.status.textContent = '';
  }
  function play({clip, text, status}) {
    stop();
    const job = {status};
    active = job;
    const say = message => { if (active === job) status.textContent = message; };
    const finish = message => { if (active === job) {say(message); active = null;} };
    const fallback = () => {
      if (active !== job || job.voice) return;
      if (!env.speechSynthesis || !env.SpeechSynthesisUtterance) {
        finish('暫時無法播放。你仍可自行朗讀或繼續練習。');
        return;
      }
      try {
        const voice = job.voice = new env.SpeechSynthesisUtterance(text);
        voice.lang = 'en-GB';
        voice.rate = 0.88;
        voice.onstart = () => say('正在使用瀏覽器朗讀英文…');
        voice.onend = () => finish('朗讀完成。');
        voice.onerror = () => finish('朗讀暫時無法播放，請再試。');
        env.speechSynthesis.speak(voice);
      } catch { finish('暫時無法朗讀。你仍可繼續練習。'); }
    };
    const url = resolve(clip, text);
    if (!url || !env.Audio) { fallback(); return; }
    say('正在載入英文錄音…');
    try {
      const audio = job.audio = new env.Audio();
      audio.onplaying = () => { if (!job.voice) say('正在播放英文錄音…'); };
      audio.onended = () => { if (!job.voice) finish('播放完成。'); };
      audio.onerror = fallback;
      audio.src = url;
      audio.play()?.catch(fallback);
    } catch { fallback(); }
  }
  return {play, stop};
}
