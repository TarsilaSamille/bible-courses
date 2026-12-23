import { C, T, V } from '../shared.mts';

export default {
  id: 5,
  title: T('Os pronomes e o qatal'),
  subtitle: T('אֲנִי כָּתַבְתִּי'),
  section: T('Nomes, adjetivos e pronomes'),
  bibleRef: ['GEN.3.10', 'GEN.4.9', 'PSA.23.4'],
  body: C(`O verbo hebraico nasce de uma raiz, em geral de três consoantes: {כתב} traz a ideia de «escrever». O dicionário traz a forma de «ele» no qatal: {כָּתַב} (katav) «ele escreveu».

## O qatal

O qatal, também chamado perfeito, apresenta a ação como um todo. Muitas vezes se traduz pelo passado. A pessoa é indicada por um final: {כָּתַבְתִּי} (katavti) «escrevi», {כָּתַבְתָּ} (katavta) «escreveste», dito a um homem, {כָּתַבְתְּ} (katavt), dito a uma mulher.

## Ele e ela

«Ele» não tem final: {כָּתַב}. «Ela» termina em {־ָה}: {כָּתְבָה} (kateva). «Eles» e «elas» têm a mesma forma, em {־וּ}: {כָּתְבוּ} (katevu).

## Os pronomes

{אֲנִי} (ani) ou {אָנֹכִי} (anokhi) é «eu». Para «tu» há {אַתָּה} (atta), masculino, e {אַתְּ} (att), feminino. {הוּא} (hu) é «ele», {הִיא} (hi) é «ela». Como o final do verbo já mostra a pessoa, o pronome aparece para dar destaque ou em frases sem verbo: {אֲנִי יְהוָה} (ani Adonai) «eu sou o Senhor».

## Nem sempre passado

Com verbos de estado ou de saber, o qatal pode valer pelo presente: {יָדַעְתִּי} (yadaʿti) «soube» ou «sei».`),
  vocab: [
    V('כָּתַב', 'כָּתַב', 'escrever'),
    V('שָׁמַע', 'שָׁמַע', 'ouvir'),
    V('יָדַע', 'יָדַע', 'saber, conhecer'),
    V('שָׁמַר', 'שָׁמַר', 'guardar'),
    V('אָמַר', 'אָמַר', 'dizer'),
    V('בָּרָא', 'בָּרָא', 'criar'),
    V('אֲנִי', 'אֲנִי', 'eu'),
    V('אַתָּה', 'אַתָּה', 'tu (masculino)'),
    V('הוּא', 'הוּא', 'ele'),
    V('הִיא', 'הִיא', 'ela'),
  ],
  rules: [
    { n: '1', text: T('No qatal, a pessoa vem no fim do verbo.') },
    { n: '2', text: T('A forma de «ele», sem final, é a que está no dicionário.') },
    { n: '3', text: T('«Tu» tem uma forma para homem e outra para mulher.') },
  ],
  notes: [
    { label: T('Duas palavras para «eu»'), text: T('{אֲנִי} e {אָנֹכִי} querem dizer o mesmo. As duas aparecem na Bíblia.') },
  ],
  examples: [
    { text: 'אֶת־קֹלְךָ שָׁמַעְתִּי', translit: 'et qolekha shamaʿti', gloss: T('Ouvi a tua voz.') },
    { text: 'לֹא יָדַעְתִּי', translit: 'lo yadaʿti', gloss: T('Não sei.') },
    { text: 'כִּי־אַתָּה עִמָּדִי', translit: 'ki atta ʿimmadi', gloss: T('Porque tu estás comigo.') },
  ],
  tables: [
    { caption: T('Pronomes e qatal de «escrever»'), head: [T('Pessoa'), T('Pronome'), 'Qatal'], rows: [[T('eu'), 'אֲנִי', 'כָּתַבְתִּי'], [T('tu, masc.'), 'אַתָּה', 'כָּתַבְתָּ'], [T('tu, fem.'), 'אַתְּ', 'כָּתַבְתְּ'], [T('ele'), 'הוּא', 'כָּתַב'], [T('ela'), 'הִיא', 'כָּתְבָה'], [T('nós'), 'אֲנַחְנוּ', 'כָּתַבְנוּ'], [T('vós, masc.'), 'אַתֶּם', 'כְּתַבְתֶּם'], [T('vós, fem.'), 'אַתֵּן', 'כְּתַבְתֶּן'], [T('eles'), 'הֵם', 'כָּתְבוּ'], [T('elas'), 'הֵנָּה', 'כָּתְבוּ']] },
  ],
  exercise: { kind: 'choose', prompt: T('Quem escreveu em {כָּתְבָה}?'), options: [T('ele'), T('eu'), T('ela')], answer: 2, explanation: T('O final {־ָה} no qatal marca «ela».') },
  exercises: [
    { kind: 'fill', prompt: T('Ponha {שָׁמַע} «ouvir» na forma de «eu», no qatal: ___'), answer: 'שָׁמַעְתִּי', hint: T('Use o final que está em «escrevi».'), explanation: T('O final de «eu» é {־תִּי}.') },
    { kind: 'choose', prompt: T('Um homem fala com uma mulher. Que «tu» ele usa?'), options: [T('אַתָּה'), T('אַתֶּם'), T('אַתְּ')], answer: 2, explanation: T('Conta o gênero da pessoa com quem se fala: {אַתְּ} é feminino singular.') },
    { kind: 'match', prompt: T('Ligue o verbo à pessoa.'), pairs: [{ a: 'שָׁמַרְתִּי', b: T('eu') }, { a: 'שָׁמַר', b: T('ele') }, { a: 'שָׁמַרְנוּ', b: T('nós') }, { a: 'שָׁמְרוּ', b: T('eles, elas') }], answer: [0, 1, 2, 3], explanation: T('Os finais são {־תִּי}, nenhum, {־נוּ} e {־וּ}.') },
  ],
};
