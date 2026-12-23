import { C, T, V } from '../shared.mts';

export default {
  id: 26,
  title: T('La negación'),
  subtitle: T('δεν, μην, όχι, τίποτα'),
  section: T('Adverbios y negación'),
  bibleRef: ['JHN.15.5'],
  body: C(`El griego tiene tres palabras para «no», cada una con su lugar.

## δεν

Niega un hecho, en cualquier tiempo, y va delante de todo lo que acompaña al verbo: {δεν γράφω}, {δεν έγραψα}, {δεν έχω γράψει}, {δεν θα γράψω}, {δεν το ξέρω}.

## μη, μην

Va con {να}, con la prohibición y con {ας}: {να μην πάω}, {Μη φοβάστε!}, {ας μην πάμε}. Se escribe {μην} ante vocal y ante {κ}, {π}, {τ}, {ξ}, {ψ}, y por lo general {μη} en los demás casos.

## όχι

Es la respuesta: {Όχι, ευχαριστώ} «No, gracias». Niega también una sola palabra: {όχι εγώ} «yo no».

## Nadie, nada, nunca

{κανένας} o {κανείς} «nadie», {τίποτα} «nada», {ποτέ} «nunca», {πουθενά} «en ninguna parte». En la frase piden también {δεν}: {Δεν ξέρω τίποτα} «no sé nada», {Δεν ήρθε κανείς} «no vino nadie». Solos, como respuesta, bastan: {Τίποτα}.

## Ni, ni

{ούτε … ούτε}: {Δεν έχω ούτε ψωμί ούτε νερό} «no tengo ni pan ni agua».`),
  vocab: [
    V('όχι', 'όχι', 'no, como respuesta'),
    V('κανένας', 'κανένας', 'nadie, ninguno'),
    V('κανείς', 'κανένας', 'nadie'),
    V('τίποτα', 'τίποτα', 'nada'),
    V('πουθενά', 'πουθενά', 'en ninguna parte'),
    V('ούτε', 'ούτε', 'ni'),
    V('καταλαβαίνω', 'καταλαβαίνω', 'entender'),
    V('φόβος', 'φόβος', 'miedo'),
    V('τέλος', 'τέλος', 'fin'),
    V('πια', 'πια', 'ya no, con δεν'),
  ],
  rules: [
    { n: '1', text: T('Hecho: {δεν}. Deseo y orden: {μη}, {μην}. Respuesta: {όχι}.') },
    { n: '2', text: T('Orden: {δεν} + {θα} + pronombre + verbo.') },
    { n: '3', text: T('{τίποτα}, {κανείς}, {ποτέ} en la frase piden {δεν}.') },
  ],
  notes: [
    { label: T('De dónde viene δεν'), text: T('{δεν} es lo que quedó del antiguo {οὐδέν} «nada». En Juan 15:5 vemos la palabra entera, junto a otra negación: {οὐ δύνασθε ποιεῖν οὐδέν} «no podéis hacer nada».') },
  ],
  examples: [
    { text: 'χωρὶς ἐμοῦ οὐ δύνασθε ποιεῖν οὐδέν', translit: 'khorís emú u dhínasthe piín udhén', gloss: T('Griego antiguo: Sin mí no podéis hacer nada.') },
    { text: 'Χωρίς εμένα δεν μπορείτε να κάνετε τίποτα.', translit: 'khorís eména dhen boríte na kánete típota', gloss: T('Griego de hoy: Sin mí no podéis hacer nada.') },
    { text: 'Δεν θα σε ξεχάσω ποτέ.', translit: 'dhen tha se ksekháso poté', gloss: T('Nunca te olvidaré.') },
  ],
  tables: [
    { caption: T('Dónde va el «no»'), head: [T('Tiempo'), T('Afirmación'), T('Negación')], rows: [[T('presente'), 'γράφω', 'δεν γράφω'], [T('aoristo'), 'έγραψα', 'δεν έγραψα'], [T('futuro'), 'θα γράψω', 'δεν θα γράψω'], [T('perfecto'), 'έχω γράψει', 'δεν έχω γράψει'], [T('con να'), 'να γράψω', 'να μη γράψω'], [T('orden'), 'γράψε', 'μη γράψεις']] },
  ],
  exercise: { kind: 'choose', prompt: T('«No iré» es:'), options: [T('Θα δεν πάω.'), T('Μη θα πάω.'), T('Δεν θα πάω.')], answer: 2, explanation: T('{δεν} va delante de {θα}.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa: «___ καταλαβαίνω τίποτα» («no entiendo nada»).'), answer: 'δεν', hint: T('Niega un hecho, en presente.'), explanation: T('{τίποτα} en la frase va acompañado de {δεν}.') },
    { kind: 'choose', prompt: T('Alguien pregunta {Θέλεις νερό;}. Para rechazar, dices:'), options: [T('Δεν, ευχαριστώ.'), T('Μην, ευχαριστώ.'), T('Όχι, ευχαριστώ.')], answer: 2, explanation: T('Como respuesta, «no» es {όχι}; {δεν} y {μην} necesitan un verbo.') },
    { kind: 'match', prompt: T('Une la palabra con su sentido.'), pairs: [{ a: 'κανείς', b: T('nadie') }, { a: 'τίποτα', b: T('nada') }, { a: 'ποτέ', b: T('nunca') }, { a: 'πουθενά', b: T('en ninguna parte') }], answer: [0, 1, 2, 3], explanation: T('Hablan de persona, cosa, tiempo y lugar.') },
  ],
};
