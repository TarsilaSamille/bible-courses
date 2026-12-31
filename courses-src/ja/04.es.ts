import { C, T, V } from '../shared.mts';

export default {
  id: 4,
  title: T('Katakana'),
  subtitle: T('イエス (Iesu), パン (pan), パウロ (Pauro)'),
  section: T('Escritura'),
  bibleRef: ['JHN.6.35', 'ACT.16.31', 'JHN.1.6'],
  body: C(`El {katakana} tiene los mismos sonidos que el {hiragana}, con trazos más rectos. Para leer la Biblia es muy valioso: está en casi todos los nombres propios.

## Cuándo se usa

Nombres de fuera: {ヨハネ} (Yohane) «Juan», {マリヤ} (Mariya) «María». Palabras venidas de otras lenguas: {パン} (pan) «pan». A veces sirve también para dar énfasis.

## La raya larga

En {katakana} la vocal larga es una raya: {ー}. Así, {モーセ} (Mōse) «Moisés», {ローマ} (Rōma) «Roma».

## Nombres adaptados

El japonés casi no tiene consonantes sueltas, así que entran vocales: «Cristo» pasa a {キリスト} (Kirisuto). La l pasa a r: {イスラエル} (Isuraeru) «Israel».

## Letras parecidas

Mira el trazo largo. En {シ} (shi) y {ン} (n) sube, de abajo hacia arriba. En {ツ} (tsu) y {ソ} (so) baja, de arriba hacia abajo.

## El punto del medio

Entre el nombre y el apellido o título va un punto: {イエス・キリスト} (Iesu Kirisuto) «Jesucristo».`),
  vocab: [
    V('イエス', 'イエス', 'Iesu, Jesús'),
    V('キリスト', 'キリスト', 'Kirisuto, Cristo'),
    V('パン', 'パン', 'pan, pan'),
    V('ヨハネ', 'ヨハネ', 'Yohane, Juan'),
    V('マリヤ', 'マリヤ', 'Mariya, María'),
    V('モーセ', 'モーセ', 'Mōse, Moisés'),
    V('パウロ', 'パウロ', 'Pauro, Pablo'),
    V('ペテロ', 'ペテロ', 'Petero, Pedro'),
    V('イスラエル', 'イスラエル', 'Isuraeru, Israel'),
  ],
  rules: [
    { n: '1', text: T('Los nombres bíblicos van en general en {katakana}.') },
    { n: '2', text: T('Vocal larga en {katakana}: {ー}.') },
    { n: '3', text: T('La l extranjera pasa a r: {パウロ} (Pauro).') },
  ],
  notes: [
    { label: T('Del portugués al japonés'), text: T('{パン} (pan) «pan» y {キリスト} (Kirisuto) «Cristo» llegaron a Japón por el portugués, en el siglo XVI.') },
  ],
  examples: [
    { text: 'わたしが命のパンである', translit: 'Watashi ga inochi no pan de aru.', gloss: T('Yo soy el pan de la vida.') },
    { text: '主イエスを信じなさい', translit: 'Shu Iesu o shinjinasai.', gloss: T('Cree en el Señor Jesús.') },
    { text: 'その名をヨハネと言った', translit: 'Sono na o Yohane to itta.', gloss: T('Su nombre era Juan.') },
  ],
  tables: [
    { caption: T('Las letras básicas, más ン (n)'), head: [T('Fila'), 'a', 'i', 'u', 'e', 'o'], rows: [[T('vocales'), 'ア a', 'イ i', 'ウ u', 'エ e', 'オ o'], ['k', 'カ ka', 'キ ki', 'ク ku', 'ケ ke', 'コ ko'], ['s', 'サ sa', 'シ shi', 'ス su', 'セ se', 'ソ so'], ['t', 'タ ta', 'チ chi', 'ツ tsu', 'テ te', 'ト to'], ['n', 'ナ na', 'ニ ni', 'ヌ nu', 'ネ ne', 'ノ no'], ['h', 'ハ ha', 'ヒ hi', 'フ fu', 'ヘ he', 'ホ ho'], ['m', 'マ ma', 'ミ mi', 'ム mu', 'メ me', 'モ mo'], ['y', 'ヤ ya', '·', 'ユ yu', '·', 'ヨ yo'], ['r', 'ラ ra', 'リ ri', 'ル ru', 'レ re', 'ロ ro'], ['w', 'ワ wa', '·', '·', '·', 'ヲ o']] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Qué nombre es {パウロ} (Pauro)?'), options: [T('Pedro'), T('Pablo'), T('Felipe')], answer: 1, explanation: T('La l extranjera pasa a r. El final en o se conserva.') },
  exercises: [
    { kind: 'fill', prompt: T('Escribe pan, «pan», en katakana, dos letras: ___'), answer: 'パン', hint: T('La primera letra lleva un circulito.'), explanation: T('{ハ} (ha) con circulito es {パ} (pa); después viene {ン} (n).') },
    { kind: 'choose', prompt: T('¿Qué indica la raya en {モーセ} (Mōse)?'), options: [T('una pausa'), T('vocal larga'), T('plural')], answer: 1, explanation: T('{ー} alarga la vocal anterior un tiempo más.') },
    { kind: 'match', prompt: T('Une el nombre japonés con el nuestro.'), pairs: [{ a: 'ヨハネ (Yohane)', b: T('Juan') }, { a: 'マリヤ (Mariya)', b: T('María') }, { a: 'モーセ (Mōse)', b: T('Moisés') }, { a: 'ペテロ (Petero)', b: T('Pedro') }], answer: [0, 1, 2, 3], explanation: T('Los nombres siguen de cerca el sonido griego o hebreo, adaptado a las sílabas japonesas.') },
  ],
};
