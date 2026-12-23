const discoveryStorageKey = "discamus-conocer-v1";
const discoveryBatchSize = 8;
const discoveryLastStage = 3;

function readDiscoveryProgress(storage) {
  const data = JSON.parse(storage.getItem(discoveryStorageKey) ?? "{}");
  return Object.fromEntries(Object.entries(data ?? {}).filter(([,level]) =>
    Number.isInteger(level) && level >= 1 && level <= discoveryLastStage));
}

function mergeDiscoveryProgress(previous,incoming) {
  const result = {...previous};
  for (const [id,level] of Object.entries(incoming)) {
    result[id] = Math.max(result[id] ?? 0,level);
  }
  return result;
}

function discoveryContext(card) {
  const example = minnaDiscoveryExamples[card.id];
  if (example) return example;
  if (card.usage) return ["",card.usage];
  const term = card.term.replace(/［([^］]+)］/g,"$1");
  if (term.endsWith("。") && !/[～〜]/u.test(term)) return [term,card.meaning];
  const caption = card.scene?.alt;
  if (caption && !caption.startsWith("Pista visual:")) return ["",caption];
  return null;
}

function discoveryChoices(card,deck,answers) {
  const choices = [card];
  const used = new Set(answers.get(card.id));
  for (const candidate of shuffled(deck)) {
    if (choices.length === 3) break;
    const meanings = answers.get(candidate.id);
    if ([...meanings].some(meaning => used.has(meaning))) continue;
    choices.push(candidate);
    meanings.forEach(meaning => used.add(meaning));
  }
  return shuffled(choices);
}

function discoveryAudio(text,notify) {
  const speech = window.speechSynthesis;
  if (!speech || !window.SpeechSynthesisUtterance) {
    notify("El audio japonés no está disponible en este navegador.");
    return;
  }
  const voices = speech.getVoices();
  const japanese = voices.find(voice => /^ja(?:[-_]|$)/i.test(voice.lang));
  if (voices.length && !japanese) {
    notify("Activa una voz de japonés en tu dispositivo para escuchar la palabra.");
    return;
  }
  speech.cancel();
  const message = new SpeechSynthesisUtterance(text);
  message.lang = "ja-JP";
  message.rate = .88;
  if (japanese) message.voice = japanese;
  message.onerror = event => {
    if (!["canceled","interrupted"].includes(event.error)) {
      notify("El dispositivo no pudo reproducir el audio japonés.");
    }
  };
  notify("");
  speech.speak(message);
}

