import { C, T, V } from '../shared.mts';

export default {
  id: 31,
  title: T('Lectura: Marcos 4.35-41'),
  subtitle: T('Cala-te, aquieta-te'),
  section: T('Lectura'),
  bibleRef: ['MRK.4.35-41'],
  body: C(`La tempestad en el mar reúne casi todo lo que estudiamos.

## La partida

{sendo já tarde} es gerundio: «siendo ya tarde». {Passemos} es el subjuntivo de «nosotros», una invitación: «pasemos». {o levaram consigo} «lo llevaron consigo»: {o} es Jesús, y {consigo} es «con ellos».

## El peligro

{levantou-se grande temporal} «se levantó un gran temporal»: el perfecto cuenta el hecho, y el sujeto va después. {subiam as ondas} «subían las olas» y {se enchia de água} «se llenaba de agua»: el imperfecto muestra lo que iba ocurriendo. {ele estava na popa dormindo} «él estaba en la popa durmiendo»: acción en curso.

## La súplica

{despertaram-no} «lo despertaron»: tras sonido nasal, {o} pasa a {no}. {não te importa que pereçamos?} «¿no te importa que perezcamos?»: {importa que} lleva subjuntivo.

## La orden

{repreendeu o vento e disse ao mar} «reprendió al viento y dijo al mar»: el primer verbo va directo, el segundo pide {a}. {Cala-te, aquieta-te} «calla, sosiégate» son órdenes a {tu}. {houve grande bonança} «hubo gran bonanza»: {haver} «existir», en singular.

## La pregunta

{Por que sois tão tímidos?} «¿por qué sois tan tímidos?» habla con {vós}. Al final, {até o vento e o mar lhe obedecem} «hasta el viento y el mar le obedecen»: {até} muestra asombro, el verbo está en plural, y {lhe} es «a él», porque {obedecer} pide {a}.`),
  vocab: [
    V('temporal', 'temporal', 'temporal'),
    V('popa', 'popa', 'popa'),
    V('almofada', 'almofada', 'almohada'),
    V('mestre', 'mestre', 'maestro'),
    V('repreender', 'repreender', 'reprender'),
    V('bonança', 'bonança', 'bonanza'),
    V('tímidos', 'tímido', 'tímidos'),
    V('temor', 'temor', 'temor'),
    V('passar', 'passar', 'pasar'),
    V('barco', 'barco', 'barco'),
    V('importar', 'importar', 'importar'),
  ],
  rules: [
    { n: '1', text: T('{Passemos}: el subjuntivo de «nosotros» invita.') },
    { n: '2', text: T('Perfecto para los hechos: {levantou-se}; imperfecto para el escenario: {subiam}.') },
    { n: '3', text: T('Tras sonido nasal, {o} pasa a {no}: {despertaram-no}.') },
  ],
  notes: [
    { label: T('Tímidos y temor'), text: T('Jesús pregunta por qué son {tímidos}, «miedosos». En el versículo siguiente sienten {um grande temor} «un gran temor», que aquí es miedo con respeto ante él.') },
  ],
  examples: [
    { text: 'Passemos para a outra margem.', gloss: T('Pasemos a la otra orilla.') },
    { text: 'Mestre, não te importa que pereçamos?', gloss: T('Maestro, ¿no te importa que perezcamos?') },
    { text: 'E o vento se aquietou, e houve grande bonança.', gloss: T('Y el viento se calmó, y hubo gran bonanza.') },
    { text: 'quem é este que até o vento e o mar lhe obedecem?', gloss: T('¿Quién es este, que hasta el viento y el mar le obedecen?') },
  ],
  tables: [
    { caption: T('Las formas del pasaje'), head: [T('Versículo'), T('Forma'), T('Qué es')], rows: [['35', 'Passemos', T('invitación a «nosotros»')], ['37', 'subiam', T('imperfecto, escenario')], ['38', 'dormindo', T('gerundio, en curso')], ['38', 'pereçamos', T('subjuntivo, «nosotros»')], ['39', 'Cala-te', T('orden a {tu}')], ['40', 'sois', T('presente, {vós}')]] },
  ],
  exercise: { kind: 'choose', prompt: T('¿A quién dice Jesús {Cala-te}?'), options: [T('a los discípulos'), T('al mar'), T('a la multitud')], answer: 1, explanation: T('El versículo dice {disse ao mar}, y {te} es singular.') },
  exercises: [
    { kind: 'fill', prompt: T('Une el pronombre {o}: «despertaram» + {o} da «despertaram-___».'), answer: 'no', hint: T('El verbo termina en sonido nasal.'), explanation: T('Tras {-m}, {o} pasa a {no}.') },
    { kind: 'choose', prompt: T('¿Por qué el texto dice {subiam as ondas} y no {subiram}?'), options: [T('para hablar del futuro'), T('para mostrar la acción en marcha'), T('para dar una orden')], answer: 1, explanation: T('El imperfecto pone al lector dentro de la escena, mientras suben las olas.') },
    { kind: 'match', prompt: T('Une las palabras con quien las dice.'), pairs: [{ a: 'Não te importa que pereçamos?', b: T('los discípulos, en el peligro') }, { a: 'Ainda não tendes fé?', b: T('Jesús, después de la bonanza') }, { a: 'Quem é este?', b: T('los discípulos, unos a otros') }], answer: [0, 1, 2], explanation: T('{tendes} habla con {vós}, los discípulos; {pereçamos} habla de «nosotros», los que están en el barco.') },
  ],
};
