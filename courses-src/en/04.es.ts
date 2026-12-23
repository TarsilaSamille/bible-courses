import { C, T, V } from '../shared.mts';

export default {
  id: 4,
  title: T('El pasado simple'),
  subtitle: T('he said, he came, he did not go'),
  section: T('El verbo'),
  bibleRef: ['GEN.1.1', 'JHN.11.35', 'JHN.1.11'],
  body: C(`El pasado simple cuenta lo que ocurrió y terminó: {God created} «Dios creó», {he came} «él vino». La forma es la misma para todas las personas, menos en {be}.

## Regulares: -ed

{call}, {called} «llamó». Si el verbo termina en {e}, basta {-d}: {love}, {loved} «amó». Consonante + {y} pasa a {-ied}: {cry}, {cried}.

Un verbo corto que termina en una vocal + una consonante dobla la consonante: {stop}, {stopped} «paró». En verbos más largos eso pasa cuando la fuerza cae al final: {permit}, {permitted}. En {visit} la fuerza está al principio, por eso {visited}. Las letras {w}, {x} e {y} no se doblan.

## Irregulares

Muchos verbos comunes tienen forma propia: {go}, {went}; {see}, {saw}; {say}, {said}; {give}, {gave}. Apréndelos poco a poco.

## was y were

{be} tiene dos formas: {was} con {I}, {he}, {she}, {it}; {were} con {you}, {we}, {they}.

## Negar y preguntar

Se usa {did} + forma base: {he did not go} «él no fue», {Did he go?} «¿Él fue?». El pasado ya está en {did}. {be} va sin {did}: {he was not here}.`),
  vocab: [
    V('create', 'create', 'crear'),
    V('call', 'call', 'llamar'),
    V('love', 'love', 'amar'),
    V('said', 'say', 'dijo'),
    V('went', 'go', 'fue (ir)'),
    V('came', 'come', 'vino'),
    V('saw', 'see', 'vio'),
    V('gave', 'give', 'dio'),
    V('wept', 'weep', 'lloró'),
    V('receive', 'receive', 'recibir'),
  ],
  rules: [
    { n: '1', text: T('Regular: verbo + {-ed}, igual para todas las personas.') },
    { n: '2', text: T('Negación y pregunta: {did} + forma base, también con los irregulares.') },
    { n: '3', text: T('{was}: {I, he, she, it}. {were}: {you, we, they}.') },
  ],
  notes: [
    { label: T('El pasado en la KJV'), text: T('Algunas formas cambiaron: {spake} es hoy {spoke} «habló», y {brake} es {broke} «rompió». La negación aparece sin {did}: {his own received him not} es {his own did not receive him}.') },
  ],
  examples: [
    { text: 'In the beginning God created the heaven and the earth', gloss: T('En el principio Dios creó el cielo y la tierra.') },
    { text: 'Jesus wept', gloss: T('Jesús lloró.') },
    { text: 'He came unto his own, and his own received him not', gloss: T('Vino a lo suyo, y los suyos no lo recibieron.') },
    { text: 'They did not see the star.', gloss: T('Ellos no vieron la estrella.') },
  ],
  tables: [
    { caption: T('Pasados irregulares frecuentes'), head: ['Base', T('Pasado'), T('Sentido')], rows: [['go', 'went', T('ir')], ['come', 'came', T('venir')], ['see', 'saw', T('ver')], ['say', 'said', T('decir')], ['give', 'gave', T('dar')], ['take', 'took', T('tomar, llevar')], ['know', 'knew', T('conocer, saber')]] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Qué negación es correcta?'), options: [T('He did not went.'), T('He did not go.'), T('He not went.')], answer: 1, explanation: T('{did} ya lleva el pasado, y el verbo principal vuelve a la forma base.') },
  exercises: [
    { kind: 'fill', prompt: T('Pon {give} en pasado simple: «God ___ his Son» («Dios dio a su Hijo»).'), answer: 'gave', hint: T('Es irregular: cambia la vocal.'), explanation: T('{give} no lleva {-ed}: su pasado es {gave}.') },
    { kind: 'choose', prompt: T('¿Qué pasado está bien escrito?'), options: [T('stoped'), T('stopped'), T('visitted')], answer: 1, explanation: T('{stop} es corto y dobla la {p}. {visit} lleva la fuerza al principio y no dobla: {visited}.') },
    { kind: 'match', prompt: T('Une la base con el pasado.'), pairs: [{ a: 'say', b: 'said' }, { a: 'see', b: 'saw' }, { a: 'take', b: 'took' }, { a: 'cry', b: 'cried' }], answer: [0, 1, 2, 3], explanation: T('Los tres primeros son irregulares; {cry} es regular y cambia {y} por {-ied}.') },
  ],
};
