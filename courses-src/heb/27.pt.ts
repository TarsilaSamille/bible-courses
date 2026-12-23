import { C, T, V } from '../shared.mts';

export default {
  id: 27,
  title: T('A negação'),
  subtitle: T('לֹא, אַל, אֵין'),
  section: T('Advérbio e negação'),
  bibleRef: ['GEN.2.18', 'PSA.14.1', 'GEN.5.24', 'GEN.28.16'],
  body: C(`O hebraico escolhe a palavra «não» conforme o que se nega.

## Fatos: לֹא

{לֹא} (lo) nega o verbo no qatal e no yiqtol: {לֹא יָדַע} (lo yadaʿ) «não soube». Também pode negar um adjetivo: {לֹא־טוֹב} (lo tov) «não é bom».

## Pedidos: אַל

{אַל} (al) acompanha a forma curta do yiqtol: {אַל־תִּירָא} (al tira) «não temas».

## Existência: אֵין

{יֵשׁ} (yesh) quer dizer «há, existe». O contrário é {אֵין} (en) «não há»: {אֵין אֱלֹהִים} (en elohim) «não há Deus», diz o insensato no Salmo 14. Com {לְ}, {אֵין לִי} (en li) é «não tenho».

## Particípios

{אֵין} nega também o particípio. O sujeito vira muitas vezes um sufixo: {אֵינֶנּוּ} (enennu) «ele não está», {אֵינֶנִּי} (enenni) «eu não».

## Infinitivos e receio

O infinitivo construto se nega com {לְבִלְתִּי} (levilti) «para não». E {פֶּן} (pen) quer dizer «para que não», quando se teme algo: {פֶּן־תְּמֻתוּן} (pen temutun) «para que não morrais».`),
  vocab: [
    V('לֹא', 'לֹא', 'não'),
    V('אַל', 'אַל', 'não (em pedidos)'),
    V('אַיִן', 'אַיִן', 'nada, não existência'),
    V('אֵין', 'אַיִן', 'não há'),
    V('יֵשׁ', 'יֵשׁ', 'há, existe'),
    V('בִּלְתִּי', 'בִּלְתִּי', 'não, exceto'),
    V('פֶּן', 'פֶּן', 'para que não'),
    V('לְבַד', 'לְבַד', 'só, à parte'),
    V('נָבָל', 'נָבָל', 'insensato'),
  ],
  rules: [
    { n: '1', text: T('Verbo no qatal ou no yiqtol: {לֹא}.') },
    { n: '2', text: T('«Não há» e particípio: {אֵין}.') },
    { n: '3', text: T('Pedido negativo: {אַל}. Infinitivo construto: {לְבִלְתִּי}.') },
  ],
  notes: [
    { label: T('Uma só palavra para dizer que se foi'), text: T('Em Gênesis 5:24 se diz de Enoque {וְאֵינֶנּוּ} (veenennu) «e já não estava ali». É {אֵין} com o sufixo «ele»: uma só palavra faz a frase.') },
  ],
  examples: [
    { text: 'לֹא־טוֹב הֱיוֹת הָאָדָם לְבַדּוֹ', translit: 'lo tov heyot haadam levaddo', gloss: T('Não é bom que o homem esteja só.') },
    { text: 'אָמַר נָבָל בְּלִבּוֹ אֵין אֱלֹהִים', translit: 'amar naval belibbo en elohim', gloss: T('Disse o insensato no seu coração: Não há Deus.') },
    { text: 'אָכֵן יֵשׁ יְהוָה בַּמָּקוֹם הַזֶּה', translit: 'akhen yesh Adonai bammaqom hazze', gloss: T('Certamente o Senhor está neste lugar.') },
  ],
  tables: [
    { caption: T('Que «não» usar'), head: [T('O que se nega'), T('Palavra'), T('Exemplo')], rows: [[T('um fato'), 'לֹא', 'לֹא יָדַע'], [T('um pedido'), 'אַל', 'אַל־תִּירָא'], [T('a existência'), 'אֵין', 'אֵין אֱלֹהִים'], [T('um infinitivo'), 'לְבִלְתִּי', 'לְבִלְתִּי סוּר']] },
  ],
  exercise: { kind: 'choose', prompt: T('Qual é o contrário de {יֵשׁ}?'), options: [T('אֵין'), T('אַל'), T('פֶּן')], answer: 0, explanation: T('{יֵשׁ} é «há», e {אֵין} é «não há».') },
  exercises: [
    { kind: 'fill', prompt: T('Complete com o «não» dos pedidos: ___ {תִּירָא} «não temas».'), answer: 'אַל', hint: T('Duas letras, e a primeira é alef.'), explanation: T('Um pedido do momento se nega com {אַל}.') },
    { kind: 'choose', prompt: T('Como se diz «ele não soube»?'), options: [T('לֹא יָדַע'), T('אַל יָדַע'), T('אֵין יָדַע')], answer: 0, explanation: T('O verbo está no qatal e conta um fato: {לֹא}.') },
    { kind: 'match', prompt: T('Ligue o hebraico ao sentido.'), pairs: [{ a: 'אֵין לִי', b: T('não tenho') }, { a: 'לֹא־טוֹב', b: T('não é bom') }, { a: 'אֵינֶנּוּ', b: T('ele não está') }, { a: 'יֵשׁ לִי', b: T('tenho') }], answer: [0, 1, 2, 3], explanation: T('{יֵשׁ} e {אֵין} com {לְ} exprimem posse ou falta.') },
  ],
};
