import { C, T, V } from '../shared.mts';

export default {
  id: 6,
  title: T('Lectura: Juan 1:1-5'),
  subtitle: T('Nel principio era la Parola'),
  section: T('El pasado y la lectura'),
  bibleRef: ['JHN.1.1-5'],
  body: C(`Cinco versículos con verbos que ya viste o casi.

## Versículo 1

{Nel principio} «en el principio»: {nel} es {in} + {il}. {era} «era» es el pasado de duración de {essere}: no cuenta un hecho, describe lo que ya existía. {la Parola} es femenino y, en estos versículos, todo lo que se refiere a ella también lo es.

## Versículo 3

{Ogni cosa è stata fatta per mezzo di lei}: {ogni cosa} «cada cosa» es femenino singular, y por eso {stata fatta}. {per mezzo di lei} «por medio de ella» retoma {la Parola}. {lei} es «ella», aunque muchas Biblias en español digan «él», de «el Verbo».

## Versículo 5

{splende} «brilla» está en presente: la luz sigue brillando. {l’hanno sopraffatta} «la vencieron»: la {l’} es {la}, la luz, y el participio concuerda con ella en {-a}.`),
  vocab: [
    V('principio', 'principio', 'principio'),
    V('ogni', 'ogni', 'cada, todo'),
    V('cosa', 'cosa', 'cosa'),
    V('mezzo', 'mezzo', 'medio'),
    V('senza', 'senza', 'sin'),
    V('neppure', 'neppure', 'ni siquiera'),
    V('splendere', 'splendere', 'brillar'),
    V('tenebre', 'tenebra', 'tinieblas'),
    V('uomini', 'uomo', 'hombres'),
  ],
  rules: [
    { n: '1', text: T('{nel} = {in} + {il}; {nelle} = {in} + {le}.') },
    { n: '2', text: T('{era} describe un estado que duraba.') },
    { n: '3', text: T('El pronombre sigue el género de la palabra: {la Parola}, {lei}.') },
  ],
  notes: [
    { label: T('Ogni'), text: T('{ogni} va con el nombre en singular: {ogni cosa}, {ogni giorno}, {ogni uomo}.') },
  ],
  examples: [
    { text: 'Nel principio era la Parola', gloss: T('En el principio era la Palabra.') },
    { text: 'In lei era la vita, e la vita era la luce degli uomini.', gloss: T('En ella estaba la vida, y la vida era la luz de los hombres.') },
    { text: 'e le tenebre non l’hanno sopraffatta', gloss: T('Y las tinieblas no la vencieron.') },
  ],
  tables: [
    { caption: T('Qué es femenino en el texto'), head: [T('Palabra'), T('Qué lo muestra')], rows: [['la Parola', 'in lei, per mezzo di lei'], ['ogni cosa', 'è stata fatta'], ['la luce', 'l’hanno sopraffatta']] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Por qué {fatta} y no {fatto} en {ogni cosa è stata fatta}?'), options: [T('concuerda con {cosa}, femenino'), T('concuerda con {Dio}'), T('está en plural')], answer: 0, explanation: T('Con {essere}, el participio sigue al sujeto.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa: «La luce splende ___ tenebre».'), answer: 'nelle', hint: T('in + le'), explanation: T('{tenebre} es femenino plural, así que {in} + {le} = {nelle}.') },
    { kind: 'choose', prompt: T('{era} en Juan 1:1 indica:'), options: [T('algo que ya existía'), T('algo que ocurrió una vez'), T('algo que va a existir')], answer: 0, explanation: T('Es el imperfecto, el tiempo de lo que duraba.') },
    { kind: 'match', prompt: T('Une el italiano con su sentido.'), pairs: [{ a: 'senza', b: T('sin') }, { a: 'neppure', b: T('ni siquiera') }, { a: 'per mezzo di', b: T('por medio de') }, { a: 'ogni', b: T('cada') }], answer: [0, 1, 2, 3], explanation: T('Con estas cuatro se abre todo el versículo 3.') },
  ],
};
