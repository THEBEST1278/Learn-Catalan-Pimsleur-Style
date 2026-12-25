# Contributing

Corrections and new phrases are welcome. Open an issue or a pull request.

## Conventions

- **Audience:** English-speaking beginners. Keep explanations short and concrete.
- **Everyday central Catalan**, as in Barcelona: *vaig* and the whole verb for the past, *haig de*, *aquest*. *Tu*, except
  where the polite form is natural: then write `(politely)` in the meaning.
- **Small letters**, except names (*Girona*, *Déu*), so a tapped word always finds its meaning in `app/lexicon.js`.
  *L'aigua*, *vint-i-un* and *al·lèrgic* are one word each.
- **Marks:** `{cansat|cansada}` is the speaker's form, a man's and a woman's; `{>benvingut|benvinguda}` the listener's.
- **Pronunciation guide:** leave `rom` out, and add each new word to `GUIDE` in `app/lang.js`.
- **Notes:** a note can have Catalan in it, in [square brackets]; the Catalan voice says that part.
- **Check your work:** `node tools/check_course.js` catches duplicates, mismatched forms and missing word
  meanings.
- **Accuracy:** if you're not a native speaker, say so in your pull request so a native speaker can review.
