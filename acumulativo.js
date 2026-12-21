const cumulativeStorageKey = "discamus-acumulativo-v1";
const cumulativeBatchSize = 12;

function mixReviewLessons(items) {
  const groups = new Map();
  for (const item of items) {
    if (!groups.has(item.lesson)) groups.set(item.lesson, []);
    groups.get(item.lesson).push(item);
  }
  const mixed = [];
  while (groups.size) {
    for (const [lesson,group] of groups) {
      mixed.push(group.shift());
      if (!group.length) groups.delete(lesson);
    }
  }
  return mixed;
}

function cumulativeBatch(entries,schedule,now) {
  const difficult = [];
  const due = [];
  const newEntries = [];
  for (const entry of entries) {
    const saved = schedule[entry.card.id];
    if (!saved) newEntries.push(entry);
    else if (saved.dueAt <= now) (saved.level === 0 ? difficult : due).push(entry);
  }
  const dateOrder = (a,b) => schedule[a.card.id].dueAt - schedule[b.card.id].dueAt;
  return [
    ...mixReviewLessons(difficult.sort(dateOrder)),
    ...mixReviewLessons(due.sort(dateOrder)),
    ...mixReviewLessons(shuffled(newEntries)),
  ].slice(0,cumulativeBatchSize);
}

function startCumulativeReview() {
  const widget = id => document.getElementById("cumulative-" + id);
  const ui = Object.fromEntries("session lesson count meter word label help form answer check skip feedback result reading meaning detail next done title message more storage".split(" ").map(id => [id,widget(id)]));
  const keyboard = createStudyKeyboard(ui.answer,widget("keyboard"));
  let schedule = {};
  let queue = [];
  let current;
  let awaitingNext = false;
  let remembered = 0;
  let total = 0;
  let hasStorage = true;

  try {
    const saved = JSON.parse(localStorage.getItem(cumulativeStorageKey) || "{}");
    schedule = Object.fromEntries(Object.entries(saved || {}).filter(([,entry]) =>
      Number.isInteger(entry?.level) && entry.level >= 0 && entry.level <= flashcardIntervals.length
      && Number.isFinite(entry.dueAt)));
  } catch { hasStorage = false; }

  const entries = [];
  for (let number=1; number<=unlockedLesson; number+=1) {
    for (const card of decks[number]) {
      if (stageOf(card) === 3 || Object.hasOwn(schedule,card.id)) entries.push({lesson:number,card});
    }
  }

  function record(card,correct) {
    const now = Date.now();
    const previousLevel = schedule[card.id]?.level ?? 0;
    const level = correct ? Math.min(previousLevel+1,flashcardIntervals.length) : 0;
    const entry = {level,dueAt:correct ? flashcardDueAt(now,flashcardIntervals[level-1]) : now};
    schedule[card.id] = entry;
    if (hasStorage) {
      try {
        const latest = JSON.parse(localStorage.getItem(cumulativeStorageKey) || "{}") || {};
        localStorage.setItem(cumulativeStorageKey,JSON.stringify({...latest,[card.id]:entry}));
      } catch { hasStorage = false; }
    }
    ui.storage.hidden = hasStorage;
  }

  function showNext(moveFocus = false) {
    current = queue.shift();
    awaitingNext = false;
    ui.session.hidden = !current;
    ui.done.hidden = Boolean(current);
    if (!current) {
      const now = Date.now();
      const more = cumulativeBatch(entries,schedule,now).length > 0;
      const future = entries.map(entry => schedule[entry.card.id]?.dueAt).filter(due => due > now);
      const nextDate = future.length
        ? new Intl.DateTimeFormat("es-CO",{day:"numeric",month:"long"}).format(Math.min(...future))
        : "";
      ui.title.textContent = !entries.length ? "Aún no hay palabras para repasar"
        : total ? "Ronda completada" : "Estás al día";
      ui.message.textContent = !entries.length ? "Cuando domines palabras en «Práctica de cuatro rondas», aparecerán aquí."
        : more ? "Hay más palabras disponibles para otra ronda."
        : nextDate ? "Próximo repaso: " + nextDate + "." : "No hay repasos pendientes.";
      ui.more.hidden = !more;
      if (moveFocus) {
        const target = ui.more.hidden ? ui.title : ui.more;
        target.focus();
        if (total) playRoundFanfare();
      }
      return;
    }
    const {card,lesson} = current;
    ui.lesson.textContent = minnaLessonTitle(lesson);
    ui.count.textContent = remembered + " de " + total + " resueltas";
    ui.meter.max = total;
    ui.meter.value = remembered;
    ui.word.textContent = card.term;
    ui.word.classList.toggle("compound",card.term.length > 7);
    ui.label.textContent = card.asksMeaning ? "Escribe el significado en español" : "Escribe la lectura en hiragana";
    ui.help.textContent = card.asksMeaning ? "Puedes usar una traducción equivalente."
      : "Escribe con letras. El teclado las convierte en hiragana.";
    keyboard.reset(card.asksMeaning);
    ui.answer.disabled = false;
    ui.answer.removeAttribute("aria-invalid");
    ui.feedback.hidden = true;
    ui.check.hidden = false;
    ui.skip.hidden = false;
    ui.next.hidden = true;
    if (moveFocus) ui.answer.focus();
  }

  function newRound(moveFocus = false) {
    queue = cumulativeBatch(entries,schedule,Date.now());
    total = queue.length;
    remembered = 0;
    showNext(moveFocus);
  }

  function finish(skipped) {
    if (!current || awaitingNext) return;
    const {card} = current;
    const answer = practiceAnswer(card,skipped ? "" : keyboard.commit());
    if (!skipped && !answer) {
      ui.answer.setAttribute("aria-invalid","true");
      ui.help.textContent = card.asksMeaning ? "Escribe una respuesta o pulsa «Pasar»."
        : "Escribe la lectura con el teclado o pulsa «Pasar».";
      ui.answer.focus();
      return;
    }
    const correct = !skipped && matchesPracticeAnswer(card,answer);
    if (!skipped) playAnswerSound(correct);
    record(card,correct);
    if (correct) remembered += 1;
    else queue.push(current);
    awaitingNext = true;
    ui.result.textContent = correct ? "¡Respuesta correcta!" : skipped ? "Lectura y significado" : "Revisa la respuesta";
    ui.reading.textContent = card.asksMeaning ? card.kana : toHiragana(card.kana);
    ui.meaning.textContent = card.meaning;
    ui.detail.textContent = correct ? "Queda programado su próximo repaso." : "Esta palabra volverá al final de la ronda.";
    ui.feedback.classList.toggle("good",correct);
    ui.feedback.hidden = false;
    ui.answer.disabled = true;
    keyboard.hide();
    ui.answer.removeAttribute("aria-invalid");
    ui.check.hidden = true;
    ui.skip.hidden = true;
    ui.next.hidden = false;
    ui.next.focus();
  }

  ui.form.addEventListener("submit",event => { event.preventDefault(); finish(false); });
  ui.skip.addEventListener("click",() => finish(true));
  ui.next.addEventListener("click",() => showNext(true));
  ui.more.addEventListener("click",() => newRound(true));
  ui.storage.hidden = hasStorage;
  newRound();
}
