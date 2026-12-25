// Where words come from, shown when a word is tapped in the follow-along text (dotted underline).
//   en:    what the whole word means (the meaning to learn)
//   parts: the pieces it is built from: [Catalan, guide, meaning of the piece on its own]
//          (guide: null, from app/lang.js at the end of this file)
//   note:  optional; the story behind it, or other words built the same way
// The keys are the words as they appear in the course, in small letters.
// Every entry should be checked by a native speaker (docs/REVIEW.md).
window.ETYMOLOGY = {
  "adéu": { en: "goodbye", parts: [["a", null, "to"], ["Déu", null, "God"]], note: "Go with God: just like French adieu, and like goodbye, which was once God be with you." },
  "dilluns": { en: "Monday", parts: [["di", null, "day"], ["lluna", null, "moon"]], note: "The day of the moon. Catalan puts the day first; English puts it last." },
  "dimarts": { en: "Tuesday", parts: [["di", null, "day"], ["Mart", null, "Mars"]] },
  "dimecres": { en: "Wednesday", parts: [["di", null, "day"], ["Mercuri", null, "Mercury"]] },
  "dijous": { en: "Thursday", parts: [["di", null, "day"], ["Júpiter", null, "Jupiter"]], note: "Jupiter, the god of thunder. English gave the day to its own thunder god, Thor." },
  "divendres": { en: "Friday", parts: [["di", null, "day"], ["Venus", null, "Venus"]] },
  "dissabte": { en: "Saturday", parts: [["di", null, "day"], ["sàbat", null, "the Sabbath"]], note: "From Hebrew shabbat, rest." },
  "diumenge": { en: "Sunday", parts: [["diumenge", null, "from Latin dies dominicus, the Lord's day"]] },
  "només": { en: "only", parts: [["no", null, "no"], ["més", null, "more"]], note: "No more than that." },
  "potser": { en: "maybe", parts: [["pot", null, "can"], ["ser", null, "be"]], note: "Built just like English may-be." },
  "tomàquet": { en: "tomato", parts: [["tomàquet", null, "from the Aztec word tomatl"]], note: "The word sailed from Mexico to Barcelona, like xocolata and cacau." },
  "benvingut": { en: "welcome (to a man)", parts: [["ben", null, "well"], ["vingut", null, "come"]], note: "Built just like well-come." },
  "benvinguda": { en: "welcome (to a woman)", parts: [["ben", null, "well"], ["vinguda", null, "come"]] },
  "migdia": { en: "noon", parts: [["mig", null, "half"], ["dia", null, "day"]], note: "The middle of the day." },
  "paraigua": { en: "umbrella", parts: [["para", null, "stops"], ["aigua", null, "water"]], note: "It stops the water. A parasol stops the sun." },
  "passaport": { en: "passport", parts: [["passa", null, "passes"], ["port", null, "harbour"]] },
  "perquè": { en: "because", parts: [["per", null, "for"], ["què", null, "what"]], note: "In two words, per què, it asks why." },
  "dona": { en: "a woman, a wife", parts: [["dona", null, "from Latin domina, lady"]], note: "The same root as Madonna, my lady." },
  "germà": { en: "a brother", parts: [["germà", null, "from Latin germanus, of the same seed"]], note: "A cousin of English germ and germane." },
  "llibre": { en: "a book", parts: [["llibre", null, "from Latin liber"]], note: "As in library." },
  "l'esmorzar": { en: "the breakfast", parts: [["esmorzar", null, "from Latin morsus, a bite"]], note: "A bite to begin with. The same root as morsel." },
  "dinar": { en: "to have lunch; lunch", parts: [["dinar", null, "from Latin disieiunare, to break the fast"]], note: "The same word as English dine. And both began as breakfast!" },
  "sopar": { en: "to have dinner; dinner", parts: [["sopa", null, "soup"]], note: "Like supper, from the days when the evening meal was a soup." },
  "cervesa": { en: "beer", parts: [["cervesa", null, "from Latin cervesia, and before that from Celtic"]] },
  "Barcelona": { en: "Barcelona", parts: [["Bàrcino", null, "the Roman name of the city"]], note: "The Romans built Barcino two thousand years ago. Its walls still stand in the old town." },
  "restaurant": { en: "a restaurant", parts: [["restaurar", null, "to restore"]], note: "First it was a broth that restored you." },
  "ostres": { en: "wow!", parts: [["ostra", null, "oyster"]], note: "People say oysters so as not to say hòstia, the bread of the Mass. English does the same with gosh." },
  "català": { en: "Catalan", parts: [["Catalunya", null, "Catalonia"]] },
  "esquerra": { en: "left", parts: [["esquerra", null, "from a word like Basque ezkerra"]], note: "Older than Latin in these mountains." },
};

