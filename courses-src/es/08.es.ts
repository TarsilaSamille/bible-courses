import { C, T, V } from '../shared.mts';

export default {
  id: 8,
  title: T('Comparar'),
  subtitle: T('más grande que, tan fuerte como, el mayor'),
  section: T('Adjetivos y adverbios'),
  bibleRef: ['1CO.13.13', 'JHN.15.13', 'JHN.10.29'],
  body: C(`Para comparar, el español usa {más}, {menos} y {tan}.

## Superioridad e inferioridad

{más} o {menos} + adjetivo + {que}: {más fuerte que él}. El segundo término se une con {que}.

## Igualdad

{tan} + adjetivo + {como}: {tan fuerte como él}. Con un nombre se usa {tanto}, que concuerda: {tanta fe como él}.

## Cuatro irregulares

{bueno} hace {mejor}; {malo}, {peor}; {grande}, {mayor}; {pequeño}, {menor}. Como ya llevan la comparación dentro, no se les añade {más}. Con personas, {mayor} y {menor} hablan de la edad: {el hijo menor} es el que nació después. Para el tamaño físico también se dice {más grande} y {más pequeño}.

## Ante un número

La cantidad se dice con {de}: {más de veinte ovejas}.

## El más de todos

Se pone el artículo, y el grupo va con {de}: {la ciudad más grande del país}. Sin comparar con nadie, se usa {-ísimo}, que equivale a «muy»: {santo}, {santísimo}; {grande}, {grandísimo}.`),
  vocab: [
    V('más', 'más', 'en mayor cantidad'),
    V('menos', 'menos', 'en menor cantidad'),
    V('mejor', 'mejor', 'superior en bondad o calidad'),
    V('peor', 'peor', 'inferior en bondad o calidad'),
    V('mayor', 'mayor', 'más grande; de más edad'),
    V('menor', 'menor', 'más pequeño; de menos edad'),
    V('pequeño', 'pequeño', 'de poco tamaño'),
    V('ciudad', 'ciudad', 'población grande'),
    V('fe', 'fe', 'confianza en Dios'),
    V('oveja', 'oveja', 'animal que da lana'),
  ],
  rules: [
    { n: '1', text: T('{más} o {menos} … {que}; {tan} … {como}.') },
    { n: '2', text: T('{mejor}, {peor}, {mayor}, {menor} no llevan {más}.') },
    { n: '3', text: T('Cantidad: {más de} + número.') },
  ],
  notes: [
    { label: T('Altísimo'), text: T('En la Biblia, {el Altísimo} es un nombre de Dios. Viene de {alto} + {-ísimo}: el que está por encima de todo.') },
  ],
  examples: [
    { text: 'pero el mayor de ellos es el amor', gloss: T('Aunque el amor supera a los demás.') },
    { text: 'Nadie tiene mayor amor que este', gloss: T('No existe un cariño más grande.') },
    { text: 'Este hombre es tan fuerte como su padre.', gloss: T('Él y su padre tienen la misma fuerza.') },
  ],
  tables: [
    { caption: T('Adjetivo y comparativo'), head: [T('Adjetivo'), T('Comparativo'), T('El más de todos')], rows: [['bueno', 'mejor', 'el mejor'], ['malo', 'peor', 'el peor'], ['grande', 'mayor', 'el mayor'], ['pequeño', 'menor', 'el menor'], ['fuerte', 'más fuerte', 'el más fuerte']] },
  ],
  exercise: { kind: 'choose', prompt: T('Completa: {Pedro es tan alto ___ su padre}.'), options: [T('que'), T('de'), T('como')], answer: 2, explanation: T('La igualdad se hace con {tan} … {como}.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa: «Este pan es bueno, pero ese es ___» (comparativo de {bueno}).'), answer: 'mejor', hint: T('Es uno de los cuatro irregulares.'), explanation: T('El comparativo de {bueno} es {mejor}, sin {más}.') },
    { kind: 'choose', prompt: T('¿Cuál quiere decir que hay 21 ovejas o más?'), options: [T('menos de veinte ovejas'), T('unas veinte ovejas'), T('más de veinte ovejas')], answer: 2, explanation: T('{más de} + número indica una cantidad superior. {unas veinte} sería una cantidad aproximada.') },
    { kind: 'match', prompt: T('Une los contrarios.'), pairs: [{ a: 'más', b: 'menos' }, { a: 'mejor', b: 'peor' }, { a: 'mayor', b: 'menor' }, { a: 'alto', b: 'bajo' }], answer: [0, 1, 2, 3], explanation: T('{mejor} y {peor} hablan de calidad; {mayor} y {menor}, de tamaño o edad.') },
  ],
};
