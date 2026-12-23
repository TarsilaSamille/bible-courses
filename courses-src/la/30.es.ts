import { C, T, V } from '../shared.mts';

export default {
  id: 30,
  title: T('Cómo leer una frase larga'),
  subtitle: T('cum, ut, quia, qui: hallar el verbo principal'),
  section: T('Pronombres y frases unidas'),
  bibleRef: ['LUK.15.20', 'JHN.3.16', 'MAT.7.7'],
  body: C(`Una frase larga está hecha de partes cortas. El trabajo es separarlas y hallar la que se sostiene sola.

## Tres tipos

La frase simple tiene un verbo conjugado: {Dominus venit}. La coordinada junta dos iguales con {et}, {sed} u otro enlace: {venit et vidit}. La subordinada depende de otra y empieza con una palabra de aviso: {cum}, {ut}, {quia}, {si}, {qui}.

## El método

Primero, marca los verbos conjugados. Después, marca las palabras de aviso. El verbo que no depende de ninguna de ellas es el principal.

## Un ejemplo

En {Cum autem adhuc longe esset, vidit illum pater ipsius}, hay dos verbos. {esset} depende de {cum}. El principal es {vidit}, y su sujeto es {pater ipsius}: «cuando todavía estaba lejos, su padre lo vio».

## Palabras de dos usos

{cum} con ablativo es «con», y con verbo es «cuando». {quod} puede ser «que, el cual» o «porque». {ut} puede ser «para que» o «como». Lo que sigue decide.`),
  vocab: [
    V('longe', 'longe', 'lejos'),
    V('dum', 'dum', 'mientras'),
    V('postquam', 'postquam', 'después de que'),
    V('antequam', 'antequam', 'antes de que'),
    V('etsi', 'etsi', 'aunque'),
    V('pereo', 'pereo', 'perecer, perderse (inf. perire)'),
    V('peto', 'peto', 'pedir (inf. petere)'),
    V('unigenitus', 'unigenitus', 'único, unigénito'),
    V('æternus', 'æternus', 'eterno'),
  ],
  rules: [
    { n: '1', text: T('Busca primero los verbos conjugados.') },
    { n: '2', text: T('El verbo principal no depende de {cum}, {ut}, {quia}, {si} ni {qui}.') },
    { n: '3', text: T('El infinitivo y el participio no cuentan como verbo principal.') },
  ],
  notes: [
    { label: T('Una frase dentro de otra'), text: T('En {omnis qui credit in eum, non pereat}, la frase {qui credit in eum} queda en medio. Sáltala y lee el resto: {omnis non pereat}. Después vuelve a ella.') },
  ],
  examples: [
    { text: 'Petite, et dabitur vobis', gloss: T('Pedid, y se os dará.') },
    { text: 'Cum autem adhuc longe esset, vidit illum pater ipsius', gloss: T('Cuando todavía estaba lejos, su padre lo vio.') },
    { text: 'ut omnis qui credit in eum, non pereat, sed habeat vitam æternam', gloss: T('Para que todo el que cree en él no perezca, sino que tenga vida eterna.') },
  ],
  tables: [
    { caption: T('Palabras que abren una subordinada'), head: [T('Palabra'), T('Sentido'), T('Ejemplo')], rows: [['cum', T('cuando, ya que'), 'cum esset'], ['ut', T('para que'), 'ut habeat'], ['quia', T('porque, que'), 'quia venit'], ['si', T('si'), 'si credis'], ['dum', T('mientras'), 'dum loquitur'], ['postquam', T('después de que'), 'postquam venit'], ['qui', T('que, quien'), 'qui credit']] },
  ],
  exercise: { kind: 'choose', prompt: T('En {Cum Petrus venisset, Maria surrexit}, ¿cuál es el verbo principal?'), options: [T('surrexit'), T('venisset'), T('los dos')], answer: 0, explanation: T('{venisset} depende de {cum}. {surrexit} se sostiene solo: «María se levantó».') },
  exercises: [
    { kind: 'fill', prompt: T('Completa con la palabra de aviso: «Venio ___ te videam» («vengo para verte»).'), answer: 'ut', hint: T('Muestra finalidad y va con subjuntivo.'), explanation: T('{ut} con el subjuntivo {videam} dice para qué se viene.') },
    { kind: 'choose', prompt: T('En {cum Petro venit}, {cum} es:'), options: [T('con'), T('cuando'), T('ya que')], answer: 0, explanation: T('Detrás viene un ablativo, {Petro}. Es la preposición.') },
    { kind: 'match', prompt: T('Une la palabra con su sentido.'), pairs: [{ a: 'dum', b: T('mientras') }, { a: 'postquam', b: T('después de que') }, { a: 'antequam', b: T('antes de que') }, { a: 'etsi', b: T('aunque') }], answer: [0, 1, 2, 3], explanation: T('Las tres primeras hablan de tiempo, y {etsi} de algo que no impide lo demás.') },
  ],
};
