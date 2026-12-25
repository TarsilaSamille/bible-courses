import { C, T, V } from '../shared.mts';

export default {
  id: 3,
  title: T('El presente de los verbos'),
  subtitle: T('amo, recebo, parto; creio, ouço, sei'),
  section: T('El verbo: forma y tiempo'),
  bibleRef: ['JHN.21.15', 'MAT.7.8', 'PSA.22.2'],
  body: C(`Los verbos portugueses se dividen en tres familias, según el final del infinitivo, la forma sin persona: {-ar}, {-er}, {-ir}.

## Las tres familias

Se quita ese final y se pone la terminación de la persona. {amar}: {amo}, {amas}, {ama}. {receber} «recibir»: {recebo}, {recebes}, {recebe}. {partir} «irse; partir»: {parto}, {partes}, {parte}.

## vós

El {vós} de la Biblia Almeida termina en {-ais}, {-eis}, {-is}: {amais}, {recebeis}, {partis}. Se parece mucho a «amáis, recibís, partís», pero sin acento escrito.

## Los que cambian en «yo»

{ouvir} «oír» hace {ouço}, {pedir} hace {peço}, {seguir} hace {sigo}, {conhecer} «conocer» hace {conheço}, {saber} hace {sei}, {poder} hace {posso}. En las otras personas, {ouves}, {pedes}, {segues} y {conheces} son regulares en la escritura.

## crer y ver

{crer} «creer»: {creio}, {crês}, {crê}, {cremos}, {credes}, {creem}. {ver}: {vejo}, {vês}, {vê}, {vemos}, {vedes}, {veem}.

## Para qué sirve

El presente dice lo que vale en general: {aquele que pede recebe} «el que pide recibe». Para algo en curso ahora, Brasil prefiere {estar} + {-ndo}: {estou lendo} «estoy leyendo».`),
  vocab: [
    V('amar', 'amar', 'amar'),
    V('receber', 'receber', 'recibir'),
    V('partir', 'partir', 'irse; partir'),
    V('ouvir', 'ouvir', 'oír'),
    V('pedir', 'pedir', 'pedir'),
    V('seguir', 'seguir', 'seguir'),
    V('conhecer', 'conhecer', 'conocer'),
    V('saber', 'saber', 'saber'),
    V('crer', 'crer', 'creer'),
    V('ver', 'ver', 'ver'),
    V('clamar', 'clamar', 'clamar'),
  ],
  rules: [
    { n: '1', text: T('«Yo» en {-o} en las tres familias: {amo}, {recebo}, {parto}.') },
    { n: '2', text: T('«Vosotros»: {-ais}, {-eis}, {-is}.') },
    { n: '3', text: T('{creem} y {veem} llevan dos «e» y ningún acento.') },
  ],
  notes: [
    { label: T('La grafía antigua'), text: T('Las ediciones impresas antes de la reforma ortográfica traen {crêem} y {vêem}, con acento. Es la misma palabra.') },
  ],
  examples: [
    { text: 'tu sabes que te amo', gloss: T('Tú sabes que te amo.') },
    { text: 'aquele que pede recebe', gloss: T('El que pide recibe.') },
    { text: 'eu clamo de dia, e tu não me ouves', gloss: T('Clamo de día, y tú no me oyes.') },
  ],
  tables: [
    { caption: T('El presente regular'), head: [T('Persona'), 'amar', 'receber', 'partir'], rows: [['eu', 'amo', 'recebo', 'parto'], ['tu', 'amas', 'recebes', 'partes'], ['ele, você', 'ama', 'recebe', 'parte'], ['nós', 'amamos', 'recebemos', 'partimos'], ['vós', 'amais', 'recebeis', 'partis'], ['eles, vocês', 'amam', 'recebem', 'partem']] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Quién actúa en {credes}?'), options: [T('vós'), T('tu'), T('eles')], answer: 0, explanation: T('{-des} marca {vós} en algunos verbos cortos: {credes}, {vedes}, {tendes}.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa: «Eu ___ a tua voz» (ouvir, presente: «oigo tu voz»).'), answer: ['ouço', 'oiço'], hint: T('Lleva cedilla.'), explanation: T('{ouvir} cambia en «yo»: {ouço}. Las otras personas tienen v: {ouves}, {ouve}.') },
    { kind: 'choose', prompt: T('¿Cuál es la forma de {crer} para «eles», en presente?'), options: [T('eles creem'), T('eles crêm'), T('eles crem')], answer: 0, explanation: T('La forma lleva dos «e» y, en la grafía actual, ningún acento.') },
    { kind: 'match', prompt: T('Une cada forma con su infinitivo.'), pairs: [{ a: 'sigo', b: 'seguir' }, { a: 'peço', b: 'pedir' }, { a: 'sei', b: 'saber' }, { a: 'vejo', b: 'ver' }], answer: [0, 1, 2, 3], explanation: T('Son verbos que cambian en «yo», y por eso conviene memorizar esa forma.') },
  ],
};
