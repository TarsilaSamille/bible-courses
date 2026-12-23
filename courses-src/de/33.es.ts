import { C, T, V } from '../shared.mts';

export default {
  id: 33,
  title: T('Los posesivos'),
  subtitle: T('mein Vater, deine Mutter, ihr Haus'),
  section: T('Los pronombres'),
  bibleRef: ['JHN.14.1', 'MAT.6.10', 'JHN.10.27'],
  body: C(`El posesivo responde a dos preguntas: de quién es y qué es.

## La palabra viene del dueño

{mein} «mi», {dein} «tu», {sein} «su, de él», {ihr} «su, de ella», {unser} «nuestro», {euer} «vuestro», {ihr} «su, de ellos», {Ihr} «su, de usted».

## La terminación viene de la cosa

Las terminaciones son las de {ein}: {mein Vater}, {meine Mutter}, {mein Kind}; en plural, {meine Kinder}. En el objeto directo masculino, {meinen Vater}; en el dativo, {meinem Vater}, {meiner Mutter}.

## sein o ihr

El español «su» no dice quién es el dueño; el alemán lo dice. Si el dueño es hombre, {sein}: {sein Haus} «la casa de él». Si es mujer, {ihr}: {ihr Haus} «la casa de ella». El género de {Haus} no interviene.

## euer pierde una e

Con terminación, {euer} pasa a {eur-}: {euer Herz}, pero {eure Kinder}.

## Sin artículo

El posesivo ocupa el lugar del artículo: {mein Vater}, y no {der mein Vater}.`),
  vocab: [
    V('mein', 'mein', 'mi'),
    V('dein', 'dein', 'tu'),
    V('sein', 'sein', 'su (de él)'),
    V('ihr', 'ihr', 'su (de ella, de ellos)'),
    V('unser', 'unser', 'nuestro'),
    V('euer', 'euer', 'vuestro'),
    V('erschrecken', 'erschrecken', 'asustarse'),
    V('die Schwester', 'Schwester', 'hermana'),
    V('der Wille', 'Wille', 'voluntad'),
  ],
  rules: [
    { n: '1', text: T('El dueño elige la palabra; la cosa elige la terminación.') },
    { n: '2', text: T('Terminaciones iguales a las de {ein}; en plural, {-e}: {meine Kinder}.') },
    { n: '3', text: T('Dueño hombre o neutro: {sein}. Dueña mujer o varios dueños: {ihr}.') },
  ],
  notes: [
    { label: T('unser y euer'), text: T('El {-er} de {unser} y {euer} es parte de la palabra, no una terminación: {unser Vater}, {unser Kind}. La terminación viene después: {unsere Mutter}.') },
  ],
  examples: [
    { text: 'Euer Herz erschrecke nicht!', gloss: T('¡No se asuste vuestro corazón!') },
    { text: 'Dein Reich komme.', gloss: T('Venga tu reino.') },
    { text: 'Denn meine Schafe hören meine Stimme', gloss: T('Porque mis ovejas oyen mi voz.') },
    { text: 'Maria liebt ihren Bruder und seine Kinder.', gloss: T('María ama a su hermano y a los hijos de él.') },
  ],
  tables: [
    { caption: T('Del pronombre al posesivo'), head: [T('Dueño'), T('Masc., neutro'), 'Fem., plural'], rows: [['ich', 'mein', 'meine'], ['du', 'dein', 'deine'], ['er, es', 'sein', 'seine'], [T('sie (ella)'), 'ihr', 'ihre'], ['wir', 'unser', 'unsere'], ['ihr', 'euer', 'eure'], [T('sie (ellos)'), 'ihr', 'ihre'], ['Sie', 'Ihr', 'Ihre']] },
  ],
  exercise: { kind: 'choose', prompt: T('«La casa de ella» es:'), options: [T('ihr Haus'), T('sein Haus'), T('ihre Haus')], answer: 0, explanation: T('La dueña es mujer: {ihr}. {Haus} es neutro, y el neutro no lleva terminación.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa con {mein}: «Ich liebe ___ Vater» («Amo a mi padre»).'), answer: 'meinen', hint: T('Objeto directo masculino.'), explanation: T('Como en {einen}, el acusativo masculino lleva {-en}.') },
    { kind: 'choose', prompt: T('«Vuestros hijos», hablando a varios amigos, es:'), options: [T('eure Kinder'), T('euer Kinder'), T('ihre Kinder')], answer: 0, explanation: T('El dueño es {ihr} «vosotros»: {euer} pierde una {e} y gana {-e} en plural.') },
    { kind: 'match', prompt: T('Une el dueño con el posesivo.'), pairs: [{ a: 'ich', b: 'mein' }, { a: 'er', b: 'sein' }, { a: 'wir', b: 'unser' }, { a: T('ihr (vosotros)'), b: 'euer' }], answer: [0, 1, 2, 3], explanation: T('Cuidado con {ihr}: como sujeto es «vosotros», como posesivo es «su», de ella o de ellos.') },
  ],
};
