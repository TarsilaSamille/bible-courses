# Lições dos cursos

Aqui ficam os originais dos cursos. Cada `<curso>-NN.txt` traz umas dez lições, com
português, inglês e espanhol lado a lado. `courses-src/` e `courses/` são gerados
a partir daqui: não os edite à mão.

```bash
bun run licoes fr            # confere e monta o curso de francês
bun run check:licoes         # confere todos, sem gravar
```

A conferência olha citações bíblicas (se a pasta do site estiver ao lado), tabelas,
opções repetidas, chaves, transliterações por preencher e lições incompletas. Com
um erro, nada é gravado.

As correções em JSON (`bun run apply-correcoes-cursos`) também escrevem aqui.

As regras abaixo são as que foram dadas a quem escreveu os cursos.

## Format (one item per line)
```
@@ key pt | en | es            section definition, once per course, at the top of file 01
# title pt | en | es           starts a lesson
~ subtitle                     short samples of the language, or pt | en | es
@ key                          section of this lesson
% JHN.1.1, PSA.23.1-3          OSIS refs used in the lesson (GEN EXO PSA PRO ISA MAT MRK LUK JHN ACT ROM 1CO GAL EPH PHP JAS 1PE 1JN REV…)
<pt                            body in pt; ends with a line holding only >
…
>
<en … >  <es … >               same content in en and es
v form=lemma: pt | en | es     vocabulary, 8-12 per lesson; lemma = dictionary headword (omit =lemma if equal to form)
r rule pt | en | es            3 per lesson
n label :: text                1 note; each part pt | en | es
x text [JHN.1.1] :: pt | en | es      3-4 examples; [REF] only for exact quotes; … joins fragments of the verse; [PSA.23.1 LXX] = other version
x text [JHN.1.1] :: romanization :: pt | en | es      SAME line for courses in ar heb grc grc-mod ru ko ja zh: the romanization has its own field (one text for the three languages) and does NOT go into the gloss
t caption                      1 table (2 at most)
h col || col || col            header
- cell || cell || cell         row; cell may be pt | en | es
? question :: RIGHT ;; wrong ;; wrong :: explanation        right option FIRST (the compiler spreads positions)
_ sentence with ___ :: answer :: hint :: explanation        one word, whole word; two accepted spellings of the same word: answer ;; other (e.g. ja: 神 ;; かみ)
? …
& instruction :: a = b ;; a = b ;; a = b :: explanation     3-4 pairs
```
" | " separates pt | en | es everywhere; a single text without " | " serves all three. Never use " | ", " || ", " ;; ", " :: ", " = " for anything else. Per lesson: exactly 4 exercises (?, _, ?, &). Body: `## subheadings`, blank line between paragraphs, about 150-220 words per language.

## Rules of content
- {braces} around every word of the taught language in body, rules, notes, prompts, hints, explanations; the same braced items in pt, en and es. Not needed in x text, vocabulary form, table cells, options, pairs.
- Glosses with the meaning after a foreign word: «…» in pt and es, "…" in en. Straight quotes only in English text.
- pt, en, es say the same thing. A comparison with the learner's language must be true for that language: adapt it in each one. pt and es fully in their own language, no English prose and no leaks between them.
- Plain, warm, direct sentences. Explain grammar terms the first time. At most 1 dash (—) per lesson. **bold** almost never. No filler, no talk about the course itself, no jokes, no emoji.
- One idea builds on the previous ones; nothing is asked in an exercise that was not taught by then.
- Avoid universal claims (always, never, all, only) unless strictly true.
- Each exercise has exactly ONE right answer. Think of each wrong option: could a teacher accept it? Each blank: could a synonym, another tense or article fit? If so, give the meaning or the base form in the prompt. Neither question nor hint may contain the answer or spell it out in pieces. In a match no item fits two partners. The explanation says why, in one or two sentences.
- fill answers must be typeable: one word, no apostrophe, no punctuation, no fragment of a word.
- Bible quotes from modern translations: fragments under 15 words. Translations of examples are your own, faithful to the text shown.
- 2 to 5 lessons are guided readings of short passages; describe exactly what stands in the verse (person, tense, voice, agreement), checked in the text.
- Latin-script romanization, where the course needs it, goes right after the native form in parentheses the first time in a lesson.
