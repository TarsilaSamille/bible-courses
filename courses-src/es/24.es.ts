import { C, T, V } from '../shared.mts';

export default {
  id: 24,
  title: T('Las formas de tratamiento'),
  subtitle: T('tú eres, usted es, vosotros sois'),
  section: T('Los pronombres'),
  bibleRef: ['MAT.16.15-16', 'JHN.15.14', 'JHN.20.26'],
  body: C(`El español elige cómo tratar al otro según la distancia entre las personas y según la región.

## Una persona

{tú} es para la familia, los amigos, los niños y también para Dios, en la oración: {Tú eres el Cristo}. {usted} es el trato de respeto, y pide el verbo en tercera persona: {usted es}, {usted tiene}.

## Varias personas

En España, {vosotros} es el plural de {tú}: {vosotros sois}. {ustedes} es el plural de {usted}. En América, {ustedes} sirve para todos: {ustedes son}.

## vos

En países como Argentina y Uruguay, {vos} ocupa el lugar de {tú}, con formas propias: {vos sos}, {vos tenés}, {vos hablás}.

## Todo combina

Con {usted} van {su}, {lo}, {la}, {le}: {usted y su casa}. Con {tú}, {tu} y {te}. Con {vosotros}, {vuestro} y {os}. No se mezclan las series al hablar con la misma persona.`),
  vocab: [
    V('usted', 'usted', 'trato de respeto a una persona'),
    V('ustedes', 'ustedes', 'las personas a quienes se habla'),
    V('vosotros', 'vosotros', 'plural de tú en España'),
    V('señor', 'señor', 'hombre a quien se respeta; dueño'),
    V('señora', 'señora', 'mujer a quien se respeta'),
    V('amigo', 'amigo', 'persona a quien se quiere y en quien se confía'),
    V('paz', 'paz', 'ausencia de guerra; calma interior'),
    V('maestro', 'maestro', 'el que enseña'),
    V('saludar', 'saludar', 'decir buenos días a alguien'),
    V('respeto', 'respeto', 'consideración hacia alguien'),
  ],
  rules: [
    { n: '1', text: T('{usted} y {ustedes}: verbo en tercera persona.') },
    { n: '2', text: T('Plural de {tú}: {vosotros} en España, {ustedes} en América.') },
    { n: '3', text: T('Pronombre, verbo y posesivo siguen la misma serie.') },
  ],
  notes: [
    { label: T('En la Reina-Valera 1960'), text: T('En los versículos que leemos aquí, {tú} vale para una persona y {vosotros} para varias, sea cual sea su rango. Jesús trata a Pedro de {tú}, y Pedro le responde también con {tú}.') },
  ],
  examples: [
    { text: 'Tú eres el Cristo, el Hijo del Dios viviente.', gloss: T('Reconozco en ti al enviado, al Hijo de Dios.') },
    { text: 'Vosotros sois mis amigos, si hacéis lo que yo os mando.', gloss: T('Quienes me obedecen tienen mi amistad.') },
    { text: '¿Es usted el maestro?', gloss: T('¿Trabaja usted enseñando?') },
  ],
  tables: [
    { caption: T('Cómo se trata a cada uno'), head: [T('Forma'), T('Verbo ser'), T('Posesivo'), T('Complemento')], rows: [['tú', 'eres', 'tu', 'te'], ['vos', 'sos', 'tu', 'te'], ['usted', 'es', 'su', 'lo, la, le'], ['vosotros', 'sois', 'vuestro', 'os'], ['ustedes', 'son', 'su', 'los, las, les']] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Qué forma muestra respeto a una sola persona?'), options: [T('usted tiene'), T('usted tienes'), T('tú tienes')], answer: 0, explanation: T('{usted} lleva el verbo en tercera persona. {tú tienes} es familiar.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa: «Vosotros ___ la luz» ({ser}, presente).'), answer: 'sois', hint: T('Termina en {-is}, como {estáis}.'), explanation: T('Con {vosotros}, el presente de {ser} es {sois}.') },
    { kind: 'choose', prompt: T('En México, una madre habla a sus dos hijos. ¿Qué frase es natural?'), options: [T('Ustedes son mis hijos'), T('Vosotros sois mis hijos'), T('Usted es mis hijos')], answer: 0, explanation: T('En América el plural de {tú} es {ustedes}. {vosotros} es propio de España.') },
    { kind: 'match', prompt: T('Une la forma con el posesivo.'), pairs: [{ a: 'tú', b: 'tu casa' }, { a: 'usted', b: 'su casa' }, { a: 'vosotros', b: 'vuestra casa' }], answer: [0, 1, 2], explanation: T('Cada trato tiene su serie de palabras.') },
  ],
};
