import { C, T, V } from '../shared.mts';

export default {
  id: 1,
  title: T('O hangul: letras que formam blocos'),
  subtitle: T('나무, 바다, 하늘'),
  section: T('A escrita'),
  bibleRef: ['JHN.1.6', 'JHN.10.11'],
  body: C(`O hangul é o alfabeto coreano. As letras não ficam em fila: elas se juntam em blocos, e cada bloco é uma sílaba. {나무} (namu) «árvore» tem dois blocos: {나} (na) e {무} (mu).

## O que há em cada bloco

Todo bloco tem uma consoante no começo e uma vogal. Muitos têm também uma consoante embaixo: {산} (san) «monte» é {ㅅ} (s) + {ㅏ} (a) + {ㄴ} (n).

## Onde fica a vogal

Vogal em pé, como {ㅏ} (a), {ㅓ} (eo) e {ㅣ} (i), fica à direita da consoante. Vogal deitada, como {ㅗ} (o), {ㅜ} (u) e {ㅡ} (eu), fica embaixo dela: {소} (so) «boi, vaca».

## Duas vogais novas

{ㅓ} (eo) é uma vogal só, parecida com o «ó» aberto de «avó». {ㅡ} (eu) também é uma só: diga «u» com os lábios esticados, sem arredondar.

## O círculo

No começo do bloco, {ㅇ} não tem som; ele só ocupa o lugar da consoante: {아이} (ai) «criança». Embaixo, soa como o «ng» do inglês «song»: {강} (gang) «rio».`),
  vocab: [
    V('나무', '나무', 'árvore'),
    V('바다', '바다', 'mar'),
    V('산', '산', 'monte'),
    V('강', '강', 'rio'),
    V('하늘', '하늘', 'céu'),
    V('아이', '아이', 'criança'),
    V('나라', '나라', 'país, reino'),
    V('아버지', '아버지', 'pai'),
    V('어머니', '어머니', 'mãe'),
    V('이름', '이름', 'nome'),
  ],
  rules: [
    { n: '1', text: T('Um bloco é uma sílaba: consoante + vogal, com ou sem consoante embaixo.') },
    { n: '2', text: T('Vogal em pé vai à direita; vogal deitada vai embaixo.') },
    { n: '3', text: T('{ㅇ} é mudo no começo do bloco e soa «ng» embaixo.') },
  ],
  notes: [
    { label: T('Um traço a mais'), text: T('Um segundo tracinho na vogal acrescenta um «i» rápido antes dela: {ㅏ} (a) vira {ㅑ} (ya), {ㅓ} (eo) vira {ㅕ} (yeo), {ㅗ} (o) vira {ㅛ} (yo), {ㅜ} (u) vira {ㅠ} (yu).') },
  ],
  examples: [
    { text: '나는 선한 목자라', translit: 'naneun seonhan mokjara', gloss: T('Eu sou o bom pastor.') },
    { text: '이름은 요한이라', translit: 'ireumeun yohanira', gloss: T('O nome é João.') },
    { text: '우리 아버지', translit: 'uri abeoji', gloss: T('Nosso pai.') },
  ],
  tables: [
    { caption: T('As consoantes simples'), head: [T('Letra'), T('Som'), T('Palavra')], rows: [['ㄱ', 'g, k', '강 (gang)'], ['ㄴ', 'n', '나무 (namu)'], ['ㄷ', 'd, t', '다리 (dari)'], ['ㄹ', 'r, l', '나라 (nara)'], ['ㅁ', 'm', '물 (mul)'], ['ㅂ', 'b, p', '바다 (bada)'], ['ㅅ', 's', '산 (san)'], ['ㅇ', T('mudo, ng'), '아이 (ai)'], ['ㅈ', 'j', '자리 (jari)'], ['ㅎ', 'h', '하늘 (haneul)']] },
    { caption: T('As dez vogais básicas'), head: [T('Simples'), T('Com um traço a mais')], rows: [['ㅏ (a)', 'ㅑ (ya)'], ['ㅓ (eo)', 'ㅕ (yeo)'], ['ㅗ (o)', 'ㅛ (yo)'], ['ㅜ (u)', 'ㅠ (yu)'], ['ㅡ (eu)', T('não há')], ['ㅣ (i)', T('não há')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Quantas sílabas tem {아버지} «pai»?'), options: [T('duas'), T('três'), T('seis')], answer: 1, explanation: T('Cada bloco é uma sílaba, e {아버지} (abeoji) tem três blocos.') },
  exercises: [
    { kind: 'fill', prompt: T('Escreva em hangul a palavra que se lê «nara» e significa «país»: ___'), answer: '나라', hint: T('São dois blocos, os dois com {ㅏ} (a) à direita.'), explanation: T('{ㄴ} (n) + {ㅏ} (a) dá o primeiro bloco e {ㄹ} (r) + {ㅏ} (a) dá o segundo.') },
    { kind: 'choose', prompt: T('Em {강} «rio», que som tem o {ㅇ}?'), options: [T('nenhum'), T('ng'), T('o')], answer: 1, explanation: T('O círculo está embaixo, no fim da sílaba, e ali soa «ng»: {강} (gang).') },
    { kind: 'match', prompt: T('Ligue o bloco à leitura.'), pairs: [{ a: '너', b: 'neo' }, { a: '노', b: 'no' }, { a: '누', b: 'nu' }, { a: '느', b: 'neu' }], answer: [0, 1, 2, 3], explanation: T('A consoante é a mesma; só a vogal muda.') },
  ],
};
