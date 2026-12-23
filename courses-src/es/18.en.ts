import { C, T, V } from '../shared.mts';

export default {
  id: 18,
  title: T('The imperative'),
  subtitle: T('habla, venid, no temas'),
  section: T('Verbs'),
  bibleRef: ['MAT.11.28', '1SA.3.10', 'JHN.4.7', 'MAT.6.11'],
  body: C(`The imperative gives an order, advice or a request.

## tú

It is the same as "he" in the present: {habla} "speak", {cree} "believe", {escribe} "write". Eight are short: {di} "say", {haz} "do", {ve} "go", {ven} "come", {pon} "put", {sal} "go out", {ten} "have, hold", {sé} "be".

## vosotros

Replace the {-r} of the infinitive with {-d}: {hablad}, {creed}, {venid}. This is the plural form in the Reina-Valera 1960.

## usted, ustedes, nosotros

They switch the vowel: {-ar} takes {e}, {-er} and {-ir} take {a}. {hable}, {hablen} "speak"; {coma}, {coman} "eat"; {oremos} "let us pray".

## Forbidding

{no} + those forms with the switched vowel, also with "you" singular and plural: {no hables} "do not speak", {no temas}, {no temáis} "do not fear".

## Pronouns

In an order they stick to the end: {dame} "give me", {dánoslo} "give it to us". In a prohibition they go before: {no me des} "do not give me".`),
  vocab: [
    V('temer', 'temer', 'to fear'),
    V('venid', 'venir', 'come (plural)'),
    V('beber', 'beber', 'to drink'),
    V('escuchar', 'escuchar', 'to listen'),
    V('siervo', 'siervo', 'servant'),
    V('mirar', 'mirar', 'to look'),
    V('andar', 'andar', 'to walk'),
    V('descansar', 'descansar', 'to rest'),
    V('palabra', 'palabra', 'word'),
    V('miedo', 'miedo', 'fear'),
  ],
  rules: [
    { n: '1', text: T('{tú}: the "he" form; {vosotros}: infinitive with {-d}.') },
    { n: '2', text: T('Forbidding: {no} + switched vowel ({hablas}, {no hables}; {temes}, {no temas}).') },
    { n: '3', text: T('Order: pronoun at the end. Prohibition: pronoun before.') },
  ],
  notes: [
    { label: T('The d that drops'), text: T('With {os}, the {-d} of {vosotros} disappears: {amad} + {os} gives {amaos} "love one another", and {arrepentid} + {os} gives {arrepentíos} "repent".') },
  ],
  examples: [
    { text: 'Venid a mí todos los que estáis trabajados y cargados', gloss: T('Come to me, all you who are weary and burdened.') },
    { text: 'Habla, porque tu siervo oye.', gloss: T('Speak, for your servant is listening.') },
    { text: 'Dame de beber.', gloss: T('Give me a drink.') },
  ],
  tables: [
    { caption: T('Order and prohibition'), head: [T('Person'), T('Order'), T('Prohibition')], rows: [['tú', 'habla, come', 'no hables, no comas'], ['usted', 'hable, coma', 'no hable, no coma'], ['nosotros', 'hablemos, comamos', 'no hablemos, no comamos'], ['vosotros', 'hablad, comed', 'no habléis, no comáis'], ['ustedes', 'hablen, coman', 'no hablen, no coman']] },
  ],
  exercise: { kind: 'choose', prompt: T('How do you say "do not fear" ({temer})?'), options: [T('no temas'), T('no teme'), T('no temer')], answer: 0, explanation: T('The prohibition with {tú} switches the vowel: {temes}, {no temas}.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in with the {vosotros} imperative: "___ a mí" ({venir}).'), answer: 'venid', hint: T('Look at the last letter of the infinitive.'), explanation: T('The {-r} of {venir} becomes {-d}.') },
    { kind: 'choose', prompt: T('Which sentence is right?'), options: [T('No me digas'), T('No dime'), T('No digasme')], answer: 0, explanation: T('In a prohibition, the pronoun goes before the verb, and the vowel changes.') },
    { kind: 'match', prompt: T('Match the infinitive with the {tú} imperative.'), pairs: [{ a: 'hacer', b: 'haz' }, { a: 'ir', b: 've' }, { a: 'venir', b: 'ven' }, { a: 'ser', b: 'sé' }], answer: [0, 1, 2, 3], explanation: T('They are four of the eight short forms.') },
  ],
};
