function showLessonCelebration({nextLesson,newlyUnlocked,finalLesson}) {
  const dialog = document.getElementById("lesson-celebration");
  const mascot = document.querySelector("[data-meguru]");
  const dancer = dialog.querySelector(".lesson-dancer");
  const title = dialog.querySelector("h2");
  const detail = dialog.querySelector(".celebration-detail");
  const next = dialog.querySelector("a");
  const confetti = dialog.querySelector(".confetti");
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let flight;

  title.textContent = newlyUnlocked ? "¡Siguiente lección desbloqueada!"
    : finalLesson ? "¡Completaste las 25 lecciones!"
    : "¡Completaste la última ronda!";
  detail.textContent = nextLesson ? nextLesson.title : "";
  detail.hidden = !nextLesson;
  next.hidden = !nextLesson;
  if (nextLesson) next.href = nextLesson.url;

  const figure = mascot.querySelector(".meguru-figure").cloneNode(true);
  dancer.replaceChildren(figure);
  if (!reducedMotion) {
    let origin = mascot.getBoundingClientRect();
    if (origin.top < 0 || origin.bottom > innerHeight) {
      mascot.scrollIntoView({block:"center",behavior:"instant"});
      origin = mascot.getBoundingClientRect();
    }
    dialog.classList.add("arriving");
    dialog.showModal();
    const landing = dancer.getBoundingClientRect();
    mascot.classList.add("meguru-in-flight");
    const x = origin.left - landing.left + (origin.width - landing.width) / 2;
    const y = origin.top - landing.top + (origin.height - landing.height) / 2;
    const scale = origin.width / landing.width;
    flight = dancer.animate([
      {transform:"translate(" + x + "px," + y + "px) scale(" + scale + ")"},
      {transform:"translate(" + x * .45 + "px," + (y * .45 - 62) + "px) scale(1.13) rotate(-12deg)",offset:.54},
      {transform:"translate(0, 4px) scale(1.13,.87)",offset:.91},
      {transform:"none"}
    ],{duration:720,easing:"cubic-bezier(.32,.05,.4,1)"});
    flight.onfinish = () => {
      dialog.classList.remove("arriving");
      dancer.classList.add("dancing");
      scatterCelebrationConfetti(confetti);
    };
  } else {
    dialog.showModal();
  }

  dialog.addEventListener("close",() => {
    flight?.cancel();
    dialog.classList.remove("arriving");
    dancer.classList.remove("dancing");
    mascot.classList.remove("meguru-in-flight");
    confetti.replaceChildren();
    document.getElementById("done-title").focus();
  },{once:true});
}

let lastAnswerSound;
function playAnswerSound(correct) {
  const sound = document.getElementById(correct ? "answer-correct-sound" : "answer-incorrect-sound");
  lastAnswerSound?.pause();
  sound.currentTime = 0;
  lastAnswerSound = sound;
  sound.play().catch(() => {});
}
