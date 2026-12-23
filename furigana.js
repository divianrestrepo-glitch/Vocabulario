const furiganaTokens = /[\p{Script=Han}々0-9０-９]+|[^\p{Script=Han}々0-9０-９]+/gu;
const furiganaKanji = /[\p{Script=Han}々]/u;
const kanaOnlyForFurigana = value => toHiragana(value.normalize("NFKC")).replace(/[^\p{Script=Hiragana}ー]/gu,"");

function furiganaWordParts(text,reading) {
  const remaining = kanaOnlyForFurigana(reading);
  const tokens = text.match(furiganaTokens) ?? [];
  function align(index,offset) {
    if (index === tokens.length) return offset === remaining.length ? [] : null;
    const token = tokens[index];
    if (!furiganaKanji.test(token)) {
      const literal = kanaOnlyForFurigana(spoken(token));
      if (!remaining.startsWith(literal,offset)) return null;
      const tail = align(index+1,offset+literal.length);
      return tail && [[token],...tail];
    }
    for (let end=offset+1; end<=remaining.length; end++) {
      const tail = align(index+1,end);
      if (tail) return [[token,remaining.slice(offset,end)],...tail];
    }
    return null;
  }
  return remaining && align(0,0);
}

function furiganaCardParts(card) {
  if (!furiganaKanji.test(card.term)) return null;
  const separators = /([、,／/（(）)])/u;
  const written = card.term.split(separators);
  const reading = card.rubyReading ?? card.kana;
  const splitReading = reading.split(separators);
  if (written.length > 1 && written.length === splitReading.length) {
    const groups = written.map((part,index) => furiganaKanji.test(part)
      ? furiganaWordParts(part,splitReading[index]) : [[part]]);
    if (groups.every(Boolean)) return groups.flat();
  }
  for (const variant of [reading,...card.allowed]) {
    const parts = furiganaWordParts(card.term,variant);
    if (parts) return parts;
  }
  const alternatives = card.term.split(/([、,])/u);
  if (alternatives.length > 1) {
    const groups = alternatives.map((part,index) => index % 2
      ? [[part]] : furiganaWordParts(part,reading));
    if (groups.every(Boolean)) return groups.flat();
  }
  return null;
}

// Readings as they occur in the Japanese examples. Verb endings stay outside the ruby.
const exampleFurigana = {
  学生:"がくせい",先生:"せんせい",方:"かた",田中:"たなか",山田:"やまだ",父:"ちち",日本人:"にほんじん",
  質問:"しつもん",教師:"きょうし",妹:"いもうと",兄:"あに",会社員:"かいしゃいん",銀行:"ぎんこう",
  社員:"しゃいん",姉:"あね",銀行員:"ぎんこういん",母:"はは",医者:"いしゃ",研究者:"けんきゅうしゃ",
  大学:"だいがく",駅:"えき",近:"ちか",病院:"びょういん",弟:"おとうと",七歳:"ななさい",初:"はじ",
  来:"き",願:"ねが",失礼:"しつれい",名前:"なまえ",韓国:"かんこく",中国:"ちゅうごく",日本:"にほん",
  本:"ほん",傘:"かさ",自転車:"じてんしゃ",受付:"うけつけ",座:"すわ",手洗:"てあら",毎朝七時:"まいあさしちじ",
  起:"お",今日:"きょう",早:"はや",寝:"ね",月曜日:"げつようび",金曜日:"きんようび",働:"はたら",
  大変:"たいへん",明日:"あした",学校:"がっこう",行:"い",友達:"ともだち",六時:"ろくじ",家:"いえ",
  帰:"かえ",電車:"でんしゃ",三番線:"さんばんせん",朝:"あさ",食:"た",水:"みず",飲:"の",
  牛乳:"ぎゅうにゅう",入:"い",何:"なん",紙:"かみ",二:"ふた",切:"き",手紙:"てがみ",送:"おく",
  貸:"か",借:"か",上:"あ",中:"なか",部屋:"へや",図書館:"としょかん",静:"しず",日曜日:"にちようび",
  市場:"いちば",歌手:"かしゅ",有名:"ゆうめい",近所:"きんじょ",人:"ひと",親切:"しんせつ",
  元気:"げんき",土曜日:"どようび",暇:"ひま",便利:"べんり",大:"おお",買:"か",小:"ちい",持:"も",
  新:"あたら",靴:"くつ",古:"ふる",椅子:"いす",天気:"てんき",悪:"わる",外:"そと",暑:"あつ",
  茶:"ちゃ",熱:"あつ",今朝:"けさ",寒:"さむ",冷:"つめ",問題:"もんだい",難:"むずか",一番:"いちばん",
  易:"やさ",時計:"とけい",高:"たか",安:"やす",低:"ひく",今週:"こんしゅう",忙:"いそが",遊:"あそ",
  楽:"たの",白:"しろ",着:"き",黒:"くろ",赤:"あか",青:"あお",使:"つか",公園:"こうえん",桜:"さくら",
  見:"み",山:"やま",町:"まち",店:"みせ",物:"もの",好:"す",所:"ところ",寮:"りょう",住:"す",昼:"ひる",
  生活:"せいかつ",仕事:"しごと",音楽:"おんがく",聞:"き",広:"ひろ",明:"あか",軽:"かる",久:"ひさ",
  少:"すこ",考:"かんが",一杯:"いっぱい",十時:"じゅうじ",遅:"おそ",今度:"こんど",出:"で",疲:"つか",
  少々:"しょうしょう",待:"ま",信号:"しんごう",右:"みぎ",曲:"ま",引:"ひ",大事:"だいじ",探:"さが",世話:"せわ"
};

function furiganaExampleParts(text) {
  const tokens = text.match(furiganaTokens) ?? [];
  return tokens.map((token,index) => {
    if (!furiganaKanji.test(token)) return [token];
    if (token === "入" && tokens[index+1]?.startsWith("っ")) return [token,"はい"];
    return [token,exampleFurigana[token]];
  });
}

function renderFurigana(element,parts) {
  element.replaceChildren(...parts.map(([text,reading]) => {
    if (!reading) return document.createTextNode(text);
    const ruby = document.createElement("ruby");
    const annotation = document.createElement("rt");
    annotation.textContent = reading;
    ruby.append(document.createTextNode(text),annotation);
    return ruby;
  }));
}
