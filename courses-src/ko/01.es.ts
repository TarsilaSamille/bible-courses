import { C, T, V } from '../shared.mts';

export default {
  id: 1,
  title: T('El hangul: letras que forman bloques'),
  subtitle: T('나무, 바다, 하늘'),
  section: T('La escritura'),
  bibleRef: ['JHN.1.6', 'JHN.10.11'],
  body: C(`El hangul es el alfabeto coreano. Las letras no van en fila: se juntan en bloques, y cada bloque es una sílaba. {나무} (namu) «árbol» tiene dos bloques: {나} (na) y {무} (mu).

## Qué hay en cada bloque

Todo bloque tiene una consonante al comienzo y una vocal. Muchos tienen también una consonante abajo: {산} (san) «monte» es {ㅅ} (s) + {ㅏ} (a) + {ㄴ} (n).

## Dónde va la vocal

La vocal vertical, como {ㅏ} (a), {ㅓ} (eo) y {ㅣ} (i), va a la derecha de la consonante. La vocal horizontal, como {ㅗ} (o), {ㅜ} (u) y {ㅡ} (eu), va debajo: {소} (so) «buey, vaca».

## Dos vocales nuevas

{ㅓ} (eo) es una sola vocal, más abierta que la «o» del español. {ㅡ} (eu) también es una sola: di «u» con los labios estirados, sin redondearlos.

## El círculo

Al comienzo del bloque, {ㅇ} no tiene sonido; solo ocupa el lugar de la consonante: {아이} (ai) «niño». Abajo suena como la «ng» del inglés «song»: {강} (gang) «río».`),
  vocab: [
    V('나무', '나무', 'árbol'),
    V('바다', '바다', 'mar'),
    V('산', '산', 'monte'),
    V('강', '강', 'río'),
    V('하늘', '하늘', 'cielo'),
    V('아이', '아이', 'niño'),
    V('나라', '나라', 'país, reino'),
    V('아버지', '아버지', 'padre'),
    V('어머니', '어머니', 'madre'),
    V('이름', '이름', 'nombre'),
  ],
  rules: [
    { n: '1', text: T('Un bloque es una sílaba: consonante + vocal, con o sin consonante abajo.') },
    { n: '2', text: T('La vocal vertical va a la derecha; la horizontal va debajo.') },
    { n: '3', text: T('{ㅇ} es mudo al comienzo del bloque y suena «ng» abajo.') },
  ],
  notes: [
    { label: T('Un trazo más'), text: T('Un segundo trazo corto en la vocal añade una «i» rápida delante: {ㅏ} (a) pasa a {ㅑ} (ya), {ㅓ} (eo) pasa a {ㅕ} (yeo), {ㅗ} (o) pasa a {ㅛ} (yo), {ㅜ} (u) pasa a {ㅠ} (yu).') },
  ],
  examples: [
    { text: '나는 선한 목자라', translit: 'naneun seonhan mokjara', gloss: T('Yo soy el buen pastor.') },
    { text: '이름은 요한이라', translit: 'ireumeun yohanira', gloss: T('El nombre es Juan.') },
    { text: '우리 아버지', translit: 'uri abeoji', gloss: T('Nuestro padre.') },
  ],
  tables: [
    { caption: T('Las consonantes simples'), head: [T('Letra'), T('Sonido'), T('Palabra')], rows: [['ㄱ', 'g, k', '강 (gang)'], ['ㄴ', 'n', '나무 (namu)'], ['ㄷ', 'd, t', '다리 (dari)'], ['ㄹ', 'r, l', '나라 (nara)'], ['ㅁ', 'm', '물 (mul)'], ['ㅂ', 'b, p', '바다 (bada)'], ['ㅅ', 's', '산 (san)'], ['ㅇ', T('muda, ng'), '아이 (ai)'], ['ㅈ', 'j', '자리 (jari)'], ['ㅎ', 'h', '하늘 (haneul)']] },
    { caption: T('Las diez vocales básicas'), head: [T('Simple'), T('Con un trazo más')], rows: [['ㅏ (a)', 'ㅑ (ya)'], ['ㅓ (eo)', 'ㅕ (yeo)'], ['ㅗ (o)', 'ㅛ (yo)'], ['ㅜ (u)', 'ㅠ (yu)'], ['ㅡ (eu)', T('no hay')], ['ㅣ (i)', T('no hay')]] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Cuántas sílabas tiene {아버지} «padre»?'), options: [T('dos'), T('tres'), T('seis')], answer: 1, explanation: T('Cada bloque es una sílaba, y {아버지} (abeoji) tiene tres bloques.') },
  exercises: [
    { kind: 'fill', prompt: T('Escribe en hangul la palabra que se lee «nara» y significa «país»: ___'), answer: '나라', hint: T('Son dos bloques, los dos con {ㅏ} (a) a la derecha.'), explanation: T('{ㄴ} (n) + {ㅏ} (a) da el primer bloque y {ㄹ} (r) + {ㅏ} (a) da el segundo.') },
    { kind: 'choose', prompt: T('En {강} «río», ¿qué sonido tiene {ㅇ}?'), options: [T('ninguno'), T('ng'), T('o')], answer: 1, explanation: T('El círculo está abajo, al final de la sílaba, y allí suena «ng»: {강} (gang).') },
    { kind: 'match', prompt: T('Une el bloque con su lectura.'), pairs: [{ a: '너', b: 'neo' }, { a: '노', b: 'no' }, { a: '누', b: 'nu' }, { a: '느', b: 'neu' }], answer: [0, 1, 2, 3], explanation: T('La consonante es la misma; solo cambia la vocal.') },
  ],
};
