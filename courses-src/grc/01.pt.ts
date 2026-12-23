import { C, T, V } from '../shared.mts';

export default {
  id: 1,
  title: T('O alfabeto e os sinais'),
  subtitle: T('α β γ δ ε … ω'),
  section: T('O nome e o artigo'),
  bibleRef: ['JHN.1.1', 'MAT.1.1', 'REV.22.13'],
  body: C(`O grego do Novo Testamento tem 24 letras. Várias você já conhece: {α}, {ε}, {ι}, {κ}, {ο}, {τ}.

## Letras que enganam

O {ρ} é r, não p. O {ν} é n, não v. O {η} é um «e» longo, e o {ω} é um «o» longo. O s tem duas formas: {σ} no começo e no meio, {ς} no fim da palavra. As duas aparecem em {σοφός} (sophos) «sábio».

## Os sons

Há mais de um modo de pronunciar. Aqui se segue o escolar: {θ} soa como o «th» inglês de «think», {φ} como f, {χ} como o «j» espanhol, e {γ} como em «gato». Antes de outro {γ}, de {κ} ou de {χ}, o {γ} soa como n: {ἄγγελος} (angelos) «anjo, mensageiro».

## Os espíritos

Palavra que começa por vogal leva um sinal. O espírito brando não tem som: {ἀρχή} (archē) «princípio». O áspero vale um h aspirado: {ἁμαρτία} (hamartia) «pecado». No ditongo, o sinal fica na segunda vogal: {εὐαγγέλιον} (euangelion) «evangelho».

## Acentos e pontuação

O agudo {ά}, o grave {ὰ} e o circunflexo {ᾶ} mostram a sílaba forte. O ponto e vírgula grego é o nosso ponto de interrogação, e o ponto no alto equivale a dois-pontos ou ponto e vírgula.`),
  vocab: [
    V('λόγος', 'λόγος', 'palavra'),
    V('θεός', 'θεός', 'Deus'),
    V('ἀρχή', 'ἀρχή', 'princípio'),
    V('ἄγγελος', 'ἄγγελος', 'anjo, mensageiro'),
    V('ἁμαρτία', 'ἁμαρτία', 'pecado'),
    V('εὐαγγέλιον', 'εὐαγγέλιον', 'evangelho, boa notícia'),
    V('σοφός', 'σοφός', 'sábio'),
    V('βίβλος', 'βίβλος', 'livro'),
    V('καί', 'καί', 'e'),
  ],
  rules: [
    { n: '1', text: T('{ς} fica no fim da palavra; nas outras posições usa-se {σ}.') },
    { n: '2', text: T('Espírito áspero {ἁ}: h aspirado. Espírito brando {ἀ}: sem som.') },
    { n: '3', text: T('{γγ} se lê «ng», como em {ἄγγελος}.') },
  ],
  notes: [
    { label: T('O iota debaixo da letra'), text: T('Em {ᾳ}, {ῃ} e {ῳ} há um iota pequeno embaixo da vogal. Não se pronuncia nessa leitura escolar, e por isso a romanização não o mostra: {ἀρχῇ} (archē). Mas ele distingue formas e deve ser lido com os olhos.') },
  ],
  examples: [
    { text: 'Ἐν ἀρχῇ ἦν ὁ λόγος', translit: 'en archē ēn ho logos', gloss: T('No princípio era a Palavra.') },
    { text: 'Βίβλος γενέσεως Ἰησοῦ Χριστοῦ', translit: 'biblos geneseōs Iēsou Christou', gloss: T('Livro da origem de Jesus Cristo') },
    { text: 'ἡ ἀρχὴ καὶ τὸ τέλος', translit: 'hē archē kai to telos', gloss: T('o princípio e o fim') },
  ],
  tables: [
    { caption: T('As 24 letras'), head: [T('Letra'), T('Nome'), T('Romanização')], rows: [['Α α', T('alfa'), 'a'], ['Β β', 'beta', 'b'], ['Γ γ', T('gama'), 'g'], ['Δ δ', 'delta', 'd'], ['Ε ε', T('épsilon'), 'e'], ['Ζ ζ', 'zeta', 'z'], ['Η η', 'eta', 'ē'], ['Θ θ', T('teta'), 'th'], ['Ι ι', 'iota', 'i'], ['Κ κ', T('capa'), 'k'], ['Λ λ', 'lambda', 'l'], ['Μ μ', T('mi'), 'm'], ['Ν ν', T('ni'), 'n'], ['Ξ ξ', T('csi'), 'x'], ['Ο ο', T('ômicron'), 'o'], ['Π π', 'pi', 'p'], ['Ρ ρ', T('rô'), 'r, rh'], ['Σ σ ς', 'sigma', 's'], ['Τ τ', 'tau', 't'], ['Υ υ', T('ípsilon'), 'y, u'], ['Φ φ', T('fi'), 'ph'], ['Χ χ', T('qui'), 'ch'], ['Ψ ψ', 'psi', 'ps'], ['Ω ω', T('ômega'), 'ō']] },
    { caption: T('Os ditongos comuns'), head: [T('Ditongo'), T('Romanização'), T('Som aproximado')], rows: [['αι', 'ai', T('ai de «pai»')], ['ει', 'ei', T('ei de «lei»')], ['οι', 'oi', T('oi de «foi»')], ['αυ', 'au', T('au de «mau»')], ['ευ', 'eu', T('eu de «meu»')], ['ου', 'ou', T('u de «luz»')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Qual destas palavras começa com som de h?'), options: [T('ἀρχή'), T('ἁμαρτία'), T('ἄγγελος')], answer: 1, explanation: T('{ἁμαρτία} tem o espírito áspero sobre o alfa; as outras duas têm o brando, que não soa.') },
  exercises: [
    { kind: 'fill', prompt: T('Escreva em letras latinas a palavra {λόγος}: ___'), answer: 'logos', hint: T('Cinco letras, uma para cada letra grega.'), explanation: T('{λ} l, {ό} o, {γ} g, {ο} o, {ς} s: {λόγος} «palavra».') },
    { kind: 'choose', prompt: T('O que indica o sinal {;} no fim de uma frase grega?'), options: [T('uma ordem'), T('uma pergunta'), T('uma lista que continua')], answer: 1, explanation: T('O ponto e vírgula grego corresponde ao nosso ponto de interrogação.') },
    { kind: 'match', prompt: T('Ligue a letra à romanização.'), pairs: [{ a: 'θ', b: 'th' }, { a: 'φ', b: 'ph' }, { a: 'χ', b: 'ch' }, { a: 'ψ', b: 'ps' }], answer: [0, 1, 2, 3], explanation: T('Cada uma é uma só letra em grego, mas pede duas em letras latinas.') },
  ],
};
