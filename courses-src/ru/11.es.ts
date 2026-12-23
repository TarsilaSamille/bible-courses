import { C, T, V } from '../shared.mts';

export default {
  id: 11,
  title: T('Pronombres personales y posesivos'),
  subtitle: T('я, меня, мне; мой, его, свой'),
  section: T('Pronombres y numerales'),
  bibleRef: ['JHN.1.11', 'JHN.10.27', 'JHN.14.27'],
  body: C(`Los pronombres personales también tienen casos, como «yo, me, mí» en español.

## Yo, tú, él

El genitivo y el acusativo son iguales: {меня} «me, de mí», {тебя} «te», {его} «lo», {её} «la», {нас}, {вас}, {их} «los, las». El dativo es {мне}, {тебе}, {ему}, {ей}, {нам}, {вам}, {им}: {я даю вам} «yo os doy».

{вы} sirve para varias personas y también para una sola, con respeto.

## La {н} tras preposición

{он}, {она}, {оно} y {они} ganan {н-} tras una preposición: {его}, pero {у него} «junto a él»; {им}, pero {с ним} «con él».

## Mi, tu, su

{мой}, {твой}, {наш}, {ваш} cambian con el nombre: {мой дом}, {моя вера}, {наше слово}. En cambio, {его} «de él», {её} «de ella» y {их} «de ellos» quedan iguales: {его дом}, {его вера}.

## {свой}

{свой} indica que la cosa es del propio sujeto. {Он любит своего брата}: el hermano es suyo propio. {Он любит его брата}: el hermano es de otro hombre. En español «su hermano» deja la duda; el ruso la resuelve.`),
  vocab: [
    V('ты', 'ты', 'tú'),
    V('мы', 'мы', 'nosotros'),
    V('вы', 'вы', 'vosotros, ustedes; usted'),
    V('они', 'они', 'ellos, ellas'),
    V('мой', 'мой', 'mi'),
    V('наш', 'наш', 'nuestro'),
    V('свой', 'свой', 'el propio (del sujeto)'),
    V('давать', 'давать', 'dar'),
    V('крест', 'крест', 'cruz'),
    V('принять', 'принять', 'recibir, aceptar'),
  ],
  rules: [
    { n: '1', text: T('Genitivo y acusativo son iguales: {меня}, {тебя}, {его}, {её}, {нас}, {вас}, {их}.') },
    { n: '2', text: T('Tras preposición, la tercera persona gana {н-}: {у него}, {к ней}, {с ними}.') },
    { n: '3', text: T('Los posesivos {его}, {её}, {их} no cambian ni ganan {н-}: {у его брата}.') },
  ],
  notes: [
    { label: T('Mayúsculas de respeto'), text: T('La Biblia Sinodal escribe con mayúscula los pronombres que se refieren a Dios y a Jesús: {Он}, {Его}, {Мой}. Eso ayuda a saber de quién se habla.') },
  ],
  examples: [
    { text: 'мир Мой даю вам', translit: 'mir Moy dayu vam', gloss: T('Mi paz os doy.') },
    { text: 'Я знаю их; и они идут за Мною', translit: 'Ya znayu ikh; i oni idut za Mnoyu', gloss: T('Yo las conozco, y ellas me siguen.') },
    { text: 'Пришел к своим, и свои Его не приняли', translit: 'Prishel k svoim, i svoi Yego ne prinyali', gloss: T('Vino a los suyos, y los suyos no lo recibieron.') },
  ],
  tables: [
    { caption: T('Los pronombres personales'), head: [T('Nominativo'), T('Genitivo y acusativo'), T('Dativo'), 'Instrumental', T('Prepositivo')], rows: [['я', 'меня', 'мне', 'мной', 'обо мне'], ['ты', 'тебя', 'тебе', 'тобой', 'о тебе'], ['он, оно', 'его', 'ему', 'им', 'о нём'], ['она', 'её', 'ей', 'ей', 'о ней'], ['мы', 'нас', 'нам', 'нами', 'о нас'], ['вы', 'вас', 'вам', 'вами', 'о вас'], ['они', 'их', 'им', 'ими', 'о них']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Él ama a su propio hermano»:'), options: [T('Он любит его брата.'), T('Он любит свой брат.'), T('Он любит своего брата.')], answer: 2, explanation: T('{свой} apunta al sujeto, y el acusativo de una persona es igual al genitivo: {своего брата}.') },
  exercises: [
    { kind: 'fill', prompt: T('Pon {мы} en dativo: «Он даёт ___ хлеб» («Él nos da pan»).'), answer: 'нам', hint: T('Rima con el dativo de {вы}.'), explanation: T('El dativo de {мы} es {нам}, como {вам} es el de {вы}.') },
    { kind: 'choose', prompt: T('«Junto a él» es:'), options: [T('у его'), T('у ему'), T('у него')], answer: 2, explanation: T('Tras preposición, el pronombre {его} gana {н-}.') },
    { kind: 'match', prompt: T('Une el pronombre con su dativo.'), pairs: [{ a: 'я', b: 'мне' }, { a: 'ты', b: 'тебе' }, { a: 'он', b: 'ему' }, { a: 'они', b: 'им' }], answer: [0, 1, 2, 3], explanation: T('El dativo responde a {кому?} «¿a quién?».') },
  ],
};
