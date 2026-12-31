import { C, T, V } from '../shared.mts';

export default {
  id: 20,
  title: T('A negação'),
  subtitle: T('não, nunca, ninguém, nada, nem'),
  section: T('O adjetivo e o advérbio'),
  bibleRef: ['LUK.15.16', 'JHN.1.18', 'MAT.6.15', 'REV.21.4'],
  body: C(`{não} vem antes do verbo: {não temo}. Se há pronome pequeno, ele fica entre os dois: {não o viu}.

## As palavras negativas

{ninguém}, {nada}, {nunca}, {nenhum}. Antes do verbo, elas bastam: {ninguém lhe dava nada}. Depois do verbo, pedem {não} antes: {não vi ninguém}, {não disse nada}. As duas negativas não se anulam; elas se reforçam.

## nem

{nem} é «e não»: {nem pranto, nem clamor, nem dor}. Também quer dizer «nem sequer»: {nem Pedro entendeu}.

## sem e senão

{sem} é a falta: {sem ele}. {senão} é «a não ser»: {ninguém vem senão por mim}. Separado, {se não} é condição: {se não vier}.

## algum depois do nome

{mal algum} quer dizer «nenhum mal». Antes do nome, {algum mal} é positivo: «um mal qualquer».

## A Almeida antiga

Às vezes o pronome vem antes de {não}: {vos não perdoará} em lugar de {não vos perdoará}. É ordem antiga, com o mesmo sentido.

## Na fala

No Brasil ouve-se {não vou não}. O segundo {não} reforça.`),
  vocab: [
    V('não', 'não', 'palavra que nega'),
    V('nenhum', 'nenhum', 'nem um só'),
    V('nem', 'nem', 'e não'),
    V('dor', 'dor', 'sofrimento'),
    V('pranto', 'pranto', 'choro'),
    V('clamor', 'clamor', 'grito de sofrimento'),
    V('morte', 'morte', 'fim da vida'),
    V('ofensas', 'ofensa', 'faltas contra alguém'),
    V('visto', 'ver', 'enxergado'),
    V('entender', 'entender', 'compreender'),
  ],
  rules: [
    { n: '1', text: T('{não} + pronome + verbo.') },
    { n: '2', text: T('Negativa depois do verbo pede {não} antes.') },
    { n: '3', text: T('{nem} liga negativas: {nem} … {nem} …') },
  ],
  notes: [
    { label: T('Alguém em João 1.18'), text: T('{Deus nunca foi visto por alguém} usa {alguém} depois da negação, como no português antigo. Hoje se diz {por ninguém}.') },
  ],
  examples: [
    { text: 'ninguém lhe dava nada', gloss: T('Nenhuma pessoa dava coisa alguma a ele.') },
    { text: 'Deus nunca foi visto por alguém.', gloss: T('Ninguém jamais viu a Deus.') },
    { text: 'não haverá mais morte, nem pranto, nem clamor, nem dor', gloss: T('Acabarão a morte, o choro, o grito e o sofrimento.') },
    { text: 'também vosso Pai vos não perdoará as vossas ofensas', gloss: T('O Pai de vocês também não perdoará as suas faltas.') },
  ],
  tables: [
    { caption: T('Antes ou depois do verbo'), head: [T('Antes'), T('Depois'), T('Sentido')], rows: [['Ninguém veio.', 'Não veio ninguém.', T('nenhuma pessoa veio')], ['Nada faltou.', 'Não faltou nada.', T('tudo estava lá')], ['Nunca menti.', 'Não menti nunca.', T('em tempo nenhum')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Qual frase está certa?'), options: [T('Vi ninguém.'), T('Vi não ninguém.'), T('Não vi ninguém.')], answer: 2, explanation: T('{ninguém} está depois do verbo, e por isso {não} vem antes.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete com «nenhuma pessoa», numa palavra: «___ conhece o futuro».'), answer: 'ninguém', hint: T('É o contrário de {alguém}.'), explanation: T('Antes do verbo, {ninguém} basta para negar.') },
    { kind: 'choose', prompt: T('{não temo mal algum} quer dizer:'), options: [T('temo um certo mal'), T('não temo todos, só alguns'), T('não temo nenhum mal')], answer: 2, explanation: T('Depois do nome, {algum} é negativo.') },
    { kind: 'match', prompt: T('Ligue a palavra ao sentido.'), pairs: [{ a: 'nem', b: T('e não') }, { a: 'sem', b: T('na falta de') }, { a: 'senão', b: T('a não ser') }, { a: 'se não', b: T('no caso de não') }], answer: [0, 1, 2, 3], explanation: T('{senão}, junto, é exceção; {se não}, separado, é condição.') },
  ],
};
