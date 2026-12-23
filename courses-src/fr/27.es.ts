import { C, T, V } from '../shared.mts';

export default {
  id: 27,
  title: T('Los posesivos'),
  subtitle: T('mon âme, ta parole, leurs yeux, le mien'),
  section: T('Los pronombres'),
  bibleRef: ['PSA.23.3', 'MAT.22.37', 'JHN.17.17', 'LUK.15.31'],
  body: C(`El posesivo concuerda con la cosa poseída, no con el dueño.

## Antes del nombre

{mon père}, {ma mère}, {mes frères}. Del mismo modo, {ton}, {ta}, {tes} y {son}, {sa}, {ses}. {notre} y {votre} sirven para los dos géneros, con plural {nos} y {vos}. {leur} «de ellos, de ellas» tiene plural {leurs}.

## Ante vocal

{ma}, {ta} y {sa} pasan a {mon}, {ton} y {son} ante vocal o {h} muda, incluso con nombre femenino: {mon âme} «mi alma», {ton amie}.

## De él o de ella

{son livre} puede ser «el libro de él» o «de ella»: solo cuenta el género del libro. Para más de un dueño, {leur livre}. El español usa «su» en los dos casos.

## Sin el nombre

{le mien} «el mío», {la mienne}, {les miens}, {les miennes}; {le tien}, {le sien}; {le nôtre}, {le vôtre}, {le leur}. Aquí el artículo es obligatorio.

## Ser de alguien

{être à} indica el dueño: {ce livre est à moi} «este libro es mío».`),
  vocab: [
    V('mon', 'mon', 'mi'),
    V('ton', 'ton', 'tu'),
    V('son', 'son', 'su, de él, de ella'),
    V('notre', 'notre', 'nuestro'),
    V('votre', 'votre', 'vuestro, su'),
    V('leur', 'leur', 'su, de ellos, de ellas'),
    V('mien', 'mien', 'mío'),
    V('pensée', 'pensée', 'pensamiento'),
    V('bâton', 'bâton', 'bastón, vara'),
    V('restaurer', 'restaurer', 'restaurar'),
  ],
  rules: [
    { n: '1', text: T('Concuerda con la cosa: {mon}, {ma}, {mes}.') },
    { n: '2', text: T('Femenino ante vocal: {mon}, {ton}, {son}.') },
    { n: '3', text: T('Un dueño: {son}, {sa}, {ses}. Varios dueños: {leur}, {leurs}.') },
  ],
  notes: [
    { label: T('El acento de nôtre'), text: T('{notre} ante el nombre no lleva acento: {notre pain}. {le nôtre} «el nuestro», sin el nombre, lleva circunflejo. Lo mismo con {votre} y {le vôtre}.') },
  ],
  examples: [
    { text: 'Il restaure mon âme', gloss: T('Él restaura mi alma.') },
    { text: 'de tout ton cœur, de toute ton âme, et de toute ta pensée', gloss: T('Con todo tu corazón, con toda tu alma y con todo tu pensamiento.') },
    { text: 'ta parole est la vérité', gloss: T('Tu palabra es la verdad.') },
    { text: 'tout ce que j’ai est à toi', gloss: T('Todo lo que tengo es tuyo.') },
  ],
  tables: [
    { caption: T('Posesivos'), head: [T('Dueño'), T('Masculino'), T('Femenino'), 'Plural', T('Sin el nombre')], rows: [['je', 'mon', 'ma', 'mes', 'le mien'], ['tu', 'ton', 'ta', 'tes', 'le tien'], ['il, elle', 'son', 'sa', 'ses', 'le sien'], ['nous', 'notre', 'notre', 'nos', 'le nôtre'], ['vous', 'votre', 'votre', 'vos', 'le vôtre'], ['ils, elles', 'leur', 'leur', 'leurs', 'le leur']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Mi alma» es:'), options: [T('mon âme'), T('ma âme'), T('mes âme')], answer: 0, explanation: T('{âme} es femenino, pero empieza con vocal: se usa {mon}.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa: «Paul aime ___ sœur» («Pablo ama a su propia hermana»).'), answer: 'sa', hint: T('{sœur} es femenino y empieza con consonante.'), explanation: T('El dueño es hombre, pero el posesivo sigue a {sœur}.') },
    { kind: 'choose', prompt: T('«La casa de ellos» es:'), options: [T('leur maison'), T('leurs maison'), T('sa maison')], answer: 0, explanation: T('Varios dueños, una casa: {leur} queda en singular. {sa} es de un solo dueño.') },
    { kind: 'match', prompt: T('Une el nombre con posesivo con la forma sin el nombre.'), pairs: [{ a: 'mon livre', b: 'le mien' }, { a: 'ma maison', b: 'la mienne' }, { a: 'mes frères', b: 'les miens' }, { a: 'mes sœurs', b: 'les miennes' }], answer: [0, 1, 2, 3], explanation: T('El género y el número de la cosa siguen visibles en {le mien} y sus formas.') },
  ],
};
