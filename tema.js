(() => {
  const key = "discamus-theme";
  const root = document.documentElement;
  const themeColor = document.querySelector('meta[name="theme-color"]');
  let toggle;
  let theme = "light";

  try {
    if (localStorage.getItem(key) === "dark") theme = "dark";
  } catch {
    // The theme remains usable for the current page without storage.
  }

  function applyTheme(value) {
    theme = value === "dark" ? "dark" : "light";
    const dark = theme === "dark";
    root.dataset.theme = theme;
    themeColor.content = dark ? "#241920" : "#f8dce5";
    if (toggle) {
      toggle.querySelector("[data-theme-icon]").textContent = dark ? "☼" : "☾";
      toggle.querySelector("[data-theme-label]").textContent = dark ? "Claro" : "Oscuro";
      toggle.setAttribute("aria-label",dark ? "Cambiar a modo claro" : "Cambiar a modo oscuro");
    }
  }

  applyTheme(theme);
  document.addEventListener("DOMContentLoaded",() => {
    toggle = document.querySelector("[data-theme-toggle]");
    toggle.addEventListener("click",() => {
      applyTheme(theme === "dark" ? "light" : "dark");
      try { localStorage.setItem(key,theme); } catch {}
    });
    applyTheme(theme);
    toggle.hidden = false;
  });
  window.addEventListener("storage",event => {
    if (event.key === key || event.key === null) applyTheme(event.newValue);
  });
})();
