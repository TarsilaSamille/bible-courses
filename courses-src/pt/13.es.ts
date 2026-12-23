import { C, T, V } from '../shared.mts';

export default {
  id: 13,
  title: T('El género del sustantivo'),
  subtitle: T('o problema, a mão, a bondade, o mandamento'),
  section: T('El sustantivo'),
  bibleRef: ['1CO.13.13', 'PSA.23.6', 'JHN.13.34'],
  body: C(`{-o} y {-a} ayudan, pero muchos nombres tienen otros finales. Algunos finales dan buena pista.

## Finales femeninos

{-dade}: {a bondade} «la bondad», {a verdade}. {-ção}: {a nação} «la nación», {a tentação}. {-gem}: {a margem} «la orilla», {a viagem} «el viaje». {-eza}: {a tristeza}. {-ice}: {a velhice} «la vejez».

## Finales masculinos

{-mento}: {o mandamento}, {o casamento} «el casamiento». {-or} en general: {o amor}, {o temor}. Un grupo de palabras venidas del griego en {-ma}: {o problema}, {o tema}, {o sistema}.

## -ão no decide

Los nombres concretos en {-ão} son muchas veces masculinos: {o pão} «el pan», {o coração} «el corazón», {o chão} «el suelo». Pero {a mão} «la mano» y {a multidão} «la multitud» son femeninos.

## Personas y animales

El femenino se hace de varias maneras: {filho}, {filha} «hijo, hija»; {pastor}, {pastora}; {irmão}, {irmã} «hermano, hermana». A veces la palabra es otra: {homem}, {mulher}; {pai}, {mãe} «padre, madre»; {boi}, {vaca} «buey, vaca»; {rei}, {rainha} «rey, reina». {profeta} es masculino, y el femenino es {profetisa}.

## Una forma para los dos

{o jovem}, {a jovem} «el joven, la joven»; {o estudante}, {a estudante}: solo cambia el artículo.`),
  vocab: [
    V('bondade', 'bondade', 'bondad'),
    V('misericórdia', 'misericórdia', 'misericordia'),
    V('esperança', 'esperança', 'esperanza'),
    V('mandamento', 'mandamento', 'mandamiento'),
    V('mão', 'mão', 'mano'),
    V('coração', 'coração', 'corazón'),
    V('multidão', 'multidão', 'multitud'),
    V('mulher', 'mulher', 'mujer'),
    V('irmã', 'irmão', 'hermana'),
    V('rainha', 'rainha', 'reina'),
  ],
  rules: [
    { n: '1', text: T('{-dade}, {-ção}, {-gem}: femenino, en general. Una excepción es {o coração}.') },
    { n: '2', text: T('{-mento}: masculino.') },
    { n: '3', text: T('{-ão} puede ser de los dos géneros: {o pão}, {a mão}.') },
  ],
  notes: [
    { label: T('Cuidado con el parecido'), text: T('Varios nombres cambian de género respecto del español: {o leite} «la leche», {o sangue} «la sangre», {o sal} «la sal», {a árvore} «el árbol», {a ponte} «el puente». Como en español, {o dia} es masculino y {a tribo} es femenino.') },
  ],
  examples: [
    { text: 'a fé, a esperança e o amor, estes três', gloss: T('La fe, la esperanza y el amor, estos tres.') },
    { text: 'a bondade e a misericórdia me seguirão', gloss: T('La bondad y la misericordia me seguirán.') },
    { text: 'Um novo mandamento vos dou', gloss: T('Un mandamiento nuevo os doy.') },
  ],
  tables: [
    { caption: T('Finales y género'), head: [T('Final'), T('Género'), T('Ejemplo')], rows: [['-dade', T('femenino'), 'a bondade'], ['-ção', T('femenino'), 'a nação'], ['-gem', T('femenino'), 'a viagem'], ['-mento', T('masculino'), 'o mandamento'], ['-or', T('casi siempre masculino'), 'o temor (a dor, a cor)'], ['-ão', T('de los dos'), 'o pão, a mão']] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Qué artículo es correcto?'), options: [T('a casamento'), T('o casamento'), T('as casamento')], answer: 1, explanation: T('{-mento} forma nombres masculinos.') },
  exercises: [
    { kind: 'fill', prompt: T('Pon el artículo definido: «___ mão do pai» («la mano del padre»).'), answer: 'a', hint: T('Este nombre en -ão es femenino.'), explanation: T('{mão} es femenino a pesar del final: {a mão}, {as mãos}.') },
    { kind: 'choose', prompt: T('¿En qué par solo el artículo muestra la diferencia?'), options: [T('o rei, a rainha'), T('o jovem, a jovem'), T('o irmão, a irmã')], answer: 1, explanation: T('{jovem} tiene la misma forma para hombre y mujer.') },
    { kind: 'match', prompt: T('Une el masculino con el femenino.'), pairs: [{ a: 'homem', b: 'mulher' }, { a: 'irmão', b: 'irmã' }, { a: 'profeta', b: 'profetisa' }, { a: 'boi', b: 'vaca' }], answer: [0, 1, 2, 3], explanation: T('Dos pares cambian el final y dos cambian la palabra entera.') },
  ],
};
