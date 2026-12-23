import { C, T, V } from '../shared.mts';

export default {
  id: 14,
  title: T('The past: the preterite'),
  subtitle: T('creó, dijo, vino, fue'),
  section: T('Verbs'),
  bibleRef: ['GEN.1.1', 'GEN.1.3', 'JHN.11.35'],
  body: C(`The preterite reports a finished event, like the English simple past: {Jesús lloró} "Jesus wept". It is the main tense of stories.

## The regular ones

{-ar}: {hablé}, {hablaste}, {habló}. {-er} and {-ir} are the same as each other: {comí}, {comiste}, {comió}. The accent matters: {hablo} is "I speak", {habló} is "he spoke".

## The strong ones

One group changes the root and has no accent: {tuve} "I had", {estuve} "I was", {pude} "I could", {hice} "I did", {vine} "I came", {quise} "I wanted", {dije} "I said". They all use the same endings: {-e}, {-iste}, {-o}, {-imos}, {-isteis}, {-ieron}. "He did" is spelled {hizo}. {decir} and {traer} make {dijeron} and {trajeron}, without {i}.

## ser and ir

They are identical: {fui}, {fuiste}, {fue}, {fuimos}, {fuisteis}, {fueron}. {fue rey} is "he was king"; {fue al templo} is "he went to the temple".

## The vowel changes again

In {-ir} verbs that change in the present, only "he" and "they" change here: {pedí}, but {pidió}, {pidieron}; {dormí}, but {durmió}, {durmieron}.`),
  vocab: [
    V('crear', 'crear', 'to create'),
    V('principio', 'principio', 'beginning'),
    V('tierra', 'tierra', 'earth, land'),
    V('ver', 'ver', 'to see'),
    V('salir', 'salir', 'to go out'),
    V('traer', 'traer', 'to bring'),
    V('poner', 'poner', 'to put'),
    V('llegar', 'llegar', 'to arrive'),
    V('oír', 'oír', 'to hear'),
    V('entonces', 'entonces', 'then'),
  ],
  rules: [
    { n: '1', text: T('{-ar}: {-é}, {-aste}, {-ó}, {-amos}, {-asteis}, {-aron}.') },
    { n: '2', text: T('{-er}, {-ir}: {-í}, {-iste}, {-ió}, {-imos}, {-isteis}, {-ieron}.') },
    { n: '3', text: T('The strong ones have no accent: {dije}, {dijo}; {hice}, {hizo}.') },
  ],
  notes: [
    { label: T('Spelling follows the sound'), text: T('To keep the sound, the "I" form changes its spelling: {llegar}, {llegué}; {buscar}, {busqué}. Between vowels, {i} becomes {y}: {creer}, {creyó}; {oír}, {oyó}.') },
  ],
  examples: [
    { text: 'En el principio creó Dios los cielos y la tierra.', gloss: T('In the beginning God created the heavens and the earth.') },
    { text: 'Jesús lloró.', gloss: T('Jesus wept.') },
    { text: 'Y dijo Dios: Sea la luz; y fue la luz.', gloss: T('And God said: Let there be light; and there was light.') },
  ],
  tables: [
    { caption: T('The preterite'), head: [T('Person'), 'hablar', 'comer', 'decir', 'ser, ir'], rows: [['yo', 'hablé', 'comí', 'dije', 'fui'], ['tú', 'hablaste', 'comiste', 'dijiste', 'fuiste'], ['él, ella, usted', 'habló', 'comió', 'dijo', 'fue'], ['nosotros', 'hablamos', 'comimos', 'dijimos', 'fuimos'], ['vosotros', 'hablasteis', 'comisteis', 'dijisteis', 'fuisteis'], ['ellos, ustedes', 'hablaron', 'comieron', 'dijeron', 'fueron']] },
  ],
  exercise: { kind: 'choose', prompt: T('"They said" is:'), options: [T('dijieron'), T('deciron'), T('dijeron')], answer: 2, explanation: T('{decir} has the root {dij-} and the ending {-eron}, without {i}.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in: "María ___ con el ángel" ({hablar}, preterite).'), answer: 'habló', hint: T('Third person: the stress moves to the ending.'), explanation: T('In {-ar} verbs, "he, she" ends in {-ó} with an accent.') },
    { kind: 'choose', prompt: T('In which sentence does {fue} come from {ir}?'), options: [T('Fue un buen rey'), T('Fue pescador'), T('Fue al templo')], answer: 2, explanation: T('{al templo} shows direction. In the other two, {fue} tells what someone was.') },
    { kind: 'match', prompt: T('Match the present with the preterite.'), pairs: [{ a: 'hago', b: 'hice' }, { a: 'vengo', b: 'vine' }, { a: 'tengo', b: 'tuve' }, { a: 'pido', b: 'pedí' }], answer: [0, 1, 2, 3], explanation: T('The first three change the root. {pedir} is regular in "I".') },
  ],
};
