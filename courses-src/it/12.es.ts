import { C, T, V } from '../shared.mts';

export default {
  id: 12,
  title: T('Pronombres combinados, ci y ne'),
  subtitle: T('me lo, te ne, glielo'),
  section: T('Los pronombres y la pasiva'),
  bibleRef: ['LUK.15.16', 'MAT.7.11'],
  body: C(`Cuando se encuentran dos pronombres, la persona va primero y la cosa después.

## me lo, te lo

{mi}, {ti}, {ci}, {vi} cambian la {i} por {e}: {me lo dai} «me lo das», {ve lo dico} «os lo digo», {ce la mostra} «nos la muestra».

## glielo

{gli} «a él» y {le} «a ella» pasan a una misma forma, {glie-}, unida al segundo: {glielo do} «se lo doy». En el uso actual sirve también para «a ellos».

## ne

{ne} es «de eso, de él, de ellos»: {ne parlo} «hablo de eso». Con cantidad es obligatorio: {quanti figli hai? Ne ho due} «¿cuántos hijos tienes? Tengo dos».

## ci

Además de «nos», {ci} es «allí, en eso»: {ci vado} «voy allí», {ci credo} «creo en eso».

## Reflexivos

{mi alzo}, {ti alzi}, {si alza}, {ci alziamo}, {vi alzate}, {si alzano}: «me levanto, te levantas», etcétera.`),
  vocab: [
    V('dare', 'dare', 'dar'),
    V('mostrare', 'mostrare', 'mostrar'),
    V('domandare', 'domandare', 'pedir, preguntar'),
    V('due', 'due', 'dos'),
    V('figlio', 'figlio', 'hijo'),
    V('quanto', 'quanto', 'cuánto'),
    V('nessuno', 'nessuno', 'nadie'),
    V('ne', 'ne', 'de eso, de ellos'),
    V('dono', 'dono', 'don, regalo'),
  ],
  rules: [
    { n: '1', text: T('Persona antes de cosa: {me lo}, {te la}, {ce li}, {ve le}.') },
    { n: '2', text: T('{gli} o {le} + {lo} = {glielo}, una palabra.') },
    { n: '3', text: T('Un número o cantidad sin nombre pide {ne}.') },
  ],
  notes: [
    { label: T('Con infinitivo y orden'), text: T('Los dos se unen al final: {dirmelo} «decírmelo», {dimmelo!} «¡dímelo!», {datecelo!} «¡dádnoslo!».') },
  ],
  examples: [
    { text: 'ma nessuno gliene dava', gloss: T('Pero nadie le daba nada de eso.') },
    { text: 'darà cose buone a quelli che gliele domandano', gloss: T('Dará cosas buenas a los que se las piden.') },
    { text: 'Quanti figli hai? Ne ho tre.', gloss: T('¿Cuántos hijos tienes? Tengo tres.') },
  ],
  tables: [
    { caption: T('Combinaciones'), head: [T('Persona'), 'lo', 'la', 'li', 'le', 'ne'], rows: [['mi', 'me lo', 'me la', 'me li', 'me le', 'me ne'], ['ti', 'te lo', 'te la', 'te li', 'te le', 'te ne'], ['gli, le', 'glielo', 'gliela', 'glieli', 'gliele', 'gliene'], ['ci', 'ce lo', 'ce la', 'ce li', 'ce le', 'ce ne'], ['vi', 've lo', 've la', 've li', 've le', 've ne']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Te lo digo» es:'), options: [T('Te lo dico'), T('Ti lo dico'), T('Lo ti dico')], answer: 0, explanation: T('{ti} pasa a {te} ante otro pronombre, y la persona va primero.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa: «Quanti libri hai? ___ ho cinque».'), answer: 'Ne', hint: T('«De ellos».'), explanation: T('Cuando el nombre no se repite tras el número, entra {ne}.') },
    { kind: 'choose', prompt: T('{gliele} en Mateo 7:11 une:'), options: [T('a él + las cosas'), T('a ella + el padre'), T('a nosotros + las cosas')], answer: 0, explanation: T('{gli} «a él», el Padre, y {le} «las», {cose buone}.') },
    { kind: 'match', prompt: T('Une el italiano con su sentido.'), pairs: [{ a: 'ci vado', b: T('voy allí') }, { a: 'ne parlo', b: T('hablo de eso') }, { a: 'ci credo', b: T('creo en eso') }, { a: 'glielo do', b: T('se lo doy') }], answer: [0, 1, 2, 3], explanation: T('{ci} responde a «dónde, en qué»; {ne}, a «de qué».') },
  ],
};
