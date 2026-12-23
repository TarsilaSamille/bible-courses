import { C, T, V } from '../shared.mts';

export default {
  id: 25,
  title: T('Lectura: 1 Corintios 13'),
  subtitle: T('Caritas patiens est, benigna est'),
  section: T('Lecturas de la Vulgata'),
  bibleRef: ['1CO.13.1', '1CO.13.4-8', '1CO.13.11-13'],
  body: C(`El capítulo tiene tres partes: una serie de «si», una lista de verbos cortos y una comparación entre ahora y después.

## Versículo 1

{Si linguis hominum loquar}: {loquar} es subjuntivo del deponente {loquor}. {linguis} es ablativo de instrumento, «con las lenguas». {habeam} también es subjuntivo, y {caritatem} es su objeto. {factus sum velut æs sonans}: «me he vuelto como bronce que suena». {æs} es neutro singular.

## Versículos 4 a 8

{Caritas patiens est}: {patiens} es participio usado como adjetivo, «paciente». En el versículo 7, {omnia} es objeto directo de cuatro verbos: {suffert}, {credit}, {sperat}, {sustinet}. {numquam excidit} es «nunca se acaba».

## Versículo 11

{Cum essem parvulus} abre el recuerdo. Los imperfectos {loquebar}, {sapiebam}, {cogitabam} muestran hábito. El perfecto {evacuavi} cuenta su final.

## Versículos 12 y 13

{nunc} «ahora» y {tunc} «entonces» organizan la frase: {cognosco} es presente, {cognoscam} es futuro. {cognitus sum} es pasivo, «fui conocido». En {tria hæc}, el neutro plural resume {fides, spes, caritas}.`),
  vocab: [
    V('lingua', 'lingua', 'lengua (f.)'),
    V('æs', 'æs', 'bronce (n., gen. æris)'),
    V('velut', 'velut', 'como'),
    V('patiens', 'patiens', 'paciente'),
    V('benignus', 'benignus', 'bondadoso'),
    V('suffero', 'suffero', 'soportar'),
    V('spero', 'spero', 'esperar (inf. sperare)'),
    V('sustineo', 'sustineo', 'soportar, perseverar'),
    V('excido', 'excido', 'caer, acabarse'),
    V('speculum', 'speculum', 'espejo (n.)'),
    V('facies', 'facies', 'cara, rostro (f., gen. faciei)'),
    V('tunc', 'tunc', 'entonces'),
  ],
  rules: [
    { n: '1', text: T('El ablativo sin preposición puede ser el instrumento: {linguis}, «con las lenguas».') },
    { n: '2', text: T('Imperfecto para el hábito, perfecto para el acto que lo termina.') },
    { n: '3', text: T('El neutro plural resume nombres de cosas: {tria hæc}.') },
  ],
  notes: [
    { label: T('Caritas'), text: T('{caritas} viene de {carus} «caro, querido». En la Vulgata traduce muchas veces la palabra griega para el amor de Dios y del prójimo. De ahí viene «caridad», que hoy tiene un sentido más estrecho.') },
  ],
  examples: [
    { text: 'Caritas patiens est, benigna est.', gloss: T('El amor es paciente, es bondadoso.') },
    { text: 'omnia suffert, omnia credit, omnia sperat, omnia sustinet', gloss: T('Todo lo soporta, todo lo cree, todo lo espera, todo lo aguanta.') },
    { text: 'Videmus nunc per speculum in ænigmate: tunc autem facie ad faciem.', gloss: T('Ahora vemos por espejo, en enigma; pero entonces, cara a cara.') },
    { text: 'tria hæc: major autem horum est caritas', gloss: T('Estas tres cosas; pero la mayor de ellas es el amor.') },
  ],
  tables: [
    { caption: T('Ahora y entonces'), head: [T('Forma'), T('Análisis'), T('Sentido')], rows: [['videmus', T('presente'), T('vemos')], ['cognosco', T('presente'), T('conozco')], ['cognoscam', T('futuro'), T('conoceré')], ['cognitus sum', T('perfecto pasivo'), T('fui conocido')], ['manent', T('presente'), T('permanecen')]] },
  ],
  exercise: { kind: 'choose', prompt: T('En el versículo 7, ¿cuál es el papel de {omnia}?'), options: [T('sujeto de los verbos'), T('objeto directo de los verbos'), T('vocativo')], answer: 1, explanation: T('El sujeto es {caritas}, y por eso los verbos están en singular. {omnia} es lo que el amor soporta, cree, espera.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa: «Caritas numquam ___» («el amor nunca se acaba»; usa {excido}, presente).'), answer: 'excidit', hint: T('Tercera persona del singular, tercera conjugación.'), explanation: T('El sujeto es {Caritas}, singular, y el presente de esta conjugación termina en {-it}.') },
    { kind: 'choose', prompt: T('¿Por qué el versículo 11 usa {loquebar}, y no {locutus sum}?'), options: [T('habla de un solo acto'), T('habla de un hábito del pasado'), T('habla del futuro')], answer: 1, explanation: T('{-ba-} es el imperfecto, el pasado que duraba o se repetía.') },
    { kind: 'match', prompt: T('Une el verbo con su sentido.'), pairs: [{ a: 'credit', b: T('cree') }, { a: 'sperat', b: T('espera') }, { a: 'manent', b: T('permanecen') }, { a: 'videmus', b: T('vemos') }], answer: [0, 1, 2, 3], explanation: T('{-t} es «él, ella», {-nt} es «ellos» y {-mus} es «nosotros».') },
  ],
};
