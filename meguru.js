const meguruGiggle = new Audio(new URL("risita-meguru.mp3",document.currentScript.src));
const meguruMotion = matchMedia("(prefers-reduced-motion: reduce)");

document.querySelectorAll("[data-meguru]").forEach(mascot => {
  let laughTimer;
  mascot.addEventListener("pointermove",event => {
    if (event.pointerType === "touch" || meguruMotion.matches) return;
    const box = mascot.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width * 2 - 1;
    const y = (event.clientY - box.top) / box.height * 2 - 1;
    const distance = Math.max(1,Math.hypot(x,y));
    mascot.style.setProperty("--gaze-x",x / distance * 47 + "%");
    mascot.style.setProperty("--gaze-y",y / distance * 47 + "%");
  });
  mascot.addEventListener("pointerleave",() => {
    mascot.style.removeProperty("--gaze-x");
    mascot.style.removeProperty("--gaze-y");
  });
  mascot.addEventListener("click",() => {
    meguruGiggle.currentTime = 0;
    meguruGiggle.play().catch(() => {});
    mascot.classList.add("laughing");
    clearTimeout(laughTimer);
    laughTimer = setTimeout(() => mascot.classList.remove("laughing"),570);
  });
});
