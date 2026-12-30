import { C, T, V } from '../shared.mts';

export default {
  id: 29,
  title: T('As pequenas palavras que ligam'),
  subtitle: T('כִּי, אִם, הִנֵּה, גַּם'),
  section: T('Partículas'),
  bibleRef: ['GEN.1.10', 'PSA.23.4', 'ISA.1.18', 'ISA.6.8'],
  body: C(`As partículas são palavras que em geral não mudam de forma. Elas mostram como uma frase se liga à outra.

## כִּי

{כִּי} (ki) tem vários usos. Pode ser «porque»: {כִּי־טוֹב יְהוָה} (ki tov Adonai) «porque o Senhor é bom». Depois de «ver» ou «saber» é «que»: {וַיַּרְא כִּי־טוֹב} (vayyar ki tov) «e viu que era bom». Também pode ser «quando».

## אִם

{אִם} (im) é «se»: {אִם־שָׁמוֹעַ תִּשְׁמְעוּ} (im shamoaʿ tishmeʿu) «se de fato ouvirdes». Juntas, {כִּי אִם} (ki im) querem dizer «mas sim», «senão».

## הִנֵּה

{הִנֵּה} (hinne) «eis» chama o olhar para algo que está ali. Com sufixo: {הִנְנִי} (hineni) «eis-me aqui», a resposta de Isaías.

## Somar e limitar

{גַּם} (gam) «também», {אַף} (af) «e ainda», {אַךְ} (akh) e {רַק} (raq) «somente», {אוֹ} (o) «ou».

## נָא

{נָא} (na) suaviza um pedido ou um convite: {לְכוּ־נָא} (lekhu na) «vinde, pois».`),
  vocab: [
    V('כִּי', 'כִּי', 'porque, que, quando'),
    V('אִם', 'אִם', 'se'),
    V('הִנֵּה', 'הִנֵּה', 'eis'),
    V('גַּם', 'גַּם', 'também'),
    V('אַף', 'אַף', 'e ainda, até'),
    V('אַךְ', 'אַךְ', 'somente, mas'),
    V('רַק', 'רַק', 'somente'),
    V('אוֹ', 'אוֹ', 'ou'),
    V('נָא', 'נָא', 'pois, por favor'),
  ],
  rules: [
    { n: '1', text: T('{כִּי}: «porque», «que» ou «quando»; olhe o verbo anterior e o contexto.') },
    { n: '2', text: T('{אִם} abre uma condição: «se».') },
    { n: '3', text: T('{הִנֵּה} apresenta algo e pode levar sufixo: {הִנְנִי}.') },
  ],
  notes: [
    { label: T('Um «e» que vale «mas»'), text: T('{וְ} (ve) liga frases sem dizer de que modo. Conforme o contexto, traduz-se por «e», «mas», «então» ou «enquanto».') },
  ],
  examples: [
    { text: 'וַיַּרְא אֱלֹהִים כִּי־טוֹב', translit: 'vayyar elohim ki tov', gloss: T('E Deus viu que era bom.') },
    { text: 'גַּם כִּי־אֵלֵךְ בְּגֵיא צַלְמָוֶת לֹא־אִירָא רָע', translit: 'gam ki elekh bege tsalmavet lo ira raʿ', gloss: T('Ainda que eu ande pelo vale da sombra da morte, não temerei mal algum.') },
    { text: 'אִם־יִהְיוּ חֲטָאֵיכֶם כַּשָּׁנִים כַּשֶּׁלֶג יַלְבִּינוּ', translit: 'im yihyu ḥataekhem kashshanim kashsheleg yalbinu', gloss: T('Se os vossos pecados forem como o escarlate, ficarão brancos como a neve.') },
    { text: 'וָאֹמַר הִנְנִי שְׁלָחֵנִי', translit: 'vaomar hineni shelaḥeni', gloss: T('E eu disse: Eis-me aqui, envia-me.') },
  ],
  tables: [
    { caption: T('Partículas e seu trabalho'), head: [T('Partícula'), T('Faz'), T('Sentido')], rows: [['כִּי', T('explica ou completa'), T('porque, que')], ['אִם', T('põe uma condição'), T('se')], ['הִנֵּה', T('apresenta'), T('eis')], ['גַּם', T('soma'), T('também')], ['רַק', T('limita'), T('somente')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Em {וַיַּרְא אֱלֹהִים כִּי־טוֹב}, como se traduz {כִּי}?'), options: [T('se'), T('ou'), T('que')], answer: 2, explanation: T('Depois de «viu», {כִּי} introduz o que foi visto: «que era bom».') },
  exercises: [
    { kind: 'fill', prompt: T('Escreva a partícula que quer dizer «se», de condição: ___'), answer: 'אִם', hint: T('É a palavra que abre o exemplo de Isaías 1:18.'), explanation: T('{אִם} com «i» é «se»; com «e» longo, {אֵם} é «mãe».') },
    { kind: 'choose', prompt: T('O que diz Isaías com {הִנְנִי}?'), options: [T('envia-me'), T('quem irá?'), T('eis-me aqui')], answer: 2, explanation: T('É {הִנֵּה} com o sufixo «eu»; {שְׁלָחֵנִי} (shelaḥeni) é que é «envia-me».') },
    { kind: 'match', prompt: T('Ligue a partícula ao sentido.'), pairs: [{ a: 'גַּם', b: T('também') }, { a: 'אוֹ', b: T('ou') }, { a: 'רַק', b: T('somente') }, { a: 'הִנֵּה', b: T('eis') }], answer: [0, 1, 2, 3], explanation: T('Dessas quatro, {הִנֵּה} é a que recebe sufixos.') },
  ],
};
