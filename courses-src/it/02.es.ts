import { C, T, V } from '../shared.mts';

export default {
  id: 2,
  title: T('El presente de los verbos'),
  subtitle: T('parlare, leggere, finire'),
  section: T('El nombre y el verbo'),
  bibleRef: ['JHN.11.25', 'MAT.7.8'],
  body: C(`El italiano tiene tres familias de verbos: en {-are}, {-ere} e {-ire}. Se quita ese final y se pone la terminación de la persona.

## Cada persona tiene su final

«Yo» termina en {-o}: {parlo} «hablo», {leggo} «leo», {dormo} «duermo». «Tú» termina en {-i}: {parli}, {leggi}, {dormi}. «Nosotros» es siempre {-iamo}: {parliamo}, {leggiamo}, {dormiamo}.

## El pronombre es opcional

Como el final ya dice quién es, {io} y {tu} solo aparecen para destacar: {credo} «creo», {io credo} «yo sí creo».

## Verbos con -isc-

Muchos verbos en {-ire} ganan {-isc-} en todas las personas, menos «nosotros» y «vosotros»: {finisco}, {finisci}, {finisce}, {finiamo}, {finite}, {finiscono}. Lo mismo pasa con {capire} «entender».

## El acento

En los infinitivos en {-are} e {-ire} la fuerza cae en la {a} y en la {i}: parlÀre, finÌre. En «ellos» queda atrás: PÀRlano.`),
  vocab: [
    V('parlare', 'parlare', 'hablar'),
    V('leggere', 'leggere', 'leer'),
    V('dormire', 'dormire', 'dormir'),
    V('finire', 'finire', 'terminar'),
    V('capire', 'capire', 'entender'),
    V('credere', 'credere', 'creer'),
    V('amare', 'amare', 'amar'),
    V('ascoltare', 'ascoltare', 'escuchar'),
    V('seguire', 'seguire', 'seguir'),
    V('chiedere', 'chiedere', 'pedir'),
  ],
  rules: [
    { n: '1', text: T('«Yo» en {-o}, «tú» en {-i}, «nosotros» en {-iamo}, en las tres familias.') },
    { n: '2', text: T('«Él, ella»: {-a} en {-are}, {-e} en las otras dos.') },
    { n: '3', text: T('Los verbos como {finire} ponen {-isc-} en yo, tú, él y ellos.') },
  ],
  notes: [
    { label: T('El sonido de c y g'), text: T('Ante {i} y {e}, la {g} de {leggi} suena parecida a «y» fuerte; ante {o}, como en {leggo}, suena dura. La escritura no cambia.') },
  ],
  examples: [
    { text: 'chi crede in me, anche se muore, vivrà', gloss: T('El que cree en mí, aunque muera, vivirá.') },
    { text: 'perché chiunque chiede riceve', gloss: T('Porque todo el que pide recibe.') },
    { text: 'Leggiamo la Bibbia ogni giorno.', gloss: T('Leemos la Biblia todos los días.') },
  ],
  tables: [
    { caption: T('Presente de las tres familias'), head: [T('Persona'), 'parlare', 'leggere', 'dormire', 'finire'], rows: [['io', 'parlo', 'leggo', 'dormo', 'finisco'], ['tu', 'parli', 'leggi', 'dormi', 'finisci'], ['lui, lei', 'parla', 'legge', 'dorme', 'finisce'], ['noi', 'parliamo', 'leggiamo', 'dormiamo', 'finiamo'], ['voi', 'parlate', 'leggete', 'dormite', 'finite'], ['loro', 'parlano', 'leggono', 'dormono', 'finiscono']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Leemos» es:'), options: [T('leggete'), T('leggono'), T('leggiamo')], answer: 2, explanation: T('En el presente, {-iamo} es el final de «nosotros» en todos los verbos.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa: «Dio ___ il mondo» (amare, presente).'), answer: 'ama', hint: T('«Él», verbo en -are.'), explanation: T('En los verbos en {-are}, la tercera persona termina en {-a}.') },
    { kind: 'choose', prompt: T('¿Qué forma de {capire} es correcta?'), options: [T('io capo'), T('noi capisciamo'), T('io capisco')], answer: 2, explanation: T('{capire} sigue a {finire}: {-isc-} en «yo», pero no en «nosotros» ({capiamo}).') },
    { kind: 'match', prompt: T('Une el verbo con la persona.'), pairs: [{ a: 'credo', b: 'io' }, { a: 'credi', b: 'tu' }, { a: 'crede', b: 'lui, lei' }, { a: 'credono', b: 'loro' }], answer: [0, 1, 2, 3], explanation: T('El final del verbo ya dice quién actúa, y por eso el pronombre puede faltar.') },
  ],
};
