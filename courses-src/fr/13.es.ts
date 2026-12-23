import { C, T, V } from '../shared.mts';

export default {
  id: 13,
  title: T('El presente y el «no»'),
  subtitle: T('je parle, je finis, je rends; ne … pas'),
  section: T('Los verbos'),
  bibleRef: ['MAT.7.8', '1CO.13.7', '1JN.4.8', 'PSA.23.2'],
  body: C(`El infinitivo muestra la familia del verbo: {parler} «hablar», {finir} «terminar», {rendre} «devolver».

## Verbos en -er

Son la gran mayoría: {je parle}, {tu parles}, {il parle}, {nous parlons}, {vous parlez}, {ils parlent}. {parle}, {parles} y {parlent} suenan igual, pues {-es} y {-ent} son mudos.

## Verbos en -ir

Muchos añaden {-iss-} en plural: {je finis}, {tu finis}, {il finit}, {nous finissons}, {vous finissez}, {ils finissent}. Otros no: {dormir} «dormir» hace {je dors}, {nous dormons}.

## Verbos en -re

{je rends}, {tu rends}, {il rend}, {nous rendons}, {vous rendez}, {ils rendent}.

## Un solo presente

{je parle} es «hablo» y también «estoy hablando».

## La negación

Son dos palabras alrededor del verbo: {je ne parle pas} «no hablo», {il n’aime pas} «él no ama». La Biblia Segond usa también {point} en lugar de {pas}, con el mismo sentido.`),
  vocab: [
    V('parler', 'parler', 'hablar'),
    V('finir', 'finir', 'terminar'),
    V('rendre', 'rendre', 'devolver, rendir'),
    V('aimer', 'aimer', 'amar, gustar'),
    V('chercher', 'chercher', 'buscar'),
    V('trouver', 'trouver', 'encontrar'),
    V('demander', 'demander', 'pedir, preguntar'),
    V('croire', 'croire', 'creer'),
    V('espérer', 'espérer', 'esperar, tener esperanza'),
    V('supporter', 'supporter', 'soportar'),
    V('dormir', 'dormir', 'dormir'),
  ],
  rules: [
    { n: '1', text: T('{-er}: -e, -es, -e, -ons, -ez, -ent.') },
    { n: '2', text: T('{nous} termina en {-ons} y {vous} en {-ez} en casi todos los verbos.') },
    { n: '3', text: T('{ne} + verbo + {pas}; {n’} ante vocal.') },
  ],
  notes: [
    { label: T('Pequeños ajustes en la escritura'), text: T('Para mantener el sonido se escribe {nous mangeons} «comemos» y {nous commençons} «empezamos». En {espérer} el acento cambia: {j’espère}, {nous espérons}.') },
  ],
  examples: [
    { text: 'celui qui cherche trouve', gloss: T('El que busca encuentra.') },
    { text: 'elle croit tout, elle espère tout, elle supporte tout', gloss: T('Todo lo cree, todo lo espera, todo lo soporta.') },
    { text: 'Celui qui n’aime pas n’a pas connu Dieu', gloss: T('El que no ama no ha conocido a Dios.') },
  ],
  tables: [
    { caption: T('Presente de las tres familias'), head: [T('Persona'), 'parler', 'finir', 'rendre'], rows: [['je', 'parle', 'finis', 'rends'], ['tu', 'parles', 'finis', 'rends'], ['il, elle', 'parle', 'finit', 'rend'], ['nous', 'parlons', 'finissons', 'rendons'], ['vous', 'parlez', 'finissez', 'rendez'], ['ils, elles', 'parlent', 'finissent', 'rendent']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Nosotros terminamos» es:'), options: [T('nous finons'), T('nous finissons'), T('nous finissez')], answer: 1, explanation: T('{finir} añade {-iss-} en plural, y «nosotros» termina en {-ons}.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa: «Ils ___ le Seigneur» (aimer, presente).'), answer: 'aiment', hint: T('El final no se oye, pero se escribe.'), explanation: T('En los verbos en {-er}, la forma de {ils} termina en {-ent}.') },
    { kind: 'choose', prompt: T('«Yo no hablo» es:'), options: [T('Je parle ne pas'), T('Je ne parle pas'), T('Je ne pas parle')], answer: 1, explanation: T('{ne} va antes del verbo conjugado y {pas} después.') },
    { kind: 'match', prompt: T('Une la forma con la persona.'), pairs: [{ a: 'finis', b: 'je' }, { a: 'parlons', b: 'nous' }, { a: 'finissez', b: 'vous' }, { a: 'rendent', b: 'ils' }], answer: [0, 1, 2, 3], explanation: T('{-ons}, {-ez} y {-ent} son los finales del plural; {finis} sirve para {je} y {tu}.') },
  ],
};
