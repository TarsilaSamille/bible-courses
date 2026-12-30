import { C, T, V } from '../shared.mts';

export default {
  id: 13,
  title: T('Dois sistemas de números'),
  subtitle: T('하나, 일, 세 시 십 분'),
  section: T('Os números'),
  bibleRef: ['PSA.90.10', 'ACT.2.15', 'JHN.6.10'],
  body: C(`O coreano tem duas séries de números. Uma é nativa: {하나} (hana), {둘} (dul), {셋} (set). A outra veio do chinês: {일} (il), {이} (i), {삼} (sam). O que se conta decide qual usar.

## A série nativa

Serve para contar coisas, pessoas, animais e livros com contador, e para a idade na fala: {세 명} (se myeong) «três pessoas». Ela vai até 99; de cem em diante, usa-se a outra.

## A série chinesa

Serve para datas, dinheiro, minutos, números de telefone e números grandes. As dezenas se montam como blocos: {십} (sip) é dez, {이십} (isip) é vinte (dois-dez), {이십오} (isibo) é vinte e cinco. Cem é {백} (baek), mil é {천} (cheon), dez mil é {만} (man).

## A hora mistura as duas

A hora usa a série nativa e o minuto usa a chinesa: {세 시 십 분} (se si sip bun) «três horas e dez minutos».

## A data

Ano, mês e dia vão do maior ao menor, na série chinesa: {십이월 이십오일} (sibiwol isiboil) «25 de dezembro».`),
  vocab: [
    V('일', '일', 'um'),
    V('이', '이', 'dois'),
    V('삼', '삼', 'três'),
    V('십', '십', 'dez'),
    V('백', '백', 'cem'),
    V('천', '천', 'mil'),
    V('시', '시', 'hora (do relógio)'),
    V('분', '분', 'minuto'),
    V('월', '월', 'mês (em datas)'),
    V('년', '년', 'ano (em datas)'),
    V('살', '살', 'anos de idade'),
  ],
  rules: [
    { n: '1', text: T('Contar com {개}, {명}, {권}, {마리}, {살}: série nativa. Antes delas, {스물} «vinte» vira {스무}: {스무 살} «vinte anos».') },
    { n: '2', text: T('Datas, dinheiro e minutos: série chinesa.') },
    { n: '3', text: T('Hora nativa + {시}, minuto chinês + {분}.') },
  ],
  notes: [
    { label: T('Dois meses fora do padrão'), text: T('Junho é {유월} (yuwol), e não {육} (yuk) + {월} (wol); outubro é {시월} (siwol), e não {십} (sip) + {월} (wol). Os outros meses são regulares: {일월} (irwol) «janeiro», {삼월} (samwol) «março».') },
  ],
  examples: [
    { text: '지금 두 시 오 분이에요.', translit: 'jigeum du si o bunieyo.', gloss: T('Agora são duas e cinco.') },
    { text: '우리의 년수가 칠십이요', translit: 'uriui nyeonsuga chilsibiyo', gloss: T('Os nossos anos são setenta.') },
    { text: '수효가 오천쯤 되더라', translit: 'suhyoga ocheonjjeum doedeora', gloss: T('O número deles era de cerca de cinco mil.') },
  ],
  tables: [
    { caption: T('As duas séries'), head: [T('Número'), T('Nativa'), T('Chinesa')], rows: [['1', '하나 (hana)', '일 (il)'], ['2', '둘 (dul)', '이 (i)'], ['3', '셋 (set)', '삼 (sam)'], ['4', '넷 (net)', '사 (sa)'], ['5', '다섯 (daseot)', '오 (o)'], ['6', '여섯 (yeoseot)', '육 (yuk)'], ['7', '일곱 (ilgop)', '칠 (chil)'], ['8', '여덟 (yeodeol)', '팔 (pal)'], ['9', '아홉 (ahop)', '구 (gu)'], ['10', '열 (yeol)', '십 (sip)'], ['20', '스물 (seumul)', '이십 (isip)'], ['30', '서른 (seoreun)', '삼십 (samsip)']] },
  ],
  exercise: { kind: 'choose', prompt: T('Que horas são em {네 시 이십 분} (ne si isip bun)?'), options: [T('3:20'), T('4:20'), T('4:12')], answer: 1, explanation: T('{네} (ne) é quatro na série nativa, e {이십} (isip) é vinte na chinesa.') },
  exercises: [
    { kind: 'fill', prompt: T('Escreva em hangul, sem espaço, o número 35 na série chinesa: ___'), answer: '삼십오', hint: T('Monte como três-dez-cinco.'), explanation: T('{삼} (sam) + {십} (sip) + {오} (o) dá {삼십오} (samsibo).') },
    { kind: 'choose', prompt: T('Como se diz «três livros»?'), options: [T('책 삼 권'), T('책 세 권'), T('책 셋 권')], answer: 1, explanation: T('Para contar livros, usa-se a série nativa, com a forma curta {세} (se).') },
    { kind: 'match', prompt: T('Ligue os números das duas séries.'), pairs: [{ a: '셋', b: '삼' }, { a: '다섯', b: '오' }, { a: '일곱', b: '칠' }, { a: '열', b: '십' }], answer: [0, 1, 2, 3], explanation: T('O valor é o mesmo; o uso é que muda.') },
  ],
};
