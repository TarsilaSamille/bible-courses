import { C, T, V } from '../shared.mts';

export default {
  id: 4,
  title: T('Adjetivos'),
  subtitle: T('אִישׁ טוֹב, אִשָּׁה טוֹבָה'),
  section: T('Nomes, adjetivos e pronomes'),
  bibleRef: ['GEN.1.16', 'GEN.1.31', 'PSA.100.5', 'DEU.8.7'],
  body: C(`O adjetivo hebraico vem depois do nome e concorda com ele em gênero e número. Tem quatro formas: {טוֹב} (tov) «bom», {טוֹבָה} (tova) «boa», {טוֹבִים} (tovim) «bons», {טוֹבוֹת} (tovot) «boas».

## Junto do nome

{אִישׁ טוֹב} (ish tov) «um homem bom», {אִשָּׁה טוֹבָה} (ishsha tova) «uma mulher boa». Se o nome é definido, o adjetivo também leva artigo: {הָאִישׁ הַטּוֹב} (haish hattov) «o homem bom», ao pé da letra «o homem o bom».

## Como afirmação

Sem artigo no adjetivo, a frase afirma algo: {הָאִישׁ טוֹב} (haish tov) «o homem é bom». O hebraico não precisa do verbo «ser» aqui. O adjetivo pode vir antes: {טוֹב הָאִישׁ} (tov haish), com o mesmo sentido básico.

## Concordar com o gênero

Vale o gênero real do nome, não o final dele. {עָרִים} (ʿarim) «cidades» é feminino, por isso {עָרִים גְּדֹלוֹת} (ʿarim gedolot) «cidades grandes». {אָבוֹת} (avot) «pais» é masculino, por isso {אָבוֹת טוֹבִים} (avot tovim) «pais bons».

## Vogal que se encurta

Em {גָּדוֹל} (gadol) «grande» a primeira vogal vira sheva quando a palavra cresce: {גְּדוֹלָה} (gedola), {גְּדוֹלִים} (gedolim).`),
  vocab: [
    V('טוֹב', 'טוֹב', 'bom'),
    V('גָּדוֹל', 'גָּדוֹל', 'grande'),
    V('קָטֹן', 'קָטֹן', 'pequeno'),
    V('רַע', 'רַע', 'mau'),
    V('קָדוֹשׁ', 'קָדוֹשׁ', 'santo'),
    V('חָדָשׁ', 'חָדָשׁ', 'novo'),
    V('רַב', 'רַב', 'muito, numeroso'),
    V('צַדִּיק', 'צַדִּיק', 'justo'),
    V('מְאֹד', 'מְאֹד', 'muito'),
    V('גּוֹי', 'גּוֹי', 'nação, povo'),
  ],
  rules: [
    { n: '1', text: T('O adjetivo segue o nome e concorda em gênero e número.') },
    { n: '2', text: T('Nome com artigo + adjetivo com artigo: {הָאִישׁ הַטּוֹב} «o homem bom».') },
    { n: '3', text: T('Nome com artigo + adjetivo sem artigo: {הָאִישׁ טוֹב} «o homem é bom».') },
  ],
  notes: [
    { label: T('O nome de Deus'), text: T('{יְהוָה} são as quatro letras do nome de Deus. Por reverência, a tradição judaica lê em seu lugar {אֲדֹנָי} (Adonai) «Senhor», e os pontos vêm dessa leitura. Aqui a escrita latina segue essa tradição.') },
  ],
  examples: [
    { text: 'וְהִנֵּה־טוֹב מְאֹד', translit: 'vehinne tov meod', gloss: T('E eis que era muito bom.') },
    { text: 'אֶת־הַמָּאוֹר הַגָּדֹל', translit: 'et hammaor haggadol', gloss: T('O luzeiro grande.') },
    { text: 'אֶל־אֶרֶץ טוֹבָה', translit: 'el erets tova', gloss: T('Para uma terra boa.') },
    { text: 'כִּי־טוֹב יְהוָה', translit: 'ki tov Adonai', gloss: T('Porque o Senhor é bom.') },
  ],
  tables: [
    { caption: T('As quatro formas'), head: [T('Sentido'), 'Masc. sing.', 'Fem. sing.', 'Masc. pl.', 'Fem. pl.'], rows: [[T('bom'), 'טוֹב', 'טוֹבָה', 'טוֹבִים', 'טוֹבוֹת'], [T('grande'), 'גָּדוֹל', 'גְּדוֹלָה', 'גְּדוֹלִים', 'גְּדוֹלוֹת'], [T('mau'), 'רַע', 'רָעָה', 'רָעִים', 'רָעוֹת'], [T('novo'), 'חָדָשׁ', 'חֲדָשָׁה', 'חֲדָשִׁים', 'חֲדָשׁוֹת']] },
  ],
  exercise: { kind: 'choose', prompt: T('O que quer dizer {הָאִישׁ טוֹב}?'), options: [T('o homem bom'), T('o homem é bom'), T('um homem bom')], answer: 1, explanation: T('O nome tem artigo e o adjetivo não: é uma frase completa.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete com a forma de {טוֹב}: {אִשָּׁה} ___ «uma mulher boa».'), answer: 'טוֹבָה', hint: T('O nome é feminino singular.'), explanation: T('O adjetivo recebe {־ָה} para concordar com {אִשָּׁה}.') },
    { kind: 'choose', prompt: T('Qual é a forma certa de «cidades grandes»?'), options: [T('עָרִים גְּדֹלִים'), T('עָרִים גְּדֹלוֹת'), T('עָרִים גָּדוֹל')], answer: 1, explanation: T('{עָרִים} termina como masculino, mas é feminino, e o adjetivo segue o gênero real.') },
    { kind: 'match', prompt: T('Ligue o hebraico ao sentido.'), pairs: [{ a: 'הַיּוֹם הַגָּדוֹל', b: T('o dia grande') }, { a: 'הַיּוֹם גָּדוֹל', b: T('o dia é grande') }, { a: 'יוֹם גָּדוֹל', b: T('um dia grande') }], answer: [0, 1, 2], explanation: T('O que decide é onde está o artigo: nos dois, só no nome ou em nenhum.') },
  ],
};
