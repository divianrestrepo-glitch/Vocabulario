const kanaStrokes = {
  a:"あ",i:"い",u:"う",e:"え",o:"お",
  ka:"か",ki:"き",ku:"く",ke:"け",ko:"こ",ga:"が",gi:"ぎ",gu:"ぐ",ge:"げ",go:"ご",
  sa:"さ",shi:"し",si:"し",su:"す",se:"せ",so:"そ",za:"ざ",ji:"じ",zi:"じ",zu:"ず",ze:"ぜ",zo:"ぞ",
  ta:"た",chi:"ち",ti:"ち",tsu:"つ",tu:"つ",te:"て",to:"と",da:"だ",di:"ぢ",du:"づ",de:"で",do:"ど",
  na:"な",ni:"に",nu:"ぬ",ne:"ね",no:"の",ha:"は",hi:"ひ",fu:"ふ",hu:"ふ",he:"へ",ho:"ほ",
  ba:"ば",bi:"び",bu:"ぶ",be:"べ",bo:"ぼ",pa:"ぱ",pi:"ぴ",pu:"ぷ",pe:"ぺ",po:"ぽ",
  ma:"ま",mi:"み",mu:"む",me:"め",mo:"も",ya:"や",yu:"ゆ",yo:"よ",
  ra:"ら",ri:"り",ru:"る",re:"れ",ro:"ろ",wa:"わ",wi:"うぃ",we:"うぇ",wo:"を",
  sha:"しゃ",shu:"しゅ",sho:"しょ",cha:"ちゃ",chu:"ちゅ",cho:"ちょ",ja:"じゃ",ju:"じゅ",jo:"じょ",
  she:"しぇ",che:"ちぇ",je:"じぇ",fa:"ふぁ",fi:"ふぃ",fe:"ふぇ",fo:"ふぉ",
  va:"ゔぁ",vi:"ゔぃ",vu:"ゔ",ve:"ゔぇ",vo:"ゔぉ",ye:"いぇ",
  tha:"てゃ",thi:"てぃ",thu:"てゅ",the:"てぇ",tho:"てょ",dha:"でゃ",dhi:"でぃ",dhu:"でゅ",dhe:"でぇ",dho:"でょ",
  twu:"とぅ",dwu:"どぅ",tsa:"つぁ",tsi:"つぃ",tse:"つぇ",tso:"つぉ",ca:"か",ci:"し",cu:"く",ce:"せ",co:"こ",
  qa:"くぁ",qi:"くぃ",qu:"く",qe:"くぇ",qo:"くぉ",wha:"うぁ",whi:"うぃ",whu:"う",whe:"うぇ",who:"うぉ",wu:"う",xn:"ん"
};
for (const [prefix,base] of Object.entries({
  ky:"き",gy:"ぎ",sy:"し",zy:"じ",jy:"じ",ty:"ち",cy:"ち",dy:"ぢ",ny:"に",hy:"ひ",by:"び",py:"ぴ",my:"み",ry:"り",fy:"ふ"
})) {
  kanaStrokes[prefix + "a"] = base + "ゃ";
  kanaStrokes[prefix + "u"] = base + "ゅ";
  kanaStrokes[prefix + "o"] = base + "ょ";
  kanaStrokes[prefix + "i"] = base + "ぃ";
  kanaStrokes[prefix + "e"] = base + "ぇ";
}
for (const [stroke,kana] of Object.entries({a:"ぁ",i:"ぃ",u:"ぅ",e:"ぇ",o:"ぉ",ya:"ゃ",yu:"ゅ",yo:"ょ",wa:"ゎ",tu:"っ",tsu:"っ"})) {
  kanaStrokes["x" + stroke] = kanaStrokes["l" + stroke] = kana;
}

// Convert only the unconverted letters. Already committed kana pass through intact.
function keyboardReading(source, commit = false) {
  const letters = source.replace(/[A-Z]/g, letter => letter.toLowerCase());
  const offsets = [0];
  let value = "";
  let nasalAtEnd = false;
  for (let i = 0; i < letters.length;) {
    const first = letters[i];
    const second = letters[i + 1] ?? "";
    const third = letters[i + 2] ?? "";
    let consumed = 1;
    let kana = source[i];
    if (first === "-") {
      kana = "ー";
    } else if (first === "n" && (second === "'" || second === "’")) {
      kana = "ん";
      consumed = 2;
    } else if (first === "n" && second === "n" && !/^[aiueoy]$/.test(third)) {
      kana = "ん";
      consumed = 2;
      nasalAtEnd = !commit && i + consumed === letters.length;
    } else if (first === "n" && !/^[aiueoy]$/.test(second) &&
               (commit || (second && !/[\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Han}]/u.test(second)))) {
      kana = "ん";
    } else if (first === "m" && /^[bp]$/.test(second)) {
      // In familiar romanizations such as shimbun, m represents the nasal ん.
      kana = "ん";
    } else if ((first === second && /^[bcdfghjklmpqrstvwxyz]$/.test(first)) ||
               (first === "t" && second === "c" && third === "h")) {
      kana = "っ";
    } else {
      const limit = Math.min(4, letters.length - i);
      for (let length = limit; length >= 1; length--) {
        const stroke = letters.slice(i, i + length);
        if (Object.hasOwn(kanaStrokes, stroke)) {
          kana = kanaStrokes[stroke];
          consumed = length;
          break;
        }
      }
    }
    for (let position = 1; position <= consumed; position++) {
      offsets.push(value.length + Math.ceil(position * kana.length / consumed));
    }
    value += kana;
    i += consumed;
  }
  return {value, offsets, nasalAtEnd};
}

