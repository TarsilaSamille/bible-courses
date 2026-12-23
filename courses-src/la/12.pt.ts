import { C, T, V } from '../shared.mts';

export default {
  id: 12,
  title: T('Leitura: o Pai-Nosso'),
  subtitle: T('Pater noster, qui es in cælis'),
  section: T('Leituras da Vulgata'),
  bibleRef: ['MAT.6.9-13'],
  body: C(`A oração de Mateus 6:9-13 é quase toda feita de pedidos. Os verbos dos pedidos estão no subjuntivo ou no imperativo, a forma de dar ordem ou pedir.

## O chamado

{Pater noster, qui es in cælis}: {qui} é «que», e {es} é «és», porque se fala com o Pai. {in cælis} é ablativo plural.

## Três desejos

{sanctificetur} «seja santificado» é subjuntivo presente passivo: note o final {-tur}. O sujeito é {nomen tuum}. {adveniat} «venha» e {fiat} «seja feita» também são subjuntivos. {sicut in cælo et in terra} é «como no céu, também na terra».

## Os pedidos

{da nobis} «dá-nos» e {dimitte nobis} «perdoa-nos» são imperativos: pede-se diretamente. {nobis} é dativo. {debita nostra} «as nossas dívidas» é neutro plural, objeto direto. {debitoribus nostris} é dativo plural, «aos nossos devedores».

## O fim

{ne nos inducas} «não nos conduzas» usa {ne} com subjuntivo para pedir que algo não aconteça. {in tentationem} é acusativo, porque há movimento. {libera nos a malo}: {a} pede ablativo.`),
  vocab: [
    V('noster', 'noster', 'nosso'),
    V('sanctifico', 'sanctifico', 'santificar'),
    V('advenio', 'advenio', 'chegar, vir'),
    V('voluntas', 'voluntas', 'vontade (f., gen. voluntatis)'),
    V('sicut', 'sicut', 'assim como'),
    V('panis', 'panis', 'pão (m., gen. panis)'),
    V('hodie', 'hodie', 'hoje'),
    V('dimitto', 'dimitto', 'perdoar, deixar ir'),
    V('debitum', 'debitum', 'dívida (n.)'),
    V('debitor', 'debitor', 'devedor (m., gen. debitoris)'),
    V('induco', 'induco', 'conduzir para dentro'),
    V('libero', 'libero', 'livrar'),
  ],
  rules: [
    { n: '1', text: T('Desejo na terceira pessoa: subjuntivo, {adveniat}, {fiat}.') },
    { n: '2', text: T('Pedido direto a «tu»: imperativo, {da}, {dimitte}, {libera}.') },
    { n: '3', text: T('Pedido negativo: {ne} + subjuntivo, {ne inducas}.') },
  ],
  notes: [
    { label: T('O pão em Mateus e em Lucas'), text: T('Em Mateus 6:11 a Vulgata diz {panem nostrum supersubstantialem}, «sobressubstancial». Em Lucas 11:3 diz {quotidianum} «de cada dia», e é essa palavra que se reza em latim.') },
  ],
  examples: [
    { text: 'Pater noster, qui es in cælis, sanctificetur nomen tuum.', gloss: T('Pai nosso, que estás nos céus, santificado seja o teu nome.') },
    { text: 'Adveniat regnum tuum; fiat voluntas tua, sicut in cælo et in terra.', gloss: T('Venha o teu reino; seja feita a tua vontade, assim na terra como no céu.') },
    { text: 'et dimitte nobis debita nostra, sicut et nos dimittimus debitoribus nostris', gloss: T('E perdoa-nos as nossas dívidas, assim como nós perdoamos aos nossos devedores.') },
    { text: 'Et ne nos inducas in tentationem, sed libera nos a malo.', gloss: T('E não nos conduzas à tentação, mas livra-nos do mal.') },
  ],
  tables: [
    { caption: T('Os verbos da oração'), head: [T('Verbo'), T('Forma'), T('Sentido')], rows: [['sanctificetur', T('subjuntivo passivo'), T('seja santificado')], ['adveniat', T('subjuntivo'), T('venha')], ['fiat', T('subjuntivo'), T('seja feita')], ['da', T('imperativo'), T('dá')], ['dimitte', T('imperativo'), T('perdoa')], ['ne inducas', T('ne + subjuntivo'), T('não conduzas')], ['libera', T('imperativo'), T('livra')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Quem é o sujeito de {sanctificetur}?'), options: [T('nomen tuum'), T('Pater noster'), T('cælis')], answer: 0, explanation: T('{nomen tuum} é nominativo neutro. O pedido é que o nome seja santificado.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete: «Adveniat ___ tuum» («venha o teu reino»).'), answer: 'regnum', hint: T('Nominativo neutro da segunda declinação.'), explanation: T('É o sujeito de {adveniat}. O adjetivo {tuum} já mostra que o nome é neutro.') },
    { kind: 'choose', prompt: T('Por que se diz {in tentationem} e não {in tentatione}?'), options: [T('há movimento para dentro'), T('é o sujeito da frase'), T('a palavra está no plural')], answer: 0, explanation: T('{in} com acusativo mostra para onde se é conduzido. Com ablativo mostraria onde se está.') },
    { kind: 'match', prompt: T('Ligue o latim ao sentido.'), pairs: [{ a: 'adveniat', b: T('venha') }, { a: 'fiat', b: T('seja feita') }, { a: 'libera', b: T('livra') }, { a: 'dimitte', b: T('perdoa') }], answer: [0, 1, 2, 3], explanation: T('Os dois primeiros são subjuntivos, com desejo na terceira pessoa. Os outros são imperativos.') },
  ],
};
