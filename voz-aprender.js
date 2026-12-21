function createDiscoveryPlayer(deckKey,notify) {
  const Context = window.AudioContext ?? window.webkitAudioContext;
  const folder = "audio/himari-v1/";
  const buffers = new Map();
  let manifest;
  let context;
  let source;
  let request = 0;

  async function retrieve(url) {
    const response = await fetch(url);
    if (!response.ok) throw new Error("Audio no disponible");
    return response;
  }

  function readManifest() {
    manifest ??= retrieve(folder + deckKey + ".json").then(response => response.json()).catch(error => {
      manifest = undefined;
      throw error;
    });
    return manifest;
  }

  function readBuffer(index) {
    if (!buffers.has(index)) {
      const pending = retrieve(folder + deckKey + "-" + index + ".mp3")
        .then(response => response.arrayBuffer())
        .then(bytes => context.decodeAudioData(bytes))
        .catch(error => {
          if (buffers.get(index) === pending) buffers.delete(index);
          throw error;
        });
      buffers.set(index,pending);
      if (buffers.size > 3) buffers.delete(buffers.keys().next().value);
    }
    return buffers.get(index);
  }

  function stop() {
    request++;
    if (source) {
      source.stop();
      source = undefined;
    }
    window.speechSynthesis?.cancel();
  }

  async function play(card,kind,fallback) {
    stop();
    const playing = request;
    if (!Context) {
      discoveryAudio(fallback,notify);
      return;
    }
    notify("Cargando audio…");
    try {
      context ??= new Context();
      // Resume directly inside the user's click before starting the fetch.
      const [list] = await Promise.all([readManifest(),context.resume()]);
      const clip = list[card.id]?.[kind];
      if (!clip) throw new Error("Grabación no disponible");
      const [index,start,length] = clip;
      if (playing !== request) return;
      const buffer = await readBuffer(index);
      if (playing !== request) return;
      const node = context.createBufferSource();
      node.buffer = buffer;
      node.connect(context.destination);
      node.onended = () => {
        node.disconnect();
        if (source === node) source = undefined;
      };
      node.start(0,start / 1000,length / 1000);
      source = node;
      notify("");
    } catch {
      if (playing === request) discoveryAudio(fallback,notify);
    }
  }

  return {play,stop};
}
