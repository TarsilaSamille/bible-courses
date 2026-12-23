import { C, T, V } from '../shared.mts';

export default {
  id: 31,
  title: T('y, en e a ordem dos pronomes'),
  subtitle: T('j’y suis allé, il m’en donne'),
  section: T('Os pronomes'),
  bibleRef: ['JHN.14.4', '1JN.4.16', 'LUK.15.16', 'JHN.10.29'],
  body: C(`O francês tem duas palavrinhas que o português não tem: {y} e {en}. Elas ficam antes do verbo, como os outros pronomes.

## y

Substitui um lugar ou {à} + coisa. {je vais à Jérusalem}, {j’y vais} «vou lá». {je pense à ce livre}, {j’y pense} «penso nele». Para pessoas, em geral, usa-se {lui} ou {leur}: {je lui parle}. Mas {penser à} pede a forma forte: {je pense à lui}, {je pense à elle}.

## en

Substitui {de} + coisa: {je parle de ce livre}, {j’en parle} «falo dele». Também uma quantidade: {j’ai du pain}, {j’en ai} «tenho». Com número, o {en} fica: {j’en ai deux} «tenho dois».

## Vários pronomes juntos

A ordem antes do verbo é fixa:

primeiro {me}, {te}, {se}, {nous}, {vous}; depois {le}, {la}, {les}; depois {lui}, {leur}; depois {y}; por fim {en}.

{il me le donne} «ele mo dá, ele me dá isso», {je le lui donne}, {il m’en donne}.

## Na ordem afirmativa

O objeto direto vem primeiro, e tudo depois do verbo: {donne-le-moi!} «dá-mo!», {donne-m’en!} «dá-me disso!».`),
  vocab: [
    V('y', 'y', 'ali, lá; nisso'),
    V('en', 'en', 'disso, dele'),
    V('deux', 'deux', 'dois'),
    V('ravir', 'ravir', 'arrebatar'),
    V('pourceau', 'pourceau', 'porco'),
    V('quitter', 'quitter', 'deixar, sair de'),
    V('lieu', 'lieu', 'lugar'),
    V('chercher', 'chercher', 'buscar'),
    V('donner', 'donner', 'dar'),
    V('trois', 'trois', 'três'),
  ],
  rules: [
    { n: '1', text: T('{y}: lugar ou {à} + coisa. {en}: {de} + coisa ou quantidade.') },
    { n: '2', text: T('{me}, {te}, {se}, {nous}, {vous} + {le}, {la}, {les} + {lui}, {leur} + {y} + {en} + verbo.') },
    { n: '3', text: T('Ordem afirmativa: verbo-{le}-{moi}.') },
  ],
  notes: [
    { label: T('Dois en'), text: T('{en} também é preposição: {en France}, {en deux jours}. Se vem antes de um nome, é preposição; se vem antes de um verbo conjugado, é pronome.') },
  ],
  examples: [
    { text: 'vous en savez le chemin', gloss: T('Sabeis o caminho para lá.') },
    { text: 'nous y avons cru', gloss: T('Nele cremos.') },
    { text: 'personne ne lui en donnait', gloss: T('Ninguém lhe dava delas.') },
    { text: 'Mon Père, qui me les a données', gloss: T('Meu Pai, que mas deu.') },
  ],
  tables: [
    { caption: T('Ordem antes do verbo'), head: ['1', '2', '3', '4', '5'], rows: [['me, te, se', 'le', 'lui', 'y', 'en'], ['nous, vous', 'la, les', 'leur', 'y', 'en']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Vou lá» é:'), options: [T('J’en vais'), T('J’y vais'), T('Je le vais')], answer: 1, explanation: T('Lugar para onde se vai é {y}. {en} seria de onde se vem.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete: «Des frères? J’___ ai deux.» («Irmãos? Tenho dois.»)'), answer: 'en', hint: T('Substitui o nome depois de uma quantidade.'), explanation: T('Com número, o nome retirado deixa {en} antes do verbo.') },
    { kind: 'choose', prompt: T('«Ele me dá o livro», com dois pronomes, é:'), options: [T('Il le me donne'), T('Il me le donne'), T('Il donne me le')], answer: 1, explanation: T('{me} vem antes de {le}, e os dois antes do verbo.') },
    { kind: 'match', prompt: T('Ligue a frase à sua forma com pronome.'), pairs: [{ a: 'Je pense à ce livre', b: 'J’y pense' }, { a: 'Je parle de ce livre', b: 'J’en parle' }, { a: 'Je lis ce livre', b: 'Je le lis' }, { a: 'Je parle à Marie', b: 'Je lui parle' }], answer: [0, 1, 2, 3], explanation: T('{à} + coisa dá {y}; {de} + coisa, {en}; objeto direto, {le}; {à} + pessoa, {lui}.') },
  ],
};
