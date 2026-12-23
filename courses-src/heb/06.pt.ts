import { C, T, V } from '../shared.mts';

export default {
  id: 6,
  title: T('Leitura: Gênesis 1:1-3'),
  subtitle: T('בְּרֵאשִׁית בָּרָא אֱלֹהִים'),
  section: T('Primeiros textos'),
  bibleRef: ['GEN.1.1-3'],
  body: C(`Três versículos com muito do que você já viu.

## Versículo 1

{בְּרֵאשִׁית} (bereshit) «no princípio» é {בְּ} (be) «em» colado a {רֵאשִׁית} (reshit) «começo». O verbo vem antes do sujeito: {בָּרָא אֱלֹהִים} (bara elohim) «Deus criou», qatal, «ele». {אֱלֹהִים} vem sem artigo porque aqui funciona como nome próprio. Já {אֵת} (et) não se traduz: ele avisa que vem o objeto direto definido, neste caso {הַשָּׁמַיִם} (hashshamayim) «os céus» e {הָאָרֶץ} (haarets) «a terra».

## Versículo 2

{הָיְתָה} (hayeta) «era» é «ela» no qatal, porque {אֶרֶץ} é feminino. {תֹהוּ וָבֹהוּ} (tohu vavohu) quer dizer «sem forma e vazia». {עַל־פְּנֵי} (ʿal pene) é «sobre a face de». {מְרַחֶפֶת} (meraḥefet) «pairava» está no feminino singular porque concorda com {רוּחַ} (ruaḥ) «espírito, vento».

## Versículo 3

{וַיֹּאמֶר} (vayyomer) «e disse» é a forma própria da narração. {יְהִי} (yehi) «haja» é uma ordem, e {וַיְהִי} (vayehi) «e houve» conta que ela se cumpriu. As duas vêm de {הָיָה} (haya) «ser, haver».`),
  vocab: [
    V('רֵאשִׁית', 'רֵאשִׁית', 'começo'),
    V('אֱלֹהִים', 'אֱלֹהִים', 'Deus, deuses'),
    V('הָיָה', 'הָיָה', 'ser, haver, acontecer'),
    V('תֹהוּ', 'תֹּהוּ', 'vazio, caos'),
    V('בֹהוּ', 'בֹּהוּ', 'vazio'),
    V('תְהוֹם', 'תְּהוֹם', 'abismo'),
    V('עַל', 'עַל', 'sobre'),
    V('פָּנִים', 'פָּנִים', 'rosto, face'),
    V('מַיִם', 'מַיִם', 'água, águas'),
    V('אֵת', 'אֵת', 'marca do objeto direto definido'),
  ],
  rules: [
    { n: '1', text: T('{אֵת}, ou {אֶת־}, vem antes do objeto direto definido e não se traduz.') },
    { n: '2', text: T('Com o verbo na frente, a ordem comum é verbo, sujeito, objeto: {בָּרָא אֱלֹהִים אֵת הַשָּׁמַיִם}.') },
    { n: '3', text: T('O verbo concorda com o sujeito em gênero: {הָאָרֶץ הָיְתָה} «a terra era», feminino.') },
  ],
  notes: [
    { label: T('O «e» colado'), text: T('«E» é {וְ} (ve), colado à palavra seguinte: {וְהָאָרֶץ} (vehaarets) «e a terra». Muda de vogal conforme o que vem depois: {וָבֹהוּ}, {וּבֵין} (uven) «e entre».') },
  ],
  examples: [
    { text: 'בְּרֵאשִׁית בָּרָא אֱלֹהִים אֵת הַשָּׁמַיִם וְאֵת הָאָרֶץ', translit: 'bereshit bara elohim et hashshamayim veet haarets', gloss: T('No princípio Deus criou os céus e a terra.') },
    { text: 'וְהָאָרֶץ הָיְתָה תֹהוּ וָבֹהוּ וְחֹשֶׁךְ עַל־פְּנֵי תְהוֹם', translit: 'vehaarets hayeta tohu vavohu veḥoshekh ʿal pene tehom', gloss: T('E a terra era sem forma e vazia, e havia escuridão sobre a face do abismo.') },
    { text: 'וְרוּחַ אֱלֹהִים מְרַחֶפֶת עַל־פְּנֵי הַמָּיִם', translit: 'veruaḥ elohim meraḥefet ʿal pene hammayim', gloss: T('E o espírito de Deus pairava sobre a face das águas.') },
    { text: 'וַיֹּאמֶר אֱלֹהִים יְהִי אוֹר וַיְהִי־אוֹר', translit: 'vayyomer elohim yehi or vayehi or', gloss: T('E disse Deus: Haja luz. E houve luz.') },
  ],
  tables: [
    { caption: T('Quem concorda com quem'), head: [T('Palavra'), T('Forma'), T('Concorda com')], rows: [['בָּרָא', T('ele'), 'אֱלֹהִים'], ['הָיְתָה', T('ela'), 'הָאָרֶץ'], ['מְרַחֶפֶת', 'fem. sing.', 'רוּחַ'], ['וַיֹּאמֶר', T('ele'), 'אֱלֹהִים']] },
  ],
  exercise: { kind: 'choose', prompt: T('Por que {הָיְתָה} está na forma de «ela»?'), options: [T('porque {הָאָרֶץ} é feminino'), T('porque {אֱלֹהִים} é plural'), T('porque {חֹשֶׁךְ} é o sujeito')], answer: 0, explanation: T('O sujeito é «a terra», e o verbo segue o gênero dela.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete Gênesis 1:1 com o verbo «criou»: {בְּרֵאשִׁית} ___ {אֱלֹהִים}'), answer: 'בָּרָא', hint: T('Tem três letras e termina em alef.'), explanation: T('É a forma de «ele» no qatal, no singular, embora {אֱלֹהִים} tenha final de plural.') },
    { kind: 'choose', prompt: T('Para que serve {אֵת} em Gênesis 1:1?'), options: [T('marca o objeto direto definido'), T('quer dizer «e»'), T('marca o sujeito')], answer: 0, explanation: T('Vem antes de {הַשָּׁמַיִם} e de {הָאָרֶץ}, as coisas criadas.') },
    { kind: 'match', prompt: T('Ligue o hebraico ao sentido.'), pairs: [{ a: 'יְהִי אוֹר', b: T('haja luz') }, { a: 'וַיְהִי־אוֹר', b: T('e houve luz') }, { a: 'וַיֹּאמֶר אֱלֹהִים', b: T('e disse Deus') }, { a: 'עַל־פְּנֵי הַמָּיִם', b: T('sobre a face das águas') }], answer: [0, 1, 2, 3], explanation: T('{יְהִי} manda; {וַיְהִי}, com o {וַ} da narração, conta o que aconteceu.') },
  ],
};
