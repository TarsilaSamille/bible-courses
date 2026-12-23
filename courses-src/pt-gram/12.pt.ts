import { C, T, V } from '../shared.mts';

export default {
  id: 12,
  title: T('A crase'),
  subtitle: T('à luz, às três horas, a Deus'),
  section: T('A regência, a crase e os pronomes'),
  bibleRef: ['GEN.1.5', 'PSA.23.2', 'MAT.6.13'],
  body: C(`Crase é a fusão de dois sons {a} num só. Na escrita ela aparece com o acento grave: {à}.

## De onde vem

Quase sempre, da preposição {a} com o artigo {a}: {obedecer a} + {a lei} dá {obedecer à lei}. Também da preposição com {aquele}, {aquela}, {aquilo}: {àquele homem}.

## O teste

Troque o nome feminino por um masculino. Se aparecer {ao}, use {à}: {fui ao templo}, {fui à cidade}. Se aparecer só {o}, não há crase: {vi o templo}, {vi a cidade}.

## Casos comuns com acento

Nas horas, {às três horas}, e em locuções femininas: {à noite}, {às vezes}, {à direita}.

## Sem acento

Não há artigo feminino, e por isso não há crase, antes de verbo, {começou a orar}; de nome masculino, {a Pedro}; de pronome pessoal, {a mim}; nem quando {a} está no singular e o nome no plural: {a águas tranquilas}.`),
  vocab: [
    V('crase', 'crase', 'fusão de dois sons «a»'),
    V('acento', 'acento', 'sinal gráfico sobre a vogal'),
    V('lei', 'lei', 'norma que obriga'),
    V('cidade', 'cidade', 'povoação grande'),
    V('noite', 'noite', 'tempo entre o pôr e o nascer do sol'),
    V('hora', 'hora', 'cada uma das 24 partes do dia'),
    V('águas', 'água', 'rios, fontes'),
    V('chamou', 'chamar', 'deu nome a'),
  ],
  rules: [
    { n: '1', text: T('{a} preposição + {a} artigo dá {à}.') },
    { n: '2', text: T('Se o masculino pede {ao}, o feminino pede {à}.') },
    { n: '3', text: T('Antes de verbo, nome masculino e pronome pessoal, {a} fica sem acento.') },
  ],
  notes: [
    { label: T('Quando é opcional'), text: T('Antes de possessivo feminino no singular, o artigo é livre, e a crase também: {a minha alma} ou {à minha alma}, com o sentido de «para». O mesmo ocorre depois de {até}: {até a porta} ou {até à porta}.') },
  ],
  examples: [
    { text: 'E Deus chamou à luz Dia', gloss: T('No masculino seria «chamou ao céu»: por isso «à luz».') },
    { text: 'guia-me mansamente a águas tranquilas', gloss: T('«A» no singular antes de nome no plural: só preposição, sem acento.') },
    { text: 'não nos induzas à tentação', gloss: T('«Induzir a» mais «a tentação».') },
  ],
  tables: [
    { caption: T('Com ou sem acento'), head: [T('Exemplo'), T('Acento'), T('Razão')], rows: [['fui à cidade', T('sim'), 'fui ao templo'], ['às três horas', T('sim'), T('hora')], ['à noite', T('sim'), T('locução feminina')], ['começou a orar', T('não'), T('verbo')], ['disse a Pedro', T('não'), T('nome masculino')], ['falou a mim', T('não'), T('pronome pessoal')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Em qual frase {a} está certo sem acento?'), options: [T('Ele começou a orar.'), T('Ele obedece a lei.'), T('Ele chegou as três horas.')], answer: 0, explanation: T('Antes de verbo não há artigo. As outras pedem {obedece à lei} e {às três horas}.') },
  exercises: [
    { kind: 'fill', prompt: T('Junte a preposição {a} com {aquela}: «Respondeu ___ mulher.»'), answer: 'àquela', hint: T('Os dois sons iguais viram um só, com acento grave.'), explanation: T('{responder a} pede a preposição, que se funde com o começo do demonstrativo.') },
    { kind: 'choose', prompt: T('{fui ao templo} mostra que se escreve:'), options: [T('fui à cidade'), T('fui a cidade'), T('fui há cidade')], answer: 0, explanation: T('Se o masculino pede {ao}, o feminino pede {à}. {há} é forma do verbo {haver}.') },
    { kind: 'match', prompt: T('Ligue o exemplo à explicação.'), pairs: [{ a: 'às três horas', b: T('crase: indicação de hora') }, { a: 'à noite', b: T('crase: locução feminina') }, { a: 'a orar', b: T('sem crase: verbo') }, { a: 'a Paulo', b: T('sem crase: nome masculino') }], answer: [0, 1, 2, 3], explanation: T('Onde não pode haver artigo feminino, não há crase.') },
  ],
};
