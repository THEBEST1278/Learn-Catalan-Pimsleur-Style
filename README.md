# Learn Catalan by Ear

*Aprèn català d'oïda*

A free, audio-first course in **spoken Catalan**, learned **by listening and speaking, with no reading required
at the start**. **Every phrase comes with a pronunciation guide in English letters**, the strong syllable in
capitals: *bona tarda* is *BAW-nuh TAHR-duh*.

It is built from [Learn Thai by Ear](https://github.com/newhopelaw/learn-thai) by NewhopeLaw: the same method and
the same engine, made for Catalan.

## How to use it

1. **Every day: Words.** Press Start. About 15 minutes.
2. **After each unit: Talk.** Its lesson puts the words in a conversation. Hands free, 20 to 30 minutes.
3. **From the second week: Sounds.** What the letters say, and how words change, a few minutes a day.
4. **A few minutes, when you can: Listen › Tricky sounds.**

The **Today** card on the Words tab always says what's next. See [docs/FIRST-MONTH.md](docs/FIRST-MONTH.md).

## Pronunciation

- **The pronunciation guide** is a list, `GUIDE` in `app/lang.js`, with every word of the course as it is said in
  Barcelona: quiet *a* and *e* are uh, quiet *o* is oo, *j* is zh, *x* is sh, and the silent *r* and *t* at the end of
  words are left out. Rules step in for a word that is not in the list, but they guess: add new words to `GUIDE`.
- **Sounds** ([app/letters.js](app/letters.js)): the quiet vowels, open and closed *è* and *é*, the *s* that buzzes,
  *x*, *ix*, *tj* and *ig*, *ll*, *l·l* and *ny*, and the endings. **Read** shows phrases you know by ear in Catalan
  spelling.
- **Sounds › Word building** ([app/tones.js](app/tones.js)): 13 cards that show how words change (*germà*, *germans*) and
  how the past is made (*vaig menjar*, I ate).
- **Listen › Tricky sounds:** 14 pairs one sound apart: *casa* / *caça*, *xoc* / *joc*, *fil* / *fill*, *os* / *ós*.

## The method

- **Words** is audio flashcards with spaced repetition. Every phrase has two cards: *What does this
  mean?* (Catalan → English) and *How do you say…?* (English → Catalan).
- **Friendly and polite.** *Tu* with friends and most people (*com estàs?*); the polite form where it is natural (*em pot
  ajudar?*). The meaning says when a phrase is polite.
- **A man and a woman** say some things differently (*cansat*, *cansada*). You learn the forms of the voice you pick, and
  hear both.
- **Talk** is a Pimsleur-style lesson for each unit, built around a conversation
  ([app/dialogues.js](app/dialogues.js)).
- **Word stories and families** (Words › Families): *estació* and station, *ciutat* and city; the days of the week; and
  false friends, such as *got*, a glass.
- **Songs:** *Sol, solet*, *El gegant del pi*, the carol *El noi de la mare*, the anthem *Els Segadors*, and Psalm 23.

### The voices

Microsoft's Catalan neural voices, Enric (called Marc here) and Joana (Laia), made with
[edge-tts](https://github.com/rany2/edge-tts) (`tools/generate_audio.py`). Recordings by native speakers
replace them phrase by phrase: record on [record.html](record.html), steps in
[docs/RECORDING-GUIDE.md](docs/RECORDING-GUIDE.md).

## Status

- **A1, Units 1 to 30** and **A2, Units 31 to 36**: 418 phrases, 38 conversations, 109 new sentences for
  listening, 5 songs, 25 sound cards, 13 word-building cards and 14 sound pairs.
- Every phrase should be checked by a native speaker: [docs/REVIEW.md](docs/REVIEW.md) lists the ones
  we are least sure of.

## Project layout

```
index.html              the app (the home page)
app/lang.js             everything about Catalan the engine needs: voices, sound rules, pronunciation guide
app/course.js           course content: units and phrases  ← add material here
app/dialogues.js        a conversation for each unit's Talk lesson
app/lexicon.js          the meaning of each word, for the word card
app/letters.js          the Sounds tab
app/tones.js            word building, and the pairs for Tricky sounds
app/drills.js           sentences for Listen: New sentences, Build, Fill in the blank, Write what you hear
app/texts.js            short texts to read, with questions (Letters › Read)
app/etymology.js        word stories and word families
app/songs.js            the songs
app/app.js              player, scheduling, speech, sessions (from the Thai course)
audio/male, audio/female    computer voice recordings (tools/generate_audio.py)
audio/native            native speaker recordings (tools/add_native.py)
tools/ca.py             the word rules the tools share with app/lang.js
worker/                 sync between devices (a Cloudflare Worker)
```

### Adding phrases

```js
I('id-like-tea', "I'd like a tea", 'voldria un te'),
I('tired', "I'm tired", 'estic {cansat|cansada}'),   // a man says | a woman says
```

Then:

```sh
pip install edge-tts
node tools/check_course.js          # catch mistakes: duplicates, word meanings
python tools/generate_audio.py      # computer voices for every new phrase
node tools/recording_list.js        # update the recording lists
sh tools/bump.sh                    # new version, so installed apps update themselves
```

## Anki deck

The whole course (not the songs) is also an Anki deck, with subdecks for the units, the sounds, the
conversations, the new sentences and the word families, and the same recordings (a native speaker's
where there is one). `.github/workflows/anki.yml` rebuilds it whenever the course or its audio changes
and attaches it to the [anki release](../../releases/tag/anki); the Words and Help tabs link to it. To
build it yourself: `pip install genanki && python tools/make_anki.py`.

## Publishing

Plain static files: nothing to build. **Settings › Pages**, branch `main`, folder `/ (root)`. Sync
between devices runs on a small Cloudflare Worker (`worker/`, `syncUrl` in `app/lang.js`); to redeploy:
`cd worker && npm install && npx wrangler deploy`.

## License

CC BY-SA 4.0, as the Thai course it is built from. See [LICENSE](LICENSE).
