import { C, T, V } from '../shared.mts';

export default {
  id: 16,
  title: T('As preposições com artigo'),
  subtitle: T('del, alla, dal, nel, sul'),
  section: T('A frase e o nome'),
  bibleRef: ['GEN.1.2', 'MAT.28.19', 'MRK.4.38'],
  body: C(`Cinco preposições se fundem com o artigo definido: {di}, {a}, {da}, {in}, {su}.

## Como se formam

{di} vira {de-} e {in} vira {ne-}. Antes de {l} o som dobra: {di} + {la} = {della}, {a} + {lo} = {allo}. Com {il} não dobra: {in} + {il} = {nel}.

## O sentido de cada uma

{di} «de», posse e matéria: {la parola di Dio}. {a} «a, em»: {vado a Roma}, {abito a Roma}. {da} «de (origem), por, à casa de»: {vengo dall’Italia}, {vado da Pietro} «vou à casa de Pedro». {in} «em»: {in Italia}. {su} «sobre».

## Lugar: a ou in

Cidade usa {a}; país e região usam {in}: {a Roma}, {in Italia}. Para vir: {da Roma}, {dall’Italia}.

## As que não se fundem

{con}, {per}, {tra} e {fra} ficam separadas: {con il padre}, {per la vita}. {tra} e {fra} são «entre», e com tempo «daqui a»: {tra due giorni}.`),
  vocab: [
    V('di', 'di', 'de'),
    V('a', 'a', 'a, em'),
    V('in', 'in', 'em'),
    V('su', 'su', 'sobre'),
    V('con', 'con', 'com'),
    V('per', 'per', 'por, para'),
    V('tra', 'tra', 'entre; daqui a'),
    V('superficie', 'superficie', 'superfície'),
    V('battezzare', 'battezzare', 'batizar'),
    V('santo', 'santo', 'santo'),
  ],
  rules: [
    { n: '1', text: T('{di}, {a}, {da}, {in}, {su} + artigo definido = uma palavra.') },
    { n: '2', text: T('Cidade: {a}. País: {in}. Origem: {da}.') },
    { n: '3', text: T('Ir à casa ou à presença de alguém: {da}.') },
  ],
  notes: [
    { label: T('Col e coi'), text: T('{con} + {il} aparece às vezes como {col}, na fala e em textos antigos. O normal hoje é {con il}.') },
  ],
  examples: [
    { text: 'sulla superficie delle acque', gloss: T('Sobre a face das águas') },
    { text: 'nel nome del Padre, del Figlio e dello Spirito Santo', gloss: T('Em nome do Pai, do Filho e do Espírito Santo') },
    { text: 'Vengo dall’Italia e abito a Lisbona.', gloss: T('Venho da Itália e moro em Lisboa.') },
  ],
  tables: [
    { caption: T('As fusões'), head: [T('Preposição'), 'il', 'lo', 'la', 'l’', 'i', 'gli', 'le'], rows: [['di', 'del', 'dello', 'della', 'dell’', 'dei', 'degli', 'delle'], ['a', 'al', 'allo', 'alla', 'all’', 'ai', 'agli', 'alle'], ['da', 'dal', 'dallo', 'dalla', 'dall’', 'dai', 'dagli', 'dalle'], ['in', 'nel', 'nello', 'nella', 'nell’', 'nei', 'negli', 'nelle'], ['su', 'sul', 'sullo', 'sulla', 'sull’', 'sui', 'sugli', 'sulle']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Venho da Itália» é:'), options: [T('Vengo della Italia'), T('Vengo dall’Italia'), T('Vengo a Italia')], answer: 1, explanation: T('Origem é {da}, e {Italia} leva artigo: {da} + {l’}.') },
  exercises: [
    { kind: 'fill', prompt: T('Junte {in} + {la}: «___ casa del Padre».'), answer: 'nella', hint: T('{in} muda para ne-.'), explanation: T('{in} vira {ne-} e o l dobra.') },
    { kind: 'choose', prompt: T('{vado da Pietro} quer dizer:'), options: [T('venho de Pedro'), T('vou à casa de Pedro'), T('vou com Pedro')], answer: 1, explanation: T('Com pessoa e verbo de ir, {da} é o destino.') },
    { kind: 'match', prompt: T('Ligue as partes à fusão.'), pairs: [{ a: 'di + gli', b: 'degli' }, { a: 'a + il', b: 'al' }, { a: 'su + la', b: 'sulla' }, { a: 'da + i', b: 'dai' }], answer: [0, 1, 2, 3], explanation: T('O artigo é o mesmo que o nome pede sozinho.') },
  ],
};
