import { C, T, V } from '../shared.mts';

export default {
  id: 30,
  title: T('A ordem da frase'),
  subtitle: T('בָּרָא אֱלֹהִים; יְהוָה הוּא הָאֱלֹהִים'),
  section: T('A frase'),
  bibleRef: ['GEN.1.5', 'GEN.27.22', 'GEN.13.12', '1KI.18.39'],
  body: C(`Há dois tipos de frase em hebraico: a que tem verbo e a que não tem.

## A frase com verbo

O verbo costuma vir primeiro, depois o sujeito e o objeto: {בָּרָא אֱלֹהִים אֵת הַשָּׁמַיִם} (bara elohim et hashshamayim) «Deus criou os céus». O verbo já traz a pessoa em sua forma, e por isso o sujeito pode faltar: {וַיֹּאמֶר} (vayyomer) é «e ele disse».

## Quando outra coisa vem primeiro

Se o sujeito ou o objeto passa para a frente, há uma razão: destaque, contraste ou um assunto novo. Em Gênesis 13:12, {אַבְרָם יָשַׁב … וְלוֹט יָשַׁב} (avram yashav … velot yashav) põe Abrão e Ló frente a frente: «Abrão morou aqui, mas Ló morou ali».

## A frase sem verbo

Ela liga dois termos e em geral se traduz com «ser»: {הַקֹּל קוֹל יַעֲקֹב} (haqqol qol yaʿaqov) «a voz é voz de Jacó». Às vezes um pronome entra no meio: {יְהוָה הוּא הָאֱלֹהִים} (Adonai hu haelohim) «o Senhor, ele é Deus».

## O tempo

A frase sem verbo não diz o tempo. Para o passado ou o futuro pode-se usar {הָיָה} (haya).`),
  vocab: [
    V('קוֹל', 'קוֹל', 'voz, som'),
    V('יָשַׁב', 'יָשַׁב', 'sentar-se, morar'),
    V('קָרָא', 'קָרָא', 'chamar, ler'),
    V('הֵם', 'הֵם', 'eles'),
    V('אֲנַחְנוּ', 'אֲנַחְנוּ', 'nós'),
    V('צֹאן', 'צֹאן', 'rebanho, ovelhas'),
    V('לֵב', 'לֵב', 'coração'),
    V('פֶּה', 'פֶּה', 'boca'),
  ],
  rules: [
    { n: '1', text: T('Ordem mais comum com verbo: verbo, sujeito, objeto.') },
    { n: '2', text: T('Sujeito ou objeto antes do verbo: procure destaque, contraste ou assunto novo.') },
    { n: '3', text: T('Frase sem verbo: traduza em geral com «é», «são», «era», conforme o contexto.') },
  ],
  notes: [
    { label: T('Chamar de quê?'), text: T('Com {קָרָא} (qara), «chamar», quem recebe o nome vem com {לְ}: {וַיִּקְרָא אֱלֹהִים לָאוֹר יוֹם} (vayyiqra elohim laor yom) é «e Deus chamou à luz dia».') },
  ],
  examples: [
    { text: 'וַיִּקְרָא אֱלֹהִים לָאוֹר יוֹם וְלַחֹשֶׁךְ קָרָא לָיְלָה', translit: 'vayyiqra elohim laor yom velaḥoshekh qara layela', gloss: T('E Deus chamou à luz dia, e à escuridão chamou noite.') },
    { text: 'הַקֹּל קוֹל יַעֲקֹב', translit: 'haqqol qol yaʿaqov', gloss: T('A voz é a voz de Jacó.') },
    { text: 'אַבְרָם יָשַׁב בְּאֶרֶץ־כְּנָעַן וְלוֹט יָשַׁב בְּעָרֵי הַכִּכָּר', translit: 'avram yashav beerets kenaʿan velot yashav beʿare hakkikkar', gloss: T('Abrão morou na terra de Canaã, e Ló morou nas cidades da planície.') },
    { text: 'יְהוָה הוּא הָאֱלֹהִים', translit: 'Adonai hu haelohim', gloss: T('O Senhor, ele é Deus.') },
  ],
  tables: [
    { caption: T('Dois tipos de frase'), head: [T('Tipo'), T('Exemplo'), T('Sentido')], rows: [[T('com verbo'), 'בָּרָא אֱלֹהִים', T('Deus criou')], [T('sem verbo, nome + nome'), 'אַתָּה הָאִישׁ', T('tu és o homem')], [T('sem verbo, nome + adjetivo'), 'הָאִישׁ טוֹב', T('o homem é bom')], [T('com pronome no meio'), 'יְהוָה הוּא הָאֱלֹהִים', T('o Senhor, ele é Deus')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Em Gênesis 1:5, por que {לַחֹשֶׁךְ} vem antes de {קָרָא}?'), options: [T('para contrastar com a luz'), T('porque é o sujeito'), T('porque é uma pergunta')], answer: 0, explanation: T('A frase opõe luz e escuridão, dia e noite; o sujeito continua sendo Deus.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete com o pronome «ele»: {יְהוָה} ___ {הָאֱלֹהִים}'), answer: 'הוּא', hint: T('Três letras, entre os dois termos da frase.'), explanation: T('O pronome retoma o sujeito e o liga ao outro termo.') },
    { kind: 'choose', prompt: T('Qual destas frases não tem verbo?'), options: [T('אַתָּה הָאִישׁ'), T('בָּרָא אֱלֹהִים'), T('וַיֵּלֶךְ אַבְרָם')], answer: 0, explanation: T('«Tu és o homem»: um pronome e um nome, sem verbo «ser».') },
    { kind: 'match', prompt: T('Ligue a frase ao sentido.'), pairs: [{ a: 'וַיֵּלֶךְ אַבְרָם', b: T('e Abrão foi') }, { a: 'הָאִישׁ טוֹב', b: T('o homem é bom') }, { a: 'אֲנִי יְהוָה', b: T('eu sou o Senhor') }, { a: 'בָּרָא אֱלֹהִים', b: T('Deus criou') }], answer: [0, 1, 2, 3], explanation: T('Com verbo, o sujeito vem depois dele; sem verbo, os termos ficam lado a lado.') },
  ],
};
