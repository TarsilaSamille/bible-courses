import { C, T, V } from '../shared.mts';

export default {
  id: 10,
  title: T('Las frases con if'),
  subtitle: T('if you love me; if he were here'),
  section: T('El verbo'),
  bibleRef: ['JHN.14.15', 'JHN.8.42', 'JHN.11.21', 'ROM.8.31'],
  body: C(`{if} es «si». La frase tiene dos partes: la condición y el resultado. El tiempo del verbo muestra si la condición es real o imaginada.

## Siempre verdadero

{if} + presente, presente: {if you ask, you learn} «si preguntas, aprendes».

## Posible en el futuro

{if} + presente, {will}: {if he comes, I will be glad} «si viene, me alegraré». Después de {if} va el presente, como en español.

## Imaginado ahora

{if} + pasado, {would} + forma base: {if I had time, I would go} «si tuviera tiempo, iría». El pasado aquí marca distancia de lo real, no tiempo. Con {be}, la forma cuidada es {were} para todas las personas: {if he were here} «si él estuviera aquí».

## Imaginado en el pasado

{if} + {had} + participio, {would have} + participio: {if he had come, I would have seen him} «si hubiera venido, lo habría visto». Aquí {be} queda {had been}.

## unless y wish

{unless} es «a menos que»: {unless you help me, I cannot go}. {I wish} + pasado expresa pena: {I wish he were here} «ojalá estuviera aquí».`),
  vocab: [
    V('if', 'if', 'si'),
    V('unless', 'unless', 'a menos que'),
    V('wish', 'wish', 'desear'),
    V('would', 'would', 'forma del condicional'),
    V('ask', 'ask', 'preguntar, pedir'),
    V('learn', 'learn', 'aprender'),
    V('commandment', 'commandment', 'mandamiento'),
    V('died', 'die', 'murió, muerto'),
    V('against', 'against', 'contra'),
    V('glad', 'glad', 'contento'),
  ],
  rules: [
    { n: '1', text: T('Posible: {if} + presente, {will} + base.') },
    { n: '2', text: T('Imaginado ahora: {if} + pasado, {would} + base.') },
    { n: '3', text: T('Imaginado en el pasado: {if} + {had} + participio, {would have} + participio.') },
  ],
  notes: [
    { label: T('Formas de la KJV'), text: T('En {my brother had not died} (Juan 11:21), {had} vale por {would have}: «mi hermano no habría muerto». Y {If God be for us} usa la forma base {be} en la condición; hoy se dice {if God is for us}.') },
  ],
  examples: [
    { text: 'If ye love me, keep my commandments', gloss: T('Si me amáis, guardad mis mandamientos.') },
    { text: 'If God were your Father, ye would love me', gloss: T('Si Dios fuera vuestro Padre, me amaríais.') },
    { text: 'Lord, if thou hadst been here, my brother had not died', gloss: T('Señor, si hubieras estado aquí, mi hermano no habría muerto.') },
    { text: 'If God be for us, who can be against us?', gloss: T('Si Dios está por nosotros, ¿quién puede estar contra nosotros?') },
  ],
  tables: [
    { caption: T('Las condiciones'), head: [T('Tipo'), 'if', T('Resultado')], rows: [[T('siempre verdadero'), 'if you ask', 'you learn'], [T('posible'), 'if you ask', 'you will learn'], [T('imaginado ahora'), 'if you asked', 'you would learn'], [T('imaginado en el pasado'), 'if you had asked', 'you would have learned']] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Qué frase imagina algo distinto en el pasado?'), options: [T('If he came, I would see him.'), T('If he had come, I would have seen him.'), T('If he comes, I will see him.')], answer: 1, explanation: T('{had come} y {would have seen} hablan de un pasado que no ocurrió.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa con {come}: «If he ___, I will be glad» («Si viene, me alegraré»).'), answer: 'comes', hint: T('Tras {if}, presente, con el sujeto «él».'), explanation: T('La condición posible va en presente, y {he} pide {-s}. {will} va en la otra parte.') },
    { kind: 'choose', prompt: T('{Unless you help me, I cannot go} quiere decir:'), options: [T('si me ayudas, no puedo ir'), T('si no me ayudas, no puedo ir'), T('me ayudas, pero no voy')], answer: 1, explanation: T('{unless} ya trae la negación: equivale a {if not}.') },
    { kind: 'match', prompt: T('Une la condición con el resultado.'), pairs: [{ a: 'if you ask him tomorrow', b: 'he will answer' }, { a: 'if you asked him now', b: 'he would answer' }, { a: 'if you had asked him yesterday', b: 'he would have answered' }], answer: [0, 1, 2], explanation: T('El presente va con {will}, el pasado con {would}, y {had} + participio con {would have}.') },
  ],
};
