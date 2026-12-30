import { C, T, V } from '../shared.mts';

export default {
  id: 9,
  title: T('The future, the conditional and mesoclisis'),
  subtitle: T('falarei, falaria, dir-lhe-ei'),
  section: T('Pronouns'),
  bibleRef: ['PSA.23.1', 'PSA.23.4', 'LUK.15.18', 'MAT.7.7', 'MAT.16.25'],
  body: C(`These two tenses are built from the whole infinitive plus an ending.

## The future

{falar} + {-ei}, {-ás}, {-á}, {-emos}, {-eis}, {-ão}: {falarei} "I will speak", {falarás}, {falará}. It serves all three families. Only three common verbs shorten: {farei} from {fazer}, {direi} from {dizer}, {trarei} from {trazer} "bring". In Brazilian conversation {vou falar} "I am going to speak" is more usual.

## The conditional

{falar} + {-ia}, {-ias}, {-ia}, {-íamos}, {-íeis}, {-iam}: {falaria} "I would speak". Brazilian grammars call it the future of the past. It says what would happen: {não temeria mal algum} "I would fear no evil".

## Mesoclisis

In these two tenses, formal Portuguese does not attach the pronoun to the end of the verb. It goes before with a word that attracts it and, in Brazil, also after a subject, {eu lhe direi}; or it steps into the middle, between the infinitive and the ending: {dir-lhe-ei} "I will tell him". This is called mesoclisis. To read it, take the pronoun out of the middle: {dar-vos-ei} is {darei} + {vos}, "I will give you".

## Where it appears

It is common in the Almeida Bible, above all at the start of a clause. If a word like {não} comes first, the pronoun stands before the verb: {não lhe direi} "I will not tell him". Today mesoclisis lives in very formal writing.`),
  vocab: [
    V('faltará', 'faltar', 'will be lacking'),
    V('trazer', 'trazer', 'to bring'),
    V('levantar-me', 'levantar', 'to get up'),
    V('pai', 'pai', 'father'),
    V('porta', 'porta', 'door'),
    V('abrir', 'abrir', 'to open'),
    V('algum', 'algum', 'some; after the noun, no'),
    V('lhe', 'lhe', 'to him, to her'),
    V('vos', 'vos', 'you, to you (plural)'),
    V('amanhã', 'amanhã', 'tomorrow'),
  ],
  rules: [
    { n: '1', text: T('Future and conditional: infinitive + {-ei} … or {-ia} …') },
    { n: '2', text: T('Short stems: {far-}, {dir-}, {trar-}.') },
    { n: '3', text: T('Mesoclisis: infinitive + pronoun + ending, only in the future and the conditional.') },
  ],
  notes: [
    { label: T('When the r drops'), text: T('With {o}, {a}, {os}, {as}, the {r} of the infinitive drops and the pronoun gains an {l}: {perdê-la-á} "will lose it" in Matthew 16:25.') },
  ],
  examples: [
    { text: 'nada me faltará', gloss: T('I shall lack nothing.') },
    { text: 'Levantar-me-ei, e irei ter com meu pai, e dir-lhe-ei', gloss: T('I will get up, and go to my father, and say to him.') },
    { text: 'Pedi, e dar-se-vos-á', gloss: T('Ask, and it will be given to you.') },
    { text: 'não temeria mal algum', gloss: T('I would fear no evil.') },
  ],
  tables: [
    { caption: T('Taking mesoclisis apart'), head: [T('Form'), T('Parts'), T('Today')], rows: [['dir-lhe-ei', 'direi + lhe', 'vou dizer a ele'], ['dar-vos-ei', 'darei + vos', 'vou dar a vocês'], ['levantar-me-ei', 'levantarei + me', 'vou me levantar'], ['abrir-se-á', 'abrirá + se', 'vai se abrir']] },
  ],
  exercise: { kind: 'choose', prompt: T('{dar-te-ei} says the same as:'), options: [T('eu te darei'), T('ele te dará'), T('eu te dava')], answer: 0, explanation: T('The ending {-ei} is "I" in the future, and {te} is in the middle.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in with the future: "Eu ___ a verdade" (dizer, one word: "I will tell the truth").'), answer: 'direi', hint: T('The stem is short.'), explanation: T('{dizer} shortens in the future: {dir-} + {-ei}.') },
    { kind: 'choose', prompt: T('What tense is {temeria}?'), options: [T('conditional'), T('imperfect'), T('future')], answer: 0, explanation: T('It is the infinitive {temer} + {-ia}. The imperfect would be {temia}.') },
    { kind: 'match', prompt: T('Match the mesoclisis with the form that has the pronoun first.'), pairs: [{ a: 'dir-lhe-ei', b: 'lhe direi' }, { a: 'dar-me-ás', b: 'me darás' }, { a: 'dar-nos-ia', b: 'nos daria' }, { a: 'levantar-se-ão', b: 'se levantarão' }], answer: [0, 1, 2, 3], explanation: T('The meaning is the same; the pronoun changes place.') },
  ],
};
