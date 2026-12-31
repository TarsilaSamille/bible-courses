import { C, T, V } from '../shared.mts';

export default {
  id: 24,
  title: T('Contar lo que alguien dijo'),
  subtitle: T('berkata bahwa, bertanya apakah, menyuruh'),
  section: T('La frase'),
  bibleRef: ['ROM.8.28', 'GEN.1.4', 'JHN.19.30'],
  body: C(`{bahwa} es el «que» de «decir que, saber que»: {dia berkata bahwa dia lapar} «él dijo que tiene hambre». No lo confundas con {yang}, que describe un nombre.

## El tiempo no cambia

En español, «estoy» pasa a «estaba» cuando se cuenta después. En indonesio no cambia nada: la frase citada queda como se dijo. Solo se ajustan los pronombres.

## Preguntas

La pregunta de sí o no entra con {apakah}: {dia bertanya apakah saya percaya} «preguntó si creo». Las demás usan su propia palabra: {siapa} «quién», {apa} «qué», {di mana} «dónde», {kapan} «cuándo», {mengapa} «por qué», {bagaimana} «cómo».

## Órdenes

{menyuruh} «mandar» lleva a la persona y el verbo: {dia menyuruh saya pergi} «él me mandó ir».`),
  vocab: [
    V('bahwa', 'bahwa', 'que (decir que)'),
    V('lapar', 'lapar', 'con hambre'),
    V('bertanya', 'tanya', 'preguntar'),
    V('menjawab', 'jawab', 'responder'),
    V('menyuruh', 'suruh', 'mandar'),
    V('siapa', 'siapa', 'quién'),
    V('apa', 'apa', 'qué'),
    V('mengapa', 'mengapa', 'por qué'),
    V('kapan', 'kapan', '¿cuándo?'),
    V('bagaimana', 'bagaimana', 'cómo'),
  ],
  rules: [
    { n: '1', text: T('{bahwa} después de decir, saber, ver, creer.') },
    { n: '2', text: T('Pregunta indirecta de sí o no: {apakah}.') },
    { n: '3', text: T('El verbo citado no cambia de tiempo.') },
  ],
  notes: [
    { label: T('Kata Yesus'), text: T('En los Evangelios el habla directa viene con {kata Yesus} «dijo Jesús» o {jawab Yesus} «respondió Jesús», solo con la raíz.') },
  ],
  examples: [
    { text: 'Kita tahu sekarang, bahwa Allah turut bekerja dalam segala sesuatu', gloss: T('Sabemos ahora que Dios obra en todas las cosas.') },
    { text: 'Allah melihat bahwa terang itu baik', gloss: T('Vio Dios que la luz era buena.') },
    { text: 'Dia bertanya siapa Yesus.', gloss: T('Preguntó quién es Jesús.') },
  ],
  tables: [
    { caption: T('De directo a indirecto'), head: [T('Tipo'), T('Enlace'), T('Ejemplo')], rows: [[T('afirmación'), 'bahwa', 'dia berkata bahwa…'], [T('sí o no'), 'apakah', 'dia bertanya apakah…'], [T('otra pregunta'), 'siapa, apa, mengapa', 'dia bertanya mengapa…'], [T('orden'), 'menyuruh', 'dia menyuruh saya…']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Sé que él viene» es:'), options: [T('Saya tahu bahwa dia datang'), T('Saya tahu yang dia datang'), T('Saya tahu apakah dia datang')], answer: 0, explanation: T('Tras «saber», el «que» es {bahwa}. Con {apakah} sería «sé si él viene».') },
  exercises: [
    { kind: 'fill', prompt: T('Completa: «Dia bertanya ___ saya lapar» («preguntó si tengo hambre»).'), answer: 'apakah', hint: T('Pregunta de sí o no.'), explanation: T('{apakah} abre tanto la pregunta directa como la indirecta.') },
    { kind: 'choose', prompt: T('«Kata Yesus» quiere decir:'), options: [T('dijo Jesús'), T('la Palabra es Jesús'), T('Jesús preguntó')], answer: 0, explanation: T('Ante una cita, {kata} es «dijo».') },
    { kind: 'match', prompt: T('Une la pregunta con su sentido.'), pairs: [{ a: 'siapa', b: T('quién') }, { a: 'mengapa', b: T('por qué') }, { a: 'kapan', b: T('cuándo') }, { a: 'bagaimana', b: T('cómo') }], answer: [0, 1, 2, 3], explanation: T('{kapan} pregunta; {ketika} une frases.') },
  ],
};
