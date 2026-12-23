import { C, T, V } from '../shared.mts';

export default {
  id: 9,
  title: T('Para qué sirven los casos'),
  subtitle: T('wer? wen? wem? wessen?'),
  section: T('Los casos'),
  bibleRef: ['LUK.1.32', 'JHN.3.16'],
  body: C(`Caso es la forma que toma el artículo para mostrar el papel del nombre en la frase. El alemán tiene cuatro.

## Una frase con los cuatro

{Der Vater gibt dem Sohn das Brot des Bruders}: «el padre da al hijo el pan del hermano». ¿Quién da? {der Vater}, nominativo. ¿Qué da? {das Brot}, acusativo. ¿A quién? {dem Sohn}, dativo. ¿De quién es el pan? {des Bruders}, genitivo.

## Las preguntas

Cada caso responde a una pregunta: {wer?} «¿quién?» pide el nominativo; {wen?} «¿a quién?», como objeto directo, pide el acusativo; {wem?} «¿a quién?», el que recibe, pide el dativo; {wessen?} «¿de quién?» pide el genitivo. Para cosas, {was?} «¿qué?» sirve al nominativo y al acusativo.

## El orden queda más libre

Como el artículo muestra el papel, la frase puede empezar por otro elemento: {Dem Sohn gibt der Vater das Brot}. Quien da sigue siendo el padre. El español marca a la persona con «a»; el alemán la marca en el artículo.`),
  vocab: [
    V('wer', 'wer', 'quién (sujeto)'),
    V('wen', 'wer', 'a quién (objeto directo)'),
    V('wem', 'wer', 'a quién (quien recibe)'),
    V('wessen', 'wer', 'de quién'),
    V('was', 'was', 'qué'),
    V('geben', 'geben', 'dar'),
    V('der Stuhl', 'Stuhl', 'silla; trono (Biblia de 1912)'),
    V('die Welt', 'Welt', 'mundo'),
    V('suchen', 'suchen', 'buscar'),
  ],
  rules: [
    { n: '1', text: T('Nominativo: {wer?} Acusativo: {wen?} Dativo: {wem?} Genitivo: {wessen?}') },
    { n: '2', text: T('El caso se ve sobre todo en el artículo.') },
    { n: '3', text: T('El orden puede cambiar; el artículo dice quién hace qué.') },
  ],
  notes: [
    { label: T('Una pista en las letras'), text: T('{wer}, {wen}, {wem} terminan como el artículo masculino: {der}, {den}, {dem}. La pregunta ya trae la letra de la respuesta: {Wem?} {Dem Sohn}.') },
  ],
  examples: [
    { text: 'und Gott der HERR wird ihm den Stuhl seines Vaters David geben', gloss: T('Y Dios el Señor le dará el trono de su padre David.') },
    { text: 'Also hat Gott die Welt geliebt', gloss: T('Así amó Dios al mundo.') },
    { text: 'Der Mutter gibt das Kind ein Brot.', gloss: T('A la madre el niño le da un pan.') },
  ],
  tables: [
    { caption: T('Los cuatro casos'), head: [T('Caso'), T('Pregunta'), 'Masc.', T('Papel')], rows: [[T('nominativo'), 'wer?', 'der Vater', T('quien actúa')], [T('acusativo'), 'wen?', 'den Vater', T('quien recibe la acción')], [T('dativo'), 'wem?', 'dem Vater', T('a quién')], [T('genitivo'), 'wessen?', 'des Vaters', T('de quién')]] },
  ],
  exercise: { kind: 'choose', prompt: T('En «Dem Sohn gibt der Vater das Brot», ¿quién da?'), options: [T('el padre'), T('el hijo'), T('el pan')], answer: 0, explanation: T('{der Vater} está en nominativo. {dem Sohn} es dativo: el hijo recibe.') },
  exercises: [
    { kind: 'fill', prompt: T('Haz la pregunta para {den Vater}: «___ suchst du?» («¿A quién buscas?»).'), answer: 'Wen', hint: T('Tiene la misma letra final que el artículo {den}.'), explanation: T('Quien es buscado es objeto directo, acusativo.') },
    { kind: 'choose', prompt: T('En {das Haus des Vaters} «la casa del padre», ¿en qué caso está {des Vaters}?'), options: [T('genitivo'), T('dativo'), T('acusativo')], answer: 0, explanation: T('Dice de quién es la casa y responde a {wessen?}.') },
    { kind: 'match', prompt: T('Une la pregunta con el caso.'), pairs: [{ a: 'wer?', b: T('nominativo') }, { a: 'wen?', b: T('acusativo') }, { a: 'wem?', b: T('dativo') }, { a: 'wessen?', b: T('genitivo') }], answer: [0, 1, 2, 3], explanation: T('Hacer la pregunta correcta es un buen camino para hallar el caso.') },
  ],
};
