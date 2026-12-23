import { C, T, V } from '../shared.mts';

export default {
  id: 17,
  title: T('El pasado y el aspecto'),
  subtitle: T('писал — написал'),
  section: T('El verbo: presente y aspecto'),
  bibleRef: ['JHN.11.35', 'MAT.26.75', 'JHN.16.33'],
  body: C(`El pasado ruso es fácil en la forma y fino en el sentido.

## La forma

Se quita {-ть} y se pone {-л}. El final muestra género y número, y no la persona: {он читал} «él leía», {она читала}, {оно читало}, {они читали}. Un hombre dice {я читал}; una mujer dice {я читала}. Algunos verbos no tienen {-л} en el masculino: {он мог} «él podía», {она могла}.

## Dos verbos para una acción

Casi todo verbo ruso pertenece a uno de dos aspectos. El aspecto dice cómo se mira la acción.

El imperfectivo mira la acción en curso, repetida, o solo dice que la hubo: {он писал} «él escribía, estaba escribiendo». El perfectivo la mira entera, con su límite o resultado: {он написал} «él escribió, terminó de escribir».

En español, «leía» y «leyó» cambian solo el final. En ruso son dos verbos: {читать} y {прочитать}.

## Sin presente

El perfectivo no tiene presente: una acción vista entera no está en curso. Sus formas con finales de presente indican futuro: {я напишу} «escribiré».`),
  vocab: [
    V('написать', 'написать', 'escribir (hasta el final)'),
    V('прочитать', 'прочитать', 'leer (hasta el final)'),
    V('сделать', 'сделать', 'hacer (con resultado)'),
    V('плакать', 'плакать', 'llorar'),
    V('прослезиться', 'прослезиться', 'derramar lágrimas'),
    V('победить', 'победить', 'vencer'),
    V('горько', 'горько', 'amargamente'),
    V('письмо', 'письмо', 'carta'),
    V('каждый', 'каждый', 'cada'),
    V('вчера', 'вчера', 'ayer'),
  ],
  rules: [
    { n: '1', text: T('Pasado: {-л}, {-ла}, {-ло}, {-ли}, según género y número.') },
    { n: '2', text: T('Imperfectivo: acción en curso o repetida. Perfectivo: acción entera, con límite o resultado.') },
    { n: '3', text: T('El perfectivo no tiene presente.') },
  ],
  notes: [
    { label: T('Pistas en la frase'), text: T('{каждый день} «todos los días» va con el imperfectivo en pasado. {вдруг} «de repente» va a menudo con el perfectivo.') },
  ],
  examples: [
    { text: 'Иисус прослезился', translit: 'Iisus proslezilsya', gloss: T('Jesús lloró (le brotaron lágrimas).') },
    { text: 'плакал горько', translit: 'plakal gor’ko', gloss: T('Lloraba amargamente.') },
    { text: 'Я победил мир', translit: 'Ya pobedil mir', gloss: T('Yo he vencido al mundo.') },
    { text: 'Вчера она писала письмо.', translit: 'Vchera ona pisala pis’mo.', gloss: T('Ayer ella estaba escribiendo una carta.') },
  ],
  tables: [
    { caption: T('Los dos aspectos'), head: [T('Tiempo'), T('Imperfectivo'), T('Perfectivo')], rows: [[T('infinitivo'), 'писать', 'написать'], [T('presente'), 'я пишу', T('no hay')], [T('pasado'), 'я писал', 'я написал'], [T('futuro'), 'я буду писать', 'я напишу']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Él escribió la carta hasta el final» es:'), options: [T('Он писал письмо.'), T('Он пишет письмо.'), T('Он написал письмо.')], answer: 2, explanation: T('El resultado pide el perfectivo {написал}. {писал} no dice si la carta quedó lista.') },
  exercises: [
    { kind: 'fill', prompt: T('Pon {читать} en pasado: «она ___» («ella leía»).'), answer: 'читала', hint: T('El sujeto es femenino.'), explanation: T('Pasado femenino: {-ла}.') },
    { kind: 'choose', prompt: T('Completa: «Каждый день он ___ книгу» («Todos los días él leía el libro»).'), options: [T('прочитал'), T('прочитать'), T('читал')], answer: 2, explanation: T('Acción repetida en el pasado: imperfectivo.') },
    { kind: 'match', prompt: T('Une el sujeto con el pasado de {быть}.'), pairs: [{ a: 'Иисус', b: 'был' }, { a: 'жизнь', b: 'была' }, { a: 'Слово', b: 'было' }, { a: 'люди', b: 'были' }], answer: [0, 1, 2, 3], explanation: T('Masculino, femenino, neutro y plural tienen cada uno su final.') },
  ],
};
