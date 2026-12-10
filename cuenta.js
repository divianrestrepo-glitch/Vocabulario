let studyStorage = localStorage;
const cuentaEnabled = Boolean(cuentaConfig.url && cuentaConfig.publishableKey);
document.querySelectorAll("[data-account-link]").forEach(link => {
  if (cuentaEnabled) link.textContent = "Mi progreso";
});

function combineAccountProgress(base,patch) {
  const merged = {...base,...patch};
  for (const key of [storageKey,flashcardStorageKey,cumulativeStorageKey]) {
    if (!Object.hasOwn(patch,key)) continue;
    merged[key] = {...base[key],...patch[key]};
    if (key === storageKey) {
      for (const [id,level] of Object.entries(patch[key])) {
        merged[key][id] = Math.max(base[key]?.[id] ?? 0,level);
      }
    }
  }
  if (Object.hasOwn(patch,unlockedLessonKey)) {
    merged[unlockedLessonKey] = Math.max(base[unlockedLessonKey] ?? 1,patch[unlockedLessonKey]);
  }
  for (const key of Object.keys(patch)) {
    if (key.startsWith(learningSessionKey) && base[key]?.status === "lesson-done") merged[key] = base[key];
  }
  return merged;
}

function accountStorage(client,userId,report) {
  const cacheKey = "discamus-cuenta-v1:" + userId;
  function readCache() {
    try {
      return JSON.parse(localStorage.getItem(cacheKey)) ?? {values:{},pending:{}};
    } catch {
      return {values:{},pending:{}};
    }
  }
  let view = readCache().values;
  let syncing;
  let queued = false;

  function writeCache(cache) {
    localStorage.setItem(cacheKey,JSON.stringify(cache));
    view = cache.values;
  }

  async function synchronize(pull = false) {
    if (syncing) return syncing;
    syncing = (async () => {
      const {pending} = readCache();
      const hasChanges = Object.keys(pending).length > 0;
      if (!hasChanges && !pull) return true;
      report("Sincronizando tu progreso…");
      try {
        const request = hasChanges
          ? client.rpc("save_vocabulario_progress",{changes:pending})
          : client.from("vocabulario_progress").select("progress").eq("user_id",userId).maybeSingle();
        const {data,error} = await request.abortSignal(AbortSignal.timeout(8000));
        if (error) throw error;

        const latest = readCache().pending;
        const remaining = Object.fromEntries(Object.entries(latest).filter(([key,value]) =>
          !Object.hasOwn(pending,key) || JSON.stringify(pending[key]) !== JSON.stringify(value)));
        const remote = hasChanges ? data : data?.progress;
        writeCache({values:combineAccountProgress(remote ?? {},remaining),pending:remaining});
        if (Object.keys(remaining).length) queueSync();
        report(Object.keys(remaining).length ? "Guardado en este dispositivo. Sincronización pendiente." : "Progreso sincronizado.");
        return true;
      } catch {
        report("No se pudo sincronizar. Tu avance sigue en este dispositivo. Abre Mi progreso para reintentar.");
        return false;
      }
    })();
    try {
      return await syncing;
    } finally {
      syncing = null;
    }
  }

  let syncTimer;
  function queueSync() {
    if (queued) return;
    queued = true;
    syncTimer = setTimeout(async () => {
      queued = false;
      if (syncing) await syncing;
      void synchronize();
    },0);
  }

  addEventListener("online",() => void synchronize());
  document.addEventListener("visibilitychange",() => {
    if (document.visibilityState !== "hidden" || !queued) return;
    clearTimeout(syncTimer);
    queued = false;
    void synchronize();
  });

  return {
    getItem(key) { return Object.hasOwn(view,key) ? JSON.stringify(view[key]) : null; },
    setItem(key,value) { this.writeAll([[key,value]]); },
    writeAll(entries) {
      const patch = {};
      for (const [key,value] of entries) {
        const parsed = JSON.parse(value);
        if ([storageKey,flashcardStorageKey,cumulativeStorageKey].includes(key)) {
          const changed = Object.entries(parsed).filter(([id,entry]) =>
            JSON.stringify(view[key]?.[id]) !== JSON.stringify(entry));
          if (changed.length) patch[key] = Object.fromEntries(changed);
        } else if (JSON.stringify(view[key]) !== JSON.stringify(parsed)) {
          patch[key] = parsed;
        }
      }
      if (!Object.keys(patch).length) return;
      const cache = readCache();
      writeCache({
        values:combineAccountProgress(cache.values,patch),
        pending:combineAccountProgress(cache.pending,patch)
      });
      report("Guardado en este dispositivo. Sincronización pendiente.");
      queueSync();
    },
    async flush() {
      if (syncing && !(await syncing)) return false;
      while (Object.keys(readCache().pending).length) {
        if (!(await synchronize())) return false;
      }
      return true;
    },
    synchronize
  };
}

