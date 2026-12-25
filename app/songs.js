// Songs for the Song tab. Only words that are free to use: old songs whose writers died long ago, traditional
// children's songs, and a Bible verse from an old translation. (A modern song needs its writer's permission;
// one without it can still be "words only", with sections: [], teaching its vocabulary.)
//   sections: lines of th (Catalan), en (meaning), gloss: [English, Catalan] pairs in English order, so
//             the meaning lights up word by word. rom (pronunciation guide) comes from app/lang.js.
//   words: key vocabulary, taught at the start of the song lesson (also added to Words as a unit)
//   source, sourceLabel: where to hear it sung
// node tools/check_course.js checks these too. Every line should be checked by a native speaker.
const yt = q => 'https://www.youtube.com/results?search_query=' + encodeURIComponent(q);
window.SONGS = [
  {
    id: 'sol-solet',
    title: "Sol, solet",
    titleEn: "Sol, solet",
    artist: "Traditional · a children's song",
    source: yt("Sol, solet cançó catalana"),
    sourceLabel: 'Hear it sung on YouTube',
    video: '',
    about: "Children call the sun when it is cold. The shortest one, to begin with.",
    sections: [
      { name: 'Song', lines: [
        { th: "sol, solet", en: "sun, dear little sun", gloss: [["sun", "sol"], ["little sun", "solet"]] },
        { th: "vine'm a veure, vine'm a veure", en: "come and see me, come and see me", gloss: [["come", "vine'm"], ["see", "veure"]] },
        { th: "sol, solet", en: "sun, dear little sun", gloss: [["sun", "sol"], ["little sun", "solet"]] },
        { th: "vine'm a veure, que tinc fred", en: "come and see me, for I'm cold", gloss: [["come", "vine'm"], ["see", "veure"], ["I have", "tinc"], ["cold", "fred"]] },
      ] },
    ],
    words: [
      { id: 'sol-solet-1', en: "the dear little sun", th: "solet" },
      { id: 'sol-solet-2', en: "come and see me", th: "vine'm a veure" },
    ],
  },
  {
    id: 'gegant-del-pi',
    title: "El gegant del pi",
    titleEn: "El gegant del pi",
    artist: "Traditional · a dance of giants",
    source: yt("El gegant del pi cançó catalana"),
    sourceLabel: 'Hear it sung on YouTube',
    video: '',
    about: "At every town festival, giants as tall as a house dance in the street. This is the giant of the pine tree, who dances along the path, and the giant of the city, who dances on the roof.",
    sections: [
      { name: 'Song', lines: [
        { th: "el gegant del pi", en: "the giant of the pine tree", gloss: [["the giant", "gegant"], ["of the", "del"], ["pine", "pi"]] },
        { th: "ara balla, ara balla", en: "now he's dancing, now he's dancing", gloss: [["now", "ara"], ["dances", "balla"]] },
        { th: "el gegant del pi", en: "the giant of the pine tree", gloss: [["the giant", "gegant"], ["of the", "del"], ["pine", "pi"]] },
        { th: "ara balla pel camí", en: "now he's dancing along the path", gloss: [["now", "ara"], ["dances", "balla"], ["along the", "pel"], ["path", "camí"]] },
        { th: "el gegant de la ciutat", en: "the giant of the city", gloss: [["the giant", "gegant"], ["of", "de"], ["city", "ciutat"]] },
        { th: "ara balla, ara balla", en: "now he's dancing, now he's dancing", gloss: [["now", "ara"], ["dances", "balla"]] },
        { th: "el gegant de la ciutat", en: "the giant of the city", gloss: [["the giant", "gegant"], ["of", "de"], ["city", "ciutat"]] },
        { th: "ara balla pel terrat", en: "now he's dancing on the roof", gloss: [["now", "ara"], ["dances", "balla"], ["on the", "pel"], ["roof", "terrat"]] },
      ] },
    ],
    words: [
      { id: 'gegant-del-pi-1', en: "the giant", th: "el gegant" },
      { id: 'gegant-del-pi-2', en: "the pine tree", th: "el pi" },
      { id: 'gegant-del-pi-3', en: "he dances", th: "balla" },
      { id: 'gegant-del-pi-4', en: "the path", th: "el camí" },
      { id: 'gegant-del-pi-5', en: "the flat roof", th: "el terrat" },
    ],
  },
  {
    id: 'noi-de-la-mare',
    title: "El noi de la mare",
    titleEn: "El noi de la mare",
    artist: "Traditional · a Christmas carol",
    source: yt("El noi de la mare cançó catalana"),
    sourceLabel: 'Hear it sung on YouTube',
    video: '',
    about: "What shall we give the Mother's boy? Raisins, figs, nuts, olives, honey and fresh cheese. The best-loved Catalan carol; guitarists have taken it all over the world.",
    sections: [
      { name: 'Verse', lines: [
        { th: "què li darem al noi de la mare?", en: "what shall we give the Mother's boy?", gloss: [["what", "què"], ["to him", "li"], ["we will give", "darem"], ["boy", "noi"], ["mother", "mare"]] },
        { th: "què li darem que li sàpiga bo?", en: "what shall we give him that he will like?", gloss: [["what", "què"], ["we will give", "darem"], ["tastes", "sàpiga"], ["good", "bo"]] },
        { th: "panses i figues i nous i olives", en: "raisins and figs and walnuts and olives", gloss: [["raisins", "panses"], ["figs", "figues"], ["walnuts", "nous"], ["olives", "olives"]] },
        { th: "panses i figues i mel i mató", en: "raisins and figs and honey and fresh cheese", gloss: [["raisins", "panses"], ["figs", "figues"], ["honey", "mel"], ["fresh cheese", "mató"]] },
      ] },
    ],
    words: [
      { id: 'noi-de-la-mare-1', en: "we will give him", th: "li darem" },
      { id: 'noi-de-la-mare-2', en: "the figs", th: "les figues" },
      { id: 'noi-de-la-mare-3', en: "the olives", th: "les olives" },
      { id: 'noi-de-la-mare-4', en: "the honey", th: "la mel" },
      { id: 'noi-de-la-mare-5', en: "the fresh cheese", th: "el mató", note: [{ en: "Honey with fresh cheese, mel i mató, is still a dessert on every menu." }] },
    ],
  },
  {
    id: 'els-segadors',
    title: "Els Segadors",
    titleEn: "Els Segadors",
    artist: "The anthem of Catalonia · Emili Guanyavents, 1899",
    source: yt("Els Segadors cançó catalana"),
    sourceLabel: 'Hear it sung on YouTube',
    video: '',
    about: "The reapers: the anthem of Catalonia, from a song about the farmers who rose up in 1640. This is the first verse and the chorus.",
    sections: [
      { name: 'Verse', lines: [
        { th: "Catalunya triomfant", en: "Catalonia triumphant", gloss: [["Catalonia", "Catalunya"], ["triumphant", "triomfant"]] },
        { th: "tornarà a ser rica i plena!", en: "will again be rich and plentiful!", gloss: [["will again", "tornarà"], ["be", "ser"], ["rich", "rica"], ["plentiful", "plena"]] },
        { th: "endarrera aquesta gent", en: "drive back these people", gloss: [["back", "endarrera"], ["these", "aquesta"], ["people", "gent"]] },
        { th: "tan ufana i tan superba!", en: "so vain and so proud!", gloss: [["so", "tan"], ["vain", "ufana"], ["proud", "superba"]] },
      ] },
      { name: 'Chorus', lines: [
        { th: "bon cop de falç!", en: "a good blow with the sickle!", gloss: [["good", "bon"], ["blow", "cop"], ["sickle", "falç"]] },
        { th: "bon cop de falç, defensors de la terra!", en: "a good blow with the sickle, defenders of the land!", gloss: [["good", "bon"], ["blow", "cop"], ["sickle", "falç"], ["defenders", "defensors"], ["land", "terra"]] },
        { th: "bon cop de falç!", en: "a good blow with the sickle!", gloss: [["good", "bon"], ["blow", "cop"], ["sickle", "falç"]] },
      ] },
    ],
    words: [
      { id: 'els-segadors-1', en: "it will come back; it will … again", th: "tornarà" },
      { id: 'els-segadors-2', en: "the people", th: "la gent" },
      { id: 'els-segadors-3', en: "the sickle", th: "la falç" },
      { id: 'els-segadors-4', en: "the land, the earth", th: "la terra" },
    ],
  },
  {
    id: 'salm-23',
    title: "El Senyor és el meu pastor",
    titleEn: "El Senyor és el meu pastor",
    artist: "Psalm 23:1 · sung to many tunes",
    source: yt("El Senyor és el meu pastor cançó catalana"),
    sourceLabel: 'Hear it sung on YouTube',
    video: '',
    about: "Psalm 23, verse 1: the Lord is my shepherd, I shall not want.",
    sections: [
      { name: 'Song', lines: [
        { th: "el Senyor és el meu pastor", en: "the Lord is my shepherd", gloss: [["the Lord", "Senyor"], ["is", "és"], ["my", "meu"], ["shepherd", "pastor"]] },
        { th: "no em manca res", en: "I lack nothing", gloss: [["not", "no"], ["me", "em"], ["is missing", "manca"], ["nothing", "res"]] },
      ] },
    ],
    words: [
      { id: 'salm-23-1', en: "the Lord; sir", th: "el Senyor" },
      { id: 'salm-23-2', en: "the shepherd", th: "el pastor" },
      { id: 'salm-23-3', en: "is missing", th: "manca" },
    ],
  },
];

// The pronunciation guide comes from app/lang.js (romanize).
for (const song of window.SONGS) {
  for (const sec of song.sections || []) for (const line of sec.lines) if (!line.rom) line.rom = window.LANG.romanize(line.th);
  for (const w of [...song.words, ...(song.more || [])]) if (!w.rom) w.rom = window.LANG.romanize(w.th);
}

// Each song's words become a Words unit (key words first), so they get spaced repetition like everything else.
for (const song of window.SONGS) {
  song.more = song.more || [];
  window.COURSE.units.push({ key: `song-${song.id}`, title: `Song · ${song.titleEn}`, items: [...song.words, ...song.more], song: song.id });
}
