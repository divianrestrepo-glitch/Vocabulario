const cumulativeStorageKey = "discamus-acumulativo-v1";
const cumulativeBatchSize = 12;
const legacyCumulativeLevels = [1,3,4,5,6,7];
const cumulativeDateFormat = new Intl.DateTimeFormat("es-CO",{dateStyle:"medium",timeStyle:"short"});

function normalizeCumulativeEntry(entry) {
  const validDate = value => Number.isFinite(value) && value >= 0 && value <= 8.64e15;
  if (Number.isInteger(entry?.stage) && entry.stage >= 1 && entry.stage <= srsFinalLevel
      && (entry.stage === srsFinalLevel ? entry.dueAt === null : validDate(entry.dueAt))
      && (entry.lastReviewedAt == null || validDate(entry.lastReviewedAt))) {
    return {stage:entry.stage,dueAt:entry.dueAt,lastReviewedAt:entry.lastReviewedAt ?? null};
  }
  if (Number.isInteger(entry?.level) && legacyCumulativeLevels[entry.level] && validDate(entry.dueAt)) {
    return {stage:legacyCumulativeLevels[entry.level],dueAt:entry.dueAt,lastReviewedAt:null};
  }
  return null;
}

function normalizeCumulativeSchedule(records) {
  return Object.fromEntries(Object.entries(records ?? {}).flatMap(([id,record]) => {
    const entry = normalizeCumulativeEntry(record);
    return entry ? [[id,entry]] : [];
  }));
}

function readCumulativeSchedule(storage) {
  return normalizeCumulativeSchedule(JSON.parse(storage.getItem(cumulativeStorageKey) ?? "{}"));
}

function mergeCumulativeSchedules(local,incoming) {
  const combined = normalizeCumulativeSchedule(local);
  for (const [id,record] of Object.entries(normalizeCumulativeSchedule(incoming))) {
    const previous = combined[id];
    if (!previous || (record.lastReviewedAt ?? 0) > (previous.lastReviewedAt ?? 0)
        || record.lastReviewedAt === previous.lastReviewedAt && (record.lastReviewedAt !== null || record.stage >= previous.stage)) {
      combined[id] = record;
    }
  }
  return combined;
}

function enrollCumulativeWords(storage,ids,now = Date.now()) {
  const schedule = readCumulativeSchedule(storage);
  for (const id of ids) {
    schedule[id] ??= {stage:1,dueAt:now+srsIntervals[1],lastReviewedAt:null};
  }
  storage.setItem(cumulativeStorageKey,JSON.stringify(schedule));
}

function currentCumulativeEntry(schedule,id) {
  return schedule[id] ?? {stage:1,dueAt:0,lastReviewedAt:null};
}

function cumulativeReviewResult(entry,correct,now) {
  const stage = reviewedSrsLevel(entry.stage,correct ? 0 : 1);
  return {stage,dueAt:stage === srsFinalLevel ? null : now+srsIntervals[stage],lastReviewedAt:now};
}

function isCumulativeDue(entry,now) {
  return entry.dueAt !== null && entry.dueAt <= now;
}

