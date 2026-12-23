import { C, T, V } from '../shared.mts';

export default {
  id: 3,
  title: T('O artigo definido'),
  subtitle: T('el pan, la luz, los cielos, las aguas'),
  section: T('O artigo'),
  bibleRef: ['JHN.14.6', 'PHP.4.8', 'JHN.4.10'],
  body: C(`O artigo definido apresenta algo já conhecido. Ele concorda com o nome em gênero (masculino ou feminino) e em número (singular ou plural).

## As quatro formas

{el pan} «o pão», {la luz} «a luz», {los cielos} «os céus», {las aguas} «as águas».

## Só duas contrações

{a} + {el} dá {al}, e {de} + {el} dá {del}: {al cielo} «ao céu», {del cielo} «do céu». As outras ficam separadas: {de la casa}, {en el cielo}. O espanhol não tem formas como «no», «na» e «pelo».

## Feminino com el

Antes de um nome feminino singular que começa com {a} forte, usa-se {el}: {el agua}, {el alma}. O nome continua feminino: {el agua viva} «a água viva», {las aguas}.

## O neutro lo

{lo} vai com adjetivo e forma uma ideia: {lo bueno} «o que é bom», {lo justo} «o que é justo». Não acompanha nome: «o livro» é {el libro}.`),
  vocab: [
    V('pan', 'pan', 'pão'),
    V('luz', 'luz', 'luz'),
    V('agua', 'agua', 'água'),
    V('alma', 'alma', 'alma'),
    V('casa', 'casa', 'casa'),
    V('libro', 'libro', 'livro'),
    V('templo', 'templo', 'templo'),
    V('bueno', 'bueno', 'bom'),
    V('justo', 'justo', 'justo'),
    V('vivo', 'vivo', 'vivo'),
  ],
  rules: [
    { n: '1', text: T('{el}, {la}, {los}, {las} concordam com o nome.') },
    { n: '2', text: T('Só {a} + {el} e {de} + {el} se juntam: {al}, {del}.') },
    { n: '3', text: T('{lo} + adjetivo = uma ideia; não vai com nome.') },
  ],
  notes: [
    { label: T('Quando el não aparece'), text: T('A troca só vale para {a} forte. {la amistad} «a amizade» começa com {a} fraco e mantém {la}.') },
  ],
  examples: [
    { text: 'nadie viene al Padre, sino por mí', gloss: T('Ninguém vem ao Pai senão por mim.') },
    { text: 'todo lo honesto, todo lo justo, todo lo puro', gloss: T('Tudo o que é honesto, tudo o que é justo, tudo o que é puro') },
    { text: 'El agua del río es clara.', gloss: T('A água do rio é clara.') },
  ],
  tables: [
    { caption: T('O artigo definido'), head: [T('Gênero'), 'Singular', 'Plural'], rows: [[T('masculino'), 'el pan', 'los panes'], [T('feminino'), 'la luz', 'las luces'], [T('feminino com a forte'), 'el agua', 'las aguas'], [T('neutro'), 'lo bueno', T('não há')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Qual artigo vai antes de {agua}?'), options: [T('el'), T('la'), T('lo')], answer: 0, explanation: T('{agua} é feminino, mas começa com {a} forte. No plural volta {las aguas}.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete: «Voy ___ templo» («Vou ao templo»).'), answer: 'al', hint: T('Uma palavra só, com a preposição e o artigo.'), explanation: T('{templo} é masculino singular, e {a} + {el} se escreve {al}.') },
    { kind: 'choose', prompt: T('Qual frase está certa?'), options: [T('Vengo del templo'), T('Vengo de el templo'), T('Vengo del casa')], answer: 0, explanation: T('{de} + {el} se juntam em {del}. {casa} é feminino e pede {de la}.') },
    { kind: 'match', prompt: T('Ligue o artigo ao nome.'), pairs: [{ a: 'el', b: 'pan' }, { a: 'la', b: 'luz' }, { a: 'los', b: 'cielos' }, { a: 'las', b: 'aguas' }], answer: [0, 1, 2, 3], explanation: T('O artigo mostra o gênero e o número do nome.') },
  ],
};
