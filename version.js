const siteVersion = "1.14.28";

document.querySelectorAll("[data-version]").forEach(label => {
  label.textContent = "Versión " + siteVersion;
});
