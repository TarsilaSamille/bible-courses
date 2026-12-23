import { C, T, V } from '../shared.mts';

export default {
  id: 18,
  title: T('As preposições'),
  subtitle: T('בַּבַּיִת, לַמֶּלֶךְ, מֵאֶרֶץ'),
  section: T('Preposições, comparação, perguntas e tempo'),
  bibleRef: ['GEN.2.2', 'GEN.12.4', 'PSA.121.7', 'PSA.136.1'],
  body: C(`Três preposições têm uma só letra e se colam à palavra seguinte: {בְּ} (be) «em, com», {כְּ} (ke) «como», {לְ} (le) «a, para».

## Com o artigo

Quando a palavra tem artigo, o {ה} dele some e a preposição fica com a vogal: {בְּ} + {הַבַּיִת} dá {בַּבַּיִת} (babbayit) «na casa». Do mesmo modo {לַמֶּלֶךְ} (lammelekh) «ao rei». Sem artigo, {לְמֶלֶךְ} (lemelekh) é «a um rei».

## Antes de sheva

Duas letras seguidas com sheva não começam palavra, por isso a primeira recebe «i»: {בִּדְבַר} (bidvar) «pela palavra de».

## «De», «desde»

{מִן} (min) pode ficar separado, mas muitas vezes se cola e o {נ} se funde na letra seguinte: {מִכָּל} (mikkol) «de todo». Antes de gutural, a vogal se alonga: {מֵאֶרֶץ} (meerets) «da terra».

## As que ficam à parte

{אֶל} (el) «para», {עַל} (ʿal) «sobre», {עִם} (ʿim) «com», {תַּחַת} (taḥat) «debaixo de, em lugar de», {אַחֲרֵי} (aḥare) «depois de», {לִפְנֵי} (lifne) «diante de», {בֵּין} (ben) «entre». Elas também recebem sufixos: {עָלַי} (ʿalay) «sobre mim», {אַחֲרָיו} (aḥarav) «depois dele».`),
  vocab: [
    V('בְּ', 'בְּ', 'em, com, por'),
    V('לְ', 'לְ', 'a, para'),
    V('מִן', 'מִן', 'de, desde'),
    V('אֶל', 'אֶל', 'para, a'),
    V('עִם', 'עִם', 'com'),
    V('תַּחַת', 'תַּחַת', 'debaixo de, em lugar de'),
    V('אַחֲרֵי', 'אַחֲרֵי', 'depois de, atrás de'),
    V('לִפְנֵי', 'לִפְנֵי', 'diante de, antes de'),
    V('בֵּין', 'בֵּין', 'entre'),
    V('מָקוֹם', 'מָקוֹם', 'lugar'),
  ],
  rules: [
    { n: '1', text: T('{בְּ}, {כְּ}, {לְ} absorvem o artigo: {לְ} + {הַמֶּלֶךְ} dá {לַמֶּלֶךְ}.') },
    { n: '2', text: T('{מִן} colado: dagesh na letra seguinte, ou {מֵ} antes de gutural e de {ר}.') },
    { n: '3', text: T('Antes de sheva, {בְּ}, {כְּ} e {לְ} recebem «i».') },
  ],
  notes: [
    { label: T('Dois {אֵת}'), text: T('{אֵת} (et) também pode ser «com». Com sufixo os dois se distinguem: {אִתּוֹ} (itto) é «com ele», e {אֹתוֹ} (oto) é «a ele, o», objeto direto.') },
  ],
  examples: [
    { text: 'בַּיּוֹם הַשְּׁבִיעִי', translit: 'bayyom hashsheviʿi', gloss: T('No sétimo dia.') },
    { text: 'וַיֵּלֶךְ אִתּוֹ לוֹט', translit: 'vayyelekh itto lot', gloss: T('E Ló foi com ele.') },
    { text: 'יְהוָה יִשְׁמָרְךָ מִכָּל־רָע', translit: 'Adonai yishmorkha mikkol raʿ', gloss: T('O Senhor te guardará de todo mal.') },
    { text: 'הוֹדוּ לַיהוָה כִּי־טוֹב', translit: 'hodu ladonai ki tov', gloss: T('Dai graças ao Senhor, porque ele é bom.') },
  ],
  tables: [
    { caption: T('Com artigo e sem artigo'), head: [T('Preposição'), T('Sem artigo'), T('Com artigo')], rows: [['בְּ', 'בְּבַיִת', 'בַּבַּיִת'], ['כְּ', 'כְּמֶלֶךְ', 'כַּמֶּלֶךְ'], ['לְ', 'לְמֶלֶךְ', 'לַמֶּלֶךְ'], ['לְ + א', 'לְאִישׁ', 'לָאִישׁ']] },
  ],
  exercise: { kind: 'choose', prompt: T('O que quer dizer {בַּבַּיִת}?'), options: [T('na casa'), T('em uma casa'), T('da casa')], answer: 0, explanation: T('O «a» e o dagesh mostram que o artigo está ali dentro.') },
  exercises: [
    { kind: 'fill', prompt: T('Junte {לְ} e {הַמֶּלֶךְ}: ___ «ao rei».'), answer: 'לַמֶּלֶךְ', hint: T('O {ה} do artigo desaparece.'), explanation: T('{לְ} toma a vogal do artigo, e o dagesh fica no {מ}.') },
    { kind: 'choose', prompt: T('Em qual destas palavras está {מִן}?'), options: [T('מֵאֶרֶץ'), T('מֶלֶךְ'), T('מָקוֹם')], answer: 0, explanation: T('É «da terra»: antes de {א}, o {נ} não pode dobrar a letra e a vogal vira {מֵ}.') },
    { kind: 'match', prompt: T('Ligue a preposição ao sentido.'), pairs: [{ a: 'תַּחַת', b: T('debaixo de') }, { a: 'אַחֲרֵי', b: T('depois de') }, { a: 'לִפְנֵי', b: T('diante de') }, { a: 'בֵּין', b: T('entre') }], answer: [0, 1, 2, 3], explanation: T('{לִפְנֵי} contém {פָּנִים} «rosto»: «ao rosto de», isto é, diante.') },
  ],
};