function createStudyKeyboard(input, panel) {
  const letters = ["qwertyuiop","asdfghjkl","zxcvbnm"];
  let spanish;
  let numbers = false;
  let composing = false;
  let nasalTail = null;

  // Keep the on-screen keyboard usable on touch screens without opening two keyboards.
  if (matchMedia("(hover: none) and (pointer: coarse)").matches) input.inputMode = "none";

  function draw() {
    function row(keys) {
      const container = document.createElement("div");
      container.className = "study-keys";
      for (const [key,label,name] of keys) {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "light study-key";
        button.dataset.key = key;
        button.textContent = label ?? key;
        if (name) button.setAttribute("aria-label",name);
        if (key === "numbers") button.setAttribute("aria-pressed",String(numbers));
        container.append(button);
      }
      return container;
    }

    const rows = letters.map(text => [...text].map(letter => [letter]));
    rows[2].push(["Backspace","⌫","Borrar"]);
    const controls = spanish
      ? [["numbers",numbers ? "ABC" : "123",numbers ? "Mostrar letras" : "Mostrar números"],
        ...[...(numbers ? "0123456789" : "ñáéíóúü")].map(letter => [letter])]
      : [["'","’","Apóstrofo"],["-","−","Guion de vocal larga"]];
    if (spanish && numbers) rows.unshift(controls.splice(1));
    rows.push([...controls,[" ","Espacio"]]);
    panel.replaceChildren(...rows.map(row));
  }

  function convertInput(commit = false) {
    if (spanish || composing) return;
    let source = input.value;
    let start = input.selectionStart ?? source.length;
    let end = input.selectionEnd ?? start;
    const direction = input.selectionDirection ?? "none";

    // An immediately appended vowel or y may use the second n of nn as its onset.
    // This supports common spellings such as konnichiha without reopening other kana.
    if (!commit && nasalTail && start === source.length && start === end &&
        source.startsWith(nasalTail) && /^[aiueoy]/i.test(source.slice(nasalTail.length))) {
      source = nasalTail + "n" + source.slice(nasalTail.length);
      start++;
      end++;
    }

    const result = keyboardReading(source, commit);
    nasalTail = result.nasalAtEnd ? result.value : null;
    if (result.value === input.value) return;
    input.value = result.value;
    input.setSelectionRange(result.offsets[start], result.offsets[end], direction);
  }

  function edit(key) {
    if (input.disabled || composing) return;
    let start = input.selectionStart ?? input.value.length;
    const end = input.selectionEnd ?? start;
    let replacement = key;
    if (key === "Backspace") {
      if (start === end) start = Math.max(0, start - 1);
      replacement = "";
    }
    input.setRangeText(replacement, start, end, "end");
    convertInput();
    input.removeAttribute("aria-invalid");
  }

  input.addEventListener("compositionstart", () => {
    composing = true;
    nasalTail = null;
  });
  input.addEventListener("compositionend", () => {
    composing = false;
    convertInput();
    input.removeAttribute("aria-invalid");
  });
  input.addEventListener("input", event => {
    if (event.isComposing || composing) return;
    convertInput();
    input.removeAttribute("aria-invalid");
  });

  panel.addEventListener("pointerdown", event => {
    if (event.target.closest("button[data-key]")) event.preventDefault();
  });
  panel.addEventListener("click", event => {
    const button = event.target.closest("button[data-key]");
    if (!button || input.disabled) return;
    const {key} = button.dataset;
    if (key === "numbers") {
      numbers = !numbers;
      draw();
      if (!event.detail) panel.querySelector('[data-key="numbers"]').focus();
      else input.focus({preventScroll:true});
      return;
    }
    if (event.detail) input.focus({preventScroll:true});
    edit(key);
  });
  return {
    reset(asksMeaning) {
      input.value = "";
      composing = false;
      nasalTail = null;
      if (spanish !== asksMeaning) {
        numbers = false;
        spanish = asksMeaning;
        draw();
      }
      input.lang = spanish ? "es" : "ja";
      input.setSelectionRange(0, 0);
      panel.hidden = false;
    },
    commit() {
      convertInput(true);
      return input.value;
    },
    hide() { panel.hidden = true; }
  };
}
