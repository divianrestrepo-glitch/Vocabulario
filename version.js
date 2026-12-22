const siteVersion = "1.14.47";

document.querySelectorAll("[data-version]").forEach(label => {
  label.textContent = "Versión " + siteVersion;
});
