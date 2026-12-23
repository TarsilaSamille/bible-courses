import { C, T, V } from '../shared.mts';

export default {
  id: 31,
  title: T('Los números'),
  subtitle: T('dos, doce, cien; primero, tercer día'),
  section: T('Los números y la oración'),
  bibleRef: ['JHN.20.24', 'JHN.20.1', 'LUK.10.35'],
  body: C(`Los cardinales cuentan: {uno}, {dos}, {tres}. Los ordinales ponen en orden: {primero}, {segundo}, {tercero}.

## De 0 a 29

De {cero} a {quince} cada número tiene su nombre. Del 16 al 29 se escribe todo junto: {dieciséis}, {diecisiete}, {veintiuno}, {veintidós}.

## Del 30 en adelante

Las decenas se unen con {y}: {treinta y uno}, {cuarenta y dos}. La {y} solo va entre decena y unidad: {ciento cinco}, {doscientos veinte}.

## Cien y las centenas

{cien} va ante el nombre y ante {mil}: {cien ovejas}. {ciento} va ante un número menor: {ciento diez}. Las centenas concuerdan: {doscientas ovejas}. Tres son irregulares: {quinientos}, {setecientos}, {novecientos}. {mil} no cambia: {dos mil}. {millón} pide {de} ante el nombre: {un millón de hombres}.

## uno se acorta

{un} ante masculino: {veintiún días}, {treinta y un días}. En femenino, {veintiuna casas}.

## Los ordinales

Concuerdan y van en general delante del nombre: {la segunda vez}. {primero} y {tercero} se acortan: {el primer día}, {el tercer día}. Después de {décimo}, en el uso diario se prefiere el cardinal: {el capítulo doce}.`),
  vocab: [
    V('dos', 'dos', 'uno más uno'),
    V('diez', 'diez', 'nueve más uno'),
    V('ciento', 'ciento', 'diez decenas'),
    V('mil', 'mil', 'diez veces cien'),
    V('millón', 'millón', 'mil veces mil'),
    V('primero', 'primero', 'que va delante de todos'),
    V('segundo', 'segundo', 'que sigue al primero'),
    V('tercero', 'tercero', 'que sigue al segundo'),
    V('semana', 'semana', 'siete días seguidos'),
    V('capítulo', 'capítulo', 'parte de un libro'),
  ],
  rules: [
    { n: '1', text: T('Del 16 al 29 en una palabra; desde el 31, decena + {y} + unidad.') },
    { n: '2', text: T('Las centenas concuerdan: {doscientos hombres}, {doscientas mujeres}.') },
    { n: '3', text: T('{primer} y {tercer} ante masculino singular.') },
  ],
  notes: [
    { label: T('Fechas y reyes'), text: T('La fecha usa el cardinal: {el dos de mayo}; para el día 1 se dice {el primero de mayo} o {el uno de mayo}. Con los reyes, ordinal hasta diez, {Felipe II} se lee {Felipe segundo}, y después cardinal, {Alfonso XIII} se lee {Alfonso trece}.') },
  ],
  examples: [
    { text: 'El primer día de la semana', gloss: T('al comenzar una semana nueva') },
    { text: 'Pero Tomás, uno de los doce, llamado Dídimo', gloss: T('Pero Tomás, miembro del grupo de Jesús, de sobrenombre Dídimo') },
    { text: 'sacó dos denarios, y los dio al mesonero', gloss: T('Pagó con un par de monedas al dueño del mesón.') },
  ],
  tables: [
    { caption: T('Números que piden atención'), head: [T('Número'), T('Escritura')], rows: [['11, 12, 13, 14, 15', 'once, doce, trece, catorce, quince'], ['16, 17, 18, 19', 'dieciséis, diecisiete, dieciocho, diecinueve'], ['20, 30, 40, 50', 'veinte, treinta, cuarenta, cincuenta'], ['60, 70, 80, 90', 'sesenta, setenta, ochenta, noventa'], ['500, 700, 900', 'quinientos, setecientos, novecientos']] },
    { caption: T('Los ordinales'), head: [T('Número'), 'Ordinal', T('Número'), 'Ordinal'], rows: [['1', 'primero', '6', 'sexto'], ['2', 'segundo', '7', 'séptimo'], ['3', 'tercero', '8', 'octavo'], ['4', 'cuarto', '9', 'noveno'], ['5', 'quinto', '10', 'décimo']] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Cómo se escribe «300 ovejas»?'), options: [T('trescientos ovejas'), T('trescientas ovejas'), T('tres cien ovejas')], answer: 1, explanation: T('Las centenas concuerdan con el nombre, y {oveja} es femenino.') },
  exercises: [
    { kind: 'fill', prompt: T('Escribe con letras el número 16. «___ años».'), answer: 'dieciséis', hint: T('Una sola palabra, con tilde.'), explanation: T('Del 16 al 29 los números se escriben juntos. Este termina en {-s} con la fuerza al final, por eso lleva tilde.') },
    { kind: 'choose', prompt: T('¿Qué expresión es correcta?'), options: [T('el tercero día'), T('el tercer día'), T('el tres día')], answer: 1, explanation: T('{tercero} pierde la {-o} ante nombre masculino singular.') },
    { kind: 'match', prompt: T('Une el cardinal con el ordinal.'), pairs: [{ a: 'cinco', b: 'quinto' }, { a: 'seis', b: 'sexto' }, { a: 'siete', b: 'séptimo' }, { a: 'ocho', b: 'octavo' }], answer: [0, 1, 2, 3], explanation: T('El ordinal dice el lugar en la fila; el cardinal, la cantidad.') },
  ],
};
