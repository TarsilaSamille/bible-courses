import { C, T, V } from '../shared.mts';

export default {
  id: 9,
  title: T('Comparar'),
  subtitle: T('plus grand que, le plus grand, meilleur'),
  section: T('Adjetivos y adverbios'),
  bibleRef: ['JHN.10.29', 'MAT.22.38', '1CO.13.13', 'LUK.15.12'],
  body: C(`Para comparar, el francés pone una palabra antes del adjetivo y {que} después.

## Más, menos, igual

{plus} … {que} es «más … que»: {plus grand que moi} «más grande que yo». {moins} … {que} es «menos … que». {aussi} … {que} es «tan … como»: {aussi sage que toi} «tan sabio como tú».

## El más grande de todos

Se pone el artículo: {le plus grand}, {la plus grande}, {les plus grands}. El grupo del que se habla va con {de}: {la plus grande de ces choses} «la mayor de estas cosas».

Si el adjetivo va después del nombre, el artículo se repite: {l’homme le plus sage} «el hombre más sabio».

## Formas propias

{bon} hace {meilleur}, femenino {meilleure}: no se dice {plus bon}. {bien} «bien» hace {mieux}: {elle chante mieux} «ella canta mejor». {mauvais} hace {plus mauvais} o {pire} «peor».

En español, «mejor» sirve para los dos casos. En francés, {meilleur} acompaña a un nombre y {mieux} acompaña a un verbo.`),
  vocab: [
    V('plus', 'plus', 'más'),
    V('moins', 'moins', 'menos'),
    V('aussi', 'aussi', 'tan; también'),
    V('que', 'que', 'que'),
    V('sage', 'sage', 'sabio'),
    V('meilleur', 'meilleur', 'mejor (con nombre)'),
    V('mieux', 'mieux', 'mejor (con verbo)'),
    V('pire', 'pire', 'peor'),
    V('mauvais', 'mauvais', 'malo'),
    V('jeune', 'jeune', 'joven'),
    V('chose', 'chose', 'cosa'),
  ],
  rules: [
    { n: '1', text: T('{plus}, {moins}, {aussi} + adjetivo + {que}.') },
    { n: '2', text: T('Superlativo: {le}, {la}, {les} + {plus} + adjetivo + {de}.') },
    { n: '3', text: T('{bon} da {meilleur}; {bien} da {mieux}.') },
  ],
  notes: [
    { label: T('El menor de dos'), text: T('Lucas 15.12 llama al hijo menor {le plus jeune}, aunque solo hay dos. El francés usa {le plus} tanto para dos como para muchos.') },
  ],
  examples: [
    { text: 'Mon Père … est plus grand que tous', gloss: T('Mi Padre … es mayor que todos.') },
    { text: 'C’est le premier et le plus grand commandement', gloss: T('Es el primer y mayor mandamiento.') },
    { text: 'la plus grande de ces choses, c’est la charité', gloss: T('La mayor de estas cosas es el amor.') },
    { text: 'Ce pain est meilleur que l’autre.', gloss: T('Este pan es mejor que el otro.') },
  ],
  tables: [
    { caption: T('Grados'), head: [T('Base'), T('Más'), T('El más')], rows: [['grand', 'plus grand', 'le plus grand'], ['sage', 'plus sage', 'le plus sage'], ['bon', 'meilleur', 'le meilleur'], ['bien', 'mieux', 'le mieux'], ['mauvais', 'pire, plus mauvais', 'le pire, le plus mauvais']] },
  ],
  exercise: { kind: 'choose', prompt: T('Completa: «Ce livre est ___» («este libro es mejor»).'), options: [T('meilleur'), T('plus bon'), T('meilleure')], answer: 0, explanation: T('{livre} es un nombre masculino: el comparativo de {bon} es {meilleur}.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa: «Il est ___ sage que moi» («él es menos sabio que yo»).'), answer: 'moins', hint: T('Lo contrario de {plus}.'), explanation: T('{moins} … {que} pone a quien va antes por debajo de quien va después.') },
    { kind: 'choose', prompt: T('«Ella canta mejor» es:'), options: [T('Elle chante mieux'), T('Elle chante meilleure'), T('Elle chante plus bien')], answer: 0, explanation: T('Con verbo, «mejor» es {mieux}, que no cambia.') },
    { kind: 'match', prompt: T('Une el francés con su sentido.'), pairs: [{ a: 'plus grand que toi', b: T('más grande que tú') }, { a: 'moins grand que toi', b: T('menos grande que tú') }, { a: 'aussi grand que toi', b: T('tan grande como tú') }, { a: 'le plus grand de tous', b: T('el más grande de todos') }], answer: [0, 1, 2, 3], explanation: T('Solo el superlativo lleva artículo y {de}.') },
  ],
};
