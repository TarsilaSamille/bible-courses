import { C, T, V } from '../shared.mts';

export default {
  id: 18,
  title: T('Os pronomes'),
  subtitle: T('I, me, my, mine, myself'),
  section: T('Os pronomes'),
  bibleRef: ['JHN.13.34', 'MAT.22.39', 'JHN.10.27'],
  body: C(`O pronome muda de forma conforme o seu papel na frase.

## Sujeito e objeto

{I}, {he}, {she}, {we}, {they} fazem a ação. {me}, {him}, {her}, {us}, {them} recebem a ação ou vêm depois de preposição: {he loves them} «ele os ama», {with me} «comigo». {you} e {it} servem para os dois papéis.

## O possessivo olha para o dono

{his} é «dele», {her} é «dela», {its} é de coisa ou animal. A palavra que vem depois não conta: {her son} «o filho dela», {his mother} «a mãe dele». Os possessivos não têm plural: {my book}, {my books}.

Sozinho, sem nome depois, usa-se {mine}, {yours}, {his}, {hers}, {ours}, {theirs}: {this is mine} «isto é meu».

## Reflexivos

{myself}, {yourself}, {himself}, {herself}, {itself} no singular; {ourselves}, {yourselves}, {themselves} no plural. Dizem que a ação volta ao sujeito: {he denied himself} «ele negou a si mesmo». Entre várias pessoas, usa-se {one another} ou {each other}: {love one another} «amai-vos uns aos outros».

## Demonstrativos

Perto: {this} «este», {these} «estes». Longe: {that} «aquele», {those} «aqueles».`),
  vocab: [
    V('me', 'I', 'me, mim'),
    V('him', 'he', 'o, lhe, ele'),
    V('them', 'they', 'os, lhes, eles'),
    V('his', 'his', 'dele, seu'),
    V('her', 'her', 'dela, sua; a, ela'),
    V('mine', 'mine', 'meu, minha (sozinho)'),
    V('himself', 'himself', 'a si mesmo'),
    V('these', 'this', 'estes, estas'),
    V('those', 'that', 'aqueles, aquelas'),
    V('neighbour', 'neighbour', 'próximo, vizinho'),
    V('deny', 'deny', 'negar'),
  ],
  rules: [
    { n: '1', text: T('Antes do verbo, {I, he, she, we, they}; depois dele, {me, him, her, us, them}.') },
    { n: '2', text: T('{his} e {her} concordam com o dono, não com a coisa.') },
    { n: '3', text: T('Reflexivos: {-self} no singular, {-selves} no plural.') },
  ],
  notes: [
    { label: T('its e it\'s'), text: T('{its} é possessivo: {the tree and its fruit} «a árvore e o seu fruto». {it\'s} é {it is} ou {it has}: {it\'s good}.') },
  ],
  examples: [
    { text: 'That ye love one another; as I have loved you', gloss: T('Que vos ameis uns aos outros, como eu vos amei.') },
    { text: 'Thou shalt love thy neighbour as thyself', gloss: T('Amarás o teu próximo como a ti mesmo.') },
    { text: 'and I know them, and they follow me', gloss: T('E eu as conheço, e elas me seguem.') },
    { text: 'This book is mine; those books are hers.', gloss: T('Este livro é meu; aqueles livros são dela.') },
  ],
  tables: [
    { caption: T('As cinco formas'), head: [T('Sujeito'), T('Objeto'), T('Antes do nome'), T('Sozinho'), T('Reflexivo')], rows: [['I', 'me', 'my', 'mine', 'myself'], ['you', 'you', 'your', 'yours', 'yourself, yourselves'], ['he', 'him', 'his', 'his', 'himself'], ['she', 'her', 'her', 'hers', 'herself'], ['it', 'it', 'its', T('(raro)'), 'itself'], ['we', 'us', 'our', 'ours', 'ourselves'], ['they', 'them', 'their', 'theirs', 'themselves']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Maria e o filho dela»:'), options: [T('Mary and her son'), T('Mary and his son'), T('Mary and hers son')], answer: 0, explanation: T('A dona é {Mary}, por isso {her}. {hers} vai sozinho, sem nome depois.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete com a forma de {they}: «He taught ___» («Ele os ensinou»).'), answer: 'them', hint: T('Vem depois do verbo e recebe a ação.'), explanation: T('Como objeto do verbo, {they} muda de forma: {them}.') },
    { kind: 'choose', prompt: T('Qual frase diz que o livro pertence a mim?'), options: [T('The book is mine.'), T('The book is my.'), T('The book is me.')], answer: 0, explanation: T('Sem nome depois, o possessivo é {mine}; {my} pede um nome.') },
    { kind: 'match', prompt: T('Ligue o sujeito ao reflexivo.'), pairs: [{ a: 'he', b: 'himself' }, { a: 'she', b: 'herself' }, { a: 'we', b: 'ourselves' }, { a: 'they', b: 'themselves' }], answer: [0, 1, 2, 3], explanation: T('No plural, {-self} vira {-selves}.') },
  ],
};
