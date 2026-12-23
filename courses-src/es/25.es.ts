import { C, T, V } from '../shared.mts';

export default {
  id: 25,
  title: T('Los posesivos'),
  subtitle: T('mi Padre, Padre nuestro, lo tuyo'),
  section: T('Los pronombres'),
  bibleRef: ['MAT.6.9', 'JHN.20.28', 'JHN.20.17', 'MAT.6.13'],
  body: C(`El posesivo dice a quién pertenece algo. El español tiene una serie corta, delante del nombre, y una larga, detrás de él o sola.

## Delante del nombre

{mi}, {tu}, {su}, {nuestro}, {vuestro}, {su}: {mi casa}. {mi}, {tu}, {su} solo cambian en plural: {mis hijos}. {nuestro} y {vuestro} cambian también en género: {nuestra fe}.

## Concuerda con la cosa

En {sus hijos}, la {-s} está porque los hijos son varios, no el padre. En el uso general no se pone artículo delante de la forma corta: {mi casa}.

## Detrás del nombre

{mío}, {tuyo}, {suyo}, {nuestro}, {vuestro}: {hijo mío}, {Padre nuestro}. Ese orden da solemnidad o afecto. Tras {ser} también se usa la larga: {tuyo es el reino}.

## Solo

Con artículo, ocupa el lugar del nombre: {el mío}, {la tuya}, {los suyos}.

## ¿De quién es su?

{su casa} puede ser la de un hombre, la de una mujer, la de varios o la de {usted}. {suyo} tiene la misma duda. Para aclararlo se dice {la casa de él}, {la casa de ella}.`),
  vocab: [
    V('mi', 'mi', 'que me pertenece'),
    V('tu', 'tu', 'que te pertenece'),
    V('su', 'su', 'que le pertenece a otro o a usted'),
    V('nuestro', 'nuestro', 'que nos pertenece'),
    V('vuestro', 'vuestro', 'que os pertenece'),
    V('mío', 'mío', 'que es de mí'),
    V('tuyo', 'tuyo', 'que es de ti'),
    V('suyo', 'suyo', 'que es de él, de ella o de usted'),
    V('gloria', 'gloria', 'honra y esplendor'),
    V('dueño', 'dueño', 'persona a quien pertenece algo'),
  ],
  rules: [
    { n: '1', text: T('Delante del nombre, forma corta y sin artículo: {mi casa}.') },
    { n: '2', text: T('Detrás del nombre, forma larga: {hijo mío}.') },
    { n: '3', text: T('El posesivo concuerda con la cosa poseída: {sus hijos}.') },
  ],
  notes: [
    { label: T('Partes del cuerpo'), text: T('Con el cuerpo y la ropa se prefiere el artículo cuando el dueño está claro: {me lavo las manos}.') },
  ],
  examples: [
    { text: '¡Señor mío, y Dios mío!', gloss: T('¡Eres mi dueño y a ti te adoro!') },
    { text: 'Subo a mi Padre y a vuestro Padre', gloss: T('Voy arriba, con el que nos tiene a todos por hijos.') },
    { text: 'porque tuyo es el reino', gloss: T('Pues a ti te corresponde reinar.') },
  ],
  tables: [
    { caption: T('Los posesivos'), head: [T('Dueño'), T('Corto'), T('Largo')], rows: [['yo', 'mi, mis', 'mío, mía, míos, mías'], ['tú', 'tu, tus', 'tuyo, tuya, tuyos, tuyas'], ['él, ella, usted', 'su, sus', 'suyo, suya, suyos, suyas'], ['nosotros', 'nuestro, nuestra, nuestros, nuestras', 'nuestro, nuestra, nuestros, nuestras'], ['vosotros', 'vuestro, vuestra, vuestros, vuestras', 'vuestro, vuestra, vuestros, vuestras'], ['ellos, ustedes', 'su, sus', 'suyo, suya, suyos, suyas']] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Qué expresión es correcta?'), options: [T('la mi casa'), T('mi casa'), T('mía casa')], answer: 1, explanation: T('La forma corta va delante del nombre, sin artículo. {mía} iría detrás: {casa mía}.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa con el posesivo de {nosotros}: «___ madre».'), answer: 'nuestra', hint: T('Mira el género de {madre}.'), explanation: T('Este posesivo cambia en género, y {madre} es femenino.') },
    { kind: 'choose', prompt: T('¿Qué expresión dice sin duda que la casa es de una mujer?'), options: [T('su casa'), T('la casa de ella'), T('la casa suya')], answer: 1, explanation: T('{su} y {suya} sirven para varios dueños. {casa} es femenino, pero eso no dice nada del dueño.') },
    { kind: 'match', prompt: T('Une la forma corta con la larga.'), pairs: [{ a: 'mi hijo', b: 'hijo mío' }, { a: 'tu hijo', b: 'hijo tuyo' }, { a: 'su hijo', b: 'hijo suyo' }, { a: 'nuestro hijo', b: 'hijo nuestro' }], answer: [0, 1, 2, 3], explanation: T('Cambia el lugar y, en las tres primeras, también la forma.') },
  ],
};