function mixReviewLessons(entries) {
  const groups = new Map();
  for (const entry of entries) {
    if (!groups.has(entry.lesson)) groups.set(entry.lesson,[]);
    groups.get(entry.lesson).push(entry);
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
  const stateOf = entry => currentCumulativeEntry(schedule,entry.card.id);
  const due = entries.filter(entry => isCumulativeDue(stateOf(entry),now))
    .sort((a,b) => stateOf(a).dueAt-stateOf(b).dueAt);
  return mixReviewLessons(due).slice(0,cumulativeBatchSize);
}

function cumulativeDueLabel(timestamp) {
  return timestamp === null ? "Asimilado · sin próximo repaso" : cumulativeDateFormat.format(timestamp);
}

function startCumulativeReview() {
  const widget = id => document.getElementById("cumulative-" + id);
  const ui = Object.fromEntries("overview session lesson level count meter word label help form answer check skip feedback result reading meaning detail next title message summary units unit more next-due levels storage".split(" ").map(id => [id,widget(id)]));
  const keyboard = createStudyKeyboard(ui.answer,widget("keyboard"));
  let schedule = {};
  let queue = [];
  let current;
  let awaitingNext = false;
  let remembered = 0;
  let answered = 0;
  let total = 0;
  let overviewTimer;
  let hasStorage = true;
  const stateOf = ({card}) => currentCumulativeEntry(schedule,card.id);
  const titleOf = key => /^\d+$/.test(key) ? minnaLessonTitle(Number(key)) : themes.find(([id]) => id === key)?.[1];

  function reloadSchedule() {
    if (hasStorage) {
      try {
        schedule = readCumulativeSchedule(localStorage);
      } catch {
        hasStorage = false;
      }
    }
    ui.storage.hidden = hasStorage;
  }

  function eligibleLessons() {
    return Object.entries(decks).filter(([key]) => canOpenLesson(key)).flatMap(([key,cards]) => {
      const entries = cards.filter(card => stageOf(card) === 3 || Object.hasOwn(schedule,card.id))
        .map(card => ({lesson:key,card}));
      return entries.length ? [{key,entries}] : [];
    });
  }

  function selectedEntries(lessons) {
    const selected = ui.unit.value;
    return lessons.filter(({key}) => !selected || key === selected).flatMap(({entries}) => entries);
  }

  function renderOverview(completed = false) {
    clearTimeout(overviewTimer);
    reloadSchedule();
    const now = Date.now();
    const lessons = eligibleLessons();
    const selection = ui.unit.value;
    const dueCount = entries => entries.filter(entry => isCumulativeDue(stateOf(entry),now)).length;
    const all = lessons.flatMap(({entries}) => entries);
    const mixedOption = new Option("Todas las lecciones · " + dueCount(all) + " pendientes","");
    ui.unit.replaceChildren(mixedOption,...lessons.map(({key,entries}) =>
      new Option(titleOf(key) + " · " + dueCount(entries) + " pendientes",key)));
    ui.unit.value = lessons.some(({key}) => key === selection) ? selection : "";
    const entries = selectedEntries(lessons);
    const due = dueCount(entries);
    const totals = Array(srsLevels.length).fill(0);
    let nextDue = Infinity;
    for (const entry of entries) {
      const state = stateOf(entry);
      totals[state.stage]++;
      if (state.dueAt > now) nextDue = Math.min(nextDue,state.dueAt);
    }
    ui.title.textContent = completed ? "Repaso completado" : all.length ? "Tus repasos" : "Aún no hay palabras para repasar";
    ui.summary.hidden = !completed;
    if (completed) ui.summary.textContent = remembered + " de " + total + " acertadas. Se actualizaron los niveles de las palabras repasadas.";
    ui.message.textContent = !all.length ? "Completa una lección en «Práctica de cuatro rondas» para incorporarla al repaso."
      : due ? due + (due === 1 ? " palabra pendiente de repaso." : " palabras pendientes de repaso.")
      : totals[srsFinalLevel] === entries.length ? "Todas las palabras de esta selección están asimiladas." : "Estás al día con esta selección.";
    ui.units.hidden = !all.length;
    ui.more.disabled = !due;
    ui["next-due"].hidden = !Number.isFinite(nextDue);
    if (!ui["next-due"].hidden) {
      ui["next-due"].textContent = "Próxima fecha · " + cumulativeDueLabel(nextDue);
      overviewTimer = setTimeout(() => renderOverview(completed),Math.min(nextDue-now+25,2147483647));
    }
    ui.levels.hidden = !all.length;
    ui.levels.replaceChildren(...srsLevels.slice(1).map((label,index) => {
      const group = document.createElement("div");
      const name = document.createElement("dt");
      const count = document.createElement("dd");
      name.textContent = label;
      count.textContent = totals[index+1];
      group.append(name,count);
      return group;
    }));
  }

  function saveResult(card,correct) {
    reloadSchedule();
    const now = Date.now();
    const before = currentCumulativeEntry(schedule,card.id);
    if (!isCumulativeDue(before,now)) return null;
    const after = cumulativeReviewResult(before,correct,now);
    schedule[card.id] = after;
    if (hasStorage) {
      try {
        localStorage.setItem(cumulativeStorageKey,JSON.stringify(schedule));
      } catch {
        hasStorage = false;
      }
    }
    ui.storage.hidden = hasStorage;
    return {before,after};
  }

  function showNext(moveFocus = false) {
    current = queue.shift();
    awaitingNext = false;
    ui.session.hidden = !current;
    ui.overview.hidden = Boolean(current);
    if (!current) {
      renderOverview(total > 0);
      if (moveFocus) {
        ui.title.focus();
        if (total) playRoundFanfare();
      }
      return;
    }
    const {card,lesson} = current;
    ui.lesson.textContent = titleOf(lesson);
    ui.level.textContent = "Nivel · " + srsLevels[stateOf(current).stage];
    ui.count.textContent = answered + " de " + total + " resueltas";
    ui.meter.max = total;
    ui.meter.value = answered;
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

  function newRound() {
    clearTimeout(overviewTimer);
    reloadSchedule();
    queue = cumulativeBatch(selectedEntries(eligibleLessons()),schedule,Date.now());
    total = queue.length;
    remembered = 0;
    answered = 0;
    showNext(true);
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
    const result = saveResult(card,correct);
    answered++;
    if (correct) remembered++;
    ui.meter.value = answered;
    ui.count.textContent = answered + " de " + total + " resueltas";
    awaitingNext = true;
    ui.result.textContent = correct ? "¡Respuesta correcta!" : skipped ? "Lectura y significado" : "Revisa la respuesta";
    ui.reading.textContent = card.asksMeaning ? card.kana : toHiragana(card.kana);
    ui.meaning.textContent = card.meaning;
    if (result) {
      const {before,after} = result;
      const level = srsLevels[after.stage];
      ui.detail.textContent = (before.stage === after.stage ? level : srsLevels[before.stage] + " → " + level)
        + (after.dueAt === null ? ". Sale de la cola de repaso." : ". Próximo repaso · " + cumulativeDueLabel(after.dueAt) + ".");
    } else {
      ui.detail.textContent = "Esta palabra ya tiene un repaso programado desde otra pestaña.";
    }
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
  ui.more.addEventListener("click",newRound);
  ui.unit.addEventListener("change",() => renderOverview());
  window.addEventListener("focus",() => { if (ui.session.hidden) renderOverview(); });
  renderOverview();
}
