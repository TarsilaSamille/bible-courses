import { C, T, V } from '../shared.mts';

export default {
  id: 25,
  title: T('O weqatal e Deuteronômio 6:4-7'),
  subtitle: T('שְׁמַע יִשְׂרָאֵל; וְאָהַבְתָּ'),
  section: T('Leituras e formas compostas'),
  bibleRef: ['DEU.6.4-7'],
  body: C(`Você já sabe que {וַ} com o yiqtol conta o passado. Existe também o par inverso: {וְ} (ve) com o qatal, o weqatal, que muitas vezes aponta para o futuro ou para uma ordem.

## Versículo 4

{שְׁמַע} (shemaʿ) «ouve» é imperativo. {יְהוָה אֱלֹהֵינוּ יְהוָה אֶחָד} (Adonai elohenu Adonai eḥad) não tem verbo: «o Senhor é nosso Deus, o Senhor é um» é uma das traduções possíveis.

## Versículo 5

{וְאָהַבְתָּ} (veahavta) parece «e amaste», mas depois de uma ordem quer dizer «amarás». {בְּכָל־לְבָבְךָ} (bekhol levavekha) é «com todo o teu coração». {מְאֹד}, que você conhece como «muito», aqui é um nome, «força»: {מְאֹדֶךָ} (meodekha).

## Versículos 6 e 7

{וְהָיוּ} (vehayu) «e estarão» é outro weqatal, e o sujeito é {הַדְּבָרִים הָאֵלֶּה} (haddevarim haelle) «estas palavras». {מְצַוְּךָ} (metsavvekha) «te ordeno» é particípio Piel com sufixo. {וְשִׁנַּנְתָּם} (veshinnantam) «e as repetirás» termina no sufixo {־ם}, «as». {בְּשִׁבְתְּךָ} (beshivtekha) é «ao te sentares», infinitivo de {יָשַׁב}.`),
  vocab: [
    V('אָהַב', 'אָהַב', 'amar'),
    V('לֵבָב', 'לֵבָב', 'coração'),
    V('נֶפֶשׁ', 'נֶפֶשׁ', 'vida, alma'),
    V('מְאֹד', 'מְאֹד', 'muito; aqui, força'),
    V('צִוָּה', 'צִוָּה', 'ordenar'),
    V('שִׁנֵּן', 'שִׁנֵּן', 'repetir, inculcar'),
    V('זֶה', 'זֶה', 'este'),
    V('זֹאת', 'זֹאת', 'esta'),
    V('אֵלֶּה', 'אֵלֶּה', 'estes, estas'),
    V('דֶּרֶךְ', 'דֶּרֶךְ', 'caminho'),
  ],
  rules: [
    { n: '1', text: T('{וַ} + yiqtol: em geral passado, em sequência. {וְ} + qatal: muitas vezes futuro ou ordem, em sequência.') },
    { n: '2', text: T('O weqatal continua o tom do verbo anterior: depois de uma ordem, manda.') },
    { n: '3', text: T('«Este» vem depois do nome, os dois com artigo: {הַדָּבָר הַזֶּה} (haddavar hazze) «esta palavra».') },
  ],
  notes: [
    { label: T('Coração que pensa'), text: T('{לֵב} (lev) ou {לֵבָב} (levav) «coração» é, na Bíblia, também o lugar do pensamento e da decisão, não só do sentimento.') },
  ],
  examples: [
    { text: 'שְׁמַע יִשְׂרָאֵל יְהוָה אֱלֹהֵינוּ יְהוָה אֶחָד', translit: 'shemaʿ yisrael Adonai elohenu Adonai eḥad', gloss: T('Ouve, Israel: o Senhor é nosso Deus, o Senhor é um.') },
    { text: 'וְאָהַבְתָּ אֵת יְהוָה אֱלֹהֶיךָ בְּכָל־לְבָבְךָ', translit: 'veahavta et Adonai elohekha bekhol levavekha', gloss: T('E amarás o Senhor teu Deus com todo o teu coração.') },
    { text: 'וְהָיוּ הַדְּבָרִים הָאֵלֶּה … עַל־לְבָבֶךָ', translit: 'vehayu haddevarim haelle … ʿal levavekha', gloss: T('E estas palavras estarão sobre o teu coração.') },
  ],
  tables: [
    { caption: T('Os quatro caminhos do verbo'), head: [T('Forma'), T('Exemplo'), T('Uso comum')], rows: [['qatal', 'שָׁמַר', T('guardou')], ['wayyiqtol', 'וַיִּשְׁמֹר', T('e guardou')], ['yiqtol', 'יִשְׁמֹר', T('guardará')], ['weqatal', 'וְשָׁמַר', T('e guardará')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Como se entende {וְאָהַבְתָּ} em Deuteronômio 6:5?'), options: [T('e amaste'), T('e amarás'), T('e ele amou')], answer: 1, explanation: T('É weqatal depois da ordem {שְׁמַע}: continua mandando.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete com «um»: {יְהוָה} ___'), answer: 'אֶחָד', hint: T('É a última palavra de Deuteronômio 6:4, no masculino.'), explanation: T('O número «um» vem depois do nome, como um adjetivo.') },
    { kind: 'choose', prompt: T('A que se refere o {־ם} de {וְשִׁנַּנְתָּם}?'), options: [T('aos filhos'), T('a {הַדְּבָרִים} «as palavras»'), T('ao Senhor')], answer: 1, explanation: T('São as palavras que se repetem; os filhos vêm depois, com {לְ}: {לְבָנֶיךָ} (levanekha) «a teus filhos».') },
    { kind: 'match', prompt: T('Ligue a forma à tradução.'), pairs: [{ a: 'שָׁמַר', b: T('guardou') }, { a: 'יִשְׁמֹר', b: T('guardará') }, { a: 'שְׁמֹר', b: T('guarda!') }, { a: 'וַיִּשְׁמֹר', b: T('e guardou') }], answer: [0, 1, 2, 3], explanation: T('{וַ} com dagesh leva o yiqtol para a narração do passado.') },
  ],
};
