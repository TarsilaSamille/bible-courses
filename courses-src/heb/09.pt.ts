import { C, T, V } from '../shared.mts';

export default {
  id: 9,
  title: T('O yiqtol e os verbos mais comuns'),
  subtitle: T('יִכְתֹּב, יֹאמַר, יִהְיֶה'),
  section: T('Verbos e números'),
  bibleRef: ['EXO.3.14', 'EXO.15.18', '1SA.16.7'],
  body: C(`Ao lado do qatal existe outra forma, o yiqtol, também chamado imperfeito. Nele a pessoa vem no começo do verbo: {יִכְתֹּב} (yikhtov) «ele escreverá».

## Os prefixos

{א} é «eu»: {אֶכְתֹּב} (ekhtov). {נ} é «nós»: {נִכְתֹּב} (nikhtov). {י} é «ele», e {ת} serve para «tu» e para «ela»: {תִּכְתֹּב} (tikhtov) pode ser «tu escreverás», dito a um homem, ou «ela escreverá». No plural há também um final: {יִכְתְּבוּ} (yikhtevu) «eles escreverão».

## O que ele exprime

O yiqtol fala do que ainda não está completo: o futuro, o que se costuma fazer, o que pode ou deve acontecer. Por isso também serve para proibir: {לֹא תִּגְנֹב} (lo tignov) «não furtarás».

## Os verbos mais usados

Vários dos verbos mais comuns perdem uma letra ou mudam de vogal no yiqtol. {הָלַךְ} (halakh) «ir» faz {יֵלֵךְ} (yelekh). {נָתַן} (natan) «dar» faz {יִתֵּן} (yitten). {אָמַר} (amar) «dizer» faz {יֹאמַר} (yomar). {הָיָה} (haya) «ser» faz {יִהְיֶה} (yihye). Como são muito frequentes, vale a pena decorá-los.`),
  vocab: [
    V('הָלַךְ', 'הָלַךְ', 'ir, andar'),
    V('בָּא', 'בּוֹא', 'vir, entrar'),
    V('נָתַן', 'נָתַן', 'dar'),
    V('אָכַל', 'אָכַל', 'comer'),
    V('רָאָה', 'רָאָה', 'ver'),
    V('עָשָׂה', 'עָשָׂה', 'fazer'),
    V('מָלַךְ', 'מָלַךְ', 'reinar'),
    V('גָּנַב', 'גָּנַב', 'furtar'),
    V('עוֹלָם', 'עוֹלָם', 'eternidade, tempo sem fim'),
  ],
  rules: [
    { n: '1', text: T('No yiqtol, a pessoa vem na frente do verbo.') },
    { n: '2', text: T('{א} «eu», {ת} «tu» ou «ela», {י} «ele», {נ} «nós».') },
    { n: '3', text: T('O yiqtol pode ser futuro, costume, possibilidade ou dever; o contexto diz qual.') },
  ],
  notes: [
    { label: T('«Eu sou o que sou»'), text: T('Em Êxodo 3:14, {אֶהְיֶה} (ehye) é o yiqtol de {הָיָה} na forma de «eu». Por isso se traduz tanto «eu sou» quanto «eu serei».') },
  ],
  examples: [
    { text: 'יְהוָה יִמְלֹךְ לְעֹלָם וָעֶד', translit: 'Adonai yimlokh leʿolam vaʿed', gloss: T('O Senhor reinará para todo o sempre.') },
    { text: 'אֶהְיֶה אֲשֶׁר אֶהְיֶה', translit: 'ehye asher ehye', gloss: T('Eu sou o que sou.') },
    { text: 'הָאָדָם יִרְאֶה לַעֵינַיִם וַיהוָה יִרְאֶה לַלֵּבָב', translit: 'haadam yire laʿenayim vadonai yire lallevav', gloss: T('O ser humano vê o exterior, mas o Senhor vê o coração.') },
  ],
  tables: [
    { caption: T('O yiqtol de «escrever»'), head: [T('Pessoa'), 'Singular', 'Plural'], rows: [[T('1ª'), 'אֶכְתֹּב', 'נִכְתֹּב'], [T('2ª masc.'), 'תִּכְתֹּב', 'תִּכְתְּבוּ'], [T('2ª fem.'), 'תִּכְתְּבִי', 'תִּכְתֹּבְנָה'], [T('3ª masc.'), 'יִכְתֹּב', 'יִכְתְּבוּ'], [T('3ª fem.'), 'תִּכְתֹּב', 'תִּכְתֹּבְנָה']] },
    { caption: T('Verbos comuns na forma de «ele»'), head: [T('Sentido'), 'Qatal', 'Yiqtol'], rows: [[T('ir'), 'הָלַךְ', 'יֵלֵךְ'], [T('vir'), 'בָּא', 'יָבוֹא'], [T('dar'), 'נָתַן', 'יִתֵּן'], [T('dizer'), 'אָמַר', 'יֹאמַר'], [T('comer'), 'אָכַל', 'יֹאכַל'], [T('ver'), 'רָאָה', 'יִרְאֶה'], [T('fazer'), 'עָשָׂה', 'יַעֲשֶׂה'], [T('ser'), 'הָיָה', 'יִהְיֶה']] },
  ],
  exercise: { kind: 'choose', prompt: T('{תִּכְתֹּב} pode ser «tu escreverás» e também:'), options: [T('ela escreverá'), T('eu escreverei'), T('nós escreveremos')], answer: 0, explanation: T('O prefixo {ת} serve para «tu» e para «ela».') },
  exercises: [
    { kind: 'fill', prompt: T('Como {יִכְתֹּב}, forme «ele guardará», de {שָׁמַר}: ___'), answer: ['יִשְׁמֹר', 'יִשְׁמוֹר'], hint: T('Ponha o prefixo de «ele» antes das três letras da raiz.'), explanation: T('O prefixo {יִ} mais a raiz {שׁמר} dá {יִשְׁמֹר}.') },
    { kind: 'choose', prompt: T('Qual destas formas é «nós»?'), options: [T('נִשְׁמֹר'), T('אֶשְׁמֹר'), T('יִשְׁמְרוּ')], answer: 0, explanation: T('{נ} é o prefixo de «nós»: «guardaremos».') },
    { kind: 'match', prompt: T('Ligue o qatal ao yiqtol do mesmo verbo.'), pairs: [{ a: 'הָלַךְ', b: 'יֵלֵךְ' }, { a: 'נָתַן', b: 'יִתֵּן' }, { a: 'אָמַר', b: 'יֹאמַר' }, { a: 'הָיָה', b: 'יִהְיֶה' }], answer: [0, 1, 2, 3], explanation: T('Em {יֵלֵךְ} some o {ה}, e em {יִתֵּן} o {נ} se funde na letra seguinte.') },
  ],
};
