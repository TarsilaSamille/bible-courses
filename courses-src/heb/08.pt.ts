import { C, T, V } from '../shared.mts';

export default {
  id: 8,
  title: T('Os sufixos: «meu», «teu», «nosso»'),
  subtitle: T('סוּסִי, סוּסֵנוּ, אָבִינוּ'),
  section: T('Primeiros textos'),
  bibleRef: ['PSA.27.1', 'PSA.119.105', 'RUT.1.16', 'ISA.9.6'],
  body: C(`«Meu», «teu» e «nosso» não são palavras à parte: são finais presos ao nome. Eles se chamam sufixos pronominais.

## No nome singular

{סוּס} (sus) «cavalo»: {סוּסִי} (susi) «meu cavalo», {סוּסְךָ} (susekha) «teu cavalo», dito a um homem, {סוּסֵךְ} (susekh), dito a uma mulher, {סוּסוֹ} (suso) «o cavalo dele», {סוּסָהּ} (susah) «o cavalo dela», {סוּסֵנוּ} (susenu) «nosso cavalo».

## No nome plural

Um {י} aparece antes do sufixo: {סוּסַי} (susay) «meus cavalos», {סוּסֶיךָ} (susekha) «teus cavalos», {סוּסָיו} (susav) «os cavalos dele», {סוּסֵינוּ} (susenu) «nossos cavalos».

## Já é definido

O nome com sufixo é definido e não leva artigo. O adjetivo que o acompanha leva: {סוּסִי הַטּוֹב} (susi hattov) «meu cavalo bom».

## Com preposições

Os mesmos finais se juntam às preposições: {לִי} (li) «a mim», {לְךָ} (lekha) «a ti», {לוֹ} (lo) «a ele», {לָנוּ} (lanu) «a nós». Com {לְ} se diz também posse, pois o hebraico não tem um verbo «ter»: {לִי סוּס} (li sus) «tenho um cavalo», ao pé da letra «a mim um cavalo».`),
  vocab: [
    V('אָב', 'אָב', 'pai'),
    V('אֵם', 'אֵם', 'mãe'),
    V('אָח', 'אָח', 'irmão'),
    V('נֵר', 'נֵר', 'lâmpada'),
    V('רֶגֶל', 'רֶגֶל', 'pé'),
    V('יֵשַׁע', 'יֵשַׁע', 'salvação'),
    V('קוֹל', 'קוֹל', 'voz, som'),
    V('נֶפֶשׁ', 'נֶפֶשׁ', 'vida, alma, pessoa'),
    V('לְ', 'לְ', 'a, para'),
  ],
  rules: [
    { n: '1', text: T('{־ִי} «meu», {־ְךָ} «teu», {־וֹ} «dele», {־ָהּ} «dela», {־ֵנוּ} «nosso».') },
    { n: '2', text: T('Um {י} antes do sufixo costuma indicar que as coisas possuídas são várias.') },
    { n: '3', text: T('O nome com sufixo não recebe artigo.') },
  ],
  notes: [
    { label: T('Pai e irmão'), text: T('{אָב} e {אָח} (aḥ) «irmão» ganham um {י} mesmo no singular: {אָבִי} (avi) «meu pai», {אָבִיךָ} (avikha) «teu pai», {אָבִינוּ} (avinu) «nosso pai», {אָחִיךָ} (aḥikha) «teu irmão».') },
  ],
  examples: [
    { text: 'יְהוָה אוֹרִי וְיִשְׁעִי', translit: 'Adonai ori veyishʿi', gloss: T('O Senhor é a minha luz e a minha salvação.') },
    { text: 'נֵר־לְרַגְלִי דְבָרֶךָ', translit: 'ner leragli devarekha', gloss: T('Lâmpada para o meu pé é a tua palavra.') },
    { text: 'עַמֵּךְ עַמִּי וֵאלֹהַיִךְ אֱלֹהָי', translit: 'ʿammekh ʿammi velohayikh elohay', gloss: T('O teu povo é o meu povo, e o teu Deus é o meu Deus.') },
    { text: 'בֵּן נִתַּן־לָנוּ', translit: 'ben nittan lanu', gloss: T('Um filho nos foi dado.') },
  ],
  tables: [
    { caption: T('Os sufixos com um nome e com uma preposição'), head: [T('Pessoa'), T('Um cavalo'), T('Vários'), 'לְ'], rows: [[T('eu'), 'סוּסִי', 'סוּסַי', 'לִי'], [T('tu, masc.'), 'סוּסְךָ', 'סוּסֶיךָ', 'לְךָ'], [T('tu, fem.'), 'סוּסֵךְ', 'סוּסַיִךְ', 'לָךְ'], [T('ele'), 'סוּסוֹ', 'סוּסָיו', 'לוֹ'], [T('ela'), 'סוּסָהּ', 'סוּסֶיהָ', 'לָהּ'], [T('nós'), 'סוּסֵנוּ', 'סוּסֵינוּ', 'לָנוּ'], [T('vós, masc.'), 'סוּסְכֶם', 'סוּסֵיכֶם', 'לָכֶם'], [T('eles'), 'סוּסָם', 'סוּסֵיהֶם', 'לָהֶם']] },
  ],
  exercise: { kind: 'choose', prompt: T('O que quer dizer {סוּסוֹ}?'), options: [T('o cavalo dela'), T('meu cavalo'), T('o cavalo dele')], answer: 2, explanation: T('{־וֹ} no fim é «dele»; «dela» seria {־ָהּ}.') },
  exercises: [
    { kind: 'fill', prompt: T('Escreva «minha voz», a partir de {קוֹל}: ___'), answer: ['קוֹלִי', 'קֹלִי'], hint: T('Só se acrescenta uma letra.'), explanation: T('O sufixo de «meu, minha» é {־ִי}.') },
    { kind: 'choose', prompt: T('Qual destas formas fala de vários cavalos?'), options: [T('סוּסֵנוּ'), T('סוּסָם'), T('סוּסֵינוּ')], answer: 2, explanation: T('O {י} antes de {־נוּ} mostra que são vários: «nossos cavalos».') },
    { kind: 'match', prompt: T('Ligue a forma ao sentido.'), pairs: [{ a: 'לִי', b: T('a mim') }, { a: 'לָנוּ', b: T('a nós') }, { a: 'לוֹ', b: T('a ele') }, { a: 'לָהּ', b: T('a ela') }], answer: [0, 1, 2, 3], explanation: T('São os mesmos finais do nome, agora presos a {לְ}.') },
  ],
};
