import { C, T, V } from '../shared.mts';

export default {
  id: 21,
  title: T('Palabras que vinieron del chino'),
  subtitle: T('천국, 성경, 생명'),
  section: T('La escritura'),
  bibleRef: ['LUK.1.35', 'MAT.5.3', 'GEN.1.1'],
  body: C(`Gran parte del vocabulario coreano vino del chino. Los ideogramas chinos usados en coreano se llaman {한자} (hanja). Hoy casi todo se escribe en hangul, pero los componentes de esas palabras siguen ahí.

## Cada sílaba tiene un sentido

{천국} (cheonguk) «reino de los cielos» une {天} (cheon) «cielo» y {國} (guk) «país». Quien aprende una sílaba reconoce otras palabras: {천사} (cheonsa) «ángel» es «enviado del cielo».

## Una lectura para cada ideograma

En general, cada ideograma tiene una sola lectura en coreano. La misma sílaba, sin embargo, puede venir de ideogramas distintos: {천} (cheon) es «cielo» en {천국} (cheonguk) y «mil» en {오천} (ocheon) «cinco mil».

## La palabra nativa al lado

Muchas ideas tienen las dos formas. Solo, «cielo» es la palabra nativa {하늘} (haneul); dentro de compuestos es {천}. «Persona» es {사람} (saram), pero en {한국인} (hangugin) «coreano» aparece {인} (in).

## Una familia útil

{聖} (seong) «santo» forma {성경} (seonggyeong) «Biblia», {성령} (seongnyeong) «Espíritu Santo» y {성도} (seongdo) «santo, miembro de la iglesia».`),
  vocab: [
    V('한자', '한자', 'ideogramas chinos'),
    V('천국', '천국', 'reino de los cielos'),
    V('천사', '천사', 'ángel'),
    V('성령', '성령', 'Espíritu Santo'),
    V('성도', '성도', 'santo, fiel'),
    V('영생', '영생', 'vida eterna'),
    V('태초', '태초', 'el principio de todo'),
    V('한국인', '한국인', 'coreano (persona)'),
    V('자녀', '자녀', 'hijos'),
    V('여자', '여자', 'mujer'),
  ],
  rules: [
    { n: '1', text: T('En las palabras venidas del chino, cada sílaba suele tener un sentido propio.') },
    { n: '2', text: T('Sola, la idea suele usar la palabra nativa; en compuestos, la sílaba china.') },
    { n: '3', text: T('La misma sílaba puede venir de ideogramas distintos.') },
  ],
  notes: [
    { label: T('Cuando la lectura cambia al comienzo'), text: T('En Corea del Sur algunos ideogramas pierden el sonido inicial al comienzo de la palabra. {女} «mujer» es {녀} (nyeo) en {자녀} (janyeo) «hijos», pero {여} (yeo) en {여자} (yeoja) «mujer».') },
  ],
  examples: [
    { text: '성령이 네게 임하시고', translit: 'seongnyeongi nege imhasigo', gloss: T('El Espíritu Santo vendrá sobre ti.') },
    { text: '천국이 저희 것임이요', translit: 'cheongugi jeohui geosimiyo', gloss: T('El reino de los cielos es de ellos.') },
    { text: '태초에 하나님이 천지를 창조하시니라', translit: 'taechoe hananimi cheonjireul changjohasinira', gloss: T('En el principio Dios creó el cielo y la tierra.') },
  ],
  tables: [
    { caption: T('Ideogramas y sus palabras'), head: [T('Ideograma'), T('Lectura'), T('Sentido'), T('Palabra nativa'), T('En compuesto')], rows: [['天', '천 (cheon)', T('cielo'), '하늘 (haneul)', '천사 (cheonsa)'], ['國', '국 (guk)', T('país'), '나라 (nara)', '한국 (hanguk)'], ['人', '인 (in)', T('persona'), '사람 (saram)', '한국인 (hangugin)'], ['水', '수 (su)', T('agua'), '물 (mul)', '생수 (saengsu)'], ['火', '화 (hwa)', T('fuego'), '불 (bul)', '화산 (hwasan)']] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Qué sentido comparten {천국} (cheonguk) «reino de los cielos» y {천사} (cheonsa) «ángel»?'), options: [T('cielo'), T('mil'), T('santo')], answer: 0, explanation: T('Las dos empiezan con {天}, leído {천} (cheon). «Mil» también se lee así, pero es otro ideograma.') },
  exercises: [
    { kind: 'fill', prompt: T('Escribe en hangul la palabra nativa que corresponde a {天} «cielo»: ___'), answer: '하늘', hint: T('Tiene dos sílabas y empieza con {ㅎ} (h).'), explanation: T('Solo, «cielo» es {하늘} (haneul); {천} (cheon) aparece dentro de compuestos.') },
    { kind: 'choose', prompt: T('Hoy, ¿cómo escribe {천국} (cheonguk) un texto coreano común?'), options: [T('en hangul'), T('solo en ideogramas'), T('en letras latinas')], answer: 0, explanation: T('La palabra vino del chino, pero la escritura común de hoy es el hangul.') },
    { kind: 'match', prompt: T('Une la palabra con su sentido.'), pairs: [{ a: '성경', b: T('Biblia') }, { a: '성령', b: T('Espíritu Santo') }, { a: '천사', b: T('ángel') }, { a: '천국', b: T('reino de los cielos') }], answer: [0, 1, 2, 3], explanation: T('{성} (seong) «santo» une las dos primeras; {천} (cheon) «cielo» une las otras dos.') },
  ],
};
