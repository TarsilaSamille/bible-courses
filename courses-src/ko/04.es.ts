import { C, T, V } from '../shared.mts';

export default {
  id: 4,
  title: T('Contar cosas y personas'),
  subtitle: T('책 세 권, 떡 다섯 개'),
  section: T('El nombre'),
  bibleRef: ['MRK.6.38', 'LUK.15.11'],
  body: C(`Para decir «tres libros», el coreano suele decir «libro tres volúmenes». La palabra que sigue al número se llama contador.

## El orden

Primero el nombre, después el número, después el contador: {책 세 권} (chaek se gwon) «tres libros», {떡 다섯 개} (tteok daseot gae) «cinco pasteles de arroz», {친구 두 명} (chingu du myeong) «dos amigos».

## Los contadores más comunes

{개} (gae) sirve para muchas cosas. {명} (myeong) cuenta personas, {권} (gwon) cuenta libros y {마리} (mari) cuenta animales.

## Números que se acortan

Los cuatro primeros números cambian ante el contador: {하나} (hana) pasa a {한} (han), {둘} (dul) pasa a {두} (du), {셋} (set) pasa a {세} (se), {넷} (net) pasa a {네} (ne). Del cinco al diez no cambia nada: {다섯} (daseot).

## El plural

El nombre solo ya puede ser plural. La sílaba {-들} (-deul) muestra que son varios y se usa más con personas: {사람들} (saramdeul) «las personas». Con número y contador suele faltar, porque la cantidad ya está dicha.`),
  vocab: [
    V('하나', '하나', 'uno'),
    V('둘', '둘', 'dos'),
    V('셋', '셋', 'tres'),
    V('넷', '넷', 'cuatro'),
    V('다섯', '다섯', 'cinco'),
    V('개', '개', 'contador de cosas'),
    V('명', '명', 'contador de personas'),
    V('권', '권', 'contador de libros'),
    V('마리', '마리', 'contador de animales'),
    V('물고기', '물고기', 'pez'),
    V('아들', '아들', 'hijo'),
  ],
  rules: [
    { n: '1', text: T('Nombre + número + contador.') },
    { n: '2', text: T('Ante el contador: {한}, {두}, {세}, {네}.') },
    { n: '3', text: T('{-들} (-deul) muestra el plural, pero muchas veces no hace falta.') },
  ],
  notes: [
    { label: T('Contar con respeto'), text: T('Para personas a quienes se debe respeto, el contador es {분} (bun) en lugar de {명} (myeong): {선생님 두 분} (seonsaengnim du bun) «dos profesores».') },
  ],
  examples: [
    { text: '책 한 권이 있어요.', translit: 'chaek han gwoni isseoyo.', gloss: T('Hay un libro.') },
    { text: '떡 다섯 개와 물고기 두 마리', translit: 'tteok daseot gaewa mulgogi du mari', gloss: T('Cinco panes y dos peces.') },
    { text: '어떤 사람이 두 아들이 있는데', translit: 'eotteon sarami du adeuri inneunde', gloss: T('Cierto hombre tenía dos hijos.') },
  ],
  tables: [
    { caption: T('Del uno al diez'), head: [T('Número'), T('Solo'), T('Ante el contador')], rows: [['1', '하나 (hana)', '한 (han)'], ['2', '둘 (dul)', '두 (du)'], ['3', '셋 (set)', '세 (se)'], ['4', '넷 (net)', '네 (ne)'], ['5', '다섯 (daseot)', '다섯 (daseot)'], ['6', '여섯 (yeoseot)', '여섯 (yeoseot)'], ['7', '일곱 (ilgop)', '일곱 (ilgop)'], ['8', '여덟 (yeodeol)', '여덟 (yeodeol)'], ['9', '아홉 (ahop)', '아홉 (ahop)'], ['10', '열 (yeol)', '열 (yeol)']] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Cómo se dice «tres libros»?'), options: [T('책 셋 권'), T('책 세 권'), T('세 권 책')], answer: 1, explanation: T('El orden es nombre, número, contador, y {셋} (set) pasa a {세} (se) ante el contador.') },
  exercises: [
    { kind: 'fill', prompt: T('Escribe en hangul el número que falta: 물고기 ___ 마리 («dos peces»).'), answer: '두', hint: T('Es la forma corta de {둘} (dul).'), explanation: T('Ante un contador, {둘} (dul) pierde la consonante final: {두} (du).') },
    { kind: 'choose', prompt: T('¿Qué contador se usa para {친구} (chingu) «amigo»?'), options: [T('권'), T('명'), T('마리')], answer: 1, explanation: T('{명} (myeong) cuenta personas; {권} (gwon) es para libros y {마리} (mari) es para animales.') },
    { kind: 'match', prompt: T('Une el número con la forma usada ante el contador.'), pairs: [{ a: '하나', b: '한' }, { a: '둘', b: '두' }, { a: '셋', b: '세' }, { a: '넷', b: '네' }], answer: [0, 1, 2, 3], explanation: T('Solo los cuatro primeros se acortan; del cinco al diez la forma es la misma.') },
  ],
};
