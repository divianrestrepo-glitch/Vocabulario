const flashcardIntervals = [1, 3, 7, 14, 30];
const flashcardBatchSize = 12;
const flashcardStorageKey = "discamus-repaso-v1";

function flashcardDueAt(now, days) {
  const next = new Date(now);
  next.setDate(next.getDate() + days);
  next.setHours(0, 0, 0, 0);
  return next.getTime();
}

function flashcardBatch(cards, schedule, now) {
  const due = cards.filter(card => Object.hasOwn(schedule,card.id) && schedule[card.id].dueAt <= now)
    .sort((a,b) => schedule[a.id].dueAt - schedule[b.id].dueAt);
  const newCards = cards.filter(card => !Object.hasOwn(schedule,card.id));
  return [...due,...shuffled(newCards)].slice(0,flashcardBatchSize);
}

function startFlashcardReview(cards) {
  const byFlashId = id => document.getElementById("flash-" + id);
  const ui = Object.fromEntries("session word prompt reveal back reading meaning art note parts rating again remembered count meter done title message more storage".split(" ").map(id => [id,byFlashId(id)]));
  let schedule = {};
  let queue = [];
  let current;
  let revealed = false;
  let completed = 0;
  let total = 0;
  let localAvailable = true;

  try {
    const saved = JSON.parse(localStorage.getItem(flashcardStorageKey) || "{}");
    schedule = Object.fromEntries(Object.entries(saved || {}).filter(([,entry]) =>
      Number.isInteger(entry?.level) && entry.level >= 0 && entry.level <= flashcardIntervals.length
      && Number.isFinite(entry.dueAt)));
  } catch { localAvailable = false; }

  function saveRating(id, entry) {
    schedule[id] = entry;
    if (localAvailable) {
      try {
        const saved = JSON.parse(localStorage.getItem(flashcardStorageKey) || "{}") || {};
        localStorage.setItem(flashcardStorageKey,JSON.stringify({...saved,[id]:entry}));
      } catch { localAvailable = false; }
    }
    ui.storage.hidden = localAvailable;
  }

  function renderCard(moveFocus = false) {
    current = queue.shift();
    revealed = false;
    ui.session.hidden = !current;
    ui.done.hidden = Boolean(current);
    if (!current) {
      const now = Date.now();
      const remaining = flashcardBatch(cards,schedule,now).length;
      const nextDates = cards.map(card => schedule[card.id]?.dueAt).filter(due => due > now);
      const nextDate = nextDates.length
        ? new Intl.DateTimeFormat("es-CO",{day:"numeric",month:"long"}).format(Math.min(...nextDates))
        : "";
      ui.title.textContent = total ? "Ronda completada" : "Estás al día";
      ui.message.textContent = remaining ? "Hay más tarjetas disponibles para otra ronda."
        : nextDate ? "Próximo repaso: " + nextDate + "." : "No hay tarjetas pendientes para esta lección.";
      ui.more.hidden = !remaining;
      if (moveFocus) {
        ui.title.focus();
        if (total) playRoundFanfare();
      }
      return;
    }
    ui.count.textContent = completed + " de " + total + " recordadas";
    ui.meter.max = total;
    ui.meter.value = completed;
    ui.word.textContent = current.term;
    ui.word.classList.toggle("compound",current.term.length > 7);
    ui.prompt.textContent = current.japanesePrompt ? "Recuerda la lectura y el significado." : "Recuerda el significado.";
    ui.back.hidden = true;
    ui.rating.hidden = true;
    ui.reveal.hidden = false;
    if (moveFocus) ui.word.focus();
  }

  function newRound(moveFocus = false) {
    queue = flashcardBatch(cards,schedule,Date.now());
    completed = 0;
    total = queue.length;
    renderCard(moveFocus);
  }

  function rate(remembered) {
    if (!current || !revealed) return;
    const now = Date.now();
    if (remembered) {
      const level = Math.min((schedule[current.id]?.level || 0) + 1,flashcardIntervals.length);
      saveRating(current.id,{level,dueAt:flashcardDueAt(now,flashcardIntervals[level-1])});
      completed += 1;
    } else {
      saveRating(current.id,{level:0,dueAt:now});
      queue.push(current);
    }
    renderCard(true);
  }

  ui.reveal.addEventListener("click",() => {
    if (!current || revealed) return;
    revealed = true;
    ui.reading.textContent = current.kana;
    ui.meaning.textContent = current.meaning;
    ui.art.hidden = !current.scene;
    if (current.scene) putStudyArtwork(ui.art,current.scene);
    ui.note.textContent = [current.mnemonic,current.usage].filter(Boolean).join("\n");
    ui.note.hidden = !ui.note.textContent;
    renderKanjiParts(ui.parts,current);
    ui.back.hidden = false;
    ui.rating.hidden = false;
    ui.reveal.hidden = true;
    ui.back.focus();
  });
  ui.again.addEventListener("click",() => rate(false));
  ui.remembered.addEventListener("click",() => rate(true));
  ui.more.addEventListener("click",() => newRound(true));
  ui.storage.hidden = localAvailable;
  newRound();
}
