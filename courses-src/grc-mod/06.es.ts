import { C, T, V } from '../shared.mts';

export default {
  id: 6,
  title: T('Verbos en -άω y -ώ y verbos cortos'),
  subtitle: T('αγαπάω, μπορώ, λέω'),
  section: T('El verbo'),
  bibleRef: ['JHN.21.15'],
  body: C(`No todos los verbos siguen a {γράφω}. Cuando la fuerza cae en el final, los finales cambian un poco.

## Tipo αγαπάω

{αγαπάω} (aghapáo) «amo», {αγαπάς} (aghapás), {αγαπάει} (aghapái), {αγαπάμε} (aghapáme), {αγαπάτε} (aghapáte), {αγαπούν} (aghapún). Hay formas más cortas, también comunes: {αγαπώ} (aghapó) para «yo» y {αγαπά} (aghapá) para «él». Así va {μιλάω} (miláo) «hablo».

## Tipo μπορώ

{μπορώ} (boró) «puedo», {μπορείς} (borís), {μπορεί} (borí), {μπορούμε} (borúme), {μπορείτε} (boríte), {μπορούν} (borún). Así va {ζω} (zo) «vivo»: {ζεις}, {ζει}, {ζούμε}, {ζείτε}, {ζουν}.

## Verbos cortos

Cuatro verbos muy usados acortan varios finales: {λέω} (léo) «digo», {πάω} (páo) «voy», {τρώω} (tróo) «como», {ακούω} (akúo) «oigo». «Dices» es {λες} (les), «decimos» es {λέμε} (léme), «dicen» es {λένε} (léne). «Vamos» es {πάμε} (páme), que también sirve de invitación.`),
  vocab: [
    V('αγαπάω', 'αγαπάω', 'amar (aghapáo)'),
    V('μιλάω', 'μιλάω', 'hablar (miláo)'),
    V('ρωτάω', 'ρωτάω', 'preguntar (rotáo)'),
    V('μπορώ', 'μπορώ', 'poder (boró)'),
    V('ζω', 'ζω', 'vivir (zo)'),
    V('λέω', 'λέω', 'decir (léo)'),
    V('πάω', 'πάω', 'ir (páo)'),
    V('τρώω', 'τρώω', 'comer (tróo)'),
    V('ακούω', 'ακούω', 'oír (akúo)'),
    V('ναι', 'ναι', 'sí (ne)'),
  ],
  rules: [
    { n: '1', text: T('Tipo {αγαπάω}: {-άω}, {-άς}, {-άει}, {-άμε}, {-άτε}, {-ούν}.') },
    { n: '2', text: T('Tipo {μπορώ}: {-ώ}, {-είς}, {-εί}, {-ούμε}, {-είτε}, {-ούν}.') },
    { n: '3', text: T('Verbos cortos: {λέω}, {λες}, {λέει}, {λέμε}, {λέτε}, {λένε}.') },
  ],
  notes: [
    { label: T('Un sí que parece no'), text: T('{ναι} (ne) es «sí», aunque el sonido recuerde una negación en otras lenguas. «No», como respuesta, es {όχι} (ókhi).') },
  ],
  examples: [
    { text: 'Ο Θεός αγαπάει τα παιδιά.', translit: 'o theós aghapái ta pedhyá', gloss: T('Dios ama a los niños.') },
    { text: 'Τι λέει το βιβλίο;', translit: 'ti léi to vivlío', gloss: T('¿Qué dice el libro?') },
    { text: 'Σίμων Ἰωάννου, ἀγαπᾷς με', translit: 'símon ioánu, aghapás me', gloss: T('Griego antiguo: Simón, hijo de Juan, ¿me amas? Hoy el «me» va delante: με αγαπάς;') },
  ],
  tables: [
    { caption: T('Cuatro modelos'), head: [T('Persona'), 'αγαπάω', 'μπορώ', 'πάω', 'τρώω'], rows: [['εγώ', 'αγαπάω', 'μπορώ', 'πάω', 'τρώω'], ['εσύ', 'αγαπάς', 'μπορείς', 'πας', 'τρως'], [T('él, ella'), 'αγαπάει', 'μπορεί', 'πάει', 'τρώει'], ['εμείς', 'αγαπάμε', 'μπορούμε', 'πάμε', 'τρώμε'], ['εσείς', 'αγαπάτε', 'μπορείτε', 'πάτε', 'τρώτε'], [T('ellos, ellas'), 'αγαπούν', 'μπορούν', 'πάνε', 'τρώνε']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Tú puedes» es:'), options: [T('μπορείς'), T('μπορεί'), T('μπορείτε')], answer: 0, explanation: T('{-είς} es el final de «tú» en los verbos como {μπορώ}.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa con {μιλάω}: «Εμείς ___ τώρα» («nosotros hablamos ahora»).'), answer: ['μιλάμε', 'μιλούμε'], hint: T('Sigue a {αγαπάω}.'), explanation: T('En los verbos en {-άω}, «nosotros» termina en {-άμε}.') },
    { kind: 'choose', prompt: T('{Τι λένε;} quiere decir:'), options: [T('¿Qué dicen?'), T('¿Qué dices?'), T('¿Qué decimos?')], answer: 0, explanation: T('{λένε} es «dicen»; «dices» es {λες} y «decimos» es {λέμε}.') },
    { kind: 'match', prompt: T('Une la forma con la persona.'), pairs: [{ a: 'τρώω', b: 'εγώ' }, { a: 'πας', b: 'εσύ' }, { a: 'ζούμε', b: 'εμείς' }, { a: 'μπορείτε', b: 'εσείς' }], answer: [0, 1, 2, 3], explanation: T('También en los verbos cortos ayuda la consonante del final: s para «tú», m para «nosotros», t para «vosotros».') },
  ],
};