function startVocabularyDiscovery(deck,practiceUrl,deckKey) {
  const ui = Object.fromEntries(
    "session stage batch-count prompt word audio-status listen listen-example details reading meaning art context example context-text hint hint-text choices form answer reveal feedback next later done done-title done-detail more practice progress storage"
      .split(" ").map(id => [id,document.getElementById("discover-" + id)])
  );
  const answers = new Map(deck.map(card => [card.id,meaningAnswers(card.id,card.meaning)]));
  let known = {};
  try {
    known = readDiscoveryProgress(localStorage);
  } catch {
    ui.storage.hidden = false;
  }
  let batch = [];
  let queue = [];
  let phase = 0;
  let reviewing = false;
  let feedback = null;
  let paused = 0;

  function updateCount() {
    const completed = deck.filter(card => known[card.id] === discoveryLastStage).length;
    ui.progress.textContent = completed + " de " + deck.length + " palabras recordadas en Aprender";
  }

  function record(entry,level) {
    entry.level = level;
    if (reviewing) return;
    known = mergeDiscoveryProgress(known,{[entry.card.id]:level});
    try {
      known = mergeDiscoveryProgress(readDiscoveryProgress(localStorage),known);
      localStorage.setItem(discoveryStorageKey,JSON.stringify(known));
    } catch {
      ui.storage.hidden = false;
    }
    updateCount();
  }

  function showAudioStatus(message) {
    ui["audio-status"].textContent = message;
    ui["audio-status"].hidden = !message;
  }

  const player = createDiscoveryPlayer(deckKey,showAudioStatus);

  function showDetails(card,visible,annotated) {
    ui.details.hidden = !visible;
    ui["listen-example"].hidden = true;
    if (!visible) return;
    const context = discoveryContext(card);
    ui.reading.textContent = annotated || card.kana === card.term ? "" : card.kana;
    ui.reading.hidden = !ui.reading.textContent;
    ui.meaning.textContent = card.meaning;
    ui.art.hidden = !card.scene;
    if (card.scene) putStudyArtwork(ui.art,card.scene);
    ui.context.hidden = !context;
    const example = context?.[0] ?? "";
    renderFurigana(ui.example,furiganaExampleParts(example));
    ui.example.hidden = !example;
    ui["context-text"].textContent = context?.[1] ?? "";
    ui["listen-example"].hidden = ui.example.hidden;
    ui.hint.open = false;
    ui.hint.hidden = !card.mnemonic;
    ui["hint-text"].textContent = card.mnemonic ?? "";
  }

  function render(moveFocus = true) {
    player.stop();
    const entry = queue[0];
    ui.session.hidden = !entry;
    ui.done.hidden = Boolean(entry);
    if (!entry) {
      const pending = deck.some(card => known[card.id] !== discoveryLastStage);
      ui["done-title"].textContent = batch.length ? "Sesión terminada" : "Ya practicaste todas las palabras";
      ui["done-detail"].textContent = paused ? "Las palabras que dejaste para después siguen pendientes."
        : pending ? "Puedes seguir con más palabras o pasar a la práctica de cuatro rondas."
        : "Puedes volver a repasarlas o pasar a la práctica de cuatro rondas.";
      ui.more.textContent = pending ? "Continuar aprendiendo" : "Volver a repasar";
      if (moveFocus) ui["done-title"].focus();
      return;
    }
    const {card} = entry;
    const stages = ["Conocer", "Reconocer", "Recordar"];
    ui.stage.textContent = stages[phase];
    ui["batch-count"].textContent = queue.length + " por " + stages[phase].toLowerCase() + " en este grupo";
    ui.prompt.textContent = ["Mira la palabra y escucha cómo suena.", "Elige el significado.", "Escribe el significado sin mirar las opciones."][phase];
    const showReading = phase === 0 || feedback !== null;
    const spelling = showReading ? furiganaCardParts(card) : null;
    if (spelling) renderFurigana(ui.word,spelling);
    else ui.word.textContent = card.term;
    ui.word.classList.toggle("compound",card.term.length > 7);
    showAudioStatus("");
    showDetails(card,showReading,Boolean(spelling));
    ui.form.hidden = phase !== 2 || feedback !== null;
    ui.answer.value = "";
    ui.answer.removeAttribute("aria-invalid");
    ui.choices.hidden = phase !== 1 || feedback !== null;
    ui.choices.replaceChildren();
    if (!ui.choices.hidden) {
      for (const choice of discoveryChoices(card,deck,answers)) {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "light";
        button.textContent = choice.meaning;
        button.addEventListener("click",() => respond(choice.id === card.id));
        ui.choices.append(button);
      }
    }
    ui.feedback.hidden = feedback === null;
    ui.feedback.classList.toggle("good",feedback === true);
    ui.feedback.textContent = feedback === true ? "¡Correcto!" : "Mira la respuesta. Volverás a intentarlo después.";
    ui.next.hidden = phase > 0 && feedback === null;
    ui.next.textContent = phase === 0 ? "Ya la vi" : "Continuar";
    ui.later.hidden = feedback !== false;
    if (moveFocus) {
      if (feedback !== null) ui.next.focus();
      else if (phase === 2) ui.answer.focus({preventScroll:true});
      else ui.word.focus({preventScroll:true});
    }
  }

  function selectPhase() {
    while (!queue.length && phase < discoveryLastStage) {
      queue = shuffled(batch.filter(entry => !entry.paused && entry.level === phase));
      if (queue.length) break;
      phase++;
    }
  }

  function begin(review = false,moveFocus = true) {
    reviewing = review;
    paused = 0;
    feedback = null;
    phase = 0;
    const unlearned = deck.filter(card => known[card.id] !== discoveryLastStage);
    const selection = review ? shuffled(deck)
      : [...unlearned.filter(card => known[card.id]),...shuffled(unlearned.filter(card => !known[card.id]))];
    batch = selection.slice(0,discoveryBatchSize).map(card => ({card,level:review ? 0 : known[card.id] ?? 0}));
    queue = [];
    selectPhase();
    render(moveFocus);
  }

  function respond(correct) {
    if (!queue.length || feedback !== null) return;
    feedback = correct;
    if (correct) record(queue[0],phase + 1);
    render();
  }

  function advance(defer = false) {
    const entry = queue.shift();
    if (phase === 0) record(entry,1);
    if (feedback === false) {
      if (defer) {
        entry.paused = true;
        paused++;
      } else {
        queue.push(entry);
      }
    }
    feedback = null;
    if (!queue.length) phase++;
    selectPhase();
    render();
  }

  ui.practice.href = practiceUrl;
  ui.next.addEventListener("click",() => advance());
  ui.later.addEventListener("click",() => advance(true));
  ui.more.addEventListener("click",() => begin(deck.every(card => known[card.id] === discoveryLastStage)));
  ui.listen.addEventListener("click",() => {
    const {card} = queue[0];
    player.play(card,0,card.allowed[0] || card.kana);
  });
  ui["listen-example"].addEventListener("click",() => player.play(queue[0].card,1,discoveryContext(queue[0].card)?.[0] ?? ""));
  ui.reveal.addEventListener("click",() => respond(false));
  ui.form.addEventListener("submit",event => {
    event.preventDefault();
    const value = normalizeMeaning(ui.answer.value);
    if (!value) {
      ui.answer.setAttribute("aria-invalid","true");
      ui.answer.focus();
      return;
    }
    respond(answers.get(queue[0].card.id).has(value));
  });
  window.addEventListener("pagehide",player.stop);
  window.addEventListener("pageshow",event => {
    if (event.persisted) location.reload();
  });
  updateCount();
  begin(false,false);
}
