import { C, T, V } from '../shared.mts';

export default {
  id: 12,
  title: T('Everyday irregular verbs'),
  subtitle: T('voy, tengo, vengo, hago, digo, doy'),
  section: T('Verbs'),
  bibleRef: ['JHN.14.2', 'MAT.5.6', 'JHN.10.28'],
  body: C(`The most common verbs are also the most irregular. Nearly all of them break the rule in the "I" form.

## "I" with -go

{tengo} "I have", {vengo} "I come", {hago} "I do, I make", {digo} "I say", {pongo} "I put", {salgo} "I go out", {oigo} "I hear".

## "I" with -oy

{soy}, {estoy}, {voy} "I go", {doy} "I give".

## Others

{sé} "I know", from {saber}; {veo} "I see", from {ver}. Those in {-cer} usually make {-zco}: {conozco} "I know a person or place".

## Having and having to

{tener} shows possession, age and sensations: {tengo hambre} "I am hungry", {tengo sed} "I am thirsty". With {que} and an infinitive it shows duty: {tengo que orar} "I have to pray".

## Going to

{ir} + {a} + infinitive speaks of what is about to happen, like "going to": {voy a preparar} "I am going to prepare".

## There is, there are

Both are {hay}, the same in singular and plural: {hay luz} "there is light", {hay muchas moradas} "there are many dwellings".`),
  vocab: [
    V('ir', 'ir', 'to go'),
    V('tener', 'tener', 'to have'),
    V('venir', 'venir', 'to come'),
    V('hacer', 'hacer', 'to do, to make'),
    V('decir', 'decir', 'to say'),
    V('dar', 'dar', 'to give'),
    V('saber', 'saber', 'to know'),
    V('conocer', 'conocer', 'to know, to be acquainted with'),
    V('hambre', 'hambre', 'hunger'),
    V('sed', 'sed', 'thirst'),
  ],
  rules: [
    { n: '1', text: T('In "I": {tengo}, {vengo}, {hago}, {digo}; {voy}, {doy}.') },
    { n: '2', text: T('{ir a} + infinitive: what is about to happen.') },
    { n: '3', text: T('{hay} serves singular and plural.') },
  ],
  notes: [
    { label: T('saber and conocer'), text: T('{saber} is to have information: {sé dónde está} "I know where he is". {conocer} is to be acquainted with someone or something: {conozco al pastor} "I know the shepherd".') },
  ],
  examples: [
    { text: 'voy, pues, a preparar lugar para vosotros', gloss: T('So I am going to prepare a place for you.') },
    { text: 'y yo les doy vida eterna', gloss: T('And I give them eternal life.') },
    { text: 'los que tienen hambre y sed de justicia', gloss: T('those who hunger and thirst for justice') },
  ],
  tables: [
    { caption: T('Present of five irregular verbs'), head: [T('Person'), 'ir', 'tener', 'venir', 'hacer', 'decir'], rows: [['yo', 'voy', 'tengo', 'vengo', 'hago', 'digo'], ['tú', 'vas', 'tienes', 'vienes', 'haces', 'dices'], ['él, ella, usted', 'va', 'tiene', 'viene', 'hace', 'dice'], ['nosotros', 'vamos', 'tenemos', 'venimos', 'hacemos', 'decimos'], ['vosotros', 'vais', 'tenéis', 'venís', 'hacéis', 'decís'], ['ellos, ustedes', 'van', 'tienen', 'vienen', 'hacen', 'dicen']] },
  ],
  exercise: { kind: 'choose', prompt: T('How do you say "I give" ({dar})?'), options: [T('doy'), T('do'), T('dao')], answer: 0, explanation: T('{dar} makes "I" in {-oy}, like {voy}, {soy} and {estoy}.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in: "Yo ___ la verdad" ({decir}, present).'), answer: 'digo', hint: T('It is one of the verbs with {-go} in "I".'), explanation: T('{decir} changes its vowel and gains {-g-}: {digo}.') },
    { kind: 'choose', prompt: T('Which sentence is right?'), options: [T('Voy a orar'), T('Voy orar'), T('Va a oro')], answer: 0, explanation: T('Between {ir} and the infinitive comes {a}.') },
    { kind: 'match', prompt: T('Match the form with the infinitive.'), pairs: [{ a: 'vengo', b: 'venir' }, { a: 'va', b: 'ir' }, { a: 'hace', b: 'hacer' }, { a: 'sé', b: 'saber' }], answer: [0, 1, 2, 3], explanation: T('{va} does not look like {ir}, and {sé} loses most of the verb. These forms are worth memorizing.') },
  ],
};
