import { C, T, V } from '../shared.mts';

export default {
  id: 26,
  title: T('Os advérbios'),
  subtitle: T('מְאֹד, שָׁם, הַיּוֹם'),
  section: T('Advérbio e negação'),
  bibleRef: ['GEN.1.7', 'GEN.12.5', 'GEN.15.1', 'PSA.121.6'],
  body: C(`O advérbio diz como, onde, quando ou quanto. O hebraico não tem um final próprio para ele, como o nosso «-mente», e por isso o tira de vários lugares.

## Palavras que já são advérbios

{מְאֹד} (meod) «muito», {שָׁם} (sham) «ali», {פֹּה} (po) «aqui», {כֹּה} (ko) e {כֵּן} (ken) «assim», {עַתָּה} (ʿatta) «agora», {אָז} (az) «então», {עוֹד} (ʿod) «ainda, mais». {מְאֹד} vem depois do adjetivo: {טוֹב מְאֹד} (tov meod) «muito bom».

## Um nome usado como advérbio

{הַיּוֹם} (hayyom) «hoje» é «o dia». Com {בְּ}, um nome diz de que modo: {בְּשָׁלוֹם} (beshalom) «em paz».

## O final ־ָם

Algumas palavras o têm: {יוֹמָם} (yomam) «de dia», {חִנָּם} (ḥinnam) «de graça, sem motivo».

## Para onde

Um {־ָה} sem acento tônico no fim indica direção: {אֶרֶץ} (erets) «terra», {אַרְצָה} (artsa) «para a terra»; {שָׁמָּה} (shamma) «para ali».

## Um verbo que faz de advérbio

{שָׁב} (shav) «voltar» junto de outro verbo pode querer dizer «de novo»: {וַיָּשָׁב וַיִּשְׁלַח} (vayyashov vayyishlaḥ) «e enviou de novo».`),
  vocab: [
    V('שָׁם', 'שָׁם', 'ali, lá'),
    V('פֹּה', 'פֹּה', 'aqui'),
    V('כֵּן', 'כֵּן', 'assim'),
    V('עַתָּה', 'עַתָּה', 'agora'),
    V('אָז', 'אָז', 'então'),
    V('עוֹד', 'עוֹד', 'ainda, mais'),
    V('יוֹמָם', 'יוֹמָם', 'de dia'),
    V('חִנָּם', 'חִנָּם', 'de graça, sem motivo'),
    V('הַרְבֵּה', 'הַרְבֵּה', 'muito, em quantidade'),
    V('מְעַט', 'מְעַט', 'pouco'),
  ],
  rules: [
    { n: '1', text: T('{מְאֹד} vem depois da palavra que reforça.') },
    { n: '2', text: T('{־ָה} sem acento tônico no fim = «para, em direção a».') },
    { n: '3', text: T('{בְּ} + nome pode valer por um advérbio de modo.') },
  ],
  notes: [
    { label: T('Dois {־ָה} diferentes'), text: T('O {־ָה} do feminino é tônico: {טוֹבָה} (tova). O de direção não é: em {אַרְצָה} a força fica no começo, ÁRtsa.') },
  ],
  examples: [
    { text: 'וַיְהִי־כֵן', translit: 'vayehi khen', gloss: T('E assim foi.') },
    { text: 'וַיֵּצְאוּ לָלֶכֶת אַרְצָה כְּנַעַן', translit: 'vayyetseu lalekhet artsa kenaʿan', gloss: T('E saíram para ir à terra de Canaã.') },
    { text: 'שְׂכָרְךָ הַרְבֵּה מְאֹד', translit: 'sekharekha harbe meod', gloss: T('A tua recompensa é muito grande.') },
    { text: 'יוֹמָם הַשֶּׁמֶשׁ לֹא־יַכֶּכָּה', translit: 'yomam hashshemesh lo yakkekka', gloss: T('De dia o sol não te ferirá.') },
  ],
  tables: [
    { caption: T('Advérbios comuns'), head: [T('Pergunta'), T('Hebraico'), T('Sentido')], rows: [[T('onde?'), 'פֹּה, שָׁם', T('aqui, ali')], [T('quando?'), 'עַתָּה, אָז', T('agora, então')], [T('como?'), 'כֹּה, כֵּן', T('assim')], [T('quanto?'), 'מְאֹד, מְעַט', T('muito, pouco')]] },
  ],
  exercise: { kind: 'choose', prompt: T('O que mostra o final de {אַרְצָה}?'), options: [T('feminino: «terra boa»'), T('posse: «minha terra»'), T('direção: «para a terra»')], answer: 2, explanation: T('É o {־ָה} sem acento tônico, que indica para onde se vai.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete com «muito»: {טוֹב} ___ «muito bom».'), answer: 'מְאֹד', hint: T('Está no fim da criação, em Gênesis 1:31.'), explanation: T('Em hebraico esse advérbio vem depois do adjetivo.') },
    { kind: 'choose', prompt: T('Como se diz «de dia»?'), options: [T('יוֹמַיִם'), T('יָמִים'), T('יוֹמָם')], answer: 2, explanation: T('O final {־ָם} faz o advérbio; {יוֹמַיִם} é «dois dias» e {יָמִים} é «dias».') },
    { kind: 'match', prompt: T('Ligue o advérbio ao sentido.'), pairs: [{ a: 'שָׁם', b: T('ali') }, { a: 'עַתָּה', b: T('agora') }, { a: 'כֵּן', b: T('assim') }, { a: 'עוֹד', b: T('ainda') }], answer: [0, 1, 2, 3], explanation: T('Não confunda {שָׁם} «ali» com {שֵׁם} «nome».') },
  ],
};
