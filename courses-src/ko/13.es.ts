import { C, T, V } from '../shared.mts';

export default {
  id: 13,
  title: T('Dos sistemas de números'),
  subtitle: T('하나, 일, 세 시 십 분'),
  section: T('Los números'),
  bibleRef: ['PSA.90.10', 'ACT.2.15', 'JHN.6.10'],
  body: C(`El coreano tiene dos series de números. Una es nativa: {하나} (hana), {둘} (dul), {셋} (set). La otra vino del chino: {일} (il), {이} (i), {삼} (sam). Lo que se cuenta decide cuál usar.

## La serie nativa

Sirve para contar cosas, personas, animales y libros con contador, y para la edad en el habla: {세 명} (se myeong) «tres personas». Llega hasta 99; de cien en adelante se usa la otra.

## La serie china

Sirve para fechas, dinero, minutos, números de teléfono y números grandes. Las decenas se arman como bloques: {십} (sip) es diez, {이십} (isip) es veinte (dos-diez), {이십오} (isibo) es veinticinco. Cien es {백} (baek), mil es {천} (cheon), diez mil es {만} (man).

## La hora mezcla las dos

La hora usa la serie nativa y el minuto usa la china: {세 시 십 분} (se si sip bun) «las tres y diez».

## La fecha

Año, mes y día van del mayor al menor, en la serie china: {십이월 이십오일} (sibiwol isiboil) «25 de diciembre».`),
  vocab: [
    V('일', '일', 'uno'),
    V('이', '이', 'dos'),
    V('삼', '삼', 'tres'),
    V('십', '십', 'diez'),
    V('백', '백', 'cien'),
    V('천', '천', 'mil'),
    V('시', '시', 'hora (del reloj)'),
    V('분', '분', 'minuto'),
    V('월', '월', 'mes (en fechas)'),
    V('년', '년', 'año (en fechas)'),
    V('살', '살', 'años de edad'),
  ],
  rules: [
    { n: '1', text: T('Contar con {개}, {명}, {권}, {마리}, {살}: serie nativa. Ante ellos, {스물} «veinte» pasa a {스무}: {스무 살} «veinte años».') },
    { n: '2', text: T('Fechas, dinero y minutos: serie china.') },
    { n: '3', text: T('Hora nativa + {시}, minuto chino + {분}.') },
  ],
  notes: [
    { label: T('Dos meses irregulares'), text: T('Junio es {유월} (yuwol), no {육} (yuk) + {월} (wol); octubre es {시월} (siwol), no {십} (sip) + {월} (wol). Los otros meses son regulares: {일월} (irwol) «enero», {삼월} (samwol) «marzo».') },
  ],
  examples: [
    { text: '지금 두 시 오 분이에요.', translit: 'jigeum du si o bunieyo.', gloss: T('Ahora son las dos y cinco.') },
    { text: '우리의 년수가 칠십이요', translit: 'uriui nyeonsuga chilsibiyo', gloss: T('Nuestros años son setenta.') },
    { text: '수효가 오천쯤 되더라', translit: 'suhyoga ocheonjjeum doedeora', gloss: T('Su número era de unos cinco mil.') },
  ],
  tables: [
    { caption: T('Las dos series'), head: [T('Número'), T('Nativa'), T('China')], rows: [['1', '하나 (hana)', '일 (il)'], ['2', '둘 (dul)', '이 (i)'], ['3', '셋 (set)', '삼 (sam)'], ['4', '넷 (net)', '사 (sa)'], ['5', '다섯 (daseot)', '오 (o)'], ['6', '여섯 (yeoseot)', '육 (yuk)'], ['7', '일곱 (ilgop)', '칠 (chil)'], ['8', '여덟 (yeodeol)', '팔 (pal)'], ['9', '아홉 (ahop)', '구 (gu)'], ['10', '열 (yeol)', '십 (sip)'], ['20', '스물 (seumul)', '이십 (isip)'], ['30', '서른 (seoreun)', '삼십 (samsip)']] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Qué hora es {네 시 이십 분} (ne si isip bun)?'), options: [T('3:20'), T('4:20'), T('4:12')], answer: 1, explanation: T('{네} (ne) es cuatro en la serie nativa, e {이십} (isip) es veinte en la china.') },
  exercises: [
    { kind: 'fill', prompt: T('Escribe en hangul, sin espacio, el número 35 en la serie china: ___'), answer: '삼십오', hint: T('Ármalo como tres-diez-cinco.'), explanation: T('{삼} (sam) + {십} (sip) + {오} (o) da {삼십오} (samsibo).') },
    { kind: 'choose', prompt: T('¿Cómo se dice «tres libros»?'), options: [T('책 삼 권'), T('책 세 권'), T('책 셋 권')], answer: 1, explanation: T('Para contar libros se usa la serie nativa, con la forma corta {세} (se).') },
    { kind: 'match', prompt: T('Une los números de las dos series.'), pairs: [{ a: '셋', b: '삼' }, { a: '다섯', b: '오' }, { a: '일곱', b: '칠' }, { a: '열', b: '십' }], answer: [0, 1, 2, 3], explanation: T('El valor es el mismo; lo que cambia es el uso.') },
  ],
};
