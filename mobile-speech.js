export function createMobileSpeech(onFailure, onPlaying = () => {}) {
  let context, worker, pending, playing;
  let sequence = 0;

  const audioContext = () => window.AudioContext || window.webkitAudioContext;
  const available = () => Boolean(audioContext() && window.Worker);

  function fail(request) {
    if (!request || pending !== request) return;
    clearTimeout(request.timeout);
    pending = undefined;
    request.onFailure(request.text, request.slow);
  }

  async function receive({ data }) {
    const request = pending;
    if (!request || request.id !== data?.id) return;
    if (!data.wav) { fail(request); return; }
    try {
      const buffer = await context.decodeAudioData(data.wav);
      await request.resumed;
      if (pending !== request) return;
      if (context.state !== 'running') await context.resume();
      if (pending !== request) return;
      if (context.state !== 'running') { fail(request); return; }
      const audio = context.createBufferSource();
      audio.buffer = buffer;
      audio.connect(context.destination);
      audio.onended = () => {
        audio.disconnect();
        if (playing === audio) {
          playing = undefined;
          onPlaying(false);
        }
      };
      audio.start();
      playing = audio;
      clearTimeout(request.timeout);
      pending = undefined;
      onPlaying(true);
    } catch {
      fail(request);
    }
  }

  function preload() {
    if (worker || !available()) return;
    try {
      worker = new window.Worker(new URL('./mobile-speech-worker.js', import.meta.url));
      worker.onmessage = receive;
      worker.onerror = () => {
        worker.terminate();
        worker = undefined;
        fail(pending);
      };
    } catch {
      worker = undefined;
    }
  }

  function stop() {
    if (pending) clearTimeout(pending.timeout);
    pending = undefined;
    const active = playing;
    playing = undefined;
    if (active) {
      active.stop();
      onPlaying(false);
    }
  }

  function prepare() {
    const session = window.navigator?.audioSession;
    if (session) {
      try { if (session.type !== 'playback') session.type = 'playback'; } catch {}
    }
    const Context = audioContext();
    if (!Context) return Promise.resolve(false);
    try {
      if (!context || context.state === 'closed') context = new Context();
      return context.state === 'running' ? Promise.resolve(true) : context.resume().then(()=>true,()=>false);
    } catch {
      return Promise.resolve(false);
    }
  }

  function play(text, slow, accent, prepared, reportFailure=onFailure) {
    if (!available()) return false;
    stop();
    preload();
    if (!worker) return false;
    try {
      const resumed = (prepared??prepare()).then(ready=>{if(!ready)throw Error('Audio could not start');});
      const request = { id: ++sequence, text, slow, resumed, onFailure:reportFailure };
      pending = request;
      resumed.catch(() => fail(request));
      request.timeout = setTimeout(() => fail(request), 9000);
      worker.postMessage({ id: request.id, text, voice: accent === 'en-US' ? 'en/en-us' : 'en/en', speed: slow ? 125 : 165 });
      return true;
    } catch {
      stop();
      return false;
    }
  }

  return { available, prepare, play, preload, stop };
}
