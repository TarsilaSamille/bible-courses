import { C, T, V } from '../shared.mts';

export default {
  id: 7,
  title: T('Os adjetivos'),
  subtitle: T('el buen pastor, un mandamiento nuevo'),
  section: T('Adjetivos e advérbios'),
  bibleRef: ['JHN.10.11', 'JHN.13.34', 'JHN.15.1'],
  body: C(`O adjetivo diz como é o nome e concorda com ele em gênero e número.

## A concordância

Os terminados em {-o} têm quatro formas: {nuevo}, {nueva}, {nuevos}, {nuevas}. Os em {-e} e muitos em consoante mudam só no plural: {fuerte}, {fuertes}; {fácil}, {fáciles}. Os de lugar em consoante ganham {-a}: {español}, {española}; e também os em {-dor}: {trabajador}, {trabajadora}.

## O lugar

O normal é vir depois do nome: {la vid verdadera} «a videira verdadeira». Antes, ele dá uma avaliação ou destaca uma qualidade: {el buen pastor}.

## Os que encurtam

Antes de um nome masculino singular, {bueno}, {malo}, {primero} e {tercero} perdem o {-o}: {buen día}, {mal día}, {primer día}, {tercer día}. {grande} vira {gran} antes dos dois gêneros: {gran gozo} «grande alegria», {gran voz} «grande voz».

## O lugar muda o sentido

{un hombre pobre} não tem dinheiro; {un pobre hombre} é digno de pena. {un hombre grande} é alto; {un gran hombre} é notável.`),
  vocab: [
    V('nuevo', 'nuevo', 'novo'),
    V('fuerte', 'fuerte', 'forte'),
    V('fácil', 'fácil', 'fácil'),
    V('verdadero', 'verdadero', 'verdadeiro'),
    V('grande', 'grande', 'grande'),
    V('malo', 'malo', 'mau'),
    V('pobre', 'pobre', 'pobre'),
    V('mandamiento', 'mandamiento', 'mandamento'),
    V('gozo', 'gozo', 'alegria'),
    V('vid', 'vid', 'videira'),
  ],
  rules: [
    { n: '1', text: T('O adjetivo concorda com o nome: {vida nueva}, {cielos nuevos}.') },
    { n: '2', text: T('{buen}, {mal}, {primer}, {tercer} antes de masculino singular.') },
    { n: '3', text: T('{gran} antes de nome singular, masculino ou feminino.') },
  ],
  notes: [
    { label: T('santo e san'), text: T('Antes de nome próprio masculino se usa {san}: {san Juan}, {san Pablo}. Antes de {To-} e {Do-} fica inteiro: {santo Tomás}, {santo Domingo}.') },
  ],
  examples: [
    { text: 'Yo soy la vid verdadera', gloss: T('Eu sou a videira verdadeira.') },
    { text: 'Un mandamiento nuevo os doy', gloss: T('Um novo mandamento vos dou.') },
    { text: 'el buen pastor su vida da por las ovejas', gloss: T('O bom pastor dá a sua vida pelas ovelhas.') },
  ],
  tables: [
    { caption: T('Formas do adjetivo'), head: [T('Masculino'), T('Feminino'), 'Plural'], rows: [['nuevo', 'nueva', 'nuevos, nuevas'], ['fuerte', 'fuerte', 'fuertes'], ['fácil', 'fácil', 'fáciles'], ['español', 'española', 'españoles, españolas']] },
  ],
  exercise: { kind: 'choose', prompt: T('Qual expressão está certa?'), options: [T('un bueno pastor'), T('un buen pastor'), T('un buena pastor')], answer: 1, explanation: T('Antes de nome masculino singular, {bueno} encurta para {buen}.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete com {grande}: «una ___ voz» («uma grande voz»).'), answer: 'gran', hint: T('Forma curta, antes do nome.'), explanation: T('{grande} encurta para {gran} antes de nome singular, também no feminino.') },
    { kind: 'choose', prompt: T('{un pobre hombre} é um homem:'), options: [T('sem dinheiro'), T('digno de pena'), T('que pede esmola')], answer: 1, explanation: T('Antes do nome, {pobre} mostra o que sente quem fala. Depois do nome, fala de dinheiro.') },
    { kind: 'match', prompt: T('Ligue o masculino ao feminino.'), pairs: [{ a: 'nuevo', b: 'nueva' }, { a: 'español', b: 'española' }, { a: 'trabajador', b: 'trabajadora' }, { a: 'fuerte', b: 'fuerte' }], answer: [0, 1, 2, 3], explanation: T('{-e} serve aos dois gêneros; {-o} vira {-a}; {español} e {trabajador} acrescentam {-a}.') },
  ],
};
