import { C, T, V } from '../shared.mts';

export default {
  id: 30,
  section: T('Reading'),
  title: T('Reading: Philippians 2'),
  subtitle: T('the hymn to Christ: verbs that go down and up'),
  body: C(`## A hymn in prose

{Philippians 2:6-11} is one of the best-known passages of the New Testament: Christ, who was in the form of God, goes down as far as death on the cross, and God exalts him above every name. The TB renders the passage as running prose, but the movement of the hymn is still there, and the verbs carry it.

Read the passage in your Bible in three passes. First: underline the verbs with {meN-} and {-kan}. Second: mark the linking words ({yang}, {walaupun}, {melainkan}, {sebagai}, {supaya}). Third: look for the capitalised {-Nya}.

## Four verbs with meN-…-kan

The suffix {-kan} on an adjective or noun root means "make it so". The hymn uses four verbs of this kind, and they trace the descent and the rise:

- {mengosongkan} comes from {kosong} "empty": "to empty". In {mengosongkan diri-Nya sendiri}, Christ empties himself (v. 7).
- {merendahkan} comes from {rendah} "low": "to lower, to humble". In {merendahkan diri-Nya}, he humbles himself (v. 8).
- {meninggikan} comes from {tinggi} "high": "to raise, to exalt". In {Allah sangat meninggikan Dia}, God highly exalts him (v. 9).
- {mengaruniakan} comes from {karunia} "gift, grace": "to grant". God grants him {nama di atas segala nama} (v. 9).

Notice that the prefix changes with the first letter of the root: {meng-} before a vowel and before k (which drops: {kosong} → {mengosongkan}), {me-} before r ({merendahkan}), {men-} before t (which drops: {tinggi} → {meninggikan}). It is the same rule as in lesson 2.

## The capitalised -Nya

{-Nya} is the pronoun "he, his" attached to the word. The TB capitalises it when it refers to God or to Christ: {diri-Nya}, {kepada-Nya}. It is only a mark of respect; the grammar is that of lower-case {-nya}.

{diri-Nya sendiri} is the reflexive: {diri} "self" + {-Nya} "his" + {sendiri} "own". When the action falls back on the one who does it, Indonesian uses {diri}.

## The linking words

The passage is one long sentence stitched together by a few words:

- {yang} opens v. 6 and picks up "Christ Jesus" from v. 5: "who".
- {walaupun} "although": {walaupun dalam rupa Allah}.
- {melainkan} "but rather", after a negative: he did not cling, {melainkan} he emptied himself.
- {sebagai} "as, in the state of", always before a noun: {dalam keadaan sebagai manusia}.
- {sampai} "until, as far as": {taat sampai mati}.
- {itulah sebabnya} "that is why" (v. 9): {itu} + emphatic {-lah} + {sebab} "cause" + {-nya}.
- {supaya} "so that" (v. 10).

## telah and tense

Indonesian does not mark tense on the verb. {telah} is the written, formal version of {sudah}: it says the action is complete. In {telah mengosongkan}, the TB presents the emptying as an accomplished fact. English chooses the past tense from context; Indonesian only needs {telah}.`),
  vocab: [
    V('mengosongkan', 'kosong', 'to empty'),
    V('merendahkan', 'rendah', 'to humble, to lower'),
    V('meninggikan', 'tinggi', 'to exalt, to raise'),
    V('mengaruniakan', 'karunia', 'to grant, to bestow'),
    V('diri', 'diri', 'self'),
    V('sendiri', 'sendiri', 'own, oneself'),
    V('rupa', 'rupa', 'form, appearance'),
    V('hamba', 'hamba', 'servant'),
    V('walaupun', 'walaupun', 'although'),
    V('melainkan', 'melainkan', 'but rather (after a negative)'),
    V('sebagai', 'sebagai', 'as, in the state of'),
    V('taat', 'taat', 'obedient'),
    V('sampai', 'sampai', 'until, as far as'),
    V('salib', 'salib', 'cross'),
    V('segala', 'segala', 'all, every'),
    V('supaya', 'supaya', 'so that'),
    V('telah', 'telah', 'already (completed action, formal)'),
    V('Tuhan', 'Tuhan', 'Lord'),
  ],
  rules: [
    {
      n: '1',
      text: T('{meN-} + adjective or noun root + {-kan} = "make it so": {kosong} → {mengosongkan}, {tinggi} → {meninggikan}.'),
    },
    {
      n: '2',
      text: T('The prefix adjusts to the first letter of the root: k and t drop ({mengosongkan}, {meninggikan}); before r it stays {me-} ({merendahkan}).'),
    },
    {
      n: '3',
      text: T('Capitalised {-Nya} refers to God or to Christ; {diri-Nya sendiri} = "himself".'),
    },
    {
      n: '4',
      text: T('{sebagai} always comes before a noun: "as, in the state of".'),
    },
    {
      n: '5',
      text: T('{telah} is the written form of {sudah}: it marks a completed action, not past tense.'),
    },
  ],
  notes: [
    {
      label: T('TB editions'),
      text: T('The wording of the TB can vary a little between editions. If your copy has a different word at some point, the verbs and links studied here stay the same.'),
    },
    {
      label: T('Watch out'),
      text: T('{meninggikan} is not "to be high"; it is "to make someone or something high". Something that is high takes plain {tinggi}, with no affix.'),
    },
  ],
  examples: [
    { text: 'Ia mengosongkan diri-Nya sendiri.', gloss: T('He emptied himself.') },
    { text: 'Ia merendahkan diri-Nya.', gloss: T('He humbled himself.') },
    { text: 'Allah meninggikan Dia.', gloss: T('God exalted him.') },
    { text: 'Gelas itu kosong.', gloss: T('The glass is empty.') },
    { text: 'Saya mengosongkan gelas itu.', gloss: T('I emptied the glass.') },
    { text: 'Dia datang sebagai hamba.', gloss: T('He came as a servant.') },
    { text: 'Walaupun hujan, mereka pergi.', gloss: T('Although it was raining, they went.') },
    { text: 'Ia taat sampai mati.', gloss: T('He was obedient to the point of death.') },
    { text: 'Surat itu telah ditulis.', gloss: T('The letter has been written.') },
    { text: 'Yesus Kristus adalah Tuhan.', gloss: T('Jesus Christ is Lord.') },
  ],
  tables: [
    {
      caption: T('Root and verb with meN-…-kan'),
      head: [T('Root'), T('Meaning'), T('Verb'), T('Meaning of the verb')],
      rows: [
        ['kosong', T('empty'), 'mengosongkan', T('to empty')],
        ['rendah', T('low'), 'merendahkan', T('to humble, to lower')],
        ['tinggi', T('high'), 'meninggikan', T('to exalt, to raise')],
        ['karunia', T('gift, grace'), 'mengaruniakan', T('to grant')],
      ],
    },
    {
      caption: T('Linking words in the passage'),
      head: [T('Word'), T('Meaning'), T('Where')],
      rows: [
        ['yang', T('who, which'), T('v. 6')],
        ['walaupun', T('although'), T('v. 6')],
        ['melainkan', T('but rather'), T('v. 7')],
        ['sebagai', T('as'), T('vv. 6 and 8')],
        ['itulah sebabnya', T('that is why'), T('v. 9')],
        ['supaya', T('so that'), T('v. 10')],
      ],
    },
  ],
  exercise: {
    kind: 'choose',
    prompt: T('In {mengosongkan diri-Nya sendiri}, which root does the verb come from?'),
    options: [T('kosong "empty"'), T('sendiri "own"'), T('diri "self"'), T('tinggi "high"')],
    answer: 0,
  },
  exercises: [
    {
      kind: 'fill',
      prompt: T('Fill in: "God exalted him" = Allah ___ Dia.'),
      answer: 'meninggikan',
      hint: T('meN- + tinggi + -kan, with the t dropped.'),
    },
    {
      kind: 'choose',
      prompt: T('Which word always comes before a noun and means "as, in the state of"?'),
      options: [T('sebagai'), T('walaupun'), T('telah'), T('supaya')],
      answer: 0,
    },
    {
      kind: 'match',
      prompt: T('Match the verb to its meaning'),
      pairs: [
        { a: T('{mengosongkan}'), b: T('to empty') },
        { a: T('{merendahkan}'), b: T('to humble') },
        { a: T('{meninggikan}'), b: T('to exalt') },
        { a: T('{mengaruniakan}'), b: T('to grant') },
      ],
      answer: [0, 1, 2, 3],
    },
  ],
};
