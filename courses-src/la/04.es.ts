import { C, T, V } from '../shared.mts';

export default {
  id: 4,
  title: T('El adjetivo y el verbo sum'),
  subtitle: T('bonus, bona, bonum; sum, es, est'),
  section: T('Declinaciones y el verbo sum'),
  bibleRef: ['MAT.5.14', 'JHN.10.11', 'GEN.1.31'],
  body: C(`El adjetivo describe al nombre y concuerda con él en género, número y caso.

## Tres formas

{bonus} es masculino, {bona} es femenino, {bonum} es neutro: «bueno, buena». {bonus} y {bonum} siguen la segunda declinación, y {bona} sigue la primera: {servus bonus}, {via bona}, {verbum bonum}.

## Concordar no es rimar

{propheta} termina en {-a}, pero es masculino. Por eso se dice {propheta bonus}. Cuenta el género, y no el sonido del final.

## El verbo sum

{sum} es «soy» y también «estoy»: {servus sum} «soy siervo», {in via sum} «estoy en el camino». El pasado es {eram} «era, estaba», y el futuro es {ero} «seré, estaré».

## El predicado

Lo que se dice del sujeto con {sum} va en nominativo: {Deus bonus est} «Dios es bueno». El verbo puede faltar cuando el sentido está claro.

## El adjetivo solo

Puede hacerse nombre: {bonum} «el bien», {bona} «los bienes», {boni} «los buenos».`),
  vocab: [
    V('sum', 'sum', 'ser, estar (inf. esse)'),
    V('bonus', 'bonus', 'bueno'),
    V('malus', 'malus', 'malo'),
    V('magnus', 'magnus', 'grande'),
    V('multus', 'multus', 'mucho'),
    V('sanctus', 'sanctus', 'santo'),
    V('verus', 'verus', 'verdadero'),
    V('beatus', 'beatus', 'feliz, bienaventurado'),
    V('meus', 'meus', 'mi, mío'),
    V('tuus', 'tuus', 'tu, tuyo'),
    V('non', 'non', 'no'),
  ],
  rules: [
    { n: '1', text: T('El adjetivo copia género, número y caso del nombre.') },
    { n: '2', text: T('Con {sum}, el predicado va en nominativo.') },
    { n: '3', text: T('{sum}, {es}, {est}, {sumus}, {estis}, {sunt}.') },
  ],
  notes: [
    { label: T('Mi, tu, nuestro'), text: T('{meus}, {tuus}, {noster} «nuestro» y {vester} «vuestro» son adjetivos: {via mea}, {verbum tuum}, {Pater noster}. Concuerdan con la cosa poseída.') },
  ],
  examples: [
    { text: 'Ego sum pastor bonus.', gloss: T('Yo soy el buen pastor.') },
    { text: 'Vos estis lux mundi.', gloss: T('Vosotros sois la luz del mundo.') },
    { text: 'et erant valde bona', gloss: T('Y eran muy buenas.') },
  ],
  tables: [
    { caption: T('El verbo sum'), head: [T('Persona'), T('Presente'), T('Pasado'), T('Futuro')], rows: [[T('yo'), 'sum', 'eram', 'ero'], [T('tú'), 'es', 'eras', 'eris'], [T('él, ella'), 'est', 'erat', 'erit'], [T('nosotros'), 'sumus', 'eramus', 'erimus'], [T('vosotros'), 'estis', 'eratis', 'eritis'], [T('ellos, ellas'), 'sunt', 'erant', 'erunt']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Buen profeta» es:'), options: [T('propheta bona'), T('propheta bonus'), T('propheta bonum')], answer: 1, explanation: T('{propheta} es masculino, aunque termine en {-a}.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa: «Nos servi Domini ___» («nosotros somos siervos del Señor»).'), answer: 'sumus', hint: T('Presente, primera persona del plural.'), explanation: T('El presente de {sum} en «nosotros» es {sumus}.') },
    { kind: 'choose', prompt: T('{erit} es:'), options: [T('era'), T('será'), T('es')], answer: 1, explanation: T('El futuro tiene {i}: {eris}, {erit}. El pasado tiene {a}: {eras}, {erat}.') },
    { kind: 'match', prompt: T('Une el nombre con el adjetivo que concuerda.'), pairs: [{ a: 'servus', b: 'bonus' }, { a: 'via', b: 'bona' }, { a: 'verbum', b: 'bonum' }, { a: 'servos', b: 'bonos' }], answer: [0, 1, 2, 3], explanation: T('{servus} es masculino, {via} femenino, {verbum} neutro, y {servos} es acusativo plural masculino.') },
  ],
};
