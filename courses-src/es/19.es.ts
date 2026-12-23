import { C, T, V } from '../shared.mts';

export default {
  id: 19,
  title: T('El subjuntivo'),
  subtitle: T('venga tu reino, para que tengan vida'),
  section: T('Los verbos'),
  bibleRef: ['MAT.6.10', 'JHN.10.10', 'LUK.23.42', 'JHN.15.12'],
  body: C(`El indicativo afirma un hecho. El subjuntivo presenta algo como deseado, incierto o todavía por ocurrir.

## El presente

Se parte de la forma de «yo» y se cambia la vocal: {hablo}, {hable}; {tengo}, {tenga}; {digo}, {diga}. Seis no siguen al «yo»: {sea} (ser), {esté} (estar), {vaya} (ir), {sepa} (saber), {dé} (dar), {haya} (haber).

## Cuándo usarlo

Tras la voluntad: {quiero que vengas}. Tras {para que}: {para que tengan vida}. Al negar una creencia: {no creo que sea así}. En los deseos: {venga tu reino}.

## Cuando, en el futuro

Si el hecho aún no ha ocurrido, {cuando} pide subjuntivo: {cuando vengas}. Con el {si} de condición se usa el indicativo: {si vienes}. No se dice «si vengas».

## El pasado

Viene de «ellos» del pretérito, sin {-ron}: {hablaron}, {hablara} o {hablase}; {tuvieron}, {tuviera} o {tuviese}. Las dos formas valen lo mismo: {quería que viniera}. La Reina-Valera prefiere la de {-se}.`),
  vocab: [
    V('desear', 'desear', 'querer algo con ganas'),
    V('para que', 'para que', 'con el fin de que'),
    V('si', 'si', 'en el caso de que'),
    V('voluntad', 'voluntad', 'deseo, decisión'),
    V('acordarse', 'acordarse', 'tener en la memoria'),
    V('esperar', 'esperar', 'confiar en que algo ocurra; aguardar'),
    V('así', 'así', 'de esta manera'),
    V('salvar', 'salvar', 'librar de un peligro'),
    V('pueblo', 'pueblo', 'conjunto de gente de una nación'),
    V('mundo', 'mundo', 'la tierra y sus habitantes'),
  ],
  rules: [
    { n: '1', text: T('«Yo» del presente con la vocal cambiada: {tengo}, {tenga}.') },
    { n: '2', text: T('{quiero que} y {para que} piden subjuntivo.') },
    { n: '3', text: T('Futuro: {cuando} + subjuntivo; {si} + presente de indicativo.') },
  ],
  notes: [
    { label: T('Formas en -re'), text: T('La Reina-Valera guarda un futuro de subjuntivo: {si me fuere}, en Juan 14:3. En el español de hoy casi solo aparece en textos legales; se diría «si me voy».') },
  ],
  examples: [
    { text: 'Venga tu reino.', gloss: T('Que llegue pronto tu gobierno.') },
    { text: 'Que os améis unos a otros', gloss: T('que haya cariño entre ustedes') },
    { text: 'Acuérdate de mí cuando vengas en tu reino.', gloss: T('No me olvides el día en que llegues a reinar.') },
  ],
  tables: [
    { caption: T('El presente de subjuntivo'), head: [T('Persona'), 'hablar', 'tener', 'ser', 'ir'], rows: [['yo', 'hable', 'tenga', 'sea', 'vaya'], ['tú', 'hables', 'tengas', 'seas', 'vayas'], ['él, ella, usted', 'hable', 'tenga', 'sea', 'vaya'], ['nosotros', 'hablemos', 'tengamos', 'seamos', 'vayamos'], ['vosotros', 'habléis', 'tengáis', 'seáis', 'vayáis'], ['ellos, ustedes', 'hablen', 'tengan', 'sean', 'vayan']] },
  ],
  exercise: { kind: 'choose', prompt: T('Completa pensando en el futuro: {Cuando ___, hablamos}.'), options: [T('vendrás'), T('vengas'), T('vendrías')], answer: 1, explanation: T('Tras {cuando}, lo que aún no ha ocurrido va en presente de subjuntivo, no en futuro.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa: «Quiero que tú ___ la verdad» ({decir}).'), answer: 'digas', hint: T('Parte de la forma de «yo» del presente.'), explanation: T('{digo} da {diga}, y con {tú} se añade {-s}. {quiero que} pide subjuntivo.') },
    { kind: 'choose', prompt: T('¿Qué frase es correcta?'), options: [T('Si vengas, te doy pan'), T('Si vienes, te doy pan'), T('Si vendrás, te doy pan')], answer: 1, explanation: T('El {si} de condición, para algo posible, va con el presente de indicativo.') },
    { kind: 'match', prompt: T('Une el infinitivo con el presente de subjuntivo.'), pairs: [{ a: 'ser', b: 'sea' }, { a: 'ir', b: 'vaya' }, { a: 'saber', b: 'sepa' }, { a: 'haber', b: 'haya' }], answer: [0, 1, 2, 3], explanation: T('Son cuatro de los seis verbos que no siguen la forma de «yo».') },
  ],
};
