import { C, T, V } from '../shared.mts';

export default {
  id: 24,
  title: T('Este, aquel, quién, que'),
  subtitle: T('αυτός ο άνθρωπος, ποιος;, που'),
  section: T('Los pronombres'),
  bibleRef: ['ROM.8.31'],
  body: C(`Aquí están las palabras que señalan, que preguntan y que unen una frase a un nombre.

## Señalar

{αυτός}, {αυτή}, {αυτό} «este, ese» y {εκείνος}, {εκείνη}, {εκείνο} «aquel». El nombre mantiene el artículo: {αυτός ο άνθρωπος} «este hombre», {εκείνη η μέρα} «aquel día». Solo, {αυτός} es también «él».

## Preguntar

{ποιος}, {ποια}, {ποιο} «quién, cuál»: {Ποιος είναι;} «¿Quién es?», {Ποια πόλη;} «¿Qué ciudad?». {τι} «qué» no cambia. {πού} «dónde», {πότε} «cuándo», {πώς} «cómo», {γιατί} «por qué», {πόσος} «cuánto».

{ποιος} también tiene casos: {Ποιον βλέπεις;} «¿A quién ves?».

## Unir

{που} «que, quien» sirve para personas y cosas, y nunca cambia de forma: {ο άνθρωπος που ήρθε} «el hombre que vino», {το βιβλίο που διαβάζω} «el libro que leo».

## Un acento decide

{πού}, con acento, pregunta «dónde»; {που}, sin acento, es «que». Del mismo modo {πώς} es «cómo», y {πως} es «que», después de «decir» o «saber».`),
  vocab: [
    V('αυτός', 'αυτός', 'este, ese; él'),
    V('εκείνος', 'εκείνος', 'aquel'),
    V('ποιος', 'ποιος', 'quién, cuál'),
    V('τι', 'τι', 'qué'),
    V('πού', 'πού', '¿dónde?'),
    V('που', 'που', 'que, quien'),
    V('πότε', 'πότε', '¿cuándo?'),
    V('πώς', 'πώς', '¿cómo?'),
    V('γιατί', 'γιατί', '¿por qué?; porque'),
    V('πόσος', 'πόσος', 'cuánto'),
    V('εναντίον', 'εναντίον', 'contra'),
  ],
  rules: [
    { n: '1', text: T('Demostrativo + artículo + nombre: {αυτό το βιβλίο}.') },
    { n: '2', text: T('{ποιος} cambia; {τι} y {που} no.') },
    { n: '3', text: T('{πού} «¿dónde?», {που} «que».') },
  ],
  notes: [
    { label: T('De τίς a ποιος'), text: T('El griego antiguo preguntaba «¿quién?» con {τίς}. El neutro {τί} «¿qué?» sigue vivo en {τι}; para personas se usa {ποιος}.') },
  ],
  examples: [
    { text: 'εἰ ὁ θεὸς ὑπὲρ ἡμῶν, τίς καθ’ ἡμῶν', translit: 'i o theós ipér imón, tis kath imón', gloss: T('Griego antiguo: Si Dios está por nosotros, ¿quién contra nosotros?') },
    { text: 'Ποιος είναι εναντίον μας;', translit: 'pyos íne enandíon mas', gloss: T('¿Quién está contra nosotros?') },
    { text: 'Αυτή είναι η γυναίκα που βρήκε το νερό.', translit: 'aftí íne i yinéka pu vríke to neró', gloss: T('Esta es la mujer que encontró el agua.') },
  ],
  tables: [
    { caption: T('Preguntas'), head: [T('Palabra'), T('Sentido'), T('Ejemplo')], rows: [['ποιος', T('quién'), 'Ποιος ήρθε;'], ['τι', T('qué'), 'Τι θέλεις;'], ['πού', T('dónde'), 'Πού μένεις;'], ['πότε', T('cuándo'), 'Πότε θα έρθεις;'], ['πώς', T('cómo'), 'Πώς σε λένε;'], ['γιατί', T('por qué'), 'Γιατί φοβάσαι;']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Este libro» es:'), options: [T('αυτό το βιβλίο'), T('αυτό βιβλίο'), T('αυτός το βιβλίο')], answer: 0, explanation: T('El demostrativo concuerda con el nombre, y el artículo permanece.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa con una sola palabra: «Ο φίλος ___ ήρθε χθες είναι εδώ» («el amigo que vino ayer está aquí»).'), answer: 'που', hint: T('Sin acento.'), explanation: T('{που} une la frase al nombre y no cambia.') },
    { kind: 'choose', prompt: T('{Πού είναι ο Πέτρος;} pregunta:'), options: [T('el lugar'), T('el motivo'), T('el tiempo')], answer: 0, explanation: T('{πού}, con acento, es «dónde».') },
    { kind: 'match', prompt: T('Une la pregunta con la respuesta.'), pairs: [{ a: 'Ποιος ήρθε;', b: 'Ο Παύλος.' }, { a: 'Πού μένεις;', b: 'Στην πόλη.' }, { a: 'Πότε ήρθε;', b: 'Χθες.' }, { a: 'Τι θέλεις;', b: 'Νερό.' }], answer: [0, 1, 2, 3], explanation: T('Cada palabra pide un tipo de respuesta: persona, lugar, tiempo, cosa.') },
  ],
};
