(() => {
  const controlSelector = "button, input[type=\"button\"], input[type=\"submit\"], input[type=\"reset\"], input[type=\"checkbox\"], input[type=\"radio\"], summary, [role=\"button\"], a[href]:is(.module-link, .progress-transfer-link, .home-link, .site-home, .back-lessons, .cumulative-link, .lesson-card, .brand, .site-brand)";
  const navigationSelector = "a[href]:is(.module-link, .progress-transfer-link, .home-link, .site-home, .back-lessons, .cumulative-link, .lesson-card, .brand, .site-brand)";
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  const activeAnimations = new WeakMap();
  const soundedClicks = new WeakSet();
  const clickTime = 0.045;
  let audio;
  let navigationTimer;

  function playClick(control) {
    const AudioEngine = window.AudioContext || window.webkitAudioContext;
    if (!AudioEngine) return false;

    try {
      audio ??= new AudioEngine();
      if (audio.state !== "running") audio.resume().catch(() => {});

      const oscillator = audio.createOscillator();
      const gain = audio.createGain();
      const start = audio.currentTime;
      const volume = control.matches(".study-key") ? 0.035 : 0.055;
      const end = start + clickTime;
      oscillator.frequency.setValueAtTime(630, start);
      oscillator.frequency.exponentialRampToValueAtTime(375, end);
      gain.gain.setValueAtTime(0.001, start);
      gain.gain.linearRampToValueAtTime(volume, start + 0.005);
      gain.gain.exponentialRampToValueAtTime(0.001, end);
      oscillator.connect(gain);
      gain.connect(audio.destination);
      oscillator.onended = () => {
        oscillator.disconnect();
        gain.disconnect();
      };
      oscillator.start(start);
      oscillator.stop(end);
      return true;
    } catch {
      return false;
    }
  }

  document.addEventListener("click", event => {
    if (!event.isTrusted || !(event.target instanceof Element)) return;
    const control = event.target.closest(controlSelector);
    if (!control || control.closest(":disabled, [aria-disabled='true'], [inert]")) return;

    if (!reducedMotion.matches && control.animate) {
      activeAnimations.get(control)?.cancel();
      activeAnimations.set(control, control.animate(
        [{scale: 0.98}, {scale: 1}],
        {duration: 145, easing: "ease-out"}
      ));
    }

    // Meguru already plays its own sound in both views.
    if (!control.matches("[data-meguru]") && playClick(control)) soundedClicks.add(event);
  }, {capture: true});

  // Give the click time to play before replacing the current page.
  window.addEventListener("click", event => {
    if (!soundedClicks.has(event) || event.defaultPrevented || event.button !== 0 ||
        event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    const link = event.target.closest(navigationSelector);
    const target = link?.target || document.querySelector("base[target]")?.target;
    if (!link || link.hasAttribute("download") || (target && target.toLowerCase() !== "_self")) return;

    const destination = new URL(link.href);
    if (destination.origin !== location.origin || !["http:", "https:"].includes(destination.protocol)) return;
    if (destination.pathname === location.pathname && destination.search === location.search && destination.hash) return;

    event.preventDefault();
    clearTimeout(navigationTimer);
    navigationTimer = setTimeout(() => location.assign(destination.href), clickTime * 1000 + 20);
  });
})();
