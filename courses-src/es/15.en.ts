import { C, T, V } from '../shared.mts';

export default {
  id: 15,
  title: T('The imperfect'),
  subtitle: T('hablaba, tenía, era'),
  section: T('Verbs'),
  bibleRef: ['1CO.13.11', 'LUK.2.8', 'LUK.15.11', 'LUK.15.20'],
  body: C(`The imperfect shows the past from the inside, without saying when it began or ended. It is used for background, habit and description, often where English has "was doing" or "used to do".

## The forms

{-ar} makes {-aba}, always with {b}: {hablaba}, {hablabas}, {hablaba}, {hablábamos}. {-er} and {-ir} make {-ía}, with an accent in every person: {tenía}, {tenías}, {vivíamos}. "I" and "he" have the same form.

## Only three irregular ones

{ser}: {era}, {eras}, {era}, {éramos}. {ir}: {iba}, {ibas}, {iba}, {íbamos}. {ver}: {veía}, {veías}.

## When to use it

Background: {había pastores} "there were shepherds". Habit: {oraba cada día} "he used to pray every day". Description and age: {era joven} "he was young", {tenía doce años} "he was twelve".

## The two together

The imperfect paints the background and the preterite brings the event: {dormía cuando llegó el ángel} "he was sleeping when the angel came".`),
  vocab: [
    V('dormir', 'dormir', 'to sleep'),
    V('orar', 'orar', 'to pray'),
    V('cada', 'cada', 'each, every'),
    V('año', 'año', 'year'),
    V('región', 'región', 'region'),
    V('cuando', 'cuando', 'when'),
    V('lejos', 'lejos', 'far'),
    V('noche', 'noche', 'night'),
    V('mientras', 'mientras', 'while'),
    V('haber', 'haber', 'to have (auxiliary); there to be'),
  ],
  rules: [
    { n: '1', text: T('{-ar}: {-aba}. {-er} and {-ir}: {-ía}.') },
    { n: '2', text: T('Irregular: {era}, {iba}, {veía}.') },
    { n: '3', text: T('Background and habit: imperfect. Finished event: preterite.') },
  ],
  notes: [
    { label: T('había'), text: T('{había} is the past of {hay} and does not change in the plural: {había un pozo} "there was a well", {había muchos pastores} "there were many shepherds".') },
  ],
  examples: [
    { text: 'Cuando yo era niño, hablaba como niño', gloss: T('When I was a child, I spoke like a child.') },
    { text: 'Había pastores en la misma región', gloss: T('There were shepherds in the same region.') },
    { text: 'Y cuando aún estaba lejos, lo vio su padre', gloss: T('And while he was still far off, his father saw him.') },
  ],
  tables: [
    { caption: T('The imperfect'), head: [T('Person'), 'hablar', 'tener', 'ser', 'ir'], rows: [['yo', 'hablaba', 'tenía', 'era', 'iba'], ['tú', 'hablabas', 'tenías', 'eras', 'ibas'], ['él, ella, usted', 'hablaba', 'tenía', 'era', 'iba'], ['nosotros', 'hablábamos', 'teníamos', 'éramos', 'íbamos'], ['vosotros', 'hablabais', 'teníais', 'erais', 'ibais'], ['ellos, ustedes', 'hablaban', 'tenían', 'eran', 'iban']] },
  ],
  exercise: { kind: 'choose', prompt: T('In {estaba lejos cuando lo vio su padre}, which verb brings the event?'), options: [T('vio'), T('estaba'), T('both')], answer: 0, explanation: T('{vio} is preterite: it happened at one moment. {estaba} is imperfect: it describes the situation.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in: "Un hombre ___ dos hijos" ({tener}, imperfect).'), answer: 'tenía', hint: T('Verb in {-er}, third person.'), explanation: T('So begins the parable of Luke 15:11: the family situation is described in the imperfect.') },
    { kind: 'choose', prompt: T('"We used to go" ({ir}) is:'), options: [T('íbamos'), T('íamos'), T('veíamos')], answer: 0, explanation: T('{ir} has its own imperfect, with {b}: {iba}, {íbamos}.') },
    { kind: 'match', prompt: T('Match the preterite with the imperfect of the same verb.'), pairs: [{ a: 'habló', b: 'hablaba' }, { a: 'tuvo', b: 'tenía' }, { a: 'vio', b: 'veía' }, { a: 'hizo', b: 'hacía' }], answer: [0, 1, 2, 3], explanation: T('The preterite varies a lot from verb to verb; the imperfect is nearly all regular.') },
  ],
};
