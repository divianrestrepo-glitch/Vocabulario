const siteVersion = "1.14.10";

document.querySelectorAll("[data-version]").forEach(label => {
  label.textContent = "Versión " + siteVersion;
});
