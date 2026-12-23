import { C, T, V } from '../shared.mts';

export default {
  id: 21,
  title: T('O dia, a semana e as festas'),
  subtitle: T('עֶרֶב, בֹּקֶר, שַׁבָּת, חֹדֶשׁ'),
  section: T('Preposições, comparação, perguntas e tempo'),
  bibleRef: ['GEN.1.5', 'GEN.2.3', 'LEV.23.24', 'ECC.3.1'],
  body: C(`As palavras do tempo aparecem na Bíblia desde a primeira página.

## O dia

{עֶרֶב} (ʿerev) «tarde, anoitecer» e {בֹּקֶר} (boqer) «manhã» marcam o dia em Gênesis 1, nessa ordem. {יוֹם} (yom) «dia» pode ser o dia inteiro ou só a parte clara, em contraste com {לַיְלָה} (layela) «noite».

## A semana

{שָׁבוּעַ} (shavuaʿ) «semana» vem da mesma raiz de {שֶׁבַע} (shevaʿ) «sete». O dia sétimo é {שַׁבָּת} (shabbat), ligado ao verbo {שָׁבַת} (shavat) «cessar, parar». Os outros dias não têm nome próprio na Bíblia: são contados.

## O mês

{חֹדֶשׁ} (ḥodesh) «mês» é também a lua nova, e tem a raiz de {חָדָשׁ} (ḥadash) «novo». Em geral os meses são numerados: {בַּחֹדֶשׁ הַשְּׁבִיעִי} (baḥodesh hashsheviʿi) «no sétimo mês». Nomes como {נִיסָן} (nisan) aparecem em livros tardios, como Ester.

## As festas

{מוֹעֵד} (moʿed) é o tempo marcado, o encontro fixado. {חַג} (ḥag) é a festa de peregrinação: {פֶּסַח} (pesaḥ) «Páscoa», {שָׁבֻעוֹת} (shavuʿot) «Semanas», {סֻכּוֹת} (sukkot) «Cabanas».`),
  vocab: [
    V('עֶרֶב', 'עֶרֶב', 'tarde, anoitecer'),
    V('בֹּקֶר', 'בֹּקֶר', 'manhã'),
    V('שָׁבוּעַ', 'שָׁבוּעַ', 'semana'),
    V('חֹדֶשׁ', 'חֹדֶשׁ', 'mês, lua nova'),
    V('מוֹעֵד', 'מוֹעֵד', 'tempo marcado, festa'),
    V('חַג', 'חַג', 'festa de peregrinação'),
    V('פֶּסַח', 'פֶּסַח', 'Páscoa'),
    V('שָׁבַת', 'שָׁבַת', 'cessar, parar'),
    V('מָחָר', 'מָחָר', 'amanhã'),
    V('עַתָּה', 'עַתָּה', 'agora'),
  ],
  rules: [
    { n: '1', text: T('A Bíblia numera os dias e, em geral, também os meses.') },
    { n: '2', text: T('{בְּ} indica o momento: {בַּבֹּקֶר} (babboqer) «de manhã».') },
    { n: '3', text: T('A mesma raiz liga palavras: {חָדָשׁ} «novo» e {חֹדֶשׁ} «mês»; {שֶׁבַע} «sete» e {שָׁבוּעַ} «semana».') },
  ],
  notes: [
    { label: T('Parar, não só descansar'), text: T('O verbo de Gênesis 2:2-3 é {שָׁבַת}: Deus cessou a obra. É desse «cessar» que o texto aproxima o sétimo dia.') },
  ],
  examples: [
    { text: 'וַיְהִי־עֶרֶב וַיְהִי־בֹקֶר יוֹם אֶחָד', translit: 'vayehi ʿerev vayehi voqer yom eḥad', gloss: T('E houve tarde e houve manhã, um dia.') },
    { text: 'וַיְבָרֶךְ אֱלֹהִים אֶת־יוֹם הַשְּׁבִיעִי', translit: 'vayevarekh elohim et yom hashsheviʿi', gloss: T('E Deus abençoou o sétimo dia.') },
    { text: 'לַכֹּל זְמָן וְעֵת לְכָל־חֵפֶץ', translit: 'lakkol zeman veʿet lekhol ḥefets', gloss: T('Para tudo há uma ocasião, e um tempo para cada propósito.') },
  ],
  tables: [
    { caption: T('Do mais curto ao mais longo'), head: [T('Hebraico'), T('Sentido'), 'Plural'], rows: [['יוֹם', T('dia'), 'יָמִים'], ['שָׁבוּעַ', T('semana'), 'שָׁבֻעוֹת'], ['חֹדֶשׁ', T('mês'), 'חֳדָשִׁים'], ['שָׁנָה', T('ano'), 'שָׁנִים']] },
  ],
  exercise: { kind: 'choose', prompt: T('Em Gênesis 1:5, o que vem primeiro?'), options: [T('a tarde'), T('a manhã'), T('o sétimo dia')], answer: 0, explanation: T('O versículo diz {וַיְהִי־עֶרֶב} e só depois {וַיְהִי־בֹקֶר}.') },
  exercises: [
    { kind: 'fill', prompt: T('Escreva em hebraico o plural de {יוֹם}: ___ «dias».'), answer: 'יָמִים', hint: T('O vav do meio desaparece, e entra o final comum do masculino plural.'), explanation: T('{יוֹם} é masculino e tem plural irregular.') },
    { kind: 'choose', prompt: T('Com que palavra {חֹדֶשׁ} «mês» partilha a raiz?'), options: [T('חָדָשׁ'), T('חֹשֶׁךְ'), T('קֹדֶשׁ')], answer: 0, explanation: T('As três consoantes são {ח}, {ד} e {שׁ}: o mês começa com a lua nova.') },
    { kind: 'match', prompt: T('Ligue a palavra ao sentido.'), pairs: [{ a: 'שָׁבוּעַ', b: T('semana') }, { a: 'בֹּקֶר', b: T('manhã') }, { a: 'עֶרֶב', b: T('tarde, anoitecer') }, { a: 'מוֹעֵד', b: T('tempo marcado') }], answer: [0, 1, 2, 3], explanation: T('{מוֹעֵד} também se usa para as festas, que têm data fixa.') },
  ],
};
