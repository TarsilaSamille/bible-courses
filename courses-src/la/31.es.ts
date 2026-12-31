import { C, T, V } from '../shared.mts';

export default {
  id: 31,
  title: T('Lectura: Romanos 8'),
  subtitle: T('si Deus pro nobis, quis contra nos?'),
  section: T('Lecturas de la Vulgata'),
  bibleRef: ['ROM.8.1-2', 'ROM.8.28', 'ROM.8.31', 'ROM.8.35', 'ROM.8.37-39'],
  body: C(`Este capítulo reúne casi todo lo que has estudiado. Leemos algunos versículos.

## Versículos 1 y 2

{Nihil … damnationis est iis}: {nihil} con genitivo es «nada de». {iis} es dativo, «para los». {Lex} «ley» es femenino y sujeto de {liberavit}. {a lege} es el mismo nombre en ablativo, y {peccati et mortis} son genitivos.

## Versículo 28

{diligentibus Deum} es participio presente en dativo plural, con objeto propio: «a los que aman a Dios». {cooperantur} es deponente: todas las cosas «cooperan».

## Versículo 31

{Quid ergo dicemus}: {dicemus} es futuro. En la condición que sigue no hay verbo; se sobrentiende {est}.

## Versículo 35

{Quis ergo nos separabit}: futuro en {-bit}. {a caritate} es ablativo de separación.

## Versículos 37 a 39

{superamus} «vencemos» es presente, y {dilexit} «amó» es perfecto. En {Certus sum enim quia}, {quia} es «que». Después de tantos {neque}, el verbo {poterit} «podrá» queda en singular, y se completa con {separare}.`),
  vocab: [
    V('lex', 'lex', 'ley (f., gen. legis)'),
    V('mors', 'mors', 'muerte (f., gen. mortis)'),
    V('damnatio', 'damnatio', 'condenación (f., gen. damnationis)'),
    V('cooperor', 'cooperor', 'cooperar'),
    V('separo', 'separo', 'separar (inf. separare)'),
    V('tribulatio', 'tribulatio', 'tribulación (f., gen. tribulationis)'),
    V('supero', 'supero', 'vencer (inf. superare)'),
    V('certus', 'certus', 'cierto, seguro'),
    V('propter', 'propter', 'por causa de (+ acusativo)'),
    V('creatura', 'creatura', 'criatura, creación (f.)'),
  ],
  rules: [
    { n: '1', text: T('{nihil} + genitivo: «nada de».') },
    { n: '2', text: T('El participio puede tener objeto propio: {diligentibus Deum}.') },
    { n: '3', text: T('Separar, librar + {a}, {ab} + ablativo.') },
  ],
  notes: [
    { label: T('An en una lista de preguntas'), text: T('En el versículo 35, cada {an} abre una nueva posibilidad: {tribulatio? an angustia? an fames?} «¿la tribulación? ¿o la angustia? ¿o el hambre?».') },
  ],
  examples: [
    { text: 'Lex enim spiritus vitæ in Christo Jesu liberavit me a lege peccati et mortis.', gloss: T('Porque la ley del espíritu de vida en Cristo Jesús me libró de la ley del pecado y de la muerte.') },
    { text: 'diligentibus Deum omnia cooperantur in bonum', gloss: T('A los que aman a Dios, todas las cosas cooperan para el bien.') },
    { text: 'Quis ergo nos separabit a caritate Christi?', gloss: T('¿Quién, pues, nos separará del amor de Cristo?') },
    { text: 'Sed in his omnibus superamus propter eum qui dilexit nos.', gloss: T('Pero en todas estas cosas vencemos por causa de aquel que nos amó.') },
  ],
  tables: [
    { caption: T('Verbos de Romanos 8'), head: [T('Verbo'), T('Análisis'), T('Sentido')], rows: [['liberavit', T('perfecto'), T('libró')], ['cooperantur', T('presente, deponente'), T('cooperan')], ['dicemus', T('futuro'), T('diremos')], ['separabit', T('futuro'), T('separará')], ['superamus', T('presente'), T('vencemos')], ['dilexit', T('perfecto'), T('amó')], ['poterit', T('futuro'), T('podrá')]] },
  ],
  exercise: { kind: 'choose', prompt: T('En {diligentibus Deum}, ¿por qué {Deum} está en acusativo?'), options: [T('es el sujeto de la frase'), T('es el objeto del participio'), T('concuerda con {diligentibus}')], answer: 1, explanation: T('El participio sigue siendo verbo y puede tener objeto directo. {diligentibus} es dativo plural.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa: «liberavit me a ___ peccati» («me libró de la ley del pecado»; usa {lex}).'), answer: 'lege', hint: T('Tercera declinación, singular, en el caso que pide {a}.'), explanation: T('{a} pide ablativo; la base de {lex, legis} es {leg-}.') },
    { kind: 'choose', prompt: T('{separabit} es:'), options: [T('separaba'), T('separará'), T('separó')], answer: 1, explanation: T('{-bit} es futuro de la primera conjugación. El imperfecto es {separabat} y el perfecto {separavit}.') },
    { kind: 'match', prompt: T('Une el texto con su sentido.'), pairs: [{ a: 'pro nobis', b: T('por nosotros') }, { a: 'contra nos', b: T('contra nosotros') }, { a: 'propter eum', b: T('por causa de él') }, { a: 'a caritate', b: T('del amor') }], answer: [0, 1, 2, 3], explanation: T('{pro} y {a} piden ablativo; {contra} y {propter} piden acusativo.') },
  ],
};