// Word families, for Words › Families.
window.ROOTS = [
  { root: "-ció", en: "English -tion", note: "Swap the ending and you already know hundreds of words. The strong beat is the last one.", words: [["estació", null, "a station"], ["habitació", null, "a room"], ["informació", null, "information"], ["situació", null, "a situation"], ["cançó", null, "a song"]] },
  { root: "-tat", en: "English -ty", words: [["ciutat", null, "a city"], ["veritat", null, "truth"], ["llibertat", null, "liberty, freedom"], ["universitat", null, "a university"]] },
  { root: "pl-, cl-, fl-", en: "as in English", note: "Spanish changed these beginnings to ll. Catalan kept them, and so did the words English borrowed.", words: [["ploure", null, "to rain"], ["ple", null, "full, as in plenty"], ["clau", null, "a key, as in clef"], ["flama", null, "a flame"], ["plaça", null, "a square, a place"]] },
  { root: "ll-", en: "English l-", note: "Many words that begin with l in English begin with ll in Catalan.", words: [["llibre", null, "a book, as in library"], ["lluna", null, "the moon, as in lunar"], ["llengua", null, "a tongue, a language"], ["lliure", null, "free, as in liberty"], ["llac", null, "a lake"]] },
  { root: "-ig", en: "a soft end", note: "Words that end in the sound ch.", words: [["mig", null, "half, middle"], ["vaig", null, "I go"], ["maig", null, "May"], ["roig", null, "red"], ["assaig", null, "a rehearsal, an essay"]] },
  { root: "no n", en: "the n that fell off", note: "Many words lost an n at the end. It comes back when there are more: germà, germans.", words: [["pa", null, "bread"], ["vi", null, "wine"], ["bé", null, "well"], ["demà", null, "tomorrow"], ["germà", null, "a brother"], ["camió", null, "a lorry, a truck"]] },
  { root: "food", en: "words that travelled", note: "From Mexico, across the sea, to Catalan and to English.", words: [["tomàquet", null, "a tomato"], ["xocolata", null, "chocolate"], ["cacau", null, "cocoa"], ["alvocat", null, "an avocado"]] },
  { root: "obrir", en: "open and shut", words: [["obert", null, "open"], ["obren", null, "they open"], ["obrir", null, "to open"], ["tancat", null, "closed"], ["tanquen", null, "they close"], ["tancar", null, "to close"]] },
  { root: "parlar", en: "to talk", note: "A cousin of parliament and parlour, places for talking.", words: [["parlo", null, "I speak"], ["parles", null, "you speak"], ["parla", null, "he or she speaks"], ["parlem", null, "we speak"], ["parlen", null, "they speak"]] },
  { root: "menjar", en: "to eat", note: "A cousin of French manger, and of a manger, where animals eat.", words: [["menjo", null, "I eat"], ["menjar", null, "to eat, and food"], ["menjat", null, "eaten"], ["menjador", null, "a dining room"]] },
  { root: "gràcies", en: "grace", words: [["gràcies", null, "thank you"], ["gràcia", null, "grace, charm"], ["agrair", null, "to thank"], ["agradar", null, "to please"]] },
  { root: "false friends", en: "careful!", note: "They look like English or Spanish words, but mean something else.", words: [["cap", null, "a head, or none"], ["cop", null, "a time, a blow"], ["set", null, "seven, or thirst"], ["car", null, "expensive"], ["got", null, "a glass"], ["pare", null, "a father"], ["mare", null, "a mother"], ["sopar", null, "dinner"], ["gat", null, "a cat"]] },
];

// The pronunciation guide comes from app/lang.js (romanize).
for (const e of Object.values(window.ETYMOLOGY)) for (const p of e.parts) if (!p[1]) p[1] = window.LANG.romanize(p[0]);
for (const r of window.ROOTS) for (const w of r.words) if (!w[1]) w[1] = window.LANG.romanize(w[0]);
