import { C, T, V } from '../shared.mts';

export default {
  id: 4,
  title: T('El pasado: amou y amava'),
  subtitle: T('falou, falava; foi, era; veio, vinha'),
  section: T('El verbo: forma y tiempo'),
  bibleRef: ['JHN.3.16', 'JHN.1.4', 'JHN.1.11', '1CO.13.11'],
  body: C(`El portugués cuenta el pasado sobre todo con dos tiempos. No se distinguen por la distancia en el tiempo, sino por la manera de mirar el hecho.

## El perfecto: hecho completo

{amou} «amó», {recebeu} «recibió», {partiu} «partió». El pretérito perfecto muestra la acción como un todo terminado: {Deus amou o mundo} «Dios amó al mundo». Hace avanzar la historia. En muchos casos cubre también «ha amado».

## El imperfecto: fondo y costumbre

{amava}, {recebia}, {partia}. El imperfecto muestra la acción por dentro, sin decir el final. Sirve para lo que duraba, para la costumbre y para la descripción: {falava como menino} «hablaba como niño».

## Las terminaciones del imperfecto

{-ar} hace {-ava}: {falava}, {falávamos}. {-er} e {-ir} hacen {-ia}: {recebia}, {partia}. Hay pocos irregulares: {era} de {ser}, {tinha} de {ter}, {vinha} de {vir}, {punha} de {pôr} «poner».

## Perfectos irregulares

{foi} «fue», {esteve} «estuvo», {teve} «tuvo», {veio} «vino», {fez} «hizo», {disse} «dijo», {viu} «vio», {deu} «dio». Son muy comunes en la narración. {disse} es «él dijo» y también «yo dije».

## amamos

En Brasil, «nosotros» es igual en el presente y en el perfecto de los verbos regulares: {amamos}, {recebemos}, {partimos}, como «amamos» en español. El contexto decide. En Portugal, el perfecto en {-ar} lleva acento: {amámos}.`),
  vocab: [
    V('mundo', 'mundo', 'mundo'),
    V('vida', 'vida', 'vida'),
    V('menino', 'menino', 'niño'),
    V('falar', 'falar', 'hablar'),
    V('pôr', 'pôr', 'poner'),
    V('dar', 'dar', 'dar'),
    V('filho', 'filho', 'hijo'),
    V('ontem', 'ontem', 'ayer'),
    V('sempre', 'sempre', 'siempre'),
    V('quando', 'quando', 'cuando'),
  ],
  rules: [
    { n: '1', text: T('Hecho completo: perfecto. Fondo, costumbre, descripción: imperfecto.') },
    { n: '2', text: T('Imperfecto: {-ava} en {-ar}, {-ia} en {-er} e {-ir}.') },
    { n: '3', text: T('{-aram}, {-eram}, {-iram} son el «ellos» del perfecto: {amaram}, {receberam}, {partiram}.') },
  ],
  notes: [
    { label: T('foi: dos verbos'), text: T('{foi} pertenece a {ser} y a {ir}, como «fue». {foi pastor} «fue pastor» es de {ser}; {foi para a casa} «fue a la casa» es de {ir}.') },
  ],
  examples: [
    { text: 'Deus amou o mundo de tal maneira', gloss: T('De tal manera amó Dios al mundo.') },
    { text: 'a vida era a luz dos homens', gloss: T('La vida era la luz de los hombres.') },
    { text: 'Quando eu era menino, falava como menino', gloss: T('Cuando yo era niño, hablaba como niño.') },
    { text: 'os seus não o receberam', gloss: T('Los suyos no lo recibieron.') },
  ],
  tables: [
    { caption: T('Los dos pasados'), head: [T('Persona'), T('falar, perfecto'), T('falar, imperfecto'), T('receber, perfecto'), T('receber, imperfecto')], rows: [['eu', 'falei', 'falava', 'recebi', 'recebia'], ['tu', 'falaste', 'falavas', 'recebeste', 'recebias'], ['ele, você', 'falou', 'falava', 'recebeu', 'recebia'], ['nós', 'falamos', 'falávamos', 'recebemos', 'recebíamos'], ['vós', 'falastes', 'faláveis', 'recebestes', 'recebíeis'], ['eles, vocês', 'falaram', 'falavam', 'receberam', 'recebiam']] },
    { caption: T('Perfecto e imperfecto de verbos comunes, con «él»'), head: [T('Verbo'), T('Perfecto'), T('Imperfecto')], rows: [['ser', 'foi', 'era'], ['ter', 'teve', 'tinha'], ['vir', 'veio', 'vinha'], ['fazer', 'fez', 'fazia'], ['dizer', 'disse', 'dizia'], ['ver', 'viu', 'via']] },
  ],
  exercise: { kind: 'choose', prompt: T('{eles creram} muestra:'), options: [T('una costumbre antigua'), T('un hecho completo'), T('un hecho futuro')], answer: 1, explanation: T('{-eram} es el «ellos» del perfecto. La costumbre sería {criam}.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa con la costumbre: «Ele sempre ___ aos pobres» (falar: «siempre hablaba a los pobres»).'), answer: 'falava', hint: T('Es el imperfecto.'), explanation: T('La costumbre en el pasado pide imperfecto, y {-ar} hace {-ava}.') },
    { kind: 'choose', prompt: T('En {Ontem ele foi para casa}, {foi} viene de:'), options: [T('ser'), T('ir'), T('ficar')], answer: 1, explanation: T('Hay movimiento hacia un lugar, y por eso es el verbo {ir}.') },
    { kind: 'match', prompt: T('Une el perfecto con el imperfecto del mismo verbo.'), pairs: [{ a: 'veio', b: 'vinha' }, { a: 'fez', b: 'fazia' }, { a: 'disse', b: 'dizia' }, { a: 'teve', b: 'tinha' }], answer: [0, 1, 2, 3], explanation: T('Los pares son de {vir}, {fazer}, {dizer} y {ter}.') },
  ],
};
