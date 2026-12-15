function initLearnedNotebook(lessons) {
  const byId = id => document.getElementById("notebook-" + id);
  const open = byId("open");
  const dialog = byId("dialog");
  const label = byId("total");
  const picker = byId("lesson");
  const navigation = byId("navigation");
  const body = byId("body");
  const sheet = byId("sheet");
  const title = byId("sheet-title");
  const words = byId("words");
  const empty = byId("empty");
  const previous = byId("previous");
  const next = byId("next");
  const position = byId("position");
  const paper = byId("sound");
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  const total = lessons.reduce((sum,lesson) => sum + lesson.cards.length,0);
  let page = 0;
  let turn;

  label.textContent = total === 1 ? "1 palabra dominada" : total + " palabras dominadas";
  body.hidden = !lessons.length;
  empty.hidden = Boolean(lessons.length);
  picker.replaceChildren(...lessons.map((lesson,index) => new Option(lesson.label,String(index))));

  function render() {
    const {title:lessonTitle,cards} = lessons[page];
    title.textContent = lessonTitle;
    words.replaceChildren(...cards.map(card => {
      const row = document.createElement("li");
      const japanese = document.createElement("span");
      const term = document.createElement("strong");
      term.lang = "ja";
      term.textContent = card.term;
      japanese.append(term);
      if (card.kana !== card.term) {
        const reading = document.createElement("small");
        reading.lang = "ja";
        reading.textContent = card.kana;
        japanese.append(reading);
      }
      const meaning = document.createElement("span");
      meaning.textContent = card.meaning;
      row.append(japanese,meaning);
      return row;
    }));
    picker.value = String(page);
    previous.disabled = page === 0;
    next.disabled = page === lessons.length - 1;
    navigation.hidden = lessons.length <= 1;
    position.textContent = "Página " + (page + 1) + " de " + lessons.length;
    byId("scroll").scrollTop = 0;
  }

  function goTo(target) {
    if (target === page || target < 0 || target >= lessons.length) return;
    const forward = target > page;
    const focused = document.activeElement;
    page = target;
    turn?.cancel();
    render();
    if (!reducedMotion.matches) {
      turn = sheet.animate([
        {transform:"perspective(900px) rotateY(" + (forward ? 15 : -15) + "deg)", opacity:.5},
        {transform:"perspective(900px) rotateY(0deg)", opacity:1}
      ],{duration:340,easing:"cubic-bezier(.17,.7,.25,1)"});
    }
    paper.currentTime = 0;
    paper.play().catch(() => {});

    if (focused === previous && previous.disabled) next.focus();
    else if (focused === next && next.disabled) previous.focus();
  }

  open.addEventListener("click",() => {
    if (lessons.length) render();
    dialog.showModal();
  });
  dialog.addEventListener("close",() => {
    turn?.cancel();
    paper.pause();
    open.focus({preventScroll:true});
  });
  picker.addEventListener("change",() => goTo(Number(picker.value)));
  previous.addEventListener("click",() => goTo(page - 1));
  next.addEventListener("click",() => goTo(page + 1));
  dialog.addEventListener("keydown",event => {
    if (event.target === picker || event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      goTo(page + (event.key === "ArrowLeft" ? -1 : 1));
    }
  });
}
