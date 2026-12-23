import { C, T, V } from '../shared.mts';

export default {
  id: 4,
  title: T('Contar coisas e pessoas'),
  subtitle: T('책 세 권, 떡 다섯 개'),
  section: T('O nome'),
  bibleRef: ['MRK.6.38', 'LUK.15.11'],
  body: C(`Para dizer «três livros», o coreano costuma dizer «livro três volumes». A palavra que vem depois do número se chama contador.

## A ordem

Primeiro o nome, depois o número, depois o contador: {책 세 권} (chaek se gwon) «três livros», {떡 다섯 개} (tteok daseot gae) «cinco bolos de arroz», {친구 두 명} (chingu du myeong) «dois amigos».

## Os contadores mais comuns

{개} (gae) serve para muitas coisas. {명} (myeong) conta pessoas, {권} (gwon) conta livros e {마리} (mari) conta animais.

## Números que encurtam

Os quatro primeiros números mudam antes do contador: {하나} (hana) vira {한} (han), {둘} (dul) vira {두} (du), {셋} (set) vira {세} (se), {넷} (net) vira {네} (ne). Do cinco ao dez, nada muda: {다섯} (daseot).

## O plural

O nome sozinho já pode ser plural. A sílaba {-들} (-deul) mostra que são vários e é mais usada com pessoas: {사람들} (saramdeul) «as pessoas». Com número e contador ela costuma faltar, porque a quantidade já está dita.`),
  vocab: [
    V('하나', '하나', 'um'),
    V('둘', '둘', 'dois'),
    V('셋', '셋', 'três'),
    V('넷', '넷', 'quatro'),
    V('다섯', '다섯', 'cinco'),
    V('개', '개', 'contador de coisas'),
    V('명', '명', 'contador de pessoas'),
    V('권', '권', 'contador de livros'),
    V('마리', '마리', 'contador de animais'),
    V('물고기', '물고기', 'peixe'),
    V('아들', '아들', 'filho'),
  ],
  rules: [
    { n: '1', text: T('Nome + número + contador.') },
    { n: '2', text: T('Antes do contador: {한}, {두}, {세}, {네}.') },
    { n: '3', text: T('{-들} (-deul) mostra o plural, mas muitas vezes não é preciso.') },
  ],
  notes: [
    { label: T('Contar com respeito'), text: T('Para pessoas a quem se deve respeito, o contador é {분} (bun) em vez de {명} (myeong): {선생님 두 분} (seonsaengnim du bun) «dois professores».') },
  ],
  examples: [
    { text: '책 한 권이 있어요.', translit: 'chaek han gwoni isseoyo.', gloss: T('Há um livro.') },
    { text: '떡 다섯 개와 물고기 두 마리', translit: 'tteok daseot gaewa mulgogi du mari', gloss: T('Cinco pães e dois peixes.') },
    { text: '어떤 사람이 두 아들이 있는데', translit: 'eotteon sarami du adeuri inneunde', gloss: T('Certo homem tinha dois filhos.') },
  ],
  tables: [
    { caption: T('De um a dez'), head: [T('Número'), T('Sozinho'), T('Antes do contador')], rows: [['1', '하나 (hana)', '한 (han)'], ['2', '둘 (dul)', '두 (du)'], ['3', '셋 (set)', '세 (se)'], ['4', '넷 (net)', '네 (ne)'], ['5', '다섯 (daseot)', '다섯 (daseot)'], ['6', '여섯 (yeoseot)', '여섯 (yeoseot)'], ['7', '일곱 (ilgop)', '일곱 (ilgop)'], ['8', '여덟 (yeodeol)', '여덟 (yeodeol)'], ['9', '아홉 (ahop)', '아홉 (ahop)'], ['10', '열 (yeol)', '열 (yeol)']] },
  ],
  exercise: { kind: 'choose', prompt: T('Como se diz «três livros»?'), options: [T('책 셋 권'), T('책 세 권'), T('세 권 책')], answer: 1, explanation: T('A ordem é nome, número, contador, e {셋} (set) vira {세} (se) antes do contador.') },
  exercises: [
    { kind: 'fill', prompt: T('Escreva em hangul o número que falta: 물고기 ___ 마리 («dois peixes»).'), answer: '두', hint: T('É a forma curta de {둘} (dul).'), explanation: T('Antes de um contador, {둘} (dul) perde a consoante final: {두} (du).') },
    { kind: 'choose', prompt: T('Que contador se usa para {친구} (chingu) «amigo»?'), options: [T('권'), T('명'), T('마리')], answer: 1, explanation: T('{명} (myeong) conta pessoas; {권} (gwon) é para livros e {마리} (mari) é para animais.') },
    { kind: 'match', prompt: T('Ligue o número à forma usada antes do contador.'), pairs: [{ a: '하나', b: '한' }, { a: '둘', b: '두' }, { a: '셋', b: '세' }, { a: '넷', b: '네' }], answer: [0, 1, 2, 3], explanation: T('Só os quatro primeiros encurtam; de cinco a dez a forma é a mesma.') },
  ],
};
