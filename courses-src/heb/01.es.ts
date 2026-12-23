import { C, T, V } from '../shared.mts';

export default {
  id: 1,
  title: T('El alfabeto y las vocales'),
  subtitle: T('א ב ג ד ה ו ז'),
  section: T('Alfabeto y artículo'),
  bibleRef: ['GEN.1.1', 'DEU.6.4'],
  body: C(`El hebreo se escribe de derecha a izquierda. El alfabeto tiene 22 letras, en principio todas consonantes. Las vocales son puntos y trazos puestos junto a ellas, casi siempre debajo.

## Leer una sílaba

Se lee primero la consonante y después su vocal. {מֶלֶךְ} (melekh) «rey» tiene tres letras: {מֶ} me, {לֶ} le, {ךְ} kh.

## El punto dentro de la letra

Ese punto se llama dagesh. En tres letras cambia el sonido: {בּ} es b y {ב} es v, como la v del inglés; {כּ} es k y {כ} es kh; {פּ} es p y {פ} es f. Las letras {ג}, {ד} y {ת} también pueden llevar el punto, pero muchos lectores de hoy las pronuncian igual con él o sin él. En otros casos el dagesh duplica la consonante.

## Letras con forma final

Cinco letras cambian de dibujo al final de la palabra: {כ}, {מ}, {נ}, {פ} y {צ} pasan a {ך}, {ם}, {ן}, {ף} y {ץ}.

## El sheva

Los dos puntos verticales debajo de la letra valen una «e» muy breve o ningún sonido: {בְּרִית} (berit) «alianza», {מַלְכָּה} (malka) «reina».

## La escritura en letras latinas

{ח} se escribe ḥ y suena como la «j» española. {ע} se escribe ʿ y muchos no la pronuncian. {א}, que es muda, no se escribe, ni la {ה} muda del final: {תּוֹרָה} (tora) «enseñanza, ley».`),
  vocab: [
    V('מֶלֶךְ', 'מֶלֶךְ', 'rey'),
    V('מַלְכָּה', 'מַלְכָּה', 'reina'),
    V('בְּרִית', 'בְּרִית', 'alianza'),
    V('תּוֹרָה', 'תּוֹרָה', 'enseñanza, ley'),
    V('שָׁלוֹם', 'שָׁלוֹם', 'paz'),
    V('רוּחַ', 'רוּחַ', 'espíritu, viento'),
    V('אוֹר', 'אוֹר', 'luz'),
    V('אָב', 'אָב', 'padre'),
  ],
  rules: [
    { n: '1', text: T('Lee de derecha a izquierda, consonante y después vocal.') },
    { n: '2', text: T('Sin punto, {ב}, {כ} y {פ} suenan v, kh y f.') },
    { n: '3', text: T('{ו}, {י} y {ה} también ayudan a marcar vocales: {אוֹר} (or) «luz», con {וֹ} para la «o».') },
  ],
  notes: [
    { label: T('La «a» que se lee antes'), text: T('En {רוּחַ} (ruaḥ) «espíritu», el trazo bajo la {ח} final se lee antes que ella: ruaḥ, y no ruḥa. Esto ocurre cuando la palabra termina en {ח}, {ע} o {הּ} tras una vocal larga que no es «a».') },
  ],
  examples: [
    { text: 'בְּרֵאשִׁית בָּרָא אֱלֹהִים', translit: 'bereshit bara elohim', gloss: T('En el principio Dios creó.') },
    { text: 'שְׁמַע יִשְׂרָאֵל', translit: 'shemaʿ yisrael', gloss: T('Oye, Israel.') },
    { text: 'שַׂר־שָׁלוֹם', translit: 'sar shalom', gloss: T('Príncipe de paz.') },
  ],
  tables: [
    { caption: T('Las letras'), head: [T('Letra'), T('Nombre'), T('En letras latinas')], rows: [['א', 'alef', T('no se escribe')], ['ב', 'bet', 'b, v'], ['ג', 'gimel', 'g'], ['ד', 'dalet', 'd'], ['ה', 'he', 'h'], ['ו', 'vav', 'v; o, u'], ['ז', 'zayin', 'z'], ['ח', 'ḥet', 'ḥ'], ['ט', 'tet', 't'], ['י', 'yod', 'y; i, e'], ['כ ך', 'kaf', 'k, kh'], ['ל', 'lamed', 'l'], ['מ ם', 'mem', 'm'], ['נ ן', 'nun', 'n'], ['ס', 'samekh', 's'], ['ע', 'ʿayin', 'ʿ'], ['פ ף', 'pe', 'p, f'], ['צ ץ', 'tsade', 'ts'], ['ק', 'qof', 'q'], ['ר', 'resh', 'r'], ['שׁ', 'shin', 'sh'], ['שׂ', 'sin', 's'], ['ת', 'tav', 't']] },
    { caption: T('Las vocales, con la letra mem'), head: [T('Signo'), T('Nombre'), T('Sonido')], rows: [['מַ', 'pataḥ', 'a'], ['מָ', 'qamats', T('a; a veces o')], ['מֵ', 'tsere', 'e'], ['מֶ', 'segol', 'e'], ['מִ', 'ḥireq', 'i'], ['מֹ', 'ḥolem', 'o'], ['מֻ', 'qubbuts', 'u'], ['מוּ', 'shureq', 'u'], ['מְ', 'sheva', T('e breve o nada')]] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Cómo se lee {שָׁלוֹם}?'), options: [T('salom'), T('shalom'), T('shalim')], answer: 1, explanation: T('El punto del lado derecho hace {שׁ}, sh; con {וֹ} la vocal es «o».') },
  exercises: [
    { kind: 'fill', prompt: T('Escribe en hebreo, sin los puntos, la palabra melekh «rey»: ___'), answer: 'מֶלֶךְ', hint: T('Son tres letras, y la última tiene forma final.'), explanation: T('Son mem, lamed y kaf; al final de la palabra la kaf se escribe {ך}.') },
    { kind: 'choose', prompt: T('¿Cuál de estas letras es una mem final?'), options: [T('ס'), T('ם'), T('ט')], answer: 1, explanation: T('La mem final es cuadrada; la samekh, parecida, es redondeada abajo.') },
    { kind: 'match', prompt: T('Une cada letra con su forma final.'), pairs: [{ a: 'כ', b: 'ך' }, { a: 'נ', b: 'ן' }, { a: 'פ', b: 'ף' }, { a: 'צ', b: 'ץ' }], answer: [0, 1, 2, 3], explanation: T('En estas cuatro el trazo baja por debajo de la línea al final de la palabra.') },
  ],
};
