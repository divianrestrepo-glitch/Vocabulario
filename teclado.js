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
  thi:"てぃ",dhi:"でぃ",dhu:"でゅ",twu:"とぅ",dwu:"どぅ",tsa:"つぁ",tsi:"つぃ",tse:"つぇ",tso:"つぉ"
};
for (const [prefix,base] of Object.entries({
  ky:"き",gy:"ぎ",sy:"し",zy:"じ",jy:"じ",ty:"ち",cy:"ち",dy:"ぢ",ny:"に",hy:"ひ",by:"び",py:"ぴ",my:"み",ry:"り",fy:"ふ"
})) {
  kanaStrokes[prefix + "a"] = base + "ゃ";
  kanaStrokes[prefix + "u"] = base + "ゅ";
  kanaStrokes[prefix + "o"] = base + "ょ";
}
for (const [stroke,kana] of Object.entries({a:"ぁ",i:"ぃ",u:"ぅ",e:"ぇ",o:"ぉ",ya:"ゃ",yu:"ゅ",yo:"ょ",wa:"ゎ",tu:"っ",tsu:"っ"})) {
  kanaStrokes["x" + stroke] = kanaStrokes["l" + stroke] = kana;
}

// Return the raw position at each caret position in the displayed hiragana.
function keyboardReading(source, commit) {
  const letters = source.toLowerCase();
  const offsets = [0];
  let value = "";
  for (let i=0;i<letters.length;) {
    const first = letters[i];
    const second = letters[i+1] ?? "";
    const third = letters[i+2] ?? "";
    let consumed = 1;
    let kana = first;
    if (first === "-") {
      kana = "ー";
    } else if (first === "n" && second === "'") {
      kana = "ん";
      consumed = 2;
    } else if (first === "n" && second === "n" && !/^[aiueo]$/.test(third)) {
      // Keep a y-syllable separate. Vowels can still start na, ni, nu, ne or no.
      kana = "ん";
      consumed = 2;
    } else if (first === "n" && (second && !/^[aiueoy]$/.test(second) || !second && commit)) {
      kana = "ん";
    } else if (first === second && /^[bcdfghjkmprstvz]$/.test(first) || first === "t" && second === "c" && third === "h") {
      kana = "っ";
    } else {
      for (let length=Math.min(4,letters.length-i);length>=1;length-=1) {
        const chunk = letters.slice(i,i+length);
        if (Object.hasOwn(kanaStrokes,chunk)) {
          kana = kanaStrokes[chunk];
          consumed = length;
          break;
        }
      }
    }
    value += kana;
    for (let index=1;index<=kana.length;index+=1) {
      offsets.push(i + Math.ceil(index * consumed / kana.length));
    }
    i += consumed;
  }
  return {value,offsets};
}

function createStudyKeyboard(input, panel) {
  const letters = ["qwertyuiop","asdfghjkl","zxcvbnm"];
  let spanish;
  let numbers = false;
  let source = "";
  let offsets = [0];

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

  function display(caret, done = false) {
    const result = spanish ? {value:source, offsets:Array.from({length:source.length+1},(_,i)=>i)}
      : keyboardReading(source,done);
    offsets = result.offsets;
    input.value = result.value;
    const position = offsets.findLastIndex(index => index <= caret);
    input.setSelectionRange(position,position);
  }

  function edit(key) {
    if (input.disabled) return false;
    const start = input.selectionStart ?? input.value.length;
    const end = input.selectionEnd ?? start;
    let from = offsets[start] ?? source.length;
    let to = offsets[end] ?? from;
    let replacement = "";
    if (key === "Backspace") {
      if (from === to) from = offsets[Math.max(0,start-1)] ?? from;
    } else if (key === "Delete") {
      if (from === to) to = offsets[Math.min(end+1,offsets.length-1)] ?? to;
    } else {
      const accepted = spanish ? /^[a-záéíóúñü0-9 -]$/iu : /^[a-z '-]$/i;
      if (!accepted.test(key)) return false;
      replacement = key;
    }
    source = source.slice(0,from) + replacement + source.slice(to);
    display(from + replacement.length);
    input.removeAttribute("aria-invalid");
    return true;
  }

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
  input.addEventListener("keydown", event => {
    if (event.isComposing || event.ctrlKey || event.metaKey || event.altKey) return;
    if (event.key === "Enter") {
      event.preventDefault();
      input.form.requestSubmit();
    } else if (edit(event.key)) {
      event.preventDefault();
    }
  });

  return {
    reset(asksMeaning) {
      source = "";
      if (spanish !== asksMeaning) {
        numbers = false;
        spanish = asksMeaning;
        draw();
      }
      input.lang = spanish ? "es" : "ja";
      display(0);
      panel.hidden = false;
    },
    commit() {
      display(source.length,true);
      return input.value;
    },
    hide() { panel.hidden = true; }
  };
}
