import { C, T, V } from '../shared.mts';

export default {
  id: 22,
  title: T('Leitura: Rute 1:16-17'),
  subtitle: T('עַמֵּךְ עַמִּי'),
  section: T('Leituras e formas compostas'),
  bibleRef: ['RUT.1.16-17'],
  body: C(`Rute fala com Noemi, sua sogra. Por isso todo «tu» deste texto está no feminino.

## O pedido

{אַל־תִּפְגְּעִי־בִי} (al tifgeʿi vi) «não insistas comigo»: {אַל} mais a forma de «tu» feminina, com {־ִי} no fim. {לְעָזְבֵךְ} (leʿozvekh) «a te deixar» é um infinitivo com o sufixo {־ֵךְ}, «te», dito a uma mulher.

## Ir e pousar

{אֶל־אֲשֶׁר תֵּלְכִי אֵלֵךְ} (el asher telekhi elekh) «para onde fores, irei». O mesmo verbo vem duas vezes: {תֵּלְכִי} é «tu», {אֵלֵךְ} é «eu». O par se repete com «passar a noite»: {תָּלִינִי אָלִין} (talini alin).

## Povo e Deus

{עַמֵּךְ עַמִּי} (ʿammekh ʿammi) «o teu povo é o meu povo». Não há verbo; só os sufixos «teu» e «meu».

## Versículo 17

{תָּמוּתִי אָמוּת} (tamuti amut) «morreres, morrerei», no mesmo molde. {אֶקָּבֵר} (eqqaver) «serei sepultada» é Nifal, com sentido passivo. {הַמָּוֶת יַפְרִיד} (hammavet yafrid) «a morte separará» é Hifil, com «ele», porque {מָוֶת} é masculino.`),
  vocab: [
    V('פָּגַע', 'פָּגַע', 'encontrar; com {בְּ}, insistir com'),
    V('עָזַב', 'עָזַב', 'deixar, abandonar'),
    V('שׁוּב', 'שׁוּב', 'voltar'),
    V('לָן', 'לוּן', 'passar a noite'),
    V('עַם', 'עַם', 'povo'),
    V('מֵת', 'מוּת', 'morrer'),
    V('קָבַר', 'קָבַר', 'sepultar'),
    V('מָוֶת', 'מָוֶת', 'morte'),
    V('שָׁם', 'שָׁם', 'ali'),
    V('כֹּה', 'כֹּה', 'assim'),
  ],
  rules: [
    { n: '1', text: T('«Tu» feminino no yiqtol: {ת} na frente e {־ִי} no fim: {תֵּלְכִי}.') },
    { n: '2', text: T('Sufixo de «teu, te» para uma mulher: {־ֵךְ}.') },
    { n: '3', text: T('Dois termos lado a lado formam frase: {עַמֵּךְ עַמִּי}.') },
  ],
  notes: [
    { label: T('A fórmula do juramento'), text: T('{כֹּה יַעֲשֶׂה יְהוָה לִי וְכֹה יֹסִיף} (ko yaʿase Adonai li vekho yosif) «assim me faça o Senhor, e ainda mais» é um juramento: Rute chama sobre si um castigo que não nomeia, se faltar à palavra.') },
  ],
  examples: [
    { text: 'כִּי אֶל־אֲשֶׁר תֵּלְכִי אֵלֵךְ וּבַאֲשֶׁר תָּלִינִי אָלִין', translit: 'ki el asher telekhi elekh uvaasher talini alin', gloss: T('Porque para onde fores, irei, e onde passares a noite, passarei a noite.') },
    { text: 'עַמֵּךְ עַמִּי וֵאלֹהַיִךְ אֱלֹהָי', translit: 'ʿammekh ʿammi velohayikh elohay', gloss: T('O teu povo é o meu povo, e o teu Deus é o meu Deus.') },
    { text: 'בַּאֲשֶׁר תָּמוּתִי אָמוּת וְשָׁם אֶקָּבֵר', translit: 'baasher tamuti amut vesham eqqaver', gloss: T('Onde morreres, morrerei, e ali serei sepultada.') },
  ],
  tables: [
    { caption: T('Tu e eu'), head: [T('Tu, feminino'), T('Eu'), T('Verbo')], rows: [['תֵּלְכִי', 'אֵלֵךְ', T('ir')], ['תָּלִינִי', 'אָלִין', T('passar a noite')], ['תָּמוּתִי', 'אָמוּת', T('morrer')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Por que Rute diz {תֵּלְכִי} e não {תֵּלֵךְ}?'), options: [T('porque ela mesma é mulher'), T('porque fala com uma mulher'), T('porque fala com várias pessoas')], answer: 1, explanation: T('O {־ִי} marca o gênero de quem ouve, Noemi, e não o de quem fala.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete com «meu povo»: {עַמֵּךְ} ___'), answer: 'עַמִּי', hint: T('A mesma palavra, com o sufixo de «eu».'), explanation: T('{עַם} mais {־ִי} dá {עַמִּי}, com o {מ} dobrado.') },
    { kind: 'choose', prompt: T('{אֶקָּבֵר} quer dizer:'), options: [T('sepultarei'), T('serei sepultada'), T('serás sepultada')], answer: 1, explanation: T('É Nifal, passivo, e o {א} do começo é «eu». O {נ} do Nifal se fundiu no {קּ}.') },
    { kind: 'match', prompt: T('Ligue o hebraico ao sentido.'), pairs: [{ a: 'אֵלֵךְ', b: T('irei') }, { a: 'תֵּלְכִי', b: T('irás') }, { a: 'אָמוּת', b: T('morrerei') }, { a: 'תָּמוּתִי', b: T('morrerás') }], answer: [0, 1, 2, 3], explanation: T('{א} na frente é «eu»; {ת} na frente com {־ִי} no fim é «tu», feminino.') },
  ],
};
