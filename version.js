const siteVersion = "1.8.0";

document.querySelectorAll("[data-version]").forEach(label => {
  label.textContent = "Versión " + siteVersion;
});
