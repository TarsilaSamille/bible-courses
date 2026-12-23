import { C, T, V } from '../shared.mts';

export default {
  id: 24,
  title: T('El genitivo absoluto y el infinitivo con artículo'),
  subtitle: T('αὐτοῦ λαλοῦντος; ἐν τῷ σπείρειν'),
  section: T('La frase'),
  bibleRef: ['MRK.5.35', 'MRK.1.32', 'MRK.4.4-6', 'MRK.1.14', 'JHN.17.5'],
  body: C(`El griego tiene dos modos compactos de decir «cuando», «mientras», «porque».

## El genitivo absoluto

Son dos palabras en genitivo, un nombre o pronombre y un participio, con sujeto propio, por lo general distinto del de la frase: {αὐτοῦ λαλοῦντος ἔρχονται} «mientras él hablaba, llegan algunos». Uno habla; otros llegan.

Con participio presente el sentido suele ser «mientras». Con aoristo, «después que, cuando»: {ὀψίας γενομένης} «cuando llegó la tarde».

## El infinitivo con artículo

Con el artículo neutro, el infinitivo se vuelve nombre y acepta preposición.

{ἐν τῷ σπείρειν} «al sembrar, mientras sembraba». {διὰ τὸ μὴ ἔχειν ῥίζαν} «por no tener raíz». {μετὰ τὸ παραδοθῆναι} «después de ser entregado». {πρὸ τοῦ εἶναι} «antes de existir». {εἰς τό} con infinitivo dice por lo general la finalidad, «para».

## Quién actúa

El sujeto de este infinitivo va en acusativo: {μετὰ τὸ παραδοθῆναι τὸν Ἰωάννην} «después de que Juan fue entregado».`),
  vocab: [
    V('ἔτι', 'ἔτι', 'todavía'),
    V('ὀψία', 'ὀψία', 'tarde, anochecer'),
    V('σπείρω', 'σπείρω', 'sembrar'),
    V('ῥίζα', 'ῥίζα', 'raíz'),
    V('ἥλιος', 'ἥλιος', 'sol'),
    V('διά', 'διά', 'a causa de (con acusativo)'),
    V('μετά', 'μετά', 'después de (con acusativo)'),
    V('πρό', 'πρό', 'antes de (con genitivo)'),
    V('ξηραίνω', 'ξηραίνω', 'secar'),
  ],
  rules: [
    { n: '1', text: T('Genitivo absoluto: nombre o pronombre + participio, los dos en genitivo.') },
    { n: '2', text: T('{ἐν τῷ}: mientras. {διὰ τό}: porque. {μετὰ τό}: después. {πρὸ τοῦ}: antes.') },
    { n: '3', text: T('El sujeto del infinitivo va en acusativo.') },
  ],
  notes: [
    { label: T('No siempre tan absoluto'), text: T('La regla clásica pide un sujeto que no aparezca en el resto de la frase. En el Nuevo Testamento esto a veces no se cumple: la misma persona del genitivo vuelve después en otro caso. Traduce del mismo modo.') },
  ],
  examples: [
    { text: 'ἔτι αὐτοῦ λαλοῦντος ἔρχονται ἀπὸ τοῦ ἀρχισυναγώγου', translit: 'eti autou lalountos erchontai apo tou archisynagōgou', gloss: T('Mientras él todavía hablaba, llegan algunos de casa del jefe de la sinagoga.') },
    { text: 'Ὀψίας δὲ γενομένης, ὅτε ἔδυ ὁ ἥλιος', translit: 'opsias de genomenēs, hote edy ho hēlios', gloss: T('Cuando llegó la tarde, cuando se puso el sol') },
    { text: 'διὰ τὸ μὴ ἔχειν ῥίζαν ἐξηράνθη', translit: 'dia to mē echein rhizan exēranthē', gloss: T('Por no tener raíz, se secó.') },
    { text: 'πρὸ τοῦ τὸν κόσμον εἶναι', translit: 'pro tou ton kosmon einai', gloss: T('antes de que el mundo existiera') },
  ],
  tables: [
    { caption: T('Preposición + artículo + infinitivo'), head: [T('Expresión'), T('Sentido'), T('Ejemplo')], rows: [['ἐν τῷ', T('mientras, al'), 'ἐν τῷ σπείρειν'], ['διὰ τό', T('porque, por'), 'διὰ τὸ μὴ ἔχειν'], ['μετὰ τό', T('después de'), 'μετὰ τὸ παραδοθῆναι'], ['πρὸ τοῦ', T('antes de'), 'πρὸ τοῦ εἶναι'], ['εἰς τό', T('para'), 'εἰς τὸ σῶσαι']] },
  ],
  exercise: { kind: 'choose', prompt: T('En {ἔτι αὐτοῦ λαλοῦντος ἔρχονται}, ¿quién habla?'), options: [T('la persona indicada por {αὐτοῦ}'), T('los que llegan'), T('todos a la vez')], answer: 0, explanation: T('El pronombre y el participio están en genitivo singular y forman un par. Los que llegan son el sujeto de {ἔρχονται}.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa con el artículo: «διὰ ___ μὴ ἔχειν ῥίζαν» («por no tener raíz»).'), answer: ['τό', 'τὸ'], hint: T('El infinitivo cuenta como nombre neutro singular; el caso aquí es acusativo.'), explanation: T('{διά} en el sentido de «a causa de» pide acusativo, y el artículo neutro es {τό}.') },
    { kind: 'choose', prompt: T('{μετὰ τὸ παραδοθῆναι τὸν Ἰωάννην} quiere decir:'), options: [T('después de que Juan fue entregado'), T('antes de que Juan fuera entregado'), T('porque Juan fue entregado')], answer: 0, explanation: T('{μετά} con acusativo es «después de», y {τὸν Ἰωάννην} es el sujeto del infinitivo pasivo.') },
    { kind: 'match', prompt: T('Une la expresión con su sentido.'), pairs: [{ a: 'ἐν τῷ λέγειν', b: T('al decir') }, { a: 'διὰ τὸ λέγειν', b: T('por decir') }, { a: 'μετὰ τὸ λέγειν', b: T('después de decir') }, { a: 'πρὸ τοῦ λέγειν', b: T('antes de decir') }], answer: [0, 1, 2, 3], explanation: T('El infinitivo es el mismo; la preposición y el caso del artículo cambian el sentido.') },
  ],
};
