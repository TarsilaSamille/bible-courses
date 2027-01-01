import { C, T, V } from '../shared.mts';

export default {
  id: 20,
  title: T('Perguntas e frases com «que»'),
  subtitle: T('מִי, מָה, אֲשֶׁר'),
  section: T('Preposições, comparação, perguntas e tempo'),
  bibleRef: ['GEN.4.9', 'GEN.24.58', 'ISA.6.8', 'PSA.22.2', 'EXO.3.5'],
  body: C(`O hebraico bíblico não tem ponto de interrogação. Quem lê reconhece a pergunta pelas palavras.

## Pergunta de sim ou não

Põe-se {הֲ} (ha) colado à primeira palavra: {הֲשֹׁמֵר אָחִי אָנֹכִי} (hashomer aḥi anokhi) «sou eu guarda do meu irmão?». Não confunda com o artigo: este costuma trazer {הַ} ou {הָ}. {הֲלֹא} (halo) «não é que...?» espera um «sim».

## As palavras de pergunta

{מִי} (mi) «quem», {מָה} (ma) «o que», {אֵי} (e) e {אַיֵּה} (ayye) «onde», {לָמָּה} (lamma) e {מַדּוּעַ} (madduaʿ) «por que», {מָתַי} (matay) «quando», {אֵיךְ} (ekh) «como». A vogal de {מָה} varia: {מַה־טּוֹב} (mattov) «que é bom?».

## O «que» das relativas

{אֲשֶׁר} (asher) liga uma frase a um nome: {הָאָרֶץ אֲשֶׁר אַרְאֶךָּ} (haarets asher arekka) «a terra que te mostrarei». Ele não muda com gênero nem número.

## Com preposição

Quando há um nome antes de {אֲשֶׁר}, a preposição costuma ficar depois, com sufixo. Sem esse nome, ela pode se colar a {אֲשֶׁר}: {בַּאֲשֶׁר} (baasher) «onde». {הַמָּקוֹם אֲשֶׁר אַתָּה עוֹמֵד עָלָיו} (hammaqom asher atta ʿomed ʿalav), ao pé da letra «o lugar que tu estás sobre ele», é «o lugar onde estás».`),
  vocab: [
    V('מִי', 'מִי', 'quem'),
    V('מָה', 'מָה', 'o que'),
    V('אַיֵּה', 'אַיֵּה', 'onde'),
    V('לָמָּה', 'לָמָּה', 'por que, para quê'),
    V('מַדּוּעַ', 'מַדּוּעַ', 'por que'),
    V('מָתַי', 'מָתַי', 'quando'),
    V('אֵיךְ', 'אֵיךְ', 'como'),
    V('אֲשֶׁר', 'אֲשֶׁר', 'que, o qual'),
    V('אֱנוֹשׁ', 'אֱנוֹשׁ', 'ser humano, mortal'),
  ],
  rules: [
    { n: '1', text: T('{הֲ} na primeira palavra faz a pergunta de sim ou não.') },
    { n: '2', text: T('{מִי} pergunta por pessoas, {מָה} por coisas.') },
    { n: '3', text: T('{אֲשֶׁר} é o mesmo para masculino, feminino, singular e plural.') },
  ],
  notes: [
    { label: T('Responder «sim»'), text: T('Para dizer «sim», é comum repetir a palavra principal da pergunta. Em Gênesis 24:58 perguntam a Rebeca {הֲתֵלְכִי} (hatelekhi) «irás?», e ela responde {אֵלֵךְ} (elekh) «irei».') },
  ],
  examples: [
    { text: 'אֵי הֶבֶל אָחִיךָ', translit: 'e hevel aḥikha', gloss: T('Onde está Abel, teu irmão?') },
    { text: 'אֶת־מִי אֶשְׁלַח וּמִי יֵלֶךְ־לָנוּ', translit: 'et mi eshlaḥ umi yelekh lanu', gloss: T('A quem enviarei, e quem irá por nós?') },
    { text: 'אֵלִי אֵלִי לָמָה עֲזַבְתָּנִי', translit: 'eli eli lama ʿazavtani', gloss: T('Meu Deus, meu Deus, por que me abandonaste?') },
    { text: 'הַמָּקוֹם אֲשֶׁר אַתָּה עוֹמֵד עָלָיו', translit: 'hammaqom asher atta ʿomed ʿalav', gloss: T('O lugar onde estás.') },
  ],
  tables: [
    { caption: T('Palavras de pergunta'), head: [T('Hebraico'), T('Pergunta por')], rows: [['מִי', T('pessoa')], ['מָה', T('coisa')], ['אַיֵּה, אֵי', T('lugar')], ['מָתַי', T('tempo')], ['לָמָּה, מַדּוּעַ', T('motivo')], ['אֵיךְ', T('modo')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Qual destas frases é uma pergunta?'), options: [T('אָנֹכִי שֹׁמֵר'), T('הָאִישׁ הַשֹּׁמֵר'), T('הֲשֹׁמֵר אָחִי אָנֹכִי')], answer: 2, explanation: T('O {הֲ} colado à primeira palavra abre uma pergunta de sim ou não.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete com «quem»: {אֶת־}___ {אֶשְׁלַח} «a quem enviarei?».'), answer: 'מִי', hint: T('Duas letras; pergunta por pessoa.'), explanation: T('{מִי} não muda; é {אֶת־} que mostra que ele é o objeto.') },
    { kind: 'choose', prompt: T('Em {הַמָּקוֹם אֲשֶׁר אַתָּה עוֹמֵד עָלָיו}, a que se refere o sufixo de {עָלָיו}?'), options: [T('{אַתָּה} «tu»'), T('a Deus'), T('{הַמָּקוֹם} «o lugar»')], answer: 2, explanation: T('«Sobre ele» retoma o lugar: é assim que o hebraico diz «onde» ou «sobre o qual».') },
    { kind: 'match', prompt: T('Ligue a palavra ao sentido.'), pairs: [{ a: 'מָה', b: T('o que') }, { a: 'אַיֵּה', b: T('onde') }, { a: 'מָתַי', b: T('quando') }, { a: 'לָמָּה', b: T('por que') }], answer: [0, 1, 2, 3], explanation: T('{לָמָּה} junta {לְ} e {מָה}: «para quê?».') },
  ],
};
