import { C, T, V } from '../shared.mts';

export default {
  id: 35,
  title: T('Lectura: Salmo 23'),
  subtitle: T('Jehová es mi pastor; nada me faltará'),
  section: T('Lecturas'),
  bibleRef: ['PSA.23.1-6'],
  body: C(`El salmo está hecho casi por entero de futuros y de posesivos cortos. Fíjate también en a quién habla el poeta.

## Versículos 1 a 3: él

{Jehová es mi pastor; nada me faltará}. El sujeto de {faltará} es {nada}, y como va delante del verbo no hay {no}. Siguen futuros de «él»: {me hará descansar}, {me pastoreará}, {Confortará}, {Me guiará}. Se habla de Dios en tercera persona.

## Versículo 4: tú

{Aunque ande}: {ande} es subjuntivo de {andar}, una hipótesis. {No temeré mal alguno}: {alguno} detrás del nombre niega con fuerza. Entonces el poeta se dirige a Dios: {tú estarás conmigo}. {Tu vara y tu cayado} son dos sujetos, y por eso {infundirán} está en plural.

## Versículo 5: todavía tú

{Aderezas mesa}, es decir, «preparas la mesa», y {Unges mi cabeza} están en presente, con la {-s} de {tú}. {está rebosando} es {estar} + gerundio: la copa se derrama de llena.

## Versículo 6

{el bien y la misericordia me seguirán}: otra vez dos sujetos y plural. {moraré} es de «yo» y quiere decir «viviré».`),
  vocab: [
    V('pasto', 'pasto', 'hierba que come el ganado'),
    V('reposo', 'reposo', 'descanso, calma'),
    V('guiar', 'guiar', 'mostrar el camino'),
    V('senda', 'senda', 'camino estrecho'),
    V('valle', 'valle', 'terreno bajo entre montes'),
    V('sombra', 'sombra', 'zona sin luz'),
    V('vara', 'vara', 'palo largo y delgado'),
    V('cayado', 'cayado', 'bastón de pastor'),
    V('aliento', 'aliento', 'ánimo; respiración'),
    V('copa', 'copa', 'vaso para beber'),
    V('aceite', 'aceite', 'líquido graso de la oliva'),
    V('misericordia', 'misericordia', 'compasión que perdona y ayuda'),
  ],
  rules: [
    { n: '1', text: T('{aunque} + subjuntivo: una hipótesis, {Aunque ande}.') },
    { n: '2', text: T('Dos sujetos piden verbo en plural: {me infundirán}, {me seguirán}.') },
    { n: '3', text: T('{-s} en el verbo: el poeta habla con Dios, {Unges}.') },
  ],
  notes: [
    { label: T('Dos palabras con historia'), text: T('{aceite} viene del árabe y nombraba el jugo de la aceituna. En {largos días}, {largo} habla de la duración; {ancho} habla de la medida de lado a lado.') },
  ],
  examples: [
    { text: 'Jehová es mi pastor; nada me faltará.', gloss: T('Dios cuida de mí, y tendré cuanto necesite.') },
    { text: 'Aunque ande en valle de sombra de muerte', gloss: T('Incluso si paso por el lugar más oscuro') },
    { text: 'Unges mi cabeza con aceite; mi copa está rebosando.', gloss: T('Me perfumas como a un invitado, y me sirves de sobra.') },
  ],
  tables: [
    { caption: T('Quién es el sujeto'), head: [T('Verbo'), T('Sujeto'), T('Versículo')], rows: [['faltará', 'nada', '1'], ['me guiará', 'Jehová', '3'], ['temeré', 'yo', '4'], ['infundirán', 'tu vara y tu cayado', '4'], ['unges', 'tú', '5'], ['me seguirán', 'el bien y la misericordia', '6']] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Por qué está {infundirán} en plural?'), options: [T('el sujeto es {Jehová}'), T('el sujeto es {valle}'), T('el sujeto es {tu vara y tu cayado}')], answer: 2, explanation: T('Dos cosas dan ánimo al poeta, y el verbo cuenta las dos.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa con el futuro de {temer}: «No ___ mal alguno» (yo).'), answer: 'temeré', hint: T('Infinitivo entero + el final de «yo».'), explanation: T('El futuro de «yo» termina en {-é}, con tilde.') },
    { kind: 'choose', prompt: T('¿Desde qué versículo habla el poeta directamente con Dios?'), options: [T('1'), T('6'), T('4')], answer: 2, explanation: T('En el versículo 4 aparece {tú estarás conmigo}. Hasta ahí Dios era «él», y en el 6 vuelve a serlo.') },
    { kind: 'match', prompt: T('Une el verbo con la persona.'), pairs: [{ a: 'moraré', b: 'yo' }, { a: 'unges', b: 'tú' }, { a: 'guiará', b: 'él' }, { a: 'seguirán', b: 'ellos' }], answer: [0, 1, 2, 3], explanation: T('El final del verbo basta para saber quién actúa en cada línea.') },
  ],
};
