import { C, T, V } from '../shared.mts';

export default {
  id: 16,
  title: T('Las preposiciones con artículo'),
  subtitle: T('del, alla, dal, nel, sul'),
  section: T('La frase y el nombre'),
  bibleRef: ['GEN.1.2', 'MAT.28.19', 'MRK.4.38'],
  body: C(`Cinco preposiciones se funden con el artículo definido: {di}, {a}, {da}, {in}, {su}.

## Cómo se forman

{di} pasa a {de-} e {in} pasa a {ne-}. Ante {l} el sonido se dobla: {di} + {la} = {della}, {a} + {lo} = {allo}. Con {il} no se dobla: {in} + {il} = {nel}.

## El sentido de cada una

{di} «de», posesión y materia: {la parola di Dio}. {a} «a, en»: {vado a Roma}, {abito a Roma}. {da} «de (origen), por, a casa de»: {vengo dall’Italia}, {vado da Pietro} «voy a casa de Pedro». {in} «en»: {in Italia}. {su} «sobre».

## Lugar: a o in

La ciudad usa {a}; el país y la región usan {in}: {a Roma}, {in Italia}. Para venir: {da Roma}, {dall’Italia}.

## Las que no se funden

{con}, {per}, {tra} y {fra} van separadas: {con il padre}, {per la vita}. {tra} y {fra} son «entre», y con tiempo «dentro de»: {tra due giorni}.`),
  vocab: [
    V('di', 'di', 'de'),
    V('a', 'a', 'a, en'),
    V('in', 'in', 'en'),
    V('su', 'su', 'sobre'),
    V('con', 'con', 'con'),
    V('per', 'per', 'por, para'),
    V('tra', 'tra', 'entre; dentro de'),
    V('superficie', 'superficie', 'superficie'),
    V('battezzare', 'battezzare', 'bautizar'),
    V('santo', 'santo', 'santo'),
  ],
  rules: [
    { n: '1', text: T('{di}, {a}, {da}, {in}, {su} + artículo definido = una palabra.') },
    { n: '2', text: T('Ciudad: {a}. País: {in}. Origen: {da}.') },
    { n: '3', text: T('Ir a casa o ante alguien: {da}.') },
  ],
  notes: [
    { label: T('Col y coi'), text: T('{con} + {il} aparece a veces como {col}, en el habla y en textos antiguos. Lo normal hoy es {con il}.') },
  ],
  examples: [
    { text: 'sulla superficie delle acque', gloss: T('sobre la faz de las aguas') },
    { text: 'nel nome del Padre, del Figlio e dello Spirito Santo', gloss: T('en el nombre del Padre, del Hijo y del Espíritu Santo') },
    { text: 'Vengo dall’Italia e abito a Lisbona.', gloss: T('Vengo de Italia y vivo en Lisboa.') },
  ],
  tables: [
    { caption: T('Las fusiones'), head: [T('Preposición'), 'il', 'lo', 'la', 'l’', 'i', 'gli', 'le'], rows: [['di', 'del', 'dello', 'della', 'dell’', 'dei', 'degli', 'delle'], ['a', 'al', 'allo', 'alla', 'all’', 'ai', 'agli', 'alle'], ['da', 'dal', 'dallo', 'dalla', 'dall’', 'dai', 'dagli', 'dalle'], ['in', 'nel', 'nello', 'nella', 'nell’', 'nei', 'negli', 'nelle'], ['su', 'sul', 'sullo', 'sulla', 'sull’', 'sui', 'sugli', 'sulle']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Vengo de Italia» es:'), options: [T('Vengo della Italia'), T('Vengo dall’Italia'), T('Vengo a Italia')], answer: 1, explanation: T('El origen es {da}, e {Italia} lleva artículo: {da} + {l’}.') },
  exercises: [
    { kind: 'fill', prompt: T('Une {in} + {la}: «___ casa del Padre».'), answer: 'nella', hint: T('{in} cambia a ne-.'), explanation: T('{in} pasa a {ne-} y la l se dobla.') },
    { kind: 'choose', prompt: T('{vado da Pietro} quiere decir:'), options: [T('vengo de Pedro'), T('voy a casa de Pedro'), T('voy con Pedro')], answer: 1, explanation: T('Con persona y verbo de ir, {da} es el destino.') },
    { kind: 'match', prompt: T('Une las partes con la fusión.'), pairs: [{ a: 'di + gli', b: 'degli' }, { a: 'a + il', b: 'al' }, { a: 'su + la', b: 'sulla' }, { a: 'da + i', b: 'dai' }], answer: [0, 1, 2, 3], explanation: T('El artículo es el mismo que el nombre pide solo.') },
  ],
};
