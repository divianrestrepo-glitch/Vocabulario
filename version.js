const siteVersion = "1.14.35";

document.querySelectorAll("[data-version]").forEach(label => {
  label.textContent = "Versión " + siteVersion;
});
