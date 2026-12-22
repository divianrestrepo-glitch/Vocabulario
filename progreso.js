const backupFormat = "vocabulario-minna";
const backupVersion = 1;
const backupFileLimit = 1024 * 1024;

function readProgressStorage(storage) {
  const read = key => JSON.parse(storage.getItem(key) ?? "{}");
  return {
    mastery:read(storageKey),
    unlocked:Number(storage.getItem(unlockedLessonKey) ?? 1),
    flashcards:read(flashcardStorageKey),
    cumulative:readCumulativeSchedule(storage),
    discovery:readDiscoveryProgress(storage),
    sessions:Object.fromEntries(Object.keys(decks).flatMap(lesson => {
      const saved = storage.getItem(learningSessionKey + lesson);
      return saved === null ? [] : [[lesson,JSON.parse(saved)]];
    }))
  };
}

function validateProgressBackup(backup) {
  const isRecord = value => Boolean(value) && typeof value === "object" && !Array.isArray(value);
  const fail = () => { throw new Error("El archivo no es un respaldo compatible de Vocabulario Minna."); };
  if (backup?.format !== backupFormat || backup.version !== backupVersion || !isRecord(backup.progress)) fail();

  const {mastery,unlocked,flashcards,cumulative,sessions,discovery = {}} = backup.progress;
  const knownCards = new Set(Object.values(decks).flatMap(cards => cards.map(card => card.id)));
  const retiredCards = new Set(Object.values(retiredMinnaCards).flat());
  const cardEntries = (records,valid) => {
    if (!isRecord(records)) fail();
    return Object.fromEntries(Object.entries(records).filter(([id,value]) => {
      if ((!knownCards.has(id) && !retiredCards.has(id)) || !valid(value)) fail();
      return knownCards.has(id);
    }));
  };
  const scheduleEntry = value => isRecord(value) && Number.isInteger(value.level)
    && value.level >= 0 && value.level <= flashcardIntervals.length
    && Number.isFinite(value.dueAt) && value.dueAt >= 0 && value.dueAt <= 8.64e15;
  if (!Number.isInteger(unlocked) || unlocked < 1 || unlocked > lastMinnaLesson || !isRecord(sessions)) fail();

  const restoredSessions = Object.fromEntries(Object.entries(sessions).map(([lesson,saved]) => {
    if (!Object.hasOwn(decks,lesson) || !isRecord(saved)) fail();
    const session = restoreLearningSession(saved,decks[lesson].map(card => card.id),retiredMinnaCards[lesson],addedMinnaCards[lesson]);
    if (!session) fail();
    // A finished lesson can be restored without the old round's queue.
    if (session.status === "lesson-done") return [lesson,newLearningSession([],true)];
    const {work} = session;
    if (typeof work.retry !== "boolean" || (work.feedback !== null && !isRecord(work.feedback))) fail();
    if (["needs-focus","focus-pending"].includes(session.status) && !work.unresolved.length) fail();
    if (["round-done","focus-round-done","focus-done"].includes(session.status)
        && work.pending.length + work.missed.length + work.unresolved.length) fail();
    migrateLearningSession(session);
    return [lesson,session];
  }));

  return {
    mastery:cardEntries(mastery,level => [0,1,2,3].includes(level)),
    unlocked,
    flashcards:cardEntries(flashcards,scheduleEntry),
    cumulative:normalizeCumulativeSchedule(cardEntries(cumulative,normalizeCumulativeEntry)),
    discovery:cardEntries(discovery,level => Number.isInteger(level) && level >= 1 && level <= discoveryLastStage),
    sessions:restoredSessions
  };
}

function mergeProgressBackup(storage,incoming) {
  const local = readProgressStorage(storage);
  const mastery = {...local.mastery};
  for (const [id,level] of Object.entries(incoming.mastery)) {
    mastery[id] = Math.max(mastery[id] ?? 0,level);
  }
  const unlocked = Math.max(local.unlocked,incoming.unlocked);
  const updates = new Map([
    [storageKey,JSON.stringify(mastery)],
    [unlockedLessonKey,String(unlocked)],
    [flashcardStorageKey,JSON.stringify({...local.flashcards,...incoming.flashcards})],
    [cumulativeStorageKey,JSON.stringify(mergeCumulativeSchedules(local.cumulative,incoming.cumulative))],
    [discoveryStorageKey,JSON.stringify(mergeDiscoveryProgress(local.discovery,incoming.discovery ?? {}))],
    ...Object.entries(incoming.sessions).map(([lesson,session]) => [learningSessionKey + lesson,JSON.stringify(session)])
  ]);
  const previous = new Map([...updates.keys()].map(key => [key,storage.getItem(key)]));
  const written = [];
  try {
    for (const [key,value] of updates) {
      storage.setItem(key,value);
      written.push(key);
    }
  } catch (error) {
    for (const key of written.reverse()) {
      const value = previous.get(key);
      if (value === null) storage.removeItem(key);
      else storage.setItem(key,value);
    }
    throw error;
  }
}

function initProgressTransfer() {
  const status = document.getElementById("transfer-status");
  const fileInput = document.getElementById("transfer-file");
  const exportButton = document.getElementById("transfer-export");
  const importButton = document.getElementById("transfer-import");

  exportButton.addEventListener("click",() => {
    try {
      const backup = {
        format:backupFormat,version:backupVersion,exportedAt:new Date().toISOString(),
        progress:readProgressStorage(localStorage)
      };
      backup.progress = validateProgressBackup(backup);
      const url = URL.createObjectURL(new Blob([JSON.stringify(backup,null,2)],{type:"application/json"}));
      const download = document.createElement("a");
      download.href = url;
      download.download = "minna-progreso-" + backup.exportedAt.slice(0,10) + ".json";
      document.body.append(download);
      download.click();
      download.remove();
      setTimeout(() => URL.revokeObjectURL(url),30000);
      status.textContent = "Respaldo descargado. Puedes abrirlo en la página de progreso del otro dispositivo.";
    } catch {
      status.textContent = "No se pudo descargar el respaldo desde este navegador.";
    }
  });

  importButton.addEventListener("click",async () => {
    const file = fileInput.files[0];
    if (!file) {
      status.textContent = "Elige primero un archivo de progreso.";
      fileInput.focus();
      return;
    }
    importButton.disabled = exportButton.disabled = true;
    let progress;
    try {
      if (file.size > backupFileLimit) throw new Error("file too large");
      progress = validateProgressBackup(JSON.parse(await file.text()));
    } catch {
      status.textContent = "El archivo no es un respaldo compatible de Vocabulario Minna.";
    }
    if (progress) {
      try {
        mergeProgressBackup(localStorage,progress);
        status.textContent = "¡Progreso importado! Ya puedes continuar desde el listado de lecciones.";
        fileInput.value = "";
      } catch {
        status.textContent = "No se pudo guardar el progreso en este navegador.";
      }
    }
    importButton.disabled = exportButton.disabled = false;
  });
}
