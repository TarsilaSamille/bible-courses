import { C, T, V } from '../shared.mts';

export default {
  id: 17,
  title: T('Ordem, desejo e proibição'),
  subtitle: T('שְׁמֹר, נֵלְכָה, אַל־תִּירָא'),
  section: T('Outras formas do verbo e guturais'),
  bibleRef: ['GEN.12.1', 'GEN.15.1', 'GEN.1.26', 'PSA.118.24'],
  body: C(`Para mandar, desejar e proibir, o hebraico parte do yiqtol e o modifica um pouco.

## A ordem

O imperativo é, em geral, o yiqtol de «tu» sem o prefixo: {תִּשְׁמֹר} (tishmor) «guardarás», {שְׁמֹר} (shemor) «guarda!». Para uma mulher, {שִׁמְרִי} (shimri); para vários, {שִׁמְרוּ} (shimru). De {הָלַךְ} vem {לֵךְ} (lekh) «vai!».

## «Vamos»

Na primeira pessoa, um {־ָה} no fim exprime vontade: {נֵלְכָה} (nelekha) «vamos». Essa forma se chama coortativo. Em verbos como {עָשָׂה} o final não muda, e {נַעֲשֶׂה} (naʿase) pode ser «faremos» ou «façamos».

## «Que ele faça»

O jussivo é o desejo ou a ordem sobre «ele» ou «ela». Muitas vezes é igual ao yiqtol; em alguns verbos é mais curto: {יְהִי} (yehi) «haja», ao lado de {יִהְיֶה} (yihye) «haverá».

## Proibir

O imperativo não se nega. Usa-se {אַל} (al) com essa forma curta, para um pedido do momento: {אַל־תִּירָא} (al tira) «não temas». Já {לֹא} (lo) com o yiqtol costuma dar uma regra permanente: {לֹא תִּגְנֹב} (lo tignov) «não furtarás».`),
  vocab: [
    V('אַל', 'אַל', 'não (em pedidos)'),
    V('יָרֵא', 'יָרֵא', 'temer'),
    V('לֵךְ', 'הָלַךְ', 'vai!'),
    V('שְׁמֹר', 'שָׁמַר', 'guarda!'),
    V('שָׂמַח', 'שָׂמֵחַ', 'alegrar-se'),
    V('חָזַק', 'חָזַק', 'ser forte'),
    V('נָא', 'נָא', 'por favor, pois'),
    V('צֶלֶם', 'צֶלֶם', 'imagem'),
    V('מָגֵן', 'מָגֵן', 'escudo'),
  ],
  rules: [
    { n: '1', text: T('Imperativo = yiqtol de «tu» sem o {ת}.') },
    { n: '2', text: T('{אַל} + forma curta do yiqtol: «não faças» agora. {לֹא} + yiqtol: «não farás», regra.') },
    { n: '3', text: T('{־ָה} no fim da primeira pessoa: «vamos», «quero».') },
  ],
  notes: [
    { label: T('Uma ordem com «para ti»'), text: T('Em Gênesis 12:1, {לֶךְ־לְךָ} (lekh lekha) é ao pé da letra «vai para ti». O {לְךָ} dá um tom pessoal à ordem e se reflete em «vai-te».') },
  ],
  examples: [
    { text: 'לֶךְ־לְךָ מֵאַרְצְךָ', translit: 'lekh lekha meartsekha', gloss: T('Sai da tua terra.') },
    { text: 'אַל־תִּירָא אַבְרָם', translit: 'al tira avram', gloss: T('Não temas, Abrão.') },
    { text: 'נַעֲשֶׂה אָדָם בְּצַלְמֵנוּ', translit: 'naʿase adam betsalmenu', gloss: T('Façamos o ser humano à nossa imagem.') },
    { text: 'נָגִילָה וְנִשְׂמְחָה בוֹ', translit: 'nagila venismeḥa vo', gloss: T('Exultemos e alegremo-nos nele.') },
  ],
  tables: [
    { caption: T('Mandar e proibir, com «guardar»'), head: [T('A quem'), T('Ordem'), T('Proibição')], rows: [[T('um homem'), 'שְׁמֹר', 'אַל־תִּשְׁמֹר'], [T('uma mulher'), 'שִׁמְרִי', 'אַל־תִּשְׁמְרִי'], [T('vários'), 'שִׁמְרוּ', 'אַל־תִּשְׁמְרוּ']] },
  ],
  exercise: { kind: 'choose', prompt: T('Qual frase dá uma regra permanente?'), options: [T('אַל־תִּירָא'), T('לֵךְ'), T('לֹא תִּגְנֹב')], answer: 2, explanation: T('{לֹא} com o yiqtol é o modo dos mandamentos: «não furtarás».') },
  exercises: [
    { kind: 'fill', prompt: T('De {תִּשְׁמֹר} «guardarás», faça a ordem a um homem: ___ «guarda!».'), answer: ['שְׁמֹר', 'שְׁמוֹר'], hint: T('Tire o prefixo.'), explanation: T('Sem o {ת} ficam as três letras da raiz.') },
    { kind: 'choose', prompt: T('O que quer dizer {נֵלְכָה}?'), options: [T('fomos'), T('vai!'), T('vamos')], answer: 2, explanation: T('O {נ} é «nós», e o {־ָה} do fim exprime vontade.') },
    { kind: 'match', prompt: T('Ligue a forma à pessoa a quem se fala.'), pairs: [{ a: 'שְׁמֹר', b: T('um homem') }, { a: 'שִׁמְרִי', b: T('uma mulher') }, { a: 'שִׁמְרוּ', b: T('vários homens') }], answer: [0, 1, 2], explanation: T('{־ִי} marca o feminino singular e {־וּ} o plural, como no yiqtol.') },
  ],
};
