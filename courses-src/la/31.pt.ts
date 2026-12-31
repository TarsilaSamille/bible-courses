import { C, T, V } from '../shared.mts';

export default {
  id: 31,
  title: T('Leitura: Romanos 8'),
  subtitle: T('si Deus pro nobis, quis contra nos?'),
  section: T('Leituras da Vulgata'),
  bibleRef: ['ROM.8.1-2', 'ROM.8.28', 'ROM.8.31', 'ROM.8.35', 'ROM.8.37-39'],
  body: C(`Este capítulo reúne quase tudo o que você estudou. Lemos alguns versículos.

## Versículos 1 e 2

{Nihil … damnationis est iis}: {nihil} com genitivo é «nada de». {iis} é dativo, «para os». {Lex} «lei» é feminino e sujeito de {liberavit}. {a lege} é o mesmo nome no ablativo, e {peccati et mortis} são genitivos.

## Versículo 28

{diligentibus Deum} é particípio presente no dativo plural, com objeto próprio: «aos que amam a Deus». {cooperantur} é depoente: todas as coisas «cooperam».

## Versículo 31

{Quid ergo dicemus}: {dicemus} é futuro. Na condição que segue não há verbo; subentende-se {est}.

## Versículo 35

{Quis ergo nos separabit}: futuro em {-bit}. {a caritate} é ablativo de separação.

## Versículos 37 a 39

{superamus} «vencemos» é presente, e {dilexit} «amou» é perfeito. Em {Certus sum enim quia}, {quia} é «que». Depois de tantos {neque}, o verbo {poterit} «poderá» fica no singular, e completa-se com {separare}.`),
  vocab: [
    V('lex', 'lex', 'lei (f., gen. legis)'),
    V('mors', 'mors', 'morte (f., gen. mortis)'),
    V('damnatio', 'damnatio', 'condenação (f., gen. damnationis)'),
    V('cooperor', 'cooperor', 'cooperar'),
    V('separo', 'separo', 'separar (inf. separare)'),
    V('tribulatio', 'tribulatio', 'tribulação (f., gen. tribulationis)'),
    V('supero', 'supero', 'vencer (inf. superare)'),
    V('certus', 'certus', 'certo, seguro'),
    V('propter', 'propter', 'por causa de (+ acusativo)'),
    V('creatura', 'creatura', 'criatura, criação (f.)'),
  ],
  rules: [
    { n: '1', text: T('{nihil} + genitivo: «nada de».') },
    { n: '2', text: T('O particípio pode ter objeto próprio: {diligentibus Deum}.') },
    { n: '3', text: T('Separar, livrar + {a}, {ab} + ablativo.') },
  ],
  notes: [
    { label: T('An em lista de perguntas'), text: T('No versículo 35, cada {an} abre uma nova possibilidade: {tribulatio? an angustia? an fames?} «a tribulação? ou a angústia? ou a fome?».') },
  ],
  examples: [
    { text: 'Lex enim spiritus vitæ in Christo Jesu liberavit me a lege peccati et mortis.', gloss: T('Pois a lei do espírito da vida em Cristo Jesus me livrou da lei do pecado e da morte.') },
    { text: 'diligentibus Deum omnia cooperantur in bonum', gloss: T('Para os que amam a Deus, todas as coisas cooperam para o bem.') },
    { text: 'Quis ergo nos separabit a caritate Christi?', gloss: T('Quem, pois, nos separará do amor de Cristo?') },
    { text: 'Sed in his omnibus superamus propter eum qui dilexit nos.', gloss: T('Mas em todas estas coisas vencemos por causa daquele que nos amou.') },
  ],
  tables: [
    { caption: T('Verbos de Romanos 8'), head: [T('Verbo'), T('Análise'), T('Sentido')], rows: [['liberavit', T('perfeito'), T('livrou')], ['cooperantur', T('presente, depoente'), T('cooperam')], ['dicemus', T('futuro'), T('diremos')], ['separabit', T('futuro'), T('separará')], ['superamus', T('presente'), T('vencemos')], ['dilexit', T('perfeito'), T('amou')], ['poterit', T('futuro'), T('poderá')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Em {diligentibus Deum}, por que {Deum} está no acusativo?'), options: [T('é o sujeito da frase'), T('é o objeto do particípio'), T('concorda com {diligentibus}')], answer: 1, explanation: T('O particípio continua a ser verbo e pode ter objeto direto. {diligentibus} é dativo plural.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete: «liberavit me a ___ peccati» («livrou-me da lei do pecado»; use {lex}).'), answer: 'lege', hint: T('Terceira declinação, singular, no caso que {a} pede.'), explanation: T('{a} pede ablativo; a base de {lex, legis} é {leg-}.') },
    { kind: 'choose', prompt: T('{separabit} é:'), options: [T('separava'), T('separará'), T('separou')], answer: 1, explanation: T('{-bit} é futuro da primeira conjugação. O imperfeito é {separabat} e o perfeito {separavit}.') },
    { kind: 'match', prompt: T('Ligue o texto ao sentido.'), pairs: [{ a: 'pro nobis', b: T('por nós') }, { a: 'contra nos', b: T('contra nós') }, { a: 'propter eum', b: T('por causa dele') }, { a: 'a caritate', b: T('do amor') }], answer: [0, 1, 2, 3], explanation: T('{pro} e {a} pedem ablativo; {contra} e {propter} pedem acusativo.') },
  ],
};
