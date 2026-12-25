# Checking the Catalan: a guide for native speakers

The course was written by Claude, not by a native speaker, so every phrase needs a native speaker's eye before
learners rely on it. The phrases are in [app/course.js](../app/course.js), and the conversations for the
Talk lessons are in [app/dialogues.js](../app/dialogues.js).

## What to look for

For each phrase, please check:

1. **Would people actually say it this way?** The course teaches everyday central Catalan, as spoken in Barcelona. If people would say it differently, change it.
2. **The pronunciation guide** under each phrase (*bona nit* → *BAW-nuh neet*). It is a list, `GUIDE` in [app/lang.js](../app/lang.js): correct a word there.
3. **The English meaning** and the short notes the narrator reads.
4. **The computer voice.** Listen to the phrase in the app: if the voice says a word wrong, note it. A
   recording of yours (see [RECORDING-GUIDE.md](RECORDING-GUIDE.md)) replaces it.

Edit the file on GitHub (the pencil icon) or open an issue with the phrase id (like `hello`) and the
correction. After changing a phrase, run `node tools/check_course.js` and `python tools/generate_audio.py`.

Also worth a look:

- **The Sounds tab** in [app/letters.js](../app/letters.js) and [app/tones.js](../app/tones.js): the key words, how
  each sound is described for an English speaker, and the pairs for Tricky sounds.
- **New sentences** in [app/drills.js](../app/drills.js).
- **Word stories and families** in [app/etymology.js](../app/etymology.js). Please flag any that are wrong.
- **Songs** in [app/songs.js](../app/songs.js).
- **Word meanings** in [app/lexicon.js](../app/lexicon.js).

## Please check these first

These are the phrases the author is least sure of:

| Phrase id | Question |
|---|---|
| the whole course | everyday Catalan as people really say it: anything that sounds like Spanish, or like a textbook? |
| the guide | open and closed *e* and *o* where the spelling shows no mark: please check the *aw* and *oh* words |
| `half-past-three`, `quarter-past` | *dos quarts de quatre*, *un quart de nou*: is the explanation clear and right? |
| `cant-believe` | *no m'ho puc creure!* |
| `vegetarian` to `im-full` | the food unit: what would you say at the table? |
| `caga-tio` | *fes cagar el tió*, and is the note kind and right? |
| `have-to-work` | *haig de* taught first, *he de* in a note |
| `god-willing`, `god-bless`, `thank-god`, `peace` | The faith unit: is it what believers say today? |
| Tricky sounds | the pairs, above all *mall* and *mòlt* |
| `gegant-del-pi`, `noi-de-la-mare` (songs) | The words as most people sing them? |
| `els-segadors` | The first verse and the chorus, letter for letter? |
| `salm-23` | *el Senyor és el meu pastor, no em manca res* |
