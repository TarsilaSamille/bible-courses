import { C, T, V } from '../shared.mts';

export default {
  id: 1,
  title: T('O alfabeto e as vogais'),
  subtitle: T('א ב ג ד ה ו ז'),
  section: T('Alfabeto e artigo'),
  bibleRef: ['GEN.1.1', 'DEU.6.4'],
  body: C(`O hebraico se escreve da direita para a esquerda. O alfabeto tem 22 letras, em princípio todas consoantes. As vogais são pontos e traços postos junto delas, quase sempre embaixo.

## Ler uma sílaba

Lê-se primeiro a consoante e depois a vogal dela. {מֶלֶךְ} (melekh) «rei» tem três letras: {מֶ} me, {לֶ} le, {ךְ} kh.

## O ponto dentro da letra

Esse ponto se chama dagesh. Em três letras ele muda o som: {בּ} é b e {ב} é v; {כּ} é k e {כ} é kh; {פּ} é p e {פ} é f. As letras {ג}, {ד} e {ת} também podem ter o ponto, mas muitos leitores de hoje as pronunciam do mesmo modo com ele ou sem ele. Em outros casos o dagesh dobra a consoante.

## Letras com forma final

Cinco letras mudam de desenho no fim da palavra: {כ}, {מ}, {נ}, {פ} e {צ} viram {ך}, {ם}, {ן}, {ף} e {ץ}.

## O sheva

Os dois pontos verticais embaixo da letra valem um «e» muito breve ou nenhum som: {בְּרִית} (berit) «aliança», {מַלְכָּה} (malka) «rainha».

## A escrita em letras latinas

{ח} se escreve ḥ e soa como um «rr» raspado. {ע} se escreve ʿ e muitos não a pronunciam. {א}, que é muda, não se escreve, nem o {ה} mudo do fim: {תּוֹרָה} (tora) «ensino, lei».`),
  vocab: [
    V('מֶלֶךְ', 'מֶלֶךְ', 'rei'),
    V('מַלְכָּה', 'מַלְכָּה', 'rainha'),
    V('בְּרִית', 'בְּרִית', 'aliança'),
    V('תּוֹרָה', 'תּוֹרָה', 'ensino, lei'),
    V('שָׁלוֹם', 'שָׁלוֹם', 'paz'),
    V('רוּחַ', 'רוּחַ', 'espírito, vento'),
    V('אוֹר', 'אוֹר', 'luz'),
    V('אָב', 'אָב', 'pai'),
  ],
  rules: [
    { n: '1', text: T('Leia da direita para a esquerda, consoante e depois vogal.') },
    { n: '2', text: T('Sem ponto, {ב}, {כ} e {פ} soam v, kh e f.') },
    { n: '3', text: T('{ו}, {י} e {ה} também ajudam a marcar vogais: {אוֹר} (or) «luz», com {וֹ} para o «o».') },
  ],
  notes: [
    { label: T('O «a» que se lê antes'), text: T('Em {רוּחַ} (ruaḥ) «espírito», o traço sob o {ח} final se lê antes dele: ruaḥ, e não ruḥa. Isso acontece quando a palavra termina em {ח}, {ע} ou {הּ} depois de uma vogal longa que não é «a».') },
  ],
  examples: [
    { text: 'בְּרֵאשִׁית בָּרָא אֱלֹהִים', translit: 'bereshit bara elohim', gloss: T('No princípio Deus criou.') },
    { text: 'שְׁמַע יִשְׂרָאֵל', translit: 'shemaʿ yisrael', gloss: T('Ouve, Israel.') },
    { text: 'שַׂר־שָׁלוֹם', translit: 'sar shalom', gloss: T('Príncipe da paz.') },
  ],
  tables: [
    { caption: T('As letras'), head: [T('Letra'), T('Nome'), T('Escrita latina')], rows: [['א', 'alef', T('não se escreve')], ['ב', 'bet', 'b, v'], ['ג', 'gimel', 'g'], ['ד', 'dalet', 'd'], ['ה', 'he', 'h'], ['ו', 'vav', 'v; o, u'], ['ז', 'zayin', 'z'], ['ח', 'ḥet', 'ḥ'], ['ט', 'tet', 't'], ['י', 'yod', 'y; i, e'], ['כ ך', 'kaf', 'k, kh'], ['ל', 'lamed', 'l'], ['מ ם', 'mem', 'm'], ['נ ן', 'nun', 'n'], ['ס', 'samekh', 's'], ['ע', 'ʿayin', 'ʿ'], ['פ ף', 'pe', 'p, f'], ['צ ץ', 'tsade', 'ts'], ['ק', 'qof', 'q'], ['ר', 'resh', 'r'], ['שׁ', 'shin', 'sh'], ['שׂ', 'sin', 's'], ['ת', 'tav', 't']] },
    { caption: T('As vogais, com a letra mem'), head: [T('Sinal'), T('Nome'), T('Som')], rows: [['מַ', 'pataḥ', 'a'], ['מָ', 'qamats', T('a; às vezes o')], ['מֵ', 'tsere', 'e'], ['מֶ', 'segol', 'e'], ['מִ', 'ḥireq', 'i'], ['מֹ', 'ḥolem', 'o'], ['מֻ', 'qubbuts', 'u'], ['מוּ', 'shureq', 'u'], ['מְ', 'sheva', T('e breve ou nada')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Como se lê {שָׁלוֹם}?'), options: [T('salom'), T('shalom'), T('shalim')], answer: 1, explanation: T('O ponto do lado direito faz {שׁ}, sh; com {וֹ} a vogal é «o».') },
  exercises: [
    { kind: 'fill', prompt: T('Escreva em hebraico, sem os pontos, a palavra melekh «rei»: ___'), answer: 'מֶלֶךְ', hint: T('São três letras, e a última tem forma final.'), explanation: T('São mem, lamed e kaf; no fim da palavra o kaf se escreve {ך}.') },
    { kind: 'choose', prompt: T('Qual destas letras é um mem final?'), options: [T('ס'), T('ם'), T('ט')], answer: 1, explanation: T('O mem final é quadrado; o samekh, parecido, é arredondado embaixo.') },
    { kind: 'match', prompt: T('Ligue cada letra à sua forma final.'), pairs: [{ a: 'כ', b: 'ך' }, { a: 'נ', b: 'ן' }, { a: 'פ', b: 'ף' }, { a: 'צ', b: 'ץ' }], answer: [0, 1, 2, 3], explanation: T('Nessas quatro o traço desce abaixo da linha no fim da palavra.') },
  ],
};
