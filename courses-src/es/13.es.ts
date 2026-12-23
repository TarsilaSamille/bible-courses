import { C, T, V } from '../shared.mts';

export default {
  id: 13,
  title: T('Verbos que cambian la vocal'),
  subtitle: T('quiero, puedo, pido'),
  section: T('Los verbos'),
  bibleRef: ['PHP.4.13', 'MRK.9.23', 'MAT.7.8'],
  body: C(`En muchos verbos, la vocal anterior al final cambia cuando la fuerza de la voz cae en ella. Las terminaciones siguen siendo regulares.

## La e pasa a ie

{querer}: {quiero}, {quieres}, {quiere}, {quieren}. Así también {entender}, {pensar}, {perder} y {sentir}.

## La o pasa a ue

{poder}: {puedo}, {puedes}, {puede}, {pueden}. Así también {volver}, {morir}, {dormir} y {encontrar}. En {jugar} es la {u} la que pasa a {ue}: {juego}.

## La e pasa a i

Solo en verbos en {-ir}: {pedir}: {pido}, {pides}, {pide}, {piden}. Así también {servir}, {seguir} y {repetir}.

## Nosotros y vosotros no cambian

En {queremos}, {podemos}, {pedimos}, {queréis}, {podéis}, {pedís}, la fuerza cae en el final y la vocal queda como en el infinitivo.

## También en los nombres

Las mismas {ie} y {ue} separan palabras de una familia: {tierra} y terreno, {puerta} y portero. En el verbo ocurre igual: {pierde} y perdemos, {muere} y morimos.`),
  vocab: [
    V('querer', 'querer', 'desear'),
    V('poder', 'poder', 'tener capacidad'),
    V('entender', 'entender', 'comprender'),
    V('pensar', 'pensar', 'formar ideas en la mente'),
    V('volver', 'volver', 'regresar'),
    V('morir', 'morir', 'dejar de vivir'),
    V('pedir', 'pedir', 'solicitar'),
    V('seguir', 'seguir', 'ir detrás de alguien'),
    V('servir', 'servir', 'estar al servicio de alguien'),
    V('buscar', 'buscar', 'intentar encontrar'),
  ],
  rules: [
    { n: '1', text: T('{e} → {ie}: {quiero}. {o} → {ue}: {puedo}.') },
    { n: '2', text: T('{e} → {i} solo en verbos en {-ir}: {pido}.') },
    { n: '3', text: T('En el presente, «nosotros» y «vosotros» mantienen la vocal: {podemos}, {podéis}.') },
  ],
  notes: [
    { label: T('Cómo saberlo'), text: T('El infinitivo no avisa: {pedir} cambia a {i}, {sentir} cambia a {ie} y {vivir} no cambia. Conviene aprender el verbo junto con la forma de «yo».') },
  ],
  examples: [
    { text: 'Todo lo puedo en Cristo que me fortalece.', gloss: T('Con la fuerza que Cristo me da, soy capaz de todo.') },
    { text: 'Si puedes creer, al que cree todo le es posible.', gloss: T('Nada resulta imposible a quien tiene fe.') },
    { text: 'todo aquel que pide, recibe', gloss: T('A quien solicita algo se le da.') },
  ],
  tables: [
    { caption: T('Los tres cambios'), head: [T('Persona'), 'querer (ie)', 'poder (ue)', 'pedir (i)'], rows: [['yo', 'quiero', 'puedo', 'pido'], ['tú', 'quieres', 'puedes', 'pides'], ['él, ella, usted', 'quiere', 'puede', 'pide'], ['nosotros', 'queremos', 'podemos', 'pedimos'], ['vosotros', 'queréis', 'podéis', 'pedís'], ['ellos, ustedes', 'quieren', 'pueden', 'piden']] },
  ],
  exercise: { kind: 'choose', prompt: T('La forma de {nosotros} de {volver} en presente es:'), options: [T('vuelvemos'), T('volvemos'), T('vuelven')], answer: 1, explanation: T('En «nosotros» la fuerza cae en el final, y la {o} no cambia.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa: «El hijo ___ pan» ({pedir}, presente).'), answer: 'pide', hint: T('La {e} cambia, porque la fuerza cae en ella.'), explanation: T('{pedir} cambia {e} por {i} en todas las personas del presente, menos «nosotros» y «vosotros».') },
    { kind: 'choose', prompt: T('¿Qué forma es correcta?'), options: [T('yo entendo'), T('yo entiendo'), T('yo entindo')], answer: 1, explanation: T('{entender} es del grupo {e} → {ie}. Solo los verbos en {-ir} hacen {e} → {i}.') },
    { kind: 'match', prompt: T('Une la forma con el infinitivo.'), pairs: [{ a: 'muero', b: 'morir' }, { a: 'sirvo', b: 'servir' }, { a: 'pierdo', b: 'perder' }, { a: 'juego', b: 'jugar' }], answer: [0, 1, 2, 3], explanation: T('Al deshacer el cambio de la vocal, aparece el verbo del diccionario.') },
  ],
};
