// Catalan sounds and spelling, for the Sounds tab. The alphabet is the English one with a few marks; what changes is
// what the letters say. Each card teaches a sound.
//
// Each item is one sound.
//   th      – how it is written (shown big)
//   name    – a key word with it, said by the Catalan voice
//   rom     – the key word in the pronunciation guide (from app/lang.js)
//   kind    – 'vowel', 'cons' or 'end'
//   sound   – the sound in the guide, short: shown big on the card
//   say     – what the English narrator says about it
//   example – a phrase with it {th, en}
//   mark    – where the sound is in the key word and the example, as 'casa:3-4', to light it up
// Every example should be checked by a native speaker (docs/REVIEW.md).

(() => {
  const S = (kind, th, name, sound, say, example, more = {}) => ({ id: 'L:' + th + (kind === 'end' ? '-end' : ''), th, name, kind, sound, say, example, ...more });
  const ex = (th, en) => ({ th, en });

  window.LETTERS = {
    groups: [
      {
        key: 'vowels', title: "Sounds 1 · The vowels",
        items: [
          S('vowel', "a", "casa", "uh", "When it isn't strong, a is a quiet uh, like the a of about: casa, a house", ex("hola", "hello"), { mark: ["casa:3-4", "hola:3-4"] }),
          S('vowel', "e", "mare", "uh", "A quiet e is the very same uh: pare, father, and mare, mother, both end in it", ex("pare", "father"), { mark: ["mare:3-4", "pare:3-4"] }),
          S('vowel', "o", "dormir", "oo", "A quiet o is said oo: dormir, to sleep, is door-mee", ex("comprar", "to buy"), { mark: ["dormir:1-2", "comprar:1-2"] }),
          S('vowel', "è", "cafè", "eh", "With the mark leaning back, open your mouth wide: the e of bet", ex("què", "what"), { mark: ["cafè:3-4", "què:2-3"] }),
          S('vowel', "é", "bé", "eh (closed)", "With the mark leaning forward, the mouth is more closed, on the way to the ay of day, but short", ex("també", "also"), { mark: ["bé:1-2", "també:4-5"] }),
          S('vowel', "ò", "això", "aw", "With the mark leaning back, open it wide: the aw of law, short", ex("però", "but"), { mark: ["això:3-4", "però:3-4"] }),
        ],
      },
      {
        key: 'buzz', title: "Sounds 2 · The ones that buzz",
        items: [
          S('cons', "s", "casa", "z", "One s between two vowels buzzes like a bee: casa is KAH-zuh", ex("rosa", "a rose"), { mark: ["casa:2-3", "rosa:2-3"] }),
          S('cons', "ss", "passar", "s", "Two of them don't buzz: a plain s", ex("missa", "Mass"), { mark: ["passar:2-4", "missa:2-4"] }),
          S('cons', "ç", "plaça", "s", "A c with a tail is always s, as in façade", ex("començar", "to start"), { mark: ["plaça:3-4", "començar:5-6"] }),
          S('cons', "j", "jo", "zh", "J is the soft sound in the middle of measure", ex("ajuda", "help"), { mark: ["jo:0-1", "ajuda:1-2"] }),
          S('cons', "g", "Girona", "zh", "G before e or i makes the same sound as j", ex("germà", "a brother"), { note: "before a, o and u it is the g of go", mark: ["Girona:0-1", "germà:0-1"] }),
        ],
      },
      {
        key: 'shh', title: "Sounds 3 · x, ix, tj, ig",
        items: [
          S('cons', "x", "panxa", "sh", "X is usually sh, as when you ask for silence", ex("xoc", "a crash"), { note: "in words like taxi and exacte it is ks or gz", mark: ["panxa:3-4", "xoc:0-1"] }),
          S('cons', "ix", "baixo", "sh", "After a vowel, sh is spelled ix, and the i is silent", ex("caixer", "a cash machine"), { mark: ["baixo:2-4", "caixer:2-4"] }),
          S('cons', "tj", "platja", "j", "Tj and tg are the j of jam", ex("metge", "a doctor"), { mark: ["platja:3-5", "metge:2-4"] }),
          S('cons', "ig", "mig", "ch", "At the end of a word, ig is ch: mig, half, is meech", ex("vaig", "I go"), { mark: ["mig:1-3", "vaig:2-4"] }),
          S('cons', "tx", "cotxe", "ch", "Tx is always the ch of church", ex("dutxa", "a shower"), { mark: ["cotxe:2-4", "dutxa:2-4"] }),
        ],
      },
      {
        key: 'l-and-n', title: "Sounds 4 · ll, l·l, ny, qu",
        items: [
          S('cons', "ll", "vull", "ly", "Lay the middle of your tongue flat against the roof of your mouth and say ly in one go, as in million. It can end a word", ex("llibre", "a book"), { mark: ["vull:2-4", "llibre:0-2"] }),
          S('cons', "l·l", "pel·lícula", "l", "Two l's with a dot in the middle are said as one plain l", ex("al·lèrgic", "allergic"), { mark: ["pel·lícula:2-5", "al·lèrgic:1-4"] }),
          S('cons', "ny", "any", "ny", "The ny of canyon, and it can end a word", ex("lluny", "far"), { mark: ["any:1-3", "lluny:3-5"] }),
          S('cons', "qu", "què", "k", "Before e and i, qu is k", ex("aquí", "here"), { note: "before a you hear the u: quan, when, is kwahn", mark: ["què:0-2", "aquí:1-3"] }),
        ],
      },
      {
        key: 'silent', title: "Sounds 5 · How words end",
        items: [
          S('end', "r", "carrer", "silent", "An r at the end is hardly ever said: carrer, a street, is kuh-REH", ex("dinar", "lunch"), { note: "you do hear it in mar, the sea, and car, expensive", mark: ["carrer:5-6", "dinar:4-5"] }),
          S('end', "t", "molt", "silent", "A t after n or l is silent: molt, very, is mohl", ex("content", "happy"), { mark: ["molt:3-4", "content:6-7"] }),
          S('end', "d", "fred", "t", "A d at the end is said t", ex("retard", "a delay"), { mark: ["fred:3-4", "retard:5-6"] }),
          S('end', "h", "hola", "silent", "H is always silent", ex("hora", "an hour"), { mark: ["hola:0-1", "hora:0-1"] }),
          S('end', "v", "vi", "b", "In Barcelona v and b are the same sound: vi, wine, is bee", ex("vuit", "eight"), { note: "in Valencia and Mallorca many people keep them apart", mark: ["vi:0-1", "vuit:0-1"] }),
        ],
      },
    ],
  };

  // The pronunciation guide comes from app/lang.js.
  for (const g of window.LETTERS.groups) for (const it of g.items) {
    it.rom = window.LANG.romanize(it.name);
    it.example.rom = window.LANG.romanize(it.example.th);
  }
})();
