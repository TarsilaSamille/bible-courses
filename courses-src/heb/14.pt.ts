import { C, T, V } from '../shared.mts';

export default {
  id: 14,
  title: T('As letras guturais'),
  subtitle: T('א ה ח ע, e com elas ר'),
  section: T('Outras formas do verbo e guturais'),
  bibleRef: ['GEN.1.28', 'PSA.4.4', 'JOS.24.15'],
  body: C(`{א}, {ה}, {ח} e {ע} são letras de garganta. Elas mudam as vogais ao redor, e isso explica muitas formas que parecem irregulares.

## Não se dobram

Elas não aceitam o dagesh que dobra. {ר} também não. Em troca, a vogal anterior pode se alongar: {הָאִישׁ} (haish) «o homem». No Piel, {קִדַּשׁ} (qiddash) tem dagesh, mas {בֵּרַךְ} (berakh) «abençoou» não tem, e o «i» vira «e».

## Gostam do «a»

Perto delas a vogal muitas vezes é «a»: {יִכְתֹּב} (yikhtov) «escreverá», mas {יִשְׁמַע} (yishmaʿ) «ouvirá», por causa do {ע} final.

## Pedem uma vogal brevíssima

Onde outras letras têm sheva que se pronuncia, elas costumam ter um hatef, o sheva junto de uma vogal: {עֲבָדִים} (ʿavadim) «servos», {אֱלֹהִים} (elohim) «Deus», {חֳלִי} (ḥoli) «doença». No yiqtol isso aparece em {יַעֲבֹד} (yaʿavod) «servirá» e {יַעֲמֹד} (yaʿamod) «ficará de pé».

## O «a» escapado

No fim da palavra, depois de vogal longa que não é «a», {ח} e {ע} ganham um «a» lido antes delas: {רוּחַ} (ruaḥ) «espírito», {שֹׁמֵעַ} (shomeaʿ) «que ouve».`),
  vocab: [
    V('עָבַד', 'עָבַד', 'servir, trabalhar'),
    V('עָמַד', 'עָמַד', 'ficar de pé'),
    V('בֵּרַךְ', 'בֵּרַךְ', 'abençoar'),
    V('בָּחַר', 'בָּחַר', 'escolher'),
    V('חֲלוֹם', 'חֲלוֹם', 'sonho'),
    V('חֳלִי', 'חֳלִי', 'doença'),
    V('חֶסֶד', 'חֶסֶד', 'amor leal, bondade'),
    V('אֲדָמָה', 'אֲדָמָה', 'solo, terra'),
    V('אֱמֶת', 'אֱמֶת', 'verdade, firmeza'),
  ],
  rules: [
    { n: '1', text: T('{א}, {ה}, {ח}, {ע} e {ר} em geral não levam dagesh.') },
    { n: '2', text: T('Com gutural, espere «a» onde o verbo comum tem outra vogal: {יִשְׁמַע}.') },
    { n: '3', text: T('Os três hatef são {ֲ} «a», {ֱ} «e» e {ֳ} «o», todos muito breves.') },
  ],
  notes: [
    { label: T('O caso do ר'), text: T('{ר} se comporta como as guturais só em parte: em geral não se dobra e às vezes atrai o «a», mas aceita o sheva comum, como em {בָּרְכוּ} (barekhu) «bendizei».') },
  ],
  examples: [
    { text: 'וַיְבָרֶךְ אֹתָם אֱלֹהִים', translit: 'vayevarekh otam elohim', gloss: T('E Deus os abençoou.') },
    { text: 'יְהוָה יִשְׁמַע בְּקָרְאִי אֵלָיו', translit: 'Adonai yishmaʿ beqori elav', gloss: T('O Senhor ouvirá quando eu o chamar.') },
    { text: 'וְאָנֹכִי וּבֵיתִי נַעֲבֹד אֶת־יְהוָה', translit: 'veanokhi uveti naʿavod et Adonai', gloss: T('Mas eu e a minha casa serviremos ao Senhor.') },
  ],
  tables: [
    { caption: T('Verbo comum e verbo com gutural'), head: [T('O que muda'), T('Comum'), T('Com gutural')], rows: [[T('«a» no lugar de «o»'), 'יִכְתֹּב', 'יִשְׁמַע'], [T('hatef depois do prefixo'), 'יִכְתֹּב', 'יַעֲמֹד'], [T('hatef no lugar do sheva'), 'כָּתְבוּ', 'בָּחֲרוּ'], [T('sem dagesh no Piel'), 'קִדַּשׁ', 'בֵּרַךְ']] },
  ],
  exercise: { kind: 'choose', prompt: T('Por que {בֵּרַךְ} não tem dagesh na letra do meio?'), options: [T('o verbo é Qal'), T('a palavra é plural'), T('{ר} não se dobra')], answer: 2, explanation: T('É Piel, mas {ר} recusa o dagesh, e a vogal antes dele se alonga.') },
  exercises: [
    { kind: 'fill', prompt: T('Como {יַעֲבֹד}, forme «ele ficará de pé», de {עָמַד}: ___'), answer: ['יַעֲמֹד', 'יַעֲמוֹד'], hint: T('Prefixo de «ele» mais as três letras da raiz.'), explanation: T('O {ע} pede o hatef, e o prefixo recebe «a».') },
    { kind: 'choose', prompt: T('Qual destas palavras tem hatef?'), options: [T('מֶלֶךְ'), T('בְּרִית'), T('חֲלוֹם')], answer: 2, explanation: T('O sinal sob o {ח} junta sheva e pataḥ: é um «a» brevíssimo.') },
    { kind: 'match', prompt: T('Ligue cada forma ao efeito da gutural.'), pairs: [{ a: 'הָאִישׁ', b: T('falta o dagesh do artigo') }, { a: 'יִשְׁמַע', b: T('última vogal «a» em vez de «o»') }, { a: 'רוּחַ', b: T('«a» lido antes da última letra') }, { a: 'עֲבָדִים', b: T('hatef na primeira letra') }], answer: [0, 1, 2, 3], explanation: T('São os quatro hábitos dessas letras.') },
  ],
};
