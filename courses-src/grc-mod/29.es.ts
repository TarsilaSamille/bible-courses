import { C, T, V } from '../shared.mts';

export default {
  id: 29,
  title: T('El orden de la frase y las conjunciones'),
  subtitle: T('και, αλλά, ότι, γιατί, αν'),
  section: T('La frase'),
  bibleRef: ['JHN.21.16'],
  body: C(`Los finales muestran quién actúa y quién recibe, y por eso el orden de la frase es bastante libre. Sirve para destacar.

## El orden común

Sujeto, verbo, objeto: {Ο Ιωάννης έγραψε το βιβλίο}. El verbo puede ir delante, sobre todo al contar un hecho: {Ήρθε ο Κύριος} «vino el Señor».

## El objeto delante

Cuando se empieza por el objeto ya conocido, un pronombre corto lo repite, como en español: {Το βιβλίο το έγραψε ο Ιωάννης} «el libro lo escribió Juan».

## Unir

{και} «y», {αλλά} «pero», {όμως} «sin embargo», {ή} «o».

## Explicar

{γιατί} y {επειδή} «porque», {για να} «para», {αν} «si», {όταν} «cuando», {ενώ} «mientras, aunque».

{Ήρθε για να μας σώσει} «vino para salvarnos». {Αν θέλεις, έλα} «si quieres, ven».

## Decir que

Después de «saber, decir, creer», un hecho va con {ότι} o {πως}: {Πιστεύω ότι ζει} «creo que vive». Un deseo va con {να}: {Θέλω να ζήσει} «quiero que viva».`),
  vocab: [
    V('αλλά', 'αλλά', 'pero'),
    V('όμως', 'όμως', 'sin embargo'),
    V('ή', 'ή', 'o'),
    V('επειδή', 'επειδή', 'porque'),
    V('αν', 'αν', 'si'),
    V('ενώ', 'ενώ', 'mientras, aunque'),
    V('ότι', 'ότι', 'que, después de «saber»'),
    V('πως', 'πως', 'que, después de «decir»'),
    V('λοιπόν', 'λοιπόν', 'entonces, pues'),
    V('αλήθεια', 'αλήθεια', 'verdad'),
  ],
  rules: [
    { n: '1', text: T('Hecho: {ότι} o {πως}. Deseo o posibilidad: {να}.') },
    { n: '2', text: T('Objeto conocido delante: un pronombre lo repite.') },
    { n: '3', text: T('Finalidad: {για να} + verbo.') },
  ],
  notes: [
    { label: T('Una palabra para pregunta y respuesta'), text: T('{γιατί} es «¿por qué?» y «porque»: {Γιατί κλαις; Γιατί φοβάμαι} «¿Por qué lloras? Porque tengo miedo». {επειδή} sirve solo para la respuesta.') },
  ],
  examples: [
    { text: 'σὺ οἶδας ὅτι φιλῶ σε', translit: 'si ídhas óti filó se', gloss: T('Griego antiguo, con el mismo ὅτι: Tú sabes que te quiero.') },
    { text: 'Το γράμμα το διάβασαν οι αδελφοί.', translit: 'to ghráma to dhyávasan i adhelfí', gloss: T('La carta la leyeron los hermanos.') },
    { text: 'Χαίρομαι γιατί είστε εδώ.', translit: 'khérome yatí íste edhó', gloss: T('Me alegro porque estáis aquí.') },
  ],
  tables: [
    { caption: T('Conjunciones'), head: [T('Palabra'), T('Sentido'), T('Ejemplo')], rows: [['αλλά', T('pero'), 'θέλω, αλλά δεν μπορώ'], ['επειδή', T('porque'), 'έφυγε επειδή φοβόταν'], ['για να', T('para'), 'ήρθε για να δει'], ['αν', T('si'), 'αν θέλεις, έλα'], ['ότι', T('que'), 'ξέρω ότι ζει']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Sé que Dios me ama» es:'), options: [T('Ξέρω να ο Θεός με αγαπάει.'), T('Ξέρω αν ο Θεός με αγαπάει.'), T('Ξέρω ότι ο Θεός με αγαπάει.')], answer: 2, explanation: T('Después de «saber», el hecho va con {ότι}; {αν} sería «si».') },
  exercises: [
    { kind: 'fill', prompt: T('Completa: «___ θέλεις, μπορείς να έρθεις» («si quieres, puedes venir»).'), answer: ['αν', 'εάν'], hint: T('Condición, palabra de dos letras.'), explanation: T('{αν} introduce la condición; existe también la forma {εάν}.') },
    { kind: 'choose', prompt: T('En {Το ψωμί το έφαγε ο Πέτρος}, el segundo {το} es:'), options: [T('el artículo de Pedro'), T('el sujeto de la frase'), T('un pronombre que repite «pan»')], answer: 2, explanation: T('El objeto delante se retoma con un pronombre corto antes del verbo.') },
    { kind: 'match', prompt: T('Une las partes de la frase.'), pairs: [{ a: 'Κλαίει', b: 'επειδή φοβάται' }, { a: 'Πάω στην πόλη', b: 'για να βρω ψωμί' }, { a: 'Ξέρω', b: 'ότι είσαι εδώ' }, { a: 'Αν θέλεις,', b: 'έλα μαζί μας' }], answer: [0, 1, 2, 3], explanation: T('Cada conjunción pide un sentido: causa, finalidad, hecho; después de la condición viene la invitación.') },
  ],
};
