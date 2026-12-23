import { C, T, V } from '../shared.mts';

export default {
  id: 5,
  title: T('El presente en -ω'),
  subtitle: T('γράφω, διαβάζω, πιστεύω'),
  section: T('El verbo'),
  bibleRef: ['JHN.9.25', 'MRK.4.37'],
  body: C(`Quien sabe {έχω} ya sabe el presente de cientos de verbos. Se quita {-ω} y se pone el final de la persona.

## Los finales

{γράφω} (ghráfo) «escribo», {γράφεις} (ghráfis), {γράφει} (ghráfi), {γράφουμε} (ghráfume), {γράφετε} (ghráfete), {γράφουν} (ghráfun). El acento queda en la misma sílaba en todas las personas.

## Escribo, estoy escribiendo

El presente griego cubre las dos ideas: {διαβάζω} (dhyavázo) es «leo» y también «estoy leyendo». El contexto resuelve.

## Verbos para recordar

{πιστεύω} (pistévo) «creo», {βλέπω} (vlépo) «veo», {θέλω} (thélo) «quiero», {ξέρω} (kséro) «sé, conozco», {μένω} (méno) «vivo en un lugar, me quedo», {κάνω} (káno) «hago».

## Ellos escriben

Para «ellos», la conversación acepta {γράφουν} y {γράφουνε} (ghráfune).

## En la frase

{Ο μαθητής γράφει} «el discípulo escribe». {Οι μαθητές γράφουν} «los discípulos escriben». Con neutro plural el verbo también va en plural: {τα παιδιά διαβάζουν} (ta pedhyá dhyavázun) «los niños leen».`),
  vocab: [
    V('γράφω', 'γράφω', 'escribir (ghráfo)'),
    V('διαβάζω', 'διαβάζω', 'leer (dhyavázo)'),
    V('πιστεύω', 'πιστεύω', 'creer (pistévo)'),
    V('βλέπω', 'βλέπω', 'ver (vlépo)'),
    V('θέλω', 'θέλω', 'querer (thélo)'),
    V('ξέρω', 'ξέρω', 'saber, conocer (kséro)'),
    V('μένω', 'μένω', 'vivir, quedarse (méno)'),
    V('κάνω', 'κάνω', 'hacer (káno)'),
    V('τώρα', 'τώρα', 'ahora (tóra)'),
    V('σήμερα', 'σήμερα', 'hoy (símera)'),
  ],
  rules: [
    { n: '1', text: T('Finales del presente: {-ω}, {-εις}, {-ει}, {-ουμε}, {-ετε}, {-ουν}.') },
    { n: '2', text: T('El mismo presente vale para «escribo» y «estoy escribiendo».') },
    { n: '3', text: T('Sujeto neutro plural, verbo en plural: {τα παιδιά γράφουν}.') },
  ],
  notes: [
    { label: T('Distinto del griego antiguo'), text: T('En Marcos 4:37 «las olas», neutro plural, va con verbo en singular: {τὰ κύματα ἐπέβαλλεν}. Era una costumbre antigua. En el griego de hoy el verbo va en plural.') },
  ],
  examples: [
    { text: 'Τώρα βλέπω.', translit: 'tóra vlépo', gloss: T('Ahora veo.') },
    { text: 'τυφλὸς ὢν ἄρτι βλέπω', translit: 'tiflós on árti vlépo', gloss: T('Griego antiguo, con el mismo verbo βλέπω: Yo era ciego y ahora veo.') },
    { text: 'Δεν ξέρω, αλλά πιστεύω.', translit: 'dhen kséro, alá pistévo', gloss: T('No sé, pero creo.') },
  ],
  tables: [
    { caption: T('Presente en -ω'), head: [T('Persona'), 'γράφω', 'πιστεύω', 'θέλω'], rows: [['εγώ', 'γράφω', 'πιστεύω', 'θέλω'], ['εσύ', 'γράφεις', 'πιστεύεις', 'θέλεις'], [T('él, ella'), 'γράφει', 'πιστεύει', 'θέλει'], ['εμείς', 'γράφουμε', 'πιστεύουμε', 'θέλουμε'], ['εσείς', 'γράφετε', 'πιστεύετε', 'θέλετε'], [T('ellos, ellas'), 'γράφουν', 'πιστεύουν', 'θέλουν']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Creemos» es:'), options: [T('πιστεύετε'), T('πιστεύουν'), T('πιστεύουμε')], answer: 2, explanation: T('{-ουμε} es el final de «nosotros».') },
  exercises: [
    { kind: 'fill', prompt: T('Completa con {διαβάζω}: «Τα παιδιά ___ το βιβλίο» («los niños leen el libro»).'), answer: ['διαβάζουν', 'διαβάζουνε'], hint: T('El sujeto es plural.'), explanation: T('El sujeto neutro plural pide «ellos»: {-ουν}.') },
    { kind: 'choose', prompt: T('{Η Μαρία γράφει} puede significar:'), options: [T('María escribió'), T('María no escribe'), T('María está escribiendo')], answer: 2, explanation: T('El presente griego vale para la costumbre y para lo que ocurre ahora.') },
    { kind: 'match', prompt: T('Une el verbo con su sentido.'), pairs: [{ a: 'βλέπω', b: T('veo') }, { a: 'ξέρω', b: T('sé') }, { a: 'μένω', b: T('vivo') }, { a: 'κάνω', b: T('hago') }], answer: [0, 1, 2, 3], explanation: T('Son formas de «yo», las mismas que aparecen en el diccionario.') },
  ],
};
