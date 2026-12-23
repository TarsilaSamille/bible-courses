import { C, T, V } from '../shared.mts';

export default {
  id: 17,
  title: T('Quando o som muda e a escrita não'),
  subtitle: T('합니다, 진리, 좋다, 같이'),
  section: T('A escrita'),
  bibleRef: ['JHN.8.32', 'PHP.4.13'],
  body: C(`O coreano escreve cada palavra de forma estável, mas os sons vizinhos se ajustam na fala. A romanização entre parênteses mostra o som.

## A consoante passa adiante

Antes de partícula ou terminação com vogal, a consoante final muda de sílaba: {책이} (chaegi), {읽어요} (ilgeoyo).

## Sons nasais

Antes de {ㄴ} (n) ou {ㅁ} (m), o som final k vira ng, t vira n e p vira m: {먹는} (meongneun), {믿는} (minneun), {합니다} (hamnida). É por isso que {합니다} se lê com «m».

## O encontro de n e l

{ㄴ} (n) e {ㄹ} (l) juntos soam em geral «ll»: {진리} (jilli) «verdade». Depois de {ㅇ} (ng) ou {ㅁ} (m), {ㄹ} soa «n»: {능력} (neungnyeok) «poder».

## A letra h

{ㅎ} (h) junto de {ㄱ}, {ㄷ}, {ㅂ} ou {ㅈ} vira sopro: {좋다} (jota), {대답하다} (daedapada). Antes de vogal, no fim do radical, some: {좋아요} (joayo).

## Antes de i

{ㄷ} (d) e {ㅌ} (t) antes de {이} (i) soam «j» e «ch»: {같이} (gachi) «junto».`),
  vocab: [
    V('능력', '능력', 'poder'),
    V('같다', '같다', 'ser igual'),
    V('좋다', '좋다', 'ser bom'),
    V('많다', '많다', 'ser muito, haver muito'),
    V('독립', '독립', 'independência'),
    V('국민', '국민', 'povo de um país'),
    V('신뢰', '신뢰', 'confiança'),
    V('읽는', '읽다', 'que lê'),
    V('끝', '끝', 'fim'),
    V('정류장', '정류장', 'ponto de ônibus'),
  ],
  rules: [
    { n: '1', text: T('k, t, p finais viram ng, n, m antes de {ㄴ} (n) e {ㅁ} (m).') },
    { n: '2', text: T('{ㄴ} (n) + {ㄹ} (l) soa em geral «ll».') },
    { n: '3', text: T('{ㅎ} (h) dá sopro à consoante vizinha e some antes de vogal no fim do radical.') },
  ],
  notes: [
    { label: T('O que a romanização não mostra'), text: T('Depois de k, t ou p, a consoante simples seguinte sai tensa: {학교} (hakgyo) «escola» soa como se tivesse {ㄲ} (kk). A romanização oficial deixa isso de fora. Ela também separa as palavras, e {못 먹어요} (mot meogeoyo) soa na fala com «n» no fim da primeira.') },
  ],
  examples: [
    { text: '진리가 너희를 자유케 하리라', translit: 'jilliga neohuireul jayuke harira', gloss: T('A verdade tornará vocês livres.') },
    { text: '내게 능력 주시는 자 안에서', translit: 'naege neungnyeok jusineun ja aneseo', gloss: T('Naquele que me dá poder.') },
    { text: '우리 같이 읽읍시다.', translit: 'uri gachi ilgeupsida.', gloss: T('Vamos ler juntos.') },
  ],
  tables: [
    { caption: T('O que se escreve e o que se ouve'), head: [T('Escrita'), T('Som'), T('O que acontece')], rows: [['책이', 'chaegi', T('k passa adiante e soa g')], ['먹는', 'meongneun', T('k vira ng')], ['합니다', 'hamnida', T('p vira m')], ['진리', 'jilli', T('n + l dão ll')], ['좋다', 'jota', T('h dá sopro ao t')], ['좋아요', 'joayo', T('h some')], ['같이', 'gachi', T('t vira ch')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Como se lê {합니다}?'), options: [T('hapnida'), T('habnida'), T('hamnida')], answer: 2, explanation: T('O som p vira m antes de {ㄴ} (n).') },
  exercises: [
    { kind: 'fill', prompt: T('Escreva em hangul, como se deve grafar, a palavra «verdade», que se ouve «jilli»: ___'), answer: '진리', hint: T('A primeira sílaba termina em {ㄴ} (n) na escrita.'), explanation: T('Escreve-se {ㄴ} + {ㄹ}, mas o encontro soa «ll»: {진리} (jilli).') },
    { kind: 'choose', prompt: T('Em qual palavra o {ㅎ} (h) não se ouve?'), options: [T('하나'), T('하늘'), T('좋아요')], answer: 2, explanation: T('No fim do radical e antes de vogal, {ㅎ} some: {좋아요} (joayo). No começo da palavra ele soa.') },
    { kind: 'match', prompt: T('Ligue a escrita ao som.'), pairs: [{ a: '먹는', b: 'meongneun' }, { a: '믿는', b: 'minneun' }, { a: '같이', b: 'gachi' }, { a: '좋다', b: 'jota' }], answer: [0, 1, 2, 3], explanation: T('As letras ficam iguais, mas cada encontro ajusta o som.') },
  ],
};
