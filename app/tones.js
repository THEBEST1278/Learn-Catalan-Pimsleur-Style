// Catalan's part of the engine's tone tools (from the Thai course), which stay switched off: check() never
// finds a tone. What is used here:
//   CHANGES – Sounds › Word building: how Catalan builds its words, one card for each pattern.
//   SOUNDS  – the pairs for Listen › Tricky sounds: words one sound apart; KINDS, their labels.
//   { key, title, note, words: [[Catalan, pronunciation, meaning], ...] }   (pronunciation from app/lang.js)
// Every word should be checked by a native speaker (docs/REVIEW.md).
(function () {
  const R = th => (typeof window !== 'undefined' && window.LANG ? window.LANG.romanize(th) : require('./lang.js').romanize(th));
  const W = (th, en) => [th, R(th), en];
  const CHANGES = [
    { key: 'the', title: "The, four ways", note: "A he word takes el, a she word la. For more than one, els and les.",
      words: [W("el carrer", "the street"), W("la casa", "the house"), W("els carrers", "the streets"), W("les cases", "the houses")] },
    { key: 'lapos', title: "The, before a vowel", note: "El and la both shrink to l' before a vowel or a silent h. So does de, to d'.",
      words: [W("l'aigua", "the water"), W("l'hotel", "the hotel"), W("l'estació", "the station"), W("un got d'aigua", "a glass of water"), W("d'on ets?", "where are you from?")] },
    { key: 'many', title: "More than one", note: "Add s. An a at the end turns into es.",
      words: [W("un tren", "a train"), W("dos trens", "two trains"), W("una casa", "a house"), W("dues cases", "two houses"), W("una nit", "a night"), W("tres nits", "three nights")] },
    { key: 'nback', title: "The n that comes back", note: "Words that lost their n get it back when there are more, or when they are she words.",
      words: [W("un germà", "a brother"), W("dos germans", "two brothers"), W("una germana", "a sister"), W("català", "a Catalan man"), W("catalans", "Catalans"), W("catalana", "a Catalan woman")] },
    { key: 'she', title: "For a man, for a woman", note: "The she form usually adds a. A last t often wakes up as d.",
      words: [W("cansat", "tired, a man"), W("cansada", "tired, a woman"), W("content", "happy, a man"), W("contenta", "happy, a woman"), W("casat", "married, a man"), W("casada", "married, a woman")] },
    { key: 'my', title: "My", note: "My takes the in front: the my house.",
      words: [W("el meu pare", "my father"), W("la meva mare", "my mother"), W("els meus pares", "my parents"), W("les meves claus", "my keys")] },
    { key: 'who', title: "Who does it", note: "The ending of the verb says who, so I and you are usually left out.",
      words: [W("parlo", "I speak"), W("parles", "you speak"), W("parla", "he or she speaks"), W("parlem", "we speak"), W("parlen", "they speak")] },
    { key: 'no', title: "Saying no", note: "Put no in front. Never and nothing need it too.",
      words: [W("ho sé", "I know"), W("no ho sé", "I don't know"), W("funciona", "it works"), W("no funciona", "it doesn't work"), W("no menjo mai carn", "I never eat meat"), W("no passa res", "nothing happens")] },
    { key: 'like', title: "It pleases me", note: "Like works backwards: the thing pleases you.",
      words: [W("m'agrada", "I like it"), W("t'agrada", "you like it"), W("li agrada", "he or she likes it"), W("m'agrada el mar", "I like the sea"), W("no m'agrada", "I don't like it")] },
    { key: 'today', title: "Today: have", note: "For today, use have and a word in -at, -ut or -it.",
      words: [W("he menjat", "I have eaten"), W("has menjat", "you have eaten"), W("he perdut", "I have lost"), W("he dormit", "I have slept")] },
    { key: 'past', title: "Yesterday: vaig", note: "For yesterday and before, put vaig, vas, va, vam or van in front of the whole verb. Only Catalan does this.",
      words: [W("vaig menjar", "I ate"), W("vas menjar", "you ate"), W("va menjar", "he or she ate"), W("vam menjar", "we ate"), W("van menjar", "they ate")] },
    { key: 'future', title: "Tomorrow", note: "Take the whole verb and add an ending, always strong.",
      words: [W("menjar", "to eat"), W("menjaré", "I will eat"), W("tornar", "to come back"), W("tornaré", "I will come back"), W("ploure", "to rain"), W("plourà", "it will rain")] },
    { key: 'must', title: "Have to", note: "I have to is haig de. For people in general, cal.",
      words: [W("haig de treballar", "I have to work"), W("has de treballar", "you have to work"), W("cal reservar", "you have to book"), W("no cal", "there is no need")] },
  ];
  // Words one sound apart, for Listen › Tricky sounds.
  const SOUNDS = [
    { key: 'buzz-1', kind: 'buzz', title: "s or z", words: [W("casa", "a house"), W("caça", "a hunt")] },
    { key: 'buzz-2', kind: 'buzz', title: "s or z", words: [W("rosa", "a rose"), W("rossa", "blonde")] },
    { key: 'buzz-3', kind: 'buzz', title: "s or z", words: [W("pesar", "to weigh"), W("passar", "to pass, to happen")] },
    { key: 'buzz-4', kind: 'buzz', title: "s or z", words: [W("zel", "zeal"), W("cel", "the sky")] },
    { key: 'sh-1', kind: 'sh', title: "sh or s", words: [W("baixa", "low"), W("bassa", "a pond")] },
    { key: 'sh-2', kind: 'sh', title: "sh or ch", words: [W("mix", "a kitty"), W("mig", "half")] },
    { key: 'sh-3', kind: 'sh', title: "sh or zh", words: [W("xoc", "a crash"), W("joc", "a game")] },
    { key: 'll-1', kind: 'll', title: "l or ll", words: [W("fil", "a thread"), W("fill", "a son")] },
    { key: 'll-2', kind: 'll', title: "l or ll", words: [W("pèl", "a hair"), W("pell", "skin")] },
    { key: 'll-3', kind: 'll', title: "l or ll", words: [W("val", "it is worth"), W("ball", "a dance")] },
    { key: 'll-4', kind: 'll', title: "l or ll", words: [W("mal", "harm"), W("mall", "a sledgehammer")] },
    { key: 'open-1', kind: 'open', title: "open or closed o", words: [W("dona", "a woman"), W("dóna", "gives (the old spelling)")] },
    { key: 'open-2', kind: 'open', title: "open or closed o", words: [W("os", "a bone"), W("ós", "a bear")] },
    { key: 'open-3', kind: 'open', title: "open or closed o", words: [W("mòlt", "ground, as coffee"), W("molt", "very")] },
  ];
  const KINDS = {"buzz": "s or z", "sh": "sh and its neighbours", "ll": "l or ll", "open": "open or closed o"};

  const api = {
    check: () => null,
    tagFor: () => '',
    CONTRASTS: [], CHANGES, SOUNDS, KINDS,
    CHART: { heads: [], cols: [], rows: {} },
    LIST: [], LABEL: {}, SHORT: {}, CONTOUR: {}, TONE_NAMES: {}, TONE_HOW: {}, TONE_SHORT: {}, BY_SYLLABLE: true,
    SIGN_NAMES: {}, CLASS_NAMES: {}, MARK_NAMES: {},
  };
  if (typeof window !== 'undefined') window.TONES = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
