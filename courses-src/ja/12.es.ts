import { C, T, V } from '../shared.mts';

export default {
  id: 12,
  title: T('Comparar y usar adverbios'),
  subtitle: T('もっと (motto), 最も (mottomo), いつも (itsumo)'),
  section: T('Adjetivos y grados'),
  bibleRef: ['1CO.13.13', 'PHP.4.4', 'JHN.6.35'],
  body: C(`Para comparar, el adjetivo japonés no cambia. El grado viene de una palabra al lado.

## Más que

{より} (yori) quiere decir «que» en la comparación y va después del nombre con que se compara: {山は木より高い} (yama wa ki yori takai) «el monte es más alto que el árbol». El que es mayor lleva {は} (wa); el que pierde lleva {より}.

## Más y el más

{もっと} (motto) es «más»: {もっと大きい} (motto ōkii) «más grande». {一番} (ichiban) y {最も} (mottomo), más formal, son «el más»: {一番大きい} (ichiban ōkii) «el más grande».

## Muy

{とても} (totemo) refuerza: {とても良い} (totemo yoi) «muy bueno».

## Con qué frecuencia

{いつも} (itsumo) «siempre», {時々} (tokidoki) «a veces». Algunos van con una negativa: {あまり} (amari) «no mucho», {決して} (kesshite) «de ningún modo».

## Del adjetivo al adverbio

La {い} (i) pasa a {く} (ku): {早い} (hayai) «temprano, rápido» da {早く} (hayaku). El otro tipo lleva {に} (ni): {静かに} (shizuka ni) «en silencio».

El adverbio va antes del verbo o del adjetivo.`),
  vocab: [
    V('より', 'より', 'yori, que (en comparaciones)'),
    V('もっと', 'もっと', 'motto, más'),
    V('一番', '一番', 'ichiban, el más'),
    V('最も', '最も', 'mottomo, el más (formal)'),
    V('とても', 'とても', 'totemo, muy'),
    V('いつも', 'いつも', 'itsumo, siempre'),
    V('時々', '時々', 'tokidoki, a veces'),
    V('決して', '決して', 'kesshite, de ningún modo (con negativa)'),
    V('早い', '早い', 'hayai, temprano, rápido'),
    V('喜ぶ', '喜ぶ', 'yorokobu, alegrarse'),
  ],
  rules: [
    { n: '1', text: T('El que es más + {は} (wa), el que es menos + {より} (yori), adjetivo.') },
    { n: '2', text: T('{い} (i) pasa a {く} (ku) para hacer adverbio.') },
    { n: '3', text: T('{決して} (kesshite) y {あまり} (amari) piden una negativa.') },
  ],
  notes: [
    { label: T('Un pariente antiguo de «grande»'), text: T('En 1 Corintios 13:13 aparece {大いなる} (ōinaru) «grande», forma literaria. Hoy se dice {大きい} (ōkii).') },
  ],
  examples: [
    { text: '最も大いなるものは、愛である', translit: 'Mottomo ōinaru mono wa, ai de aru.', gloss: T('El mayor es el amor.') },
    { text: '主にあっていつも喜びなさい', translit: 'Shu ni atte itsumo yorokobinasai.', gloss: T('Alegraos siempre en el Señor.') },
    { text: 'わたしに来る者は決して飢えることがなく', translit: 'Watashi ni kuru mono wa kesshite ueru koto ga naku.', gloss: T('Quien viene a mí de ningún modo tendrá hambre.') },
  ],
  tables: [
    { caption: T('Adverbios útiles'), head: [T('Adverbio'), T('Sentido'), T('Con qué verbo')], rows: [['いつも (itsumo)', T('siempre'), T('afirmativo o negativo')], ['時々 (tokidoki)', T('a veces'), T('en general afirmativo')], ['あまり (amari)', T('no mucho'), T('negativo')], ['決して (kesshite)', T('de ningún modo'), T('negativo')]] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Qué frase dice que Juan es más grande que Pedro?'), options: [T('ヨハネはペテロより大きい (Yohane wa Petero yori ōkii)'), T('ペテロはヨハネより大きい (Petero wa Yohane yori ōkii)'), T('ヨハネはペテロと大きい (Yohane wa Petero to ōkii)')], answer: 0, explanation: T('{より} (yori) va después del menor, aquí {ペテロ} (Petero).') },
  exercises: [
    { kind: 'fill', prompt: T('Convierte {早い} (hayai) en el adverbio «temprano, deprisa», en hiragana: ___'), answer: ['はやく', '早く'], hint: T('Solo cambia la última letra.'), explanation: T('{い} (i) pasa a {く} (ku): {早く} (hayaku).') },
    { kind: 'choose', prompt: T('¿Qué frase quiere decir «no come mucho»?'), options: [T('あまり食べない (amari tabenai)'), T('いつも食べる (itsumo taberu)'), T('決して食べない (kesshite tabenai)')], answer: 0, explanation: T('{あまり} (amari) con verbo negativo es «no mucho»; {決して} (kesshite) es «de ningún modo».') },
    { kind: 'match', prompt: T('Une la palabra con su sentido.'), pairs: [{ a: 'いつも (itsumo)', b: T('siempre') }, { a: '時々 (tokidoki)', b: T('a veces') }, { a: 'もっと (motto)', b: T('más') }, { a: '最も (mottomo)', b: T('el más') }], answer: [0, 1, 2, 3], explanation: T('Las dos primeras hablan de frecuencia; las otras dos, de grado.') },
  ],
};
