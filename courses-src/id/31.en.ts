import { C, T, V } from '../shared.mts';

export default {
  id: 31,
  section: T('Reading'),
  title: T('The letter of James'),
  subtitle: T('advice, commands and prohibitions: -lah, hendaklah and jangan'),
  body: C(`## A letter of advice

{Yakobus} (James) is made up almost entirely of practical advice: how to face trials, how to speak, how to treat the poor, how to show faith in works. That is why the TB uses in it, more than in any other letter, the Indonesian ways of asking, commanding and forbidding. This lesson reads chapter 1 with those forms in hand.

## Three ways to ask

Indonesian has three steps for telling someone what to do:

- **The verb with {-lah}**: the suffix {-lah} turns the verb into a clear command. James opens with {anggaplah} "count it" (v. 2), then {biarkanlah} "let" (v. 4) and {ingatlah} "remember" (v. 19).
- **{hendaklah} + verb**: firm advice, more formal, like "let him" or "you should". In {hendaklah ia memintakannya kepada Allah} (v. 5), whoever lacks wisdom "should ask God for it". In {hendaklah kamu menjadi pelaku firman} (v. 22), "be doers of the word".
- **{jangan} or {janganlah}**: the prohibition, "do not". {janganlah sesat} (v. 16) is "do not be deceived".

The verb itself does not change: {-lah}, {hendaklah} or {jangan} carries the command.

## Condition and purpose

The advice comes tied to conditions and purposes, and the TB marks them with words of their own:

- {apabila} and {jika} "if, when": {apabila kamu jatuh ke dalam berbagai-bagai pencobaan} (v. 2). {jika} is shorter and common; {apabila} sounds more formal.
- {supaya} "so that": perseverance should bear fruit {supaya kamu menjadi sempurna} (v. 4).
- {sebab} "because": {sebab kamu tahu} (v. 3).

## Nouns made from verbs and adjectives

James talks about qualities and about people who act. For this Indonesian builds nouns with affixes:

- **{ke-…-an}** makes an abstract noun: {bahagia} "happy" → {kebahagiaan} "happiness" (v. 2); {tekun} "persevering" → {ketekunan} "perseverance" (v. 3); {kurang} "less" → {kekurangan} "lack" (vv. 4-5).
- **{pe-}** makes "one who does": {pelaku} "doer" and {pendengar} "hearer" (v. 22). The verse sets the two against each other: {pelaku firman dan bukan hanya pendengar saja}.
- **{pe-…-an}** makes the result or the process: {pencobaan} "trial" (v. 2).

## yang kukasihi

{saudara-saudara yang kukasihi} (vv. 16 and 19) is "brothers whom I love". {ku-} is "I" attached in front of the verb, in a passive construction: "who are loved by me". English prefers the active; Indonesian, in a clause with {yang}, prefers this form.

## The reading rule

When a verse of James looks like a loose sentence, look first for {-lah}, {hendaklah} or {jangan}: that is where the advice is. Then look for {jika}, {apabila} and {supaya}: that is where the condition and the reason are.`),
  vocab: [
    V('anggaplah', 'anggap', 'count it, consider (command)'),
    V('ingatlah', 'ingat', 'remember (command)'),
    V('hendaklah', 'hendak', 'should, let (advice)'),
    V('jangan', 'jangan', 'do not (prohibition)'),
    V('apabila', 'apabila', 'if, when'),
    V('jika', 'jika', 'if'),
    V('supaya', 'supaya', 'so that'),
    V('sebab', 'sebab', 'because'),
    V('kebahagiaan', 'bahagia', 'happiness'),
    V('ketekunan', 'tekun', 'perseverance'),
    V('kekurangan', 'kurang', 'lack'),
    V('pencobaan', 'coba', 'trial'),
    V('pelaku', 'laku', 'doer'),
    V('pendengar', 'dengar', 'hearer'),
    V('hikmat', 'hikmat', 'wisdom'),
    V('iman', 'iman', 'faith'),
    V('perbuatan', 'buat', 'deed, work'),
    V('saudara', 'saudara', 'brother'),
  ],
  rules: [
    {
      n: '1',
      text: T('{-lah} on the verb makes a command: {ingat} "remember" → {ingatlah} "remember!".'),
    },
    {
      n: '2',
      text: T('{hendaklah} + verb is firm, formal advice: "should, let".'),
    },
    {
      n: '3',
      text: T('{jangan} (or {janganlah}) before the verb is the prohibition: "do not".'),
    },
    {
      n: '4',
      text: T('{ke-…-an} makes an abstract noun ({kebahagiaan}); {pe-} makes the doer ({pelaku}, {pendengar}).'),
    },
    {
      n: '5',
      text: T('In {yang kukasihi}, {ku-} is "I" in front of the verb: "whom I love".'),
    },
  ],
  notes: [
    {
      label: T('TB editions'),
      text: T('The wording of the TB can vary a little between editions. If your copy has a different word at some point, the forms of command and advice studied here stay the same.'),
    },
    {
      label: T('Watch out'),
      text: T('{-lah} also appears outside commands, as emphasis: {itulah} "that is it". In a command, it is attached to the verb at the start of the sentence.'),
    },
  ],
  examples: [
    { text: 'Ingatlah hal ini.', gloss: T('Remember this.') },
    { text: 'Bacalah surat itu.', gloss: T('Read the letter.') },
    { text: 'Hendaklah kamu berdoa.', gloss: T('You should pray.') },
    { text: 'Jangan takut.', gloss: T('Do not be afraid.') },
    { text: 'Janganlah sesat.', gloss: T('Do not be deceived.') },
    { text: 'Jika hujan, kami tinggal di rumah.', gloss: T('If it rains, we stay at home.') },
    { text: 'Ia belajar supaya pandai.', gloss: T('He studies so as to become clever.') },
    { text: 'Ketekunan menghasilkan buah.', gloss: T('Perseverance bears fruit.') },
    { text: 'Ia pelaku firman, bukan hanya pendengar.', gloss: T('He is a doer of the word, not only a hearer.') },
    { text: 'Saudara-saudara yang kukasihi.', gloss: T('Brothers whom I love.') },
  ],
  tables: [
    {
      caption: T('Asking, advising and forbidding'),
      head: [T('Form'), T('Strength'), T('Example in James 1')],
      rows: [
        ['verbo + -lah', T('command'), 'ingatlah (v. 19)'],
        ['hendaklah + verbo', T('firm advice'), 'hendaklah kamu menjadi (v. 22)'],
        ['jangan / janganlah', T('prohibition'), 'janganlah sesat (v. 16)'],
      ],
    },
    {
      caption: T('Nouns with affixes'),
      head: [T('Root'), T('Affix'), T('Noun'), T('Meaning')],
      rows: [
        ['bahagia', 'ke-…-an', 'kebahagiaan', T('happiness')],
        ['tekun', 'ke-…-an', 'ketekunan', T('perseverance')],
        ['laku', 'pe-', 'pelaku', T('doer')],
        ['dengar', 'pe-', 'pendengar', T('hearer')],
        ['coba', 'pe-…-an', 'pencobaan', T('trial')],
      ],
    },
  ],
  exercise: {
    kind: 'choose',
    prompt: T('Which form is a prohibition?'),
    options: [T('janganlah sesat'), T('ingatlah hal ini'), T('hendaklah kamu berdoa'), T('supaya kamu sempurna')],
    answer: 0,
  },
  exercises: [
    {
      kind: 'fill',
      prompt: T('Fill in the command: "Read!" = Baca___.'),
      answer: 'lah',
      hint: T('The suffix that turns the verb into a command.'),
    },
    {
      kind: 'choose',
      prompt: T('In {pelaku firman}, what does the prefix {pe-} do?'),
      options: [T('makes "one who does"'), T('makes a command'), T('negates the verb'), T('marks the past')],
      answer: 0,
    },
    {
      kind: 'match',
      prompt: T('Match the word to its meaning'),
      pairs: [
        { a: T('{jika}'), b: T('if') },
        { a: T('{supaya}'), b: T('so that') },
        { a: T('{sebab}'), b: T('because') },
        { a: T('{jangan}'), b: T('do not') },
      ],
      answer: [0, 1, 2, 3],
    },
  ],
};
