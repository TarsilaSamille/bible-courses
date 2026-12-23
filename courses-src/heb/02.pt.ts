import { C, T, V } from '../shared.mts';

export default {
  id: 2,
  title: T('O artigo definido'),
  subtitle: T('הַמֶּלֶךְ, הָאָרֶץ'),
  section: T('Alfabeto e artigo'),
  bibleRef: ['GEN.1.1', '2SA.12.7'],
  body: C(`O hebraico tem um só artigo, «o, a, os, as». Ele é uma sílaba colada no começo da palavra e não muda com o gênero nem com o número.

## A forma comum

É {הַ} (ha) mais um dagesh na letra seguinte, que assim se dobra: {מֶלֶךְ} (melekh) «um rei», {הַמֶּלֶךְ} (hammelekh) «o rei»; {יוֹם} (yom) «um dia», {הַיּוֹם} (hayyom) «o dia».

## Antes de א, ע e ר

Essas letras não aceitam o dagesh que dobra. Em troca, a vogal do artigo se alonga: {הָאִישׁ} (haish) «o homem», {הָעִיר} (haʿir) «a cidade», {הָרֹאשׁ} (harosh) «a cabeça».

## Antes de ה e ח

Também não há dagesh, mas em geral o artigo fica {הַ}: {הַחֹשֶׁךְ} (haḥoshekh) «a escuridão». Antes de {חָ}, e de {הָ} ou {עָ} sem acento tônico, ele é {הֶ}: {הֶחָכָם} (heḥakham) «o sábio», {הֶהָרִים} (heharim) «os montes».

## Sem artigo

Não existe palavra para «um» ou «uma»: {אִישׁ} (ish) é «homem» ou «um homem», conforme a frase. E {אֶרֶץ} (erets) «terra» muda de vogal com o artigo: {הָאָרֶץ} (haarets) «a terra».`),
  vocab: [
    V('יוֹם', 'יוֹם', 'dia'),
    V('אִישׁ', 'אִישׁ', 'homem'),
    V('עִיר', 'עִיר', 'cidade'),
    V('רֹאשׁ', 'רֹאשׁ', 'cabeça'),
    V('אֶרֶץ', 'אֶרֶץ', 'terra'),
    V('שָׁמַיִם', 'שָׁמַיִם', 'céus, céu'),
    V('חֹשֶׁךְ', 'חֹשֶׁךְ', 'escuridão, trevas'),
    V('הַר', 'הַר', 'monte'),
    V('בַּיִת', 'בַּיִת', 'casa'),
    V('חָכָם', 'חָכָם', 'sábio'),
  ],
  rules: [
    { n: '1', text: T('O artigo é {הַ} + dagesh: {הַבַּיִת} (habbayit) «a casa».') },
    { n: '2', text: T('Antes de {א}, {ע} e {ר}, em geral é {הָ}, sem dagesh.') },
    { n: '3', text: T('O artigo é o mesmo para masculino, feminino, singular e plural.') },
  ],
  notes: [
    { label: T('Hoje'), text: T('{הַיּוֹם} é «o dia», mas também quer dizer «hoje»: este dia em que se fala.') },
  ],
  examples: [
    { text: 'אֵת הַשָּׁמַיִם וְאֵת הָאָרֶץ', translit: 'et hashshamayim veet haarets', gloss: T('Os céus e a terra.') },
    { text: 'אַתָּה הָאִישׁ', translit: 'atta haish', gloss: T('Tu és o homem.') },
    { text: 'אֶל־הֶהָרִים', translit: 'el heharim', gloss: T('Para os montes.') },
  ],
  tables: [
    { caption: T('O artigo antes de cada letra'), head: [T('Antes de'), T('Artigo'), T('Exemplo')], rows: [[T('letra comum'), 'הַ + dagesh', 'הַמֶּלֶךְ'], ['א, ע, ר', 'הָ', 'הָאִישׁ'], ['ה, ח', 'הַ', 'הַחֹשֶׁךְ'], [T('חָ; הָ, עָ sem acento tônico'), 'הֶ', 'הֶהָרִים']] },
  ],
  exercise: { kind: 'choose', prompt: T('Como se diz «o rei»?'), options: [T('הָמֶלֶךְ'), T('הֶמֶלֶךְ'), T('הַמֶּלֶךְ')], answer: 2, explanation: T('{מ} é uma letra comum: {הַ} com dagesh.') },
  exercises: [
    { kind: 'fill', prompt: T('Ponha o artigo em {אֶרֶץ} e escreva a palavra inteira: ___ «a terra».'), answer: 'הָאָרֶץ', hint: T('O artigo se cola na frente do alef.'), explanation: T('Antes de {א} o artigo é {הָ}, e aqui a vogal da palavra também muda.') },
    { kind: 'choose', prompt: T('Por que não há dagesh depois do artigo em {הָעִיר}?'), options: [T('a palavra é feminina'), T('a palavra é curta'), T('{ע} não se dobra')], answer: 2, explanation: T('{ע} não aceita o dagesh que dobra, e a vogal do artigo se alonga.') },
    { kind: 'match', prompt: T('Ligue a palavra ao sentido.'), pairs: [{ a: 'הַיּוֹם', b: T('o dia') }, { a: 'הָרֹאשׁ', b: T('a cabeça') }, { a: 'הָעִיר', b: T('a cidade') }, { a: 'הַבַּיִת', b: T('a casa') }], answer: [0, 1, 2, 3], explanation: T('Tire o artigo e aparece a palavra do vocabulário: {יוֹם}, {רֹאשׁ}, {עִיר}, {בַּיִת}.') },
  ],
};
