import { C, T, V } from '../shared.mts';

export default {
  id: 15,
  title: T('Los tiempos y los modos del verbo'),
  subtitle: T('amei, amava, amarei, se me amardes'),
  section: T('La flexión y la concordancia'),
  bibleRef: ['JHN.14.15', 'PSA.23.4', 'JHN.3.16'],
  body: C(`El modo muestra la actitud de quien habla; el tiempo sitúa el hecho.

## El indicativo

Presenta el hecho como cierto. El presente es {amo} «amo». El {pretérito perfeito} es un pasado concluido, {amei} «amé». El imperfecto es un pasado en curso o repetido, {amava} «amaba». El pluscuamperfecto es anterior a otro pasado, {amara} o {tinha amado} «había amado». El futuro es {amarei} «amaré». El condicional, {amaria} «amaría», depende muchas veces de una condición. En portugués se llama {futuro do pretérito}.

## El subjuntivo

Presenta el hecho como deseo, duda o hipótesis. El presente es {que eu ame} «que yo ame», el imperfecto es {se eu amasse} «si yo amase» y el futuro es {se eu amar} «si amo», {quando eu amar} «cuando ame». Este futuro sigue vivo en portugués; en español casi no se usa.

## El imperativo

Expresa orden o petición: {ama} «ama», {amai} «amad».

## Las formas no personales

Son el infinitivo, {amar}; el gerundio, {amando}; y el participio, {amado}. Solas, no indican tiempo.`),
  vocab: [
    V('tempo', 'tempo', 'tiempo'),
    V('modo', 'modo', 'modo'),
    V('indicativo', 'indicativo', 'indicativo'),
    V('subjuntivo', 'subjuntivo', 'subjuntivo'),
    V('guardareis', 'guardar', 'guardaréis'),
    V('mandamentos', 'mandamento', 'mandamientos'),
    V('temeria', 'temer', 'temería'),
    V('mal', 'mal', 'mal'),
  ],
  rules: [
    { n: '1', text: T('Perfeito: hecho concluido. Imperfecto: hecho en curso o habitual en el pasado.') },
    { n: '2', text: T('Después de {se} y {quando}, con idea de futuro, usa el futuro de subjuntivo.') },
    { n: '3', text: T('{se} + imperfecto de subjuntivo pide el condicional: {se eu amasse, guardaria}.') },
  ],
  notes: [
    { label: T('{amar}, dos lecturas'), text: T('En los verbos regulares, el futuro de subjuntivo es igual al infinitivo personal: {amar}, {amares}, {amarmos}, {amardes}, {amarem}. Decide la palabra anterior: {se me amardes} «si me amáis» es futuro de subjuntivo; {para amardes} «para que améis» es infinitivo.') },
  ],
  examples: [
    { text: 'Se me amardes, guardareis os meus mandamentos', gloss: T('Si me amáis, guardaréis mis mandamientos. «Amardes» es futuro de subjuntivo; «guardareis» es futuro de indicativo.') },
    { text: 'não temeria mal algum', gloss: T('No temería mal alguno. «Temeria» es condicional, primera persona del singular.') },
    { text: 'Deus amou o mundo', gloss: T('Dios amó al mundo. «Amou» es pretérito perfeito: hecho concluido.') },
  ],
  tables: [
    { caption: T('{amar} con «yo»'), head: [T('Tiempo'), T('Indicativo'), T('Subjuntivo')], rows: [[T('presente'), 'amo', 'que eu ame'], ['pretérito perfeito', 'amei', '–'], [T('imperfecto'), 'amava', 'se eu amasse'], [T('pluscuamperfecto'), 'amara', '–'], [T('futuro'), 'amarei', '–'], [T('condicional'), 'amaria', '–'], [T('futuro de subjuntivo'), '–', 'se eu amar']] },
  ],
  exercise: { kind: 'choose', prompt: T('En {se me amardes}, {amardes} es:'), options: [T('futuro de subjuntivo'), T('futuro de indicativo'), T('imperfecto de subjuntivo')], answer: 0, explanation: T('Va después de {se} y habla de una condición futura. El imperfecto sería {amásseis}.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa con el presente de subjuntivo de {amar}: «Deus quer que eu ___ o próximo» («Dios quiere que yo ame al prójimo»).'), answer: 'ame', hint: T('Los verbos en {-ar} cambian la vocal temática por {-e} en este tiempo.'), explanation: T('{querer que} pide subjuntivo, porque expresa voluntad.') },
    { kind: 'choose', prompt: T('{Ele estava com Deus} «Él estaba con Dios»: ¿en qué tiempo está {estava}?'), options: [T('imperfecto'), T('pretérito perfeito'), T('pluscuamperfecto')], answer: 0, explanation: T('El final {-ava} es del imperfecto: un estado que dura en el pasado.') },
    { kind: 'match', prompt: T('Une la forma con su tiempo.'), pairs: [{ a: 'amei', b: 'pretérito perfeito' }, { a: 'amava', b: T('imperfecto') }, { a: 'amarei', b: T('futuro') }, { a: 'amaria', b: T('condicional') }], answer: [0, 1, 2, 3], explanation: T('{-va-} es del imperfecto, y {-ria} es del condicional.') },
  ],
};
