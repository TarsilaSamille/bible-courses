import { C, T, V } from '../shared.mts';

export default {
  id: 4,
  title: T('Ocho verbos esenciales'),
  subtitle: T('andare, venire, fare, dire, dovere, potere, volere, sapere'),
  section: T('El nombre y el verbo'),
  bibleRef: ['JHN.14.4-5', 'JHN.14.6', 'JHN.21.15'],
  body: C(`Estos verbos son irregulares y aparecen en cada página. Conviene memorizar el presente.

## Ir, venir, hacer, decir

{vado} «voy», {vengo} «vengo», {faccio} «hago», {dico} «digo». La tercera persona es {va}, {viene}, {fa}, {dice}.

## Deber, poder, querer

{devo} «debo», {posso} «puedo», {voglio} «quiero». Después va directo el infinitivo: {voglio leggere} «quiero leer», {devi venire} «debes venir».

## sapere y conoscere

{so} «sé» viene de {sapere}: saber un hecho o saber hacer. {conosco} viene de {conoscere}: conocer a alguien o un lugar. {so la via} es saber cuál es el camino; {conosco Maria} es conocer a María.

## andare a, venire a

Con otro verbo se pone {a}: {vado a pregare} «voy a orar», {vengo a vedere} «vengo a ver». Aquí el movimiento es real; no es un futuro, como en español.`),
  vocab: [
    V('andare', 'andare', 'ir'),
    V('venire', 'venire', 'venir'),
    V('fare', 'fare', 'hacer'),
    V('dire', 'dire', 'decir'),
    V('dovere', 'dovere', 'deber'),
    V('potere', 'potere', 'poder'),
    V('volere', 'volere', 'querer'),
    V('sapere', 'sapere', 'saber'),
    V('conoscere', 'conoscere', 'conocer'),
    V('pregare', 'pregare', 'orar'),
  ],
  rules: [
    { n: '1', text: T('{devo}, {posso}, {voglio} + infinitivo, sin preposición.') },
    { n: '2', text: T('{andare} y {venire} + {a} + infinitivo.') },
    { n: '3', text: T('{sapere} para hechos; {conoscere} para personas y lugares.') },
  ],
  notes: [
    { label: T('Voler bene'), text: T('{voler bene a} es «querer» a la familia y a los amigos. Pedro responde a Jesús {ti voglio bene}.') },
  ],
  examples: [
    { text: 'non sappiamo dove vai', gloss: T('No sabemos adónde vas.') },
    { text: 'nessuno viene al Padre se non per mezzo di me', gloss: T('Nadie viene al Padre sino por mí.') },
    { text: 'tu sai che ti voglio bene', gloss: T('Tú sabes que te quiero.') },
  ],
  tables: [
    { caption: T('Presente de los irregulares'), head: [T('Verbo'), 'io', 'tu', 'lui, lei', 'noi', 'voi', 'loro'], rows: [['andare', 'vado', 'vai', 'va', 'andiamo', 'andate', 'vanno'], ['venire', 'vengo', 'vieni', 'viene', 'veniamo', 'venite', 'vengono'], ['fare', 'faccio', 'fai', 'fa', 'facciamo', 'fate', 'fanno'], ['dire', 'dico', 'dici', 'dice', 'diciamo', 'dite', 'dicono'], ['dovere', 'devo', 'devi', 'deve', 'dobbiamo', 'dovete', 'devono'], ['potere', 'posso', 'puoi', 'può', 'possiamo', 'potete', 'possono'], ['volere', 'voglio', 'vuoi', 'vuole', 'vogliamo', 'volete', 'vogliono'], ['sapere', 'so', 'sai', 'sa', 'sappiamo', 'sapete', 'sanno']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Conozco a Pedro» es:'), options: [T('So Pietro'), T('Conosco Pietro'), T('Dico Pietro')], answer: 1, explanation: T('Para personas se usa {conoscere}. {so} es para hechos.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa: «Voi ___ venire» (potere, presente).'), answer: 'potete', hint: T('La forma de «vosotros» es regular.'), explanation: T('En {potere}, «nosotros» y «vosotros» son {possiamo} y {potete}.') },
    { kind: 'choose', prompt: T('¿De qué verbo viene {so}?'), options: [T('dire'), T('sapere'), T('essere')], answer: 1, explanation: T('{so} es «sé». De {dire} es {dico}, de {essere} es {sono}.') },
    { kind: 'match', prompt: T('Une la forma con el infinitivo.'), pairs: [{ a: 'faccio', b: 'fare' }, { a: 'vado', b: 'andare' }, { a: 'vengo', b: 'venire' }, { a: 'voglio', b: 'volere' }], answer: [0, 1, 2, 3], explanation: T('Son formas de «yo», y es en «yo» donde el irregular más se aleja.') },
  ],
};
