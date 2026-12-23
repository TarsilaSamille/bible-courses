import { C, T, V } from '../shared.mts';

export default {
  id: 23,
  title: T('Leitura: Salmo 1:1-3'),
  subtitle: T('אַשְׁרֵי־הָאִישׁ'),
  section: T('Leituras e formas compostas'),
  bibleRef: ['PSA.1.1-3'],
  body: C(`O salmo descreve uma pessoa primeiro pelo que ela não faz, depois pelo que faz.

## Versículo 1

{אַשְׁרֵי־הָאִישׁ} (ashre haish) «feliz o homem»: {אַשְׁרֵי} é um nome no construto plural, ao pé da letra «felicidades de». Seguem três qatal negados: {לֹא הָלַךְ} (lo halakh) «não andou», {לֹא עָמָד} (lo ʿamad) «não parou», {לֹא יָשָׁב} (lo yashav) «não se sentou». Os três passam de andar a parar e a sentar-se.

## Versículo 2

{בְּתוֹרַת יְהוָה חֶפְצוֹ} (betorat Adonai ḥeftso) «na lei do Senhor está o seu prazer»: frase sem verbo. Depois vem um yiqtol, o que ele faz sempre: {יֶהְגֶּה} (yehge) «medita», ou «murmura», em voz baixa.

## Versículo 3

{כְּעֵץ שָׁתוּל} (keʿets shatul) «como uma árvore plantada»: {שָׁתוּל} é particípio passivo. {פִּרְיוֹ יִתֵּן בְּעִתּוֹ} (piryo yitten beʿitto) «dá o seu fruto no seu tempo» põe o objeto na frente. {עָלֵהוּ לֹא־יִבּוֹל} (ʿalehu lo yibbol) «a sua folha não murcha». {יַצְלִיחַ} (yatsliaḥ) «prospera», «faz prosperar», é Hifil.`),
  vocab: [
    V('אַשְׁרֵי', 'אַשְׁרֵי', 'feliz, bem-aventurado'),
    V('עֵצָה', 'עֵצָה', 'conselho'),
    V('רָשָׁע', 'רָשָׁע', 'ímpio, mau'),
    V('חֵפֶץ', 'חֵפֶץ', 'prazer, desejo'),
    V('הָגָה', 'הָגָה', 'murmurar, meditar'),
    V('עֵץ', 'עֵץ', 'árvore, madeira'),
    V('פְּרִי', 'פְּרִי', 'fruto'),
    V('עָלֶה', 'עָלֶה', 'folha'),
    V('נָבֵל', 'נָבֵל', 'murchar'),
    V('הִצְלִיחַ', 'הִצְלִיחַ', 'prosperar, fazer prosperar'),
  ],
  rules: [
    { n: '1', text: T('O qatal pode descrever o que alguém costuma ou não costuma fazer, visto como um todo.') },
    { n: '2', text: T('O objeto pode vir na frente do verbo, para dar destaque: {פִּרְיוֹ יִתֵּן}.') },
    { n: '3', text: T('{כְּ} abre a comparação: {כְּעֵץ} «como uma árvore».') },
  ],
  notes: [
    { label: T('Vogais de pausa'), text: T('No fim de uma parte do versículo a voz para, e a vogal muitas vezes se alonga: {עָמַד} vira {עָמָד}, {יָשַׁב} vira {יָשָׁב}. O sentido é o mesmo.') },
  ],
  examples: [
    { text: 'אַשְׁרֵי־הָאִישׁ אֲשֶׁר לֹא הָלַךְ בַּעֲצַת רְשָׁעִים', translit: 'ashre haish asher lo halakh baʿatsat reshaʿim', gloss: T('Feliz o homem que não andou no conselho dos ímpios.') },
    { text: 'וּבְתוֹרָתוֹ יֶהְגֶּה יוֹמָם וָלָיְלָה', translit: 'uvtorato yehge yomam valayela', gloss: T('E na sua lei medita de dia e de noite.') },
    { text: 'וְהָיָה כְּעֵץ שָׁתוּל עַל־פַּלְגֵי מָיִם', translit: 'vehaya keʿets shatul ʿal palge mayim', gloss: T('E será como uma árvore plantada junto a correntes de água.') },
  ],
  tables: [
    { caption: T('As formas do salmo'), head: [T('Forma'), T('Que é'), T('Sentido')], rows: [['הָלַךְ', 'qatal', T('andou')], ['יֶהְגֶּה', 'yiqtol', T('medita')], ['שָׁתוּל', T('particípio passivo'), T('plantado')], ['יַצְלִיחַ', 'yiqtol, Hifil', T('prospera')]] },
  ],
  exercise: { kind: 'choose', prompt: T('{שָׁתוּל} «plantado» tem o mesmo molde de:'), options: [T('כֹּתֵב'), T('יִכְתֹּב'), T('כָּתוּב')], answer: 2, explanation: T('«A» e depois «u»: particípio passivo do Qal.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete com «como» colado à palavra {עֵץ}: ___ {שָׁתוּל} «como uma árvore plantada».'), answer: 'כְּעֵץ', hint: T('Uma preposição de uma letra mais a palavra.'), explanation: T('{כְּ} se cola ao nome; sem artigo, o sheva fica.') },
    { kind: 'choose', prompt: T('Em {פִּרְיוֹ יִתֵּן}, o que é {פִּרְיוֹ}?'), options: [T('o sujeito: quem dá'), T('uma ordem'), T('o objeto: «o seu fruto»')], answer: 2, explanation: T('Quem dá é a árvore; o fruto é o que ela dá, posto na frente.') },
    { kind: 'match', prompt: T('Ligue o hebraico ao sentido.'), pairs: [{ a: 'חֶפְצוֹ', b: T('o seu prazer') }, { a: 'פִּרְיוֹ', b: T('o seu fruto') }, { a: 'עָלֵהוּ', b: T('a sua folha') }, { a: 'בְּעִתּוֹ', b: T('no seu tempo') }], answer: [0, 1, 2, 3], explanation: T('O final {־וֹ}, e aqui também {־הוּ}, é «dele».') },
  ],
};
