import { C, T, V } from '../shared.mts';

export default {
  id: 13,
  title: T('Pronomes relativos'),
  subtitle: T('che, cui, il quale, chi'),
  section: T('Os pronomes e a passiva'),
  bibleRef: ['JHN.1.9', 'JHN.1.6', 'MAT.7.8'],
  body: C(`O relativo une duas frases por uma palavra em comum.

## che

É o mais usado e não muda: {la luce che splende} «a luz que brilha». Pode ser sujeito, como aí, ou objeto: em {l’uomo che vedo} «o homem que eu vejo», quem vê sou eu, e {che} é o que é visto.

## cui

Depois de preposição, {che} dá lugar a {cui}: {la casa in cui abito} «a casa em que moro», {l’amico con cui parlo} «o amigo com quem falo». Com artigo e sem preposição é «cujo»: {un uomo il cui nome era Giovanni}. O artigo combina com a coisa possuída.

## il quale

{il quale}, {la quale}, {i quali}, {le quali} é mais formal e mostra gênero e número. É comum na Bíblia.

## chi e quello che

{chi} é «quem, aquele que», com verbo no singular: {chi cerca trova} «quem procura acha». Para coisas, {quello che} ou {ciò che}: «o que». {dove} é «onde».`),
  vocab: [
    V('che', 'che', 'que'),
    V('cui', 'cui', 'que, quem (com preposição)'),
    V('quale', 'quale', 'qual'),
    V('chi', 'chi', 'quem'),
    V('ciò', 'ciò', 'isso, aquilo'),
    V('dove', 'dove', 'onde'),
    V('illuminare', 'illuminare', 'iluminar'),
    V('mandare', 'mandare', 'enviar'),
    V('amico', 'amico', 'amigo'),
  ],
  rules: [
    { n: '1', text: T('Sem preposição: {che}. Com preposição: {cui}.') },
    { n: '2', text: T('«Cujo»: artigo + {cui} + nome.') },
    { n: '3', text: T('{chi} = «aquele que», sempre com verbo no singular.') },
  ],
  notes: [
    { label: T('Não se omite'), text: T('O relativo é obrigatório em italiano: {l’uomo che vedo}.') },
  ],
  examples: [
    { text: 'La vera luce che illumina ogni uomo', gloss: T('A verdadeira luz que ilumina todo homem') },
    { text: 'Vi fu un uomo mandato da Dio, il cui nome era Giovanni.', gloss: T('Houve um homem enviado por Deus, cujo nome era João.') },
    { text: 'chi cerca trova', gloss: T('Quem procura acha.') },
  ],
  tables: [
    { caption: T('Escolher o relativo'), head: [T('Papel'), T('Relativo'), T('Exemplo')], rows: [[T('sujeito'), 'che', 'la luce che splende'], [T('objeto'), 'che', 'l’uomo che vedo'], [T('com preposição'), 'cui', 'la casa in cui abito'], [T('posse'), 'il cui, la cui', 'un uomo il cui nome…']] },
  ],
  exercise: { kind: 'choose', prompt: T('«O livro de que falo» é:'), options: [T('il libro di che parlo'), T('il libro di cui parlo'), T('il libro che parlo')], answer: 1, explanation: T('{parlare di} pede preposição, e depois dela vem {cui}.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete: «Dio, ___ ama il mondo, è buono».'), answer: 'che', hint: T('Sujeito, sem preposição; três letras.'), explanation: T('Deus é quem ama, e não há preposição.') },
    { kind: 'choose', prompt: T('Em {l’uomo che vedo}, {che} é:'), options: [T('sujeito de {vedo}'), T('objeto de {vedo}'), T('adjetivo de {uomo}')], answer: 1, explanation: T('O sujeito é «eu», escondido em {vedo}.') },
    { kind: 'match', prompt: T('Ligue o relativo ao sentido.'), pairs: [{ a: 'chi', b: T('aquele que') }, { a: 'ciò che', b: T('o que, aquilo que') }, { a: 'il cui', b: T('cujo') }, { a: 'in cui', b: T('em que') }], answer: [0, 1, 2, 3], explanation: T('Os dois últimos usam {cui}: um para posse, outro com preposição.') },
  ],
};
