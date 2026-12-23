import { C, T, V } from '../shared.mts';

export default {
  id: 20,
  title: T('Mesoclisis and other pronoun cases'),
  subtitle: T('dar-se-vos-á, vo-lo, amá-lo'),
  section: T('Government, crasis and pronouns'),
  bibleRef: ['MAT.7.7', 'JHN.14.2', 'JAS.1.5'],
  body: C(`The Almeida Bible keeps pronoun forms that today are read more than spoken.

## Building mesoclisis

Start from the infinitive, add the pronoun and then the future ending: {dar} + {lhe} + {ei} makes {dar-lhe-ei} "I will give him". Three verbs lose a syllable: {dizer}, {fazer} and {trazer} give {dir-lhe-ei} "I will tell him", {far-lhe-ei} "I will do for him" and {trar-lhe-ei} "I will bring him". If something draws the pronoun forward, mesoclisis disappears: {não lhe darei} "I will not give him".

## {-lo} and {-no}

After {-r}, {-s} or {-z} the consonant drops and {o} becomes {lo}: {amar} + {o} makes {amá-lo} "to love him". After a nasal sound it becomes {no}: {fizeram-no} "they did it".

## Two pronouns together

{lhe} + {o} makes {lho} "it to him"; {vos} + {o} makes {vo-lo} "it to you"; {me} + {o} makes {mo} "it to me".

## In a verb phrase

There is more freedom: {quero ver-te}, {quero-te ver}, and in Brazilian speech {quero te ver} "I want to see you". The pronoun does not attach to a participle: {tinha-me dito} "he had told me", never {tinha dito-me}.`),
  vocab: [
    V('dar', 'dar', 'to give'),
    V('dir-te-ei', 'dizer', 'I will tell you'),
    V('pedi', 'pedir', 'ask'),
    V('batei', 'bater', 'knock'),
    V('abrir', 'abrir', 'to open'),
    V('lugar', 'lugar', 'place'),
    V('trazer', 'trazer', 'to bring'),
    V('dito', 'dizer', 'said'),
  ],
  rules: [
    { n: '1', text: T('Infinitive + pronoun + future ending: {dar-lhe-ei}.') },
    { n: '2', text: T('After {-r}, {-s}, {-z}: {-lo}. After a nasal sound: {-no}.') },
    { n: '3', text: T('A negative overrides mesoclisis: {não lhe darei}.') },
  ],
  notes: [
    { label: T('The pronoun before the negative'), text: T('In older texts the pronoun can come before {não}: {vosso Pai vos não perdoará} "your Father will not forgive you". The usual order today is {não vos perdoará}, with the same meaning.') },
  ],
  examples: [
    { text: 'Pedi, e dar-se-vos-á', gloss: T('Ask, and it will be given to you. Mesoclisis with two pronouns: "se" makes the passive, and "vos" is the indirect object.') },
    { text: 'eu vo-lo teria dito', gloss: T('I would have told you so. "Vo-lo" is "vos" plus "o": I would have said it to you.') },
    { text: 'e ser-lhe-á dada', gloss: T('And it will be given to him. "Lhe" inside "será": wisdom will be given to him.') },
  ],
  tables: [
    { caption: T('The pronoun adapts'), head: [T('Verb'), T('With "o"'), T('What changes')], rows: [['amar', 'amá-lo', T('-r drops')], ['fazer', 'fazê-lo', T('-r drops')], ['fez', 'fê-lo', T('-z drops')], ['amamos', 'amamo-lo', T('-s drops')], ['fizeram', 'fizeram-no', T('nasal sound')]] },
  ],
  exercise: { kind: 'choose', prompt: T('{amar} + {o} makes:'), options: [T('amar-o'), T('amá-no'), T('amá-lo')], answer: 2, explanation: T('After {-r} the consonant drops and the pronoun becomes {lo}.') },
  exercises: [
    { kind: 'fill', prompt: T('Replace {o bem} with a pronoun: {Eles fizeram o bem} "They did good", "Eles fizeram-___".'), answer: 'no', hint: T('The verb ends in a nasal sound.'), explanation: T('After a nasal sound, {o} gains an {n}.') },
    { kind: 'choose', prompt: T('Which follows written usage?'), options: [T('Não dar-lhe-ei a coroa.'), T('Não darei-lhe a coroa.'), T('Não lhe darei a coroa.')], answer: 2, explanation: T('{não} draws the pronoun before the verb, even in the future.') },
    { kind: 'match', prompt: T('Match the form with the two pronouns that make it up.'), pairs: [{ a: 'lho', b: 'lhe + o' }, { a: 'vo-lo', b: 'vos + o' }, { a: 'mo', b: 'me + o' }, { a: 'to', b: 'te + o' }], answer: [0, 1, 2, 3], explanation: T('The first pronoun is the indirect object, and {o} is the direct one.') },
  ],
};
