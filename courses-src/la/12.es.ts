import { C, T, V } from '../shared.mts';

export default {
  id: 12,
  title: T('Lectura: el Padrenuestro'),
  subtitle: T('Pater noster, qui es in cælis'),
  section: T('Lecturas de la Vulgata'),
  bibleRef: ['MAT.6.9-13'],
  body: C(`La oración de Mateo 6:9-13 está hecha casi toda de peticiones. Los verbos de las peticiones están en subjuntivo o en imperativo, la forma de mandar o pedir.

## La llamada

{Pater noster, qui es in cælis}: {qui} es «que», y {es} es «eres», porque se habla con el Padre. {in cælis} es ablativo plural.

## Tres deseos

{sanctificetur} «sea santificado» es subjuntivo presente pasivo: fíjate en el final {-tur}. El sujeto es {nomen tuum}. {adveniat} «venga» y {fiat} «hágase» también son subjuntivos. {sicut in cælo et in terra} es «como en el cielo, también en la tierra».

## Las peticiones

{da nobis} «danos» y {dimitte nobis} «perdónanos» son imperativos: se pide directamente. {nobis} es dativo. {debita nostra} «nuestras deudas» es neutro plural, objeto directo. {debitoribus nostris} es dativo plural, «a nuestros deudores».

## El final

{ne nos inducas} «no nos lleves» usa {ne} con subjuntivo para pedir que algo no suceda. {in tentationem} es acusativo, porque hay movimiento. {libera nos a malo}: {a} pide ablativo.`),
  vocab: [
    V('noster', 'noster', 'nuestro'),
    V('sanctifico', 'sanctifico', 'santificar'),
    V('advenio', 'advenio', 'llegar, venir'),
    V('voluntas', 'voluntas', 'voluntad (f., gen. voluntatis)'),
    V('sicut', 'sicut', 'así como'),
    V('panis', 'panis', 'pan (m., gen. panis)'),
    V('hodie', 'hodie', 'hoy'),
    V('dimitto', 'dimitto', 'perdonar, dejar ir'),
    V('debitum', 'debitum', 'deuda (n.)'),
    V('debitor', 'debitor', 'deudor (m., gen. debitoris)'),
    V('induco', 'induco', 'llevar adentro'),
    V('libero', 'libero', 'librar'),
  ],
  rules: [
    { n: '1', text: T('Deseo en tercera persona: subjuntivo, {adveniat}, {fiat}.') },
    { n: '2', text: T('Petición directa a «tú»: imperativo, {da}, {dimitte}, {libera}.') },
    { n: '3', text: T('Petición negativa: {ne} + subjuntivo, {ne inducas}.') },
  ],
  notes: [
    { label: T('El pan en Mateo y en Lucas'), text: T('En Mateo 6:11 la Vulgata dice {panem nostrum supersubstantialem}, «sobresustancial». En Lucas 11:3 dice {quotidianum} «de cada día», y esa es la palabra que se reza en latín.') },
  ],
  examples: [
    { text: 'Pater noster, qui es in cælis, sanctificetur nomen tuum.', gloss: T('Padre nuestro, que estás en los cielos, santificado sea tu nombre.') },
    { text: 'Adveniat regnum tuum; fiat voluntas tua, sicut in cælo et in terra.', gloss: T('Venga tu reino; hágase tu voluntad, así en la tierra como en el cielo.') },
    { text: 'et dimitte nobis debita nostra, sicut et nos dimittimus debitoribus nostris', gloss: T('Y perdónanos nuestras deudas, así como nosotros perdonamos a nuestros deudores.') },
    { text: 'Et ne nos inducas in tentationem, sed libera nos a malo.', gloss: T('Y no nos lleves a la tentación, mas líbranos del mal.') },
  ],
  tables: [
    { caption: T('Los verbos de la oración'), head: [T('Verbo'), T('Forma'), T('Sentido')], rows: [['sanctificetur', T('subjuntivo pasivo'), T('sea santificado')], ['adveniat', T('subjuntivo'), T('venga')], ['fiat', T('subjuntivo'), T('hágase')], ['da', T('imperativo'), T('da')], ['dimitte', T('imperativo'), T('perdona')], ['ne inducas', T('ne + subjuntivo'), T('no lleves')], ['libera', T('imperativo'), T('libra')]] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Cuál es el sujeto de {sanctificetur}?'), options: [T('nomen tuum'), T('Pater noster'), T('cælis')], answer: 0, explanation: T('{nomen tuum} es nominativo neutro. Se pide que el nombre sea santificado.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa: «Adveniat ___ tuum» («venga tu reino»).'), answer: 'regnum', hint: T('Nominativo neutro de la segunda declinación.'), explanation: T('Es el sujeto de {adveniat}. El adjetivo {tuum} ya muestra que el nombre es neutro.') },
    { kind: 'choose', prompt: T('¿Por qué se dice {in tentationem} y no {in tentatione}?'), options: [T('hay movimiento hacia adentro'), T('es el sujeto de la frase'), T('la palabra está en plural')], answer: 0, explanation: T('{in} con acusativo muestra adónde se es llevado. Con ablativo mostraría dónde se está.') },
    { kind: 'match', prompt: T('Une el latín con su sentido.'), pairs: [{ a: 'adveniat', b: T('venga') }, { a: 'fiat', b: T('hágase') }, { a: 'libera', b: T('libra') }, { a: 'dimitte', b: T('perdona') }], answer: [0, 1, 2, 3], explanation: T('Los dos primeros son subjuntivos, con deseo en tercera persona. Los otros son imperativos.') },
  ],
};
