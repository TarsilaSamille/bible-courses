import { C, T, V } from '../shared.mts';

export default {
  id: 7,
  title: T('El subjuntivo y el futuro de subjuntivo'),
  subtitle: T('que ele venha, quando ele vier'),
  section: T('Los modos del verbo'),
  bibleRef: ['JHN.3.16', 'JHN.14.3', 'MAT.16.24'],
  body: C(`El indicativo afirma un hecho: {ele vem} «él viene». El subjuntivo habla de deseo, duda o finalidad: {quero que ele venha} «quiero que venga».

## El presente de subjuntivo

Se parte de la forma de «yo» y se cambia la vocal: {amo}, {ame}; {recebo}, {receba}; {parto}, {parta}. El irregular también pasa: {tenho}, {tenha}; {faço}, {faça}; {digo}, {diga}; {venho}, {venha}. Van por su cuenta {seja}, {esteja}, {vá}, {haja}, {saiba}, {dê}, {queira}.

## Dónde aparece

Después de {que} con deseo u orden, y después de {para que}: {para que todo aquele que nele crê não pereça} «para que todo el que cree en él no perezca».

## El futuro de subjuntivo

El portugués conserva una forma propia para la condición o el tiempo que aún viene. Se quita {-am} al «ellos» del perfecto: {falaram}, {falar}; {vieram}, {vier}; {fizeram}, {fizer}; {foram}, {for}; {tiveram}, {tiver}; {quiseram}, {quiser}.

Se usa después de {se} «si», {quando}, {onde} «donde» y {quem} «quien», con sentido futuro: {se eu for} «si voy», {quando orares} «cuando ores», {onde eu estiver} «donde yo esté». En español esa forma («viniere, fuere») casi ha desaparecido; en portugués está viva: {se Deus quiser} «si Dios quiere» se dice cada día.

En los verbos regulares, {falar} del futuro de subjuntivo es igual al infinitivo.`),
  vocab: [
    V('pereça', 'perecer', 'perezca'),
    V('para que', 'para que', 'para que'),
    V('se', 'se', 'si'),
    V('onde', 'onde', 'donde'),
    V('quem', 'quem', 'quien'),
    V('querer', 'querer', 'querer'),
    V('preparar', 'preparar', 'preparar'),
    V('lugar', 'lugar', 'lugar'),
    V('eterna', 'eterno', 'eterna'),
    V('orar', 'orar', 'orar'),
  ],
  rules: [
    { n: '1', text: T('{para que} pide subjuntivo.') },
    { n: '2', text: T('Condición o tiempo futuro tras {se} y {quando}: futuro de subjuntivo.') },
    { n: '3', text: T('Futuro de subjuntivo: el «ellos» del perfecto sin {-am}.') },
  ],
  notes: [
    { label: T('for: ser e ir'), text: T('Como {foram} es de {ser} y de {ir}, {for} también es de los dos: {se eu for} «si me voy» en Juan 14.3; {se for bom} «si es bueno».') },
  ],
  examples: [
    { text: 'não pereça, mas tenha a vida eterna', gloss: T('No perezca, sino que tenga vida eterna.') },
    { text: 'se eu for e vos preparar lugar, virei outra vez', gloss: T('Si me voy y os preparo lugar, vendré otra vez.') },
    { text: 'Se alguém quiser vir após mim', gloss: T('Si alguno quiere venir en pos de mí.') },
  ],
  tables: [
    { caption: T('Las dos formas'), head: [T('Persona'), T('vir, presente de subjuntivo'), T('vir, futuro de subjuntivo'), T('falar, futuro de subjuntivo')], rows: [['eu', 'venha', 'vier', 'falar'], ['tu', 'venhas', 'vieres', 'falares'], ['ele, você', 'venha', 'vier', 'falar'], ['nós', 'venhamos', 'viermos', 'falarmos'], ['vós', 'venhais', 'vierdes', 'falardes'], ['eles, vocês', 'venham', 'vierem', 'falarem']] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Qué frase es correcta?'), options: [T('Quando ele vem, falaremos.'), T('Quando ele vier, falaremos.'), T('Quando ele venha, falaremos.')], answer: 1, explanation: T('Un tiempo futuro tras {quando} pide futuro de subjuntivo.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa: «Se Deus ___, partiremos amanhã» (querer: «si Dios quiere, partiremos mañana»).'), answer: 'quiser', hint: T('Parte del «ellos» del perfecto.'), explanation: T('Se quita {-am} de {quiseram} y queda {quiser}.') },
    { kind: 'choose', prompt: T('{para que tenhais paz} dice:'), options: [T('una pregunta'), T('una finalidad'), T('un hecho pasado')], answer: 1, explanation: T('{para que} presenta el fin que se desea, con el verbo en subjuntivo.') },
    { kind: 'match', prompt: T('Une el «ellos» del perfecto con el futuro de subjuntivo.'), pairs: [{ a: 'fizeram', b: 'fizer' }, { a: 'foram', b: 'for' }, { a: 'tiveram', b: 'tiver' }, { a: 'disseram', b: 'disser' }], answer: [0, 1, 2, 3], explanation: T('La regla es una sola: se quita {-am}.') },
  ],
};
