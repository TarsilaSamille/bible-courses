import { C, T, V } from '../shared.mts';

export default {
  id: 30,
  title: T('Lectura: el Salmo 23'),
  subtitle: T('O SENHOR é o meu pastor'),
  section: T('Lectura'),
  bibleRef: ['PSA.23.1-6'],
  body: C(`El salmo tiene seis versículos y cambia de voz en medio. Mira cómo lo muestra el verbo.

## Versículos 1 a 3: se habla de Dios

{O SENHOR é o meu pastor; nada me faltará} «el SEÑOR es mi pastor; nada me faltará»: un presente y un futuro. {Deitar-me faz} es un orden antiguo para «me hace acostarme». {guia-me} «me guía» y {Refrigera} «refresca» son presente con sujeto «él», el Señor. {guia-me} podría parecer una orden, pero aquí cuenta lo que hace el pastor.

## Versículo 4: se habla con Dios

{Ainda que eu andasse} «aunque anduviera» es imperfecto de subjuntivo, y {não temeria} es condicional: un caso imaginado. La razón va en presente: {porque tu estás comigo}. Ahora Dios es {tu}. {a tua vara e o teu cajado me consolam} «tu vara y tu cayado me consuelan»: dos sujetos, verbo en plural.

## Versículo 5

{Preparas} y {unges} tienen {-s}, la marca de {tu}. {perante mim} es «delante de mí». {transborda} «rebosa» tiene como sujeto {o meu cálice} «mi copa».

## Versículo 6

Vuelve el futuro: {me seguirão} «me seguirán», plural por {a bondade e a misericórdia}, y {habitarei} «habitaré», «yo». {por longos dias} es «por mucho tiempo».`),
  vocab: [
    V('deitar', 'deitar', 'acostar'),
    V('alma', 'alma', 'alma'),
    V('veredas', 'vereda', 'sendas'),
    V('justiça', 'justiça', 'justicia'),
    V('vara', 'vara', 'vara'),
    V('cajado', 'cajado', 'cayado'),
    V('perante', 'perante', 'ante, delante de'),
    V('inimigos', 'inimigo', 'enemigos'),
    V('óleo', 'óleo', 'aceite'),
    V('cálice', 'cálice', 'copa'),
    V('transborda', 'transbordar', 'rebosa'),
    V('habitar', 'habitar', 'habitar'),
  ],
  rules: [
    { n: '1', text: T('{ele} en los versículos 1 a 3; {tu} en los versículos 4 y 5.') },
    { n: '2', text: T('La {-s} de {Preparas} y {unges} marca {tu}.') },
    { n: '3', text: T('Dos sujetos unidos por {e} piden verbo en plural.') },
  ],
  notes: [
    { label: T('Certamente que'), text: T('En el versículo 6, el {que} tras {Certamente} «ciertamente» solo refuerza la certeza. Sin él, el sentido es el mismo.') },
  ],
  examples: [
    { text: 'Refrigera a minha alma', gloss: T('Refresca mi alma.') },
    { text: 'a tua vara e o teu cajado me consolam', gloss: T('Tu vara y tu cayado me consuelan.') },
    { text: 'unges a minha cabeça com óleo, o meu cálice transborda', gloss: T('Unges mi cabeza con aceite, mi copa rebosa.') },
    { text: 'habitarei na Casa do SENHOR por longos dias', gloss: T('Habitaré en la casa del SEÑOR por largos días.') },
  ],
  tables: [
    { caption: T('Los verbos del salmo'), head: [T('Versículo'), T('Forma'), T('Quién'), T('Tiempo')], rows: [['1', 'faltará', 'nada', T('futuro')], ['2', 'guia', T('él, el Señor'), T('presente')], ['4', 'andasse', 'eu', T('imperfecto de subjuntivo')], ['4', 'temeria', 'eu', T('condicional')], ['5', 'preparas', 'tu', T('presente')], ['6', 'seguirão', 'a bondade e a misericórdia', T('futuro')]] },
  ],
  exercise: { kind: 'choose', prompt: T('¿En qué versículo empieza el salmista a hablar con Dios?'), options: [T('en el 4'), T('en el 2'), T('en el 6')], answer: 0, explanation: T('En el versículo 4 aparecen {tu}, {tua} y {teu}.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa: «A paz e a alegria me ___» (seguir, futuro).'), answer: 'seguirão', hint: T('Son dos sujetos.'), explanation: T('Dos sujetos piden plural, como en el versículo 6.') },
    { kind: 'choose', prompt: T('¿Por qué {temeria} está en condicional?'), options: [T('porque responde a un caso imaginado'), T('porque cuenta un hecho pasado'), T('porque es una orden')], answer: 0, explanation: T('{Ainda que eu andasse} imagina la situación, y {temeria} dice lo que ocurriría.') },
    { kind: 'match', prompt: T('Une el verbo con su sujeto en el salmo.'), pairs: [{ a: 'consolam', b: 'a tua vara e o teu cajado' }, { a: 'transborda', b: 'o meu cálice' }, { a: 'unges', b: 'tu' }, { a: 'habitarei', b: 'eu' }], answer: [0, 1, 2, 3], explanation: T('El final del verbo y el plural muestran el sujeto de cada uno.') },
  ],
};
