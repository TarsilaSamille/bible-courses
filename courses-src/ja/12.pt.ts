import { C, T, V } from '../shared.mts';

export default {
  id: 12,
  title: T('Comparar e usar advérbios'),
  subtitle: T('もっと (motto), 最も (mottomo), いつも (itsumo)'),
  section: T('Adjetivos e graus'),
  bibleRef: ['1CO.13.13', 'PHP.4.4', 'JHN.6.35'],
  body: C(`Para comparar, o adjetivo japonês não muda. O grau vem de uma palavra ao lado.

## Mais do que

{より} (yori) quer dizer «do que» e vai depois do nome com que se compara: {山は木より高い} (yama wa ki yori takai) «o monte é mais alto do que a árvore». Quem é maior leva {は} (wa); quem perde leva {より}.

## Mais e o mais

{もっと} (motto) é «mais»: {もっと大きい} (motto ōkii) «maior». {一番} (ichiban) e o mais formal {最も} (mottomo) são «o mais»: {一番大きい} (ichiban ōkii) «o maior».

## Muito

{とても} (totemo) reforça: {とても良い} (totemo yoi) «muito bom».

## Com que frequência

{いつも} (itsumo) «sempre», {時々} (tokidoki) «às vezes». Alguns andam com uma negativa: {あまり} (amari) «não muito», {決して} (kesshite) «de modo nenhum».

## Do adjetivo ao advérbio

O {い} (i) vira {く} (ku): {早い} (hayai) «cedo, rápido» dá {早く} (hayaku). O outro tipo leva {に} (ni): {静かに} (shizuka ni) «em silêncio».

O advérbio fica antes do verbo ou do adjetivo.`),
  vocab: [
    V('より', 'より', 'yori, do que'),
    V('もっと', 'もっと', 'motto, mais'),
    V('一番', '一番', 'ichiban, o mais'),
    V('最も', '最も', 'mottomo, o mais (formal)'),
    V('とても', 'とても', 'totemo, muito'),
    V('いつも', 'いつも', 'itsumo, sempre'),
    V('時々', '時々', 'tokidoki, às vezes'),
    V('決して', '決して', 'kesshite, de modo nenhum (com negativa)'),
    V('早い', '早い', 'hayai, cedo, rápido'),
    V('喜ぶ', '喜ぶ', 'yorokobu, alegrar-se'),
  ],
  rules: [
    { n: '1', text: T('Quem é mais + {は} (wa), quem é menos + {より} (yori), adjetivo.') },
    { n: '2', text: T('{い} (i) vira {く} (ku) para fazer advérbio.') },
    { n: '3', text: T('{決して} (kesshite) e {あまり} (amari) pedem uma negativa.') },
  ],
  notes: [
    { label: T('Um parente antigo de «grande»'), text: T('Em 1 Coríntios 13:13 aparece {大いなる} (ōinaru) «grande», forma literária. Hoje se diz {大きい} (ōkii).') },
  ],
  examples: [
    { text: '最も大いなるものは、愛である', translit: 'Mottomo ōinaru mono wa, ai de aru.', gloss: T('O maior é o amor.') },
    { text: '主にあっていつも喜びなさい', translit: 'Shu ni atte itsumo yorokobinasai.', gloss: T('Alegrai-vos sempre no Senhor.') },
    { text: 'わたしに来る者は決して飢えることがなく', translit: 'Watashi ni kuru mono wa kesshite ueru koto ga naku.', gloss: T('Quem vem a mim de modo nenhum terá fome.') },
  ],
  tables: [
    { caption: T('Advérbios úteis'), head: [T('Advérbio'), T('Sentido'), T('Com que verbo')], rows: [['いつも (itsumo)', T('sempre'), T('afirmativo ou negativo')], ['時々 (tokidoki)', T('às vezes'), T('em geral afirmativo')], ['あまり (amari)', T('não muito'), T('negativo')], ['決して (kesshite)', T('de modo nenhum'), T('negativo')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Qual frase diz que João é maior do que Pedro?'), options: [T('ヨハネはペテロより大きい (Yohane wa Petero yori ōkii)'), T('ペテロはヨハネより大きい (Petero wa Yohane yori ōkii)'), T('ヨハネはペテロと大きい (Yohane wa Petero to ōkii)')], answer: 0, explanation: T('{より} (yori) vai depois do menor, aqui {ペテロ} (Petero).') },
  exercises: [
    { kind: 'fill', prompt: T('Transforme {早い} (hayai) no advérbio «cedo, depressa», em hiragana: ___'), answer: ['はやく', '早く'], hint: T('Só a última letra muda.'), explanation: T('{い} (i) vira {く} (ku): {早く} (hayaku).') },
    { kind: 'choose', prompt: T('Qual frase quer dizer «não come muito»?'), options: [T('あまり食べない (amari tabenai)'), T('いつも食べる (itsumo taberu)'), T('決して食べない (kesshite tabenai)')], answer: 0, explanation: T('{あまり} (amari) com verbo negativo é «não muito»; {決して} (kesshite) é «de modo nenhum».') },
    { kind: 'match', prompt: T('Ligue a palavra ao sentido.'), pairs: [{ a: 'いつも (itsumo)', b: T('sempre') }, { a: '時々 (tokidoki)', b: T('às vezes') }, { a: 'もっと (motto)', b: T('mais') }, { a: '最も (mottomo)', b: T('o mais') }], answer: [0, 1, 2, 3], explanation: T('As duas primeiras falam de frequência; as outras duas, de grau.') },
  ],
};
