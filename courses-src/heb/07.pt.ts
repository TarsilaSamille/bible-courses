import { C, T, V } from '../shared.mts';

export default {
  id: 7,
  title: T('O estado construto: «a casa do rei»'),
  subtitle: T('בֵּית הַמֶּלֶךְ, דְּבַר יְהוָה'),
  section: T('Primeiros textos'),
  bibleRef: ['SNG.1.1', 'JER.1.4', 'EXO.3.6'],
  body: C(`Para dizer «a casa do rei», o hebraico em geral não usa uma palavra para «de». Põe os dois nomes lado a lado: {בֵּית הַמֶּלֶךְ} (bet hammelekh). O primeiro fica no estado construto, a forma do nome que se apoia no seguinte.

## O que muda na forma

Muitas vezes a vogal se encurta: {דָּבָר} (davar) «palavra» vira {דְּבַר} (devar). O final {־ָה} vira {־ַת}: {תּוֹרָה} (tora) «lei», {תּוֹרַת} (torat). O plural {־ִים} vira {־ֵי}: {דְּבָרִים} (devarim), {דִּבְרֵי} (divre). Outros, como {מֶלֶךְ} (melekh) e {שֵׁם} (shem) «nome», não mudam no singular.

## Onde vai o artigo

O artigo vai só no último nome, e ele vale para todo o conjunto: {בֵּית הַמֶּלֶךְ} «a casa do rei»; {בֵּית מֶלֶךְ} (bet melekh) «uma casa de rei». O nome próprio já é definido: {דְּבַר יְהוָה} (devar Adonai) «a palavra do Senhor».

## Nada no meio

Os dois nomes ficam juntos. O adjetivo espera o fim: {בֵּית הַמֶּלֶךְ הַגָּדוֹל} (bet hammelekh haggadol) pode ser «a casa grande do rei» ou «a casa do grande rei». O contexto decide.`),
  vocab: [
    V('בֵּית', 'בַּיִת', 'casa de'),
    V('דְּבַר', 'דָּבָר', 'palavra de'),
    V('שֵׁם', 'שֵׁם', 'nome'),
    V('שִׁיר', 'שִׁיר', 'canto, cântico'),
    V('אֱלֹהֵי', 'אֱלֹהִים', 'Deus de'),
    V('אֵשֶׁת', 'אִשָּׁה', 'mulher de'),
    V('עֶבֶד', 'עֶבֶד', 'servo'),
    V('עַם', 'עַם', 'povo'),
    V('הֵיכָל', 'הֵיכָל', 'templo, palácio'),
    V('נָבִיא', 'נָבִיא', 'profeta'),
  ],
  rules: [
    { n: '1', text: T('O primeiro nome vai para o construto; o segundo diz de quem ou de quê.') },
    { n: '2', text: T('O artigo fica só no último nome da sequência.') },
    { n: '3', text: T('{־ָה} vira {־ַת}, e {־ִים} vira {־ֵי}.') },
  ],
  notes: [
    { label: T('O superlativo com dois nomes'), text: T('Repetir o nome no plural dá o grau mais alto: {שִׁיר הַשִּׁירִים} (shir hashshirim) «o cântico dos cânticos» é o cântico por excelência.') },
  ],
  examples: [
    { text: 'שִׁיר הַשִּׁירִים אֲשֶׁר לִשְׁלֹמֹה', translit: 'shir hashshirim asher lishlomo', gloss: T('O cântico dos cânticos, que é de Salomão.') },
    { text: 'וַיְהִי דְבַר־יְהוָה אֵלַי', translit: 'vayehi devar Adonai elay', gloss: T('E veio a mim a palavra do Senhor.') },
    { text: 'אֱלֹהֵי אַבְרָהָם אֱלֹהֵי יִצְחָק', translit: 'elohe avraham elohe yitsḥaq', gloss: T('O Deus de Abraão, o Deus de Isaque.') },
  ],
  tables: [
    { caption: T('Absoluto e construto'), head: [T('Sentido'), T('Absoluto'), T('Construto')], rows: [[T('casa'), 'בַּיִת', 'בֵּית'], [T('palavra'), 'דָּבָר', 'דְּבַר'], [T('palavras'), 'דְּבָרִים', 'דִּבְרֵי'], [T('lei'), 'תּוֹרָה', 'תּוֹרַת'], [T('filho'), 'בֵּן', 'בֶּן'], [T('filhos'), 'בָּנִים', 'בְּנֵי'], [T('mulher'), 'אִשָּׁה', 'אֵשֶׁת'], [T('rei'), 'מֶלֶךְ', 'מֶלֶךְ']] },
  ],
  exercise: { kind: 'choose', prompt: T('Como se diz «a casa do rei»?'), options: [T('הַבַּיִת הַמֶּלֶךְ'), T('בֵּית הַמֶּלֶךְ'), T('בֵּית מֶלֶךְ')], answer: 1, explanation: T('O artigo vai só no último nome; sem ele, seria «uma casa de rei».') },
  exercises: [
    { kind: 'fill', prompt: T('Ponha {תּוֹרָה} no construto: ___ {יְהוָה} «a lei do Senhor».'), answer: 'תּוֹרַת', hint: T('A última letra muda.'), explanation: T('O final {־ָה} do feminino vira {־ַת} no construto.') },
    { kind: 'choose', prompt: T('Em {דִּבְרֵי הַנָּבִיא}, o que está no construto?'), options: [T('a segunda palavra'), T('a primeira palavra'), T('as duas palavras')], answer: 1, explanation: T('«As palavras do profeta»: {דִּבְרֵי} é o construto plural de {דָּבָר}, e {הַנָּבִיא} está no absoluto.') },
    { kind: 'match', prompt: T('Ligue o absoluto ao construto.'), pairs: [{ a: 'בַּיִת', b: 'בֵּית' }, { a: 'בָּנִים', b: 'בְּנֵי' }, { a: 'אִשָּׁה', b: 'אֵשֶׁת' }, { a: 'דָּבָר', b: 'דְּבַר' }], answer: [0, 1, 2, 3], explanation: T('O construto costuma ser mais curto, porque a palavra se apoia na seguinte.') },
  ],
};
