import { C, T, V } from '../shared.mts';

export default {
  id: 15,
  title: T('Os particípios'),
  subtitle: T('כֹּתֵב, כָּתוּב'),
  section: T('Outras formas do verbo e guturais'),
  bibleRef: ['PSA.1.6', 'PSA.118.26', 'EXO.13.21', 'GEN.4.9'],
  body: C(`O particípio é metade verbo e metade nome. Ele não marca pessoa, só gênero e número, como um adjetivo.

## O ativo

No Qal, a primeira vogal é «o»: {כֹּתֵב} (kotev) «escrevendo, que escreve». O feminino costuma ser {כֹּתֶבֶת} (kotevet), e os plurais são {כֹּתְבִים} (kotevim) e {כֹּתְבוֹת} (kotevot).

## O passivo

{כָּתוּב} (katuv) «escrito», feminino {כְּתוּבָה} (ketuva). Dele vem o costume de citar: «está escrito».

## O tempo vem do contexto

O particípio mostra algo em andamento. Quem age precisa ser dito: {אֲנִי הֹלֵךְ} (ani holekh) «eu estou indo», «eu ia». Também pode indicar o que está para acontecer.

## Como nome

Com frequência ele nomeia quem faz: {שֹׁמֵר} (shomer) «guarda, guardador», {רֹעֶה} (roʿe) «pastor». Com artigo, equivale a «aquele que»: {הַבָּא} (habba) «aquele que vem».

## Nos outros moldes

Piel, Pual, Hifil, Hofal e Hitpael põem {מ} na frente: {מְדַבֵּר} (medabber) «falando», {מְבָרֵךְ} (mevarekh) «abençoando», {מַשְׁלִיךְ} (mashlikh) «lançando».`),
  vocab: [
    V('כֹּתֵב', 'כָּתַב', 'que escreve'),
    V('כָּתוּב', 'כָּתוּב', 'escrito'),
    V('שֹׁמֵר', 'שֹׁמֵר', 'guarda, que guarda'),
    V('יוֹשֵׁב', 'יָשַׁב', 'que está sentado, morador'),
    V('אֹיֵב', 'אֹיֵב', 'inimigo'),
    V('בָּרוּךְ', 'בָּרוּךְ', 'bendito'),
    V('מְדַבֵּר', 'דִּבֶּר', 'que fala'),
    V('דֶּרֶךְ', 'דֶּרֶךְ', 'caminho'),
    V('רָשָׁע', 'רָשָׁע', 'ímpio, mau'),
  ],
  rules: [
    { n: '1', text: T('Particípio ativo do Qal: vogal «o» depois da primeira letra.') },
    { n: '2', text: T('Particípio passivo do Qal: {־ָ־} e {־וּ־}, como {כָּתוּב}.') },
    { n: '3', text: T('Artigo + particípio = «aquele que».') },
  ],
  notes: [
    { label: T('Bendito e que abençoa'), text: T('{בָּרוּךְ} (barukh) «bendito» é particípio passivo do Qal. O verbo «abençoar», porém, é Piel: {בֵּרַךְ} (berakh), e «que abençoa» é {מְבָרֵךְ}.') },
  ],
  examples: [
    { text: 'כִּי־יוֹדֵעַ יְהוָה דֶּרֶךְ צַדִּיקִים', translit: 'ki yodeaʿ Adonai derekh tsaddiqim', gloss: T('Porque o Senhor conhece o caminho dos justos.') },
    { text: 'בָּרוּךְ הַבָּא בְּשֵׁם יְהוָה', translit: 'barukh habba beshem Adonai', gloss: T('Bendito aquele que vem em nome do Senhor.') },
    { text: 'וַיהוָה הֹלֵךְ לִפְנֵיהֶם', translit: 'vadonai holekh lifnehem', gloss: T('E o Senhor ia adiante deles.') },
  ],
  tables: [
    { caption: T('Os particípios do Qal'), head: [T('Forma'), T('Ativo'), T('Passivo')], rows: [['masc. sing.', 'כֹּתֵב', 'כָּתוּב'], ['fem. sing.', 'כֹּתֶבֶת', 'כְּתוּבָה'], ['masc. pl.', 'כֹּתְבִים', 'כְּתוּבִים'], ['fem. pl.', 'כֹּתְבוֹת', 'כְּתוּבוֹת']] },
  ],
  exercise: { kind: 'choose', prompt: T('O que quer dizer {הַבָּא}?'), options: [T('aquele que vem'), T('ele virá'), T('vem!')], answer: 0, explanation: T('Artigo mais particípio se traduz por «aquele que».') },
  exercises: [
    { kind: 'fill', prompt: T('Escreva o particípio passivo de {כָּתַב}: ___ «escrito».'), answer: ['כָּתוּב', 'כָּתֻב'], hint: T('Entre as duas últimas letras entra a vogal «u».'), explanation: T('O passivo do Qal tem «a» e depois «u»: katuv.') },
    { kind: 'choose', prompt: T('{אֹיֵב} (oyev) «inimigo» tem a forma de:'), options: [T('um particípio ativo do Qal'), T('um particípio passivo do Qal'), T('um qatal')], answer: 0, explanation: T('As vogais são «o» e «e», como em {כֹּתֵב}: «aquele que odeia».') },
    { kind: 'match', prompt: T('Ligue o particípio ao sentido.'), pairs: [{ a: 'שֹׁמֵר', b: T('que guarda') }, { a: 'כֹּתֵב', b: T('que escreve') }, { a: 'מְדַבֵּר', b: T('que fala') }, { a: 'בָּרוּךְ', b: T('bendito') }], answer: [0, 1, 2, 3], explanation: T('{מְ} na frente, aqui, é do Piel; «a» e «u» marcam o passivo.') },
  ],
};
