import { C, T, V } from '../shared.mts';

export default {
  id: 19,
  title: T('O advérbio: o lugar na frase'),
  subtitle: T('já não existe, só Pedro, agora conheço'),
  section: T('O adjetivo e o advérbio'),
  bibleRef: ['REV.21.1', 'MRK.4.41', 'LUK.15.21', '1CO.13.12'],
  body: C(`O advérbio tem mais liberdade que outras palavras, mas o lugar muda o destaque e, às vezes, o sentido.

## Tempo no começo ou no fim

{Ontem ele chegou}, {Ele chegou ontem}. No começo, o tempo vira cenário. A Almeida separa com vírgulas: {agora, conheço em parte}.

## Modo depois do verbo

O «como» costuma vir logo depois do verbo: {falou claramente}, {guia-me mansamente}.

## sempre, nunca, já, ainda

Costumam vir antes do verbo: {nunca morrerá}, {ainda estava longe}. {já} é «desde agora» ou «antes disto»: {já chegou}.

## já não e não mais

{já não existe} «deixou de existir». A fala do Brasil prefere {não existe mais}. As duas dizem que algo acabou.

## só e até

Ficam junto da palavra que destacam. {Só Pedro viu Jesus}: ninguém mais viu. {Pedro viu só Jesus}: não viu mais ninguém. {até} é «inclusive»: {até o vento e o mar lhe obedecem}.

## muito

Vem antes do adjetivo e depois do verbo: {muito bom}, {chorou muito}.`),
  vocab: [
    V('já', 'já', 'desde agora; antes disto'),
    V('ainda', 'ainda', 'até agora'),
    V('só', 'só', 'apenas'),
    V('até', 'até', 'inclusive; não além de'),
    V('longe', 'longe', 'a grande distância'),
    V('parte', 'parte', 'porção de um todo'),
    V('digno', 'digno', 'que merece'),
    V('chegar', 'chegar', 'vir ao lugar de destino'),
    V('existir', 'existir', 'ter existência'),
    V('vento', 'vento', 'ar em movimento'),
    V('mar', 'mar', 'grande água salgada'),
  ],
  rules: [
    { n: '1', text: T('{só} e {até} ficam junto da palavra destacada.') },
    { n: '2', text: T('{já não} + verbo diz o mesmo que {não} + verbo + {mais}.') },
    { n: '3', text: T('{muito} antes do adjetivo, depois do verbo.') },
  ],
  notes: [
    { label: T('O adjetivo só'), text: T('{só} também é adjetivo, «sozinho», e então tem plural: {eles estão sós}. O advérbio «apenas» não muda: {só eles vieram}.') },
  ],
  examples: [
    { text: 'o mar já não existe', gloss: T('O mar deixou de existir.') },
    { text: 'até o vento e o mar lhe obedecem', gloss: T('O vento e o mar também cumprem suas ordens.') },
    { text: 'já não sou digno de ser chamado teu filho', gloss: T('Não mereço mais o nome de teu filho.') },
    { text: 'agora, conheço em parte', gloss: T('Por enquanto, meu conhecimento é incompleto.') },
  ],
  tables: [
    { caption: T('O lugar habitual'), head: [T('Tipo'), T('Lugar'), T('Exemplo')], rows: [[T('tempo'), T('começo ou fim'), 'Hoje ele veio.'], [T('modo'), T('depois do verbo'), 'Falou bem.'], [T('frequência'), T('antes do verbo'), 'Ele sempre ora.'], [T('destaque'), T('junto da palavra'), 'Só Deus sabe.']] },
  ],
  exercise: { kind: 'choose', prompt: T('Qual frase diz que ninguém mais orou?'), options: [T('Maria só orou.'), T('Só Maria orou.'), T('Maria orou só ontem.')], answer: 1, explanation: T('{só} antes de {Maria} limita a pessoa. Antes de {orou}, limita a ação.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete com o sentido de «inclusive»: «___ os reis vieram».'), answer: 'até', hint: T('Tem três letras e acento.'), explanation: T('{até} junto de {os reis} mostra que nem eles faltaram.') },
    { kind: 'choose', prompt: T('{Ele já não mora aqui} quer dizer:'), options: [T('nunca morou'), T('morava e deixou de morar'), T('vai morar em breve')], answer: 1, explanation: T('{já não} marca que algo terminou.') },
    { kind: 'match', prompt: T('Ligue a frase ao seu sentido.'), pairs: [{ a: 'já não chora', b: 'não chora mais' }, { a: 'ainda não chora', b: 'não chora por enquanto' }, { a: 'nunca chora', b: 'não chora em tempo nenhum' }, { a: 'só chora', b: 'não faz outra coisa' }], answer: [0, 1, 2, 3], explanation: T('O advérbio antes do verbo muda o sentido inteiro.') },
  ],
};
