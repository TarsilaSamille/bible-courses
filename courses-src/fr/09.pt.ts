import { C, T, V } from '../shared.mts';

export default {
  id: 9,
  title: T('Comparar'),
  subtitle: T('plus grand que, le plus grand, meilleur'),
  section: T('Adjetivos e advérbios'),
  bibleRef: ['JHN.10.29', 'MAT.22.38', '1CO.13.13', 'LUK.15.12'],
  body: C(`Para comparar, o francês põe uma palavra antes do adjetivo e {que} depois dele.

## Mais, menos, igual

{plus} … {que} é «mais … do que»: {plus grand que moi} «maior do que eu». {moins} … {que} é «menos … do que». {aussi} … {que} é «tão … quanto»: {aussi sage que toi} «tão sábio quanto tu».

## O maior de todos

Põe-se o artigo: {le plus grand}, {la plus grande}, {les plus grands}. O grupo de que se fala vem com {de}: {la plus grande de ces choses} «a maior destas coisas».

Se o adjetivo vem depois do nome, o artigo se repete: {l’homme le plus sage} «o homem mais sábio».

## Formas próprias

{bon} faz {meilleur}, feminino {meilleure}: não se diz {plus bon}. {bien} «bem» faz {mieux}: {elle chante mieux} «ela canta melhor». {mauvais} faz {plus mauvais} ou {pire} «pior».

Em português, «melhor» serve para os dois casos. Em francês, {meilleur} acompanha um nome e {mieux} acompanha um verbo.`),
  vocab: [
    V('plus', 'plus', 'mais'),
    V('moins', 'moins', 'menos'),
    V('aussi', 'aussi', 'tão; também'),
    V('que', 'que', 'que, do que'),
    V('sage', 'sage', 'sábio'),
    V('meilleur', 'meilleur', 'melhor (com nome)'),
    V('mieux', 'mieux', 'melhor (com verbo)'),
    V('pire', 'pire', 'pior'),
    V('mauvais', 'mauvais', 'mau'),
    V('jeune', 'jeune', 'jovem'),
    V('chose', 'chose', 'coisa'),
  ],
  rules: [
    { n: '1', text: T('{plus}, {moins}, {aussi} + adjetivo + {que}.') },
    { n: '2', text: T('Superlativo: {le}, {la}, {les} + {plus} + adjetivo + {de}.') },
    { n: '3', text: T('{bon} dá {meilleur}; {bien} dá {mieux}.') },
  ],
  notes: [
    { label: T('O mais moço de dois'), text: T('Lucas 15.12 chama o filho mais moço de {le plus jeune}, embora só haja dois. O francês usa {le plus} tanto para dois como para muitos.') },
  ],
  examples: [
    { text: 'Mon Père … est plus grand que tous', gloss: T('Meu Pai … é maior do que todos.') },
    { text: 'C’est le premier et le plus grand commandement', gloss: T('É o primeiro e o maior mandamento.') },
    { text: 'la plus grande de ces choses, c’est la charité', gloss: T('A maior destas coisas é o amor.') },
    { text: 'Ce pain est meilleur que l’autre.', gloss: T('Este pão é melhor do que o outro.') },
  ],
  tables: [
    { caption: T('Graus'), head: [T('Base'), T('Mais'), T('O mais')], rows: [['grand', 'plus grand', 'le plus grand'], ['sage', 'plus sage', 'le plus sage'], ['bon', 'meilleur', 'le meilleur'], ['bien', 'mieux', 'le mieux'], ['mauvais', 'pire, plus mauvais', 'le pire, le plus mauvais']] },
  ],
  exercise: { kind: 'choose', prompt: T('Complete: «Ce livre est ___» («este livro é melhor»).'), options: [T('meilleur'), T('plus bon'), T('meilleure')], answer: 0, explanation: T('{livre} é um nome masculino: o comparativo de {bon} é {meilleur}.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete: «Il est ___ sage que moi» («ele é menos sábio do que eu»).'), answer: 'moins', hint: T('O contrário de {plus}.'), explanation: T('{moins} … {que} põe quem vem antes abaixo de quem vem depois.') },
    { kind: 'choose', prompt: T('«Ela canta melhor» é:'), options: [T('Elle chante mieux'), T('Elle chante meilleure'), T('Elle chante plus bien')], answer: 0, explanation: T('Com verbo, «melhor» é {mieux}, que não muda.') },
    { kind: 'match', prompt: T('Ligue o francês ao sentido.'), pairs: [{ a: 'plus grand que toi', b: T('maior do que tu') }, { a: 'moins grand que toi', b: T('menos grande do que tu') }, { a: 'aussi grand que toi', b: T('tão grande quanto tu') }, { a: 'le plus grand de tous', b: T('o maior de todos') }], answer: [0, 1, 2, 3], explanation: T('Só o superlativo leva artigo e {de}.') },
  ],
};
