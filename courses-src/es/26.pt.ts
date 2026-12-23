import { C, T, V } from '../shared.mts';

export default {
  id: 26,
  title: T('Os demonstrativos'),
  subtitle: T('este hombre, esa mujer, aquel día'),
  section: T('Os pronomes'),
  bibleRef: ['MAT.3.17', 'JHN.1.9', 'LUK.10.28', 'MRK.4.35'],
  body: C(`O demonstrativo aponta para algo e diz a que distância está. São três distâncias.

## As três distâncias

{este} é o que está perto de quem fala, {aquí} «aqui». {ese} é o que está perto de quem ouve ou um pouco afastado, {ahí} «aí». {aquel} é o que está longe dos dois, {allí} «ali, lá».

## As formas

{este}, {esta}, {estos}, {estas}; {ese}, {esa}, {esos}, {esas}; {aquel}, {aquella}, {aquellos}, {aquellas}. {este} e {ese} terminam em {-e}, mas o plural faz {-os}.

## O neutro

{esto} «isto», {eso} «isso», {aquello} «aquilo» apontam para uma ideia ou coisa sem nome. Não acompanham nome: «este livro» é {este libro}, nunca «esto».

## No tempo

{este día} é hoje ou agora; {aquel día} é distante, e por isso aparece tanto nas narrativas.

## Sem contração

«Neste» e «daquele» ficam separados: {en este}, {de aquel}.`),
  vocab: [
    V('este', 'este', 'este'),
    V('ese', 'ese', 'esse'),
    V('aquel', 'aquel', 'aquele'),
    V('esto', 'esto', 'isto'),
    V('eso', 'eso', 'isso'),
    V('ahí', 'ahí', 'aí'),
    V('allí', 'allí', 'ali, lá'),
    V('amado', 'amado', 'amado'),
    V('alumbrar', 'alumbrar', 'iluminar'),
    V('lado', 'lado', 'lado'),
  ],
  rules: [
    { n: '1', text: T('{este}: perto de mim. {ese}: perto de ti. {aquel}: longe dos dois.') },
    { n: '2', text: T('Plural masculino: {estos}, {esos}, {aquellos}.') },
    { n: '3', text: T('{esto}, {eso}, {aquello} não acompanham nome.') },
  ],
  notes: [
    { label: T('O acento antigo'), text: T('Em Bíblias impressas você verá {éste} e {ésta} quando a palavra está sozinha. A ortografia atual recomenda escrever sem acento.') },
  ],
  examples: [
    { text: 'Este es mi Hijo amado', gloss: T('Este é o meu Filho amado.') },
    { text: 'Aquella luz verdadera, que alumbra a todo hombre', gloss: T('Aquela luz verdadeira, que ilumina todo homem') },
    { text: 'haz esto, y vivirás', gloss: T('Faze isto, e viverás.') },
  ],
  tables: [
    { caption: T('Os demonstrativos'), head: [T('Distância'), T('Masculino'), T('Feminino'), T('Neutro')], rows: [['aquí', 'este, estos', 'esta, estas', 'esto'], ['ahí', 'ese, esos', 'esa, esas', 'eso'], ['allí', 'aquel, aquellos', 'aquella, aquellas', 'aquello']] },
  ],
  exercise: { kind: 'choose', prompt: T('O livro está na mão de quem fala. Ele diz:'), options: [T('aquel libro'), T('esto libro'), T('este libro')], answer: 2, explanation: T('Perto de quem fala, {este}. {esto} é neutro e não acompanha nome.') },
  exercises: [
    { kind: 'fill', prompt: T('Ponha no plural: «este hombre, ___ hombres».'), answer: 'estos', hint: T('O {-e} do singular não continua.'), explanation: T('O plural de {este} é {estos}, com {o}.') },
    { kind: 'choose', prompt: T('Numa narrativa antiga, «naquele dia» é:'), options: [T('este día'), T('aquello día'), T('aquel día')], answer: 2, explanation: T('{aquel} marca distância, também no tempo. {aquello} é neutro.') },
    { kind: 'match', prompt: T('Ligue o demonstrativo ao lugar.'), pairs: [{ a: 'esta casa', b: 'aquí' }, { a: 'esa casa', b: 'ahí' }, { a: 'aquella casa', b: 'allí' }], answer: [0, 1, 2], explanation: T('As três séries andam em paralelo: perto, à parte, longe.') },
  ],
};
