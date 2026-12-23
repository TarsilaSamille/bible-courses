import { C, T, V } from '../shared.mts';

export default {
  id: 29,
  title: T('Números y cantidades'),
  subtitle: T('two thousand, the third day, all of them'),
  section: T('Conjunciones y números'),
  bibleRef: ['MAT.18.22', 'JHN.6.9', 'GEN.1.5'],
  body: C(`Los números responden «cuántos» y «en qué orden». Otras palabras hablan de todo el grupo o de una parte.

## Contar

{one}, {two}, {three} … {twelve}. Del 13 al 19, {-teen}: {thirteen}. Las decenas, {-ty}: {thirty}. La fuerza ayuda a distinguir: thirTEEN, THIRty. Del 21 al 99 lleva guion: {twenty-one}.

{hundred} «cien» y {thousand} «mil» quedan en singular después de número: {two thousand people} «dos mil personas». Sin número exacto ganan {-s} y {of}: {thousands of people} «miles de personas».

## El orden

{first}, {second}, {third}; después, en general, {-th}: {fourth}, {sixth}. Queda {fifth} para {five} y {twelfth} para {twelve}. El día del mes usa el ordinal: {on May 3rd}.

## Veces

{once} «una vez», {twice} «dos veces»; después, {three times}.

## Partes de un grupo

{both} «ambos» es para dos y pide plural: {both are here}. {each} y {every} «cada» piden singular: {every day is new}.

Con {all of}, {some of} y {none of}, el verbo mira al nombre que sigue: {all of the water is good}, {all of the men are here}. Con {none of} + plural se aceptan el singular, más formal, y el plural: {none of them is here}, {none of them are here}.`),
  vocab: [
    V('hundred', 'hundred', 'cien, ciento'),
    V('thousand', 'thousand', 'mil'),
    V('second', 'second', 'segundo'),
    V('third', 'third', 'tercero'),
    V('once', 'once', 'una vez'),
    V('twice', 'twice', 'dos veces'),
    V('both', 'both', 'ambos'),
    V('each', 'each', 'cada (uno)'),
    V('every', 'every', 'cada, todo'),
    V('none', 'none', 'ninguno'),
    V('half', 'half', 'mitad'),
  ],
  rules: [
    { n: '1', text: T('{two hundred}, {two thousand}, sin {-s}; {hundreds of}, {thousands of}, con {-s}.') },
    { n: '2', text: T('{each} y {every} + singular; {both} + plural.') },
    { n: '3', text: T('Con {all of} y {some of}, el verbo concuerda con el nombre que sigue.') },
  ],
  notes: [
    { label: T('Los números en la KJV'), text: T('{twain} es «dos», {thrice} es «tres veces», {ninety and nine} es {ninety-nine}. En {seventy times seven} «setenta veces siete», {times} ya está en plural.') },
  ],
  examples: [
    { text: 'I say not unto thee, Until seven times: but, Until seventy times seven', gloss: T('No te digo hasta siete veces, sino hasta setenta veces siete.') },
    { text: 'There is a lad here, which hath five barley loaves, and two small fishes', gloss: T('Hay aquí un muchacho que tiene cinco panes de cebada y dos pececillos.') },
    { text: 'And the evening and the morning were the first day', gloss: T('Y la tarde y la mañana fueron el primer día.') },
    { text: 'Every house has a door.', gloss: T('Toda casa tiene una puerta.') },
  ],
  tables: [
    { caption: T('Cardinales y ordinales'), head: [T('Número'), T('Contar'), T('Orden')], rows: [['1', 'one', 'first'], ['2', 'two', 'second'], ['3', 'three', 'third'], ['5', 'five', 'fifth'], ['12', 'twelve', 'twelfth'], ['20', 'twenty', 'twentieth']] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Cómo se dice 2000 personas?'), options: [T('two thousands people'), T('two thousands of people'), T('two thousand people')], answer: 2, explanation: T('Tras número exacto, {thousand} queda en singular y sin {of}.') },
  exercises: [
    { kind: 'fill', prompt: T('Escribe el ordinal de {three}: «the ___ day» («el tercer día»).'), answer: 'third', hint: T('Es irregular: no basta añadir -th.'), explanation: T('Los tres primeros son propios: {first}, {second}, {third}.') },
    { kind: 'choose', prompt: T('¿Qué frase es correcta?'), options: [T('All of the water are good.'), T('All of the men is good.'), T('All of the water is good.')], answer: 2, explanation: T('El verbo concuerda con el nombre: {water} pide singular, {men} pide plural.') },
    { kind: 'match', prompt: T('Une la palabra con su sentido.'), pairs: [{ a: 'once', b: T('una vez') }, { a: 'twice', b: T('dos veces') }, { a: 'both', b: T('los dos') }, { a: 'half', b: T('mitad') }], answer: [0, 1, 2, 3], explanation: T('{twice} cuenta veces, y {both} habla de dos personas o cosas juntas.') },
  ],
};