async function openCloudStudy() {
  if (!cuentaEnabled) return;
  const panel = document.getElementById("account-panel");
  const status = document.getElementById("account-status");
  const syncStatus = document.getElementById("cloud-status");
  const report = message => {
    syncStatus.textContent = message;
    syncStatus.hidden = false;
  };
  panel.hidden = false;

  let client;
  let user;
  try {
    const {createClient} = await import("https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.89.0/+esm");
    client = createClient(cuentaConfig.url,cuentaConfig.publishableKey,{
      auth:{detectSessionInUrl:false,storageKey:"discamus-vocabulario-auth"},
      global:{fetch:(input,options) => {
        const body = options?.body;
        const keepalive = typeof body === "string" && new Blob([body]).size < 60000;
        return fetch(input,{...options,keepalive});
      }}
    });
    const {data,error} = await client.auth.getSession();
    if (error && error.name !== "AuthSessionMissingError") throw error;
    user = data.session?.user;
  } catch {
    status.textContent = "El acceso por correo no está disponible en este momento. Recarga para volver a intentarlo.";
    return;
  }

  if (user) {
    const storage = accountStorage(client,user.id,report);
    studyStorage = storage;
    document.getElementById("account-active").hidden = false;
    document.getElementById("account-email-display").textContent = user.email ?? "";
    const retry = document.getElementById("account-sync");
    retry.addEventListener("click",async () => {
      retry.disabled = true;
      await storage.synchronize(true);
      retry.disabled = false;
    });
    const adopt = document.getElementById("account-adopt");
    const adoptionKey = "discamus-avance-importado:" + user.id;
    if (localStorage.getItem(adoptionKey)) adopt.hidden = true;
    adopt.addEventListener("click",async () => {
      adopt.disabled = true;
      try {
        const guest = validateProgressBackup({
          format:backupFormat,version:backupVersion,progress:readProgressStorage(localStorage)
        });
        mergeProgressBackup(storage,guest);
        localStorage.setItem(adoptionKey,"1");
        adopt.hidden = true;
        status.textContent = "Avance de este navegador importado a tu cuenta.";
        await storage.flush();
      } catch {
        status.textContent = "No se pudo importar el avance de este navegador.";
      } finally {
        adopt.disabled = false;
      }
    });
    const signout = document.getElementById("account-signout");
    signout.addEventListener("click",async () => {
      signout.disabled = true;
      try {
        if (!(await storage.flush())) {
          status.textContent = "Tu avance aún está pendiente. Vuelve a intentar sincronizar antes de cerrar sesión.";
          signout.disabled = false;
          return;
        }
        const {error} = await client.auth.signOut({scope:"local"});
        if (error) throw error;
        location.reload();
      } catch {
        status.textContent = "No se pudo cerrar la sesión. Vuelve a intentarlo.";
        signout.disabled = false;
      }
    });
    await storage.synchronize(true);
    return;
  }

  const sendForm = document.getElementById("account-send");
  const verifyForm = document.getElementById("account-verify");
  const emailInput = document.getElementById("account-email");
  const codeInput = document.getElementById("account-code");
  let requestedEmail;
  sendForm.hidden = false;
  sendForm.addEventListener("submit",async event => {
    event.preventDefault();
    const button = sendForm.querySelector("button");
    button.disabled = true;
    const email = emailInput.value.trim();
    try {
      const {error} = await client.auth.signInWithOtp({email});
      if (error) throw error;
      requestedEmail = email;
      status.textContent = "Revisa el correo de " + email + " y escribe el código.";
      verifyForm.hidden = false;
      codeInput.value = "";
      codeInput.focus();
    } catch (error) {
      status.textContent = error.status === 429
        ? "Espera un momento antes de pedir otro código."
        : "No se pudo enviar el código. Revisa el correo e inténtalo de nuevo.";
    } finally {
      button.disabled = false;
    }
  });
  verifyForm.addEventListener("submit",async event => {
    event.preventDefault();
    const button = verifyForm.querySelector("button");
    button.disabled = true;
    try {
      const {error} = await client.auth.verifyOtp({email:requestedEmail,token:codeInput.value.trim(),type:"email"});
      if (error) throw error;
      location.reload();
    } catch {
      status.textContent = "No se pudo verificar el código. Revisa los dígitos o solicita uno nuevo.";
      codeInput.select();
      button.disabled = false;
    }
  });
}
