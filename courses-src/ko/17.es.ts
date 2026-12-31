import { C, T, V } from '../shared.mts';

export default {
  id: 17,
  title: T('Cuando el sonido cambia y la escritura no'),
  subtitle: T('합니다, 진리, 좋다, 같이'),
  section: T('La escritura'),
  bibleRef: ['JHN.8.32', 'PHP.4.13'],
  body: C(`El coreano escribe cada palabra de forma estable, pero los sonidos vecinos se ajustan en el habla. La romanización entre paréntesis muestra el sonido.

## La consonante pasa adelante

Ante partícula o terminación con vocal, la consonante final cambia de sílaba: {책이} (chaegi), {읽어요} (ilgeoyo).

## Sonidos nasales

Ante {ㄴ} (n) o {ㅁ} (m), el sonido final k pasa a ng, t pasa a n y p pasa a m: {먹는} (meongneun), {믿는} (minneun), {합니다} (hamnida). Por eso {합니다} se lee con «m».

## El encuentro de n y l

{ㄴ} (n) y {ㄹ} (l) juntas suenan en general como dos «l» seguidas: {진리} (jilli) «verdad». Tras {ㅇ} (ng) o {ㅁ} (m), {ㄹ} suena «n»: {능력} (neungnyeok) «poder».

## La letra h

{ㅎ} (h) junto a {ㄱ}, {ㄷ}, {ㅂ} o {ㅈ} se vuelve soplo: {좋다} (jota), {대답하다} (daedapada). Ante vocal, al final de la raíz, desaparece: {좋아요} (joayo).

## Ante i

{ㄷ} (d) y {ㅌ} (t) ante {이} (i) suenan como la «j» inglesa y la «ch»: {같이} (gachi) «juntos».`),
  vocab: [
    V('능력', '능력', 'poder'),
    V('같다', '같다', 'ser igual'),
    V('좋다', '좋다', 'ser bueno'),
    V('많다', '많다', 'ser mucho, abundar'),
    V('독립', '독립', 'independencia'),
    V('국민', '국민', 'pueblo de un país'),
    V('신뢰', '신뢰', 'confianza'),
    V('읽는', '읽다', 'que lee'),
    V('끝', '끝', 'fin'),
    V('정류장', '정류장', 'parada de autobús'),
  ],
  rules: [
    { n: '1', text: T('k, t, p finales pasan a ng, n, m ante {ㄴ} (n) y {ㅁ} (m).') },
    { n: '2', text: T('{ㄴ} (n) + {ㄹ} (l) suena en general como dos «l» seguidas.') },
    { n: '3', text: T('{ㅎ} (h) da soplo a la consonante vecina y desaparece ante vocal al final de la raíz.') },
  ],
  notes: [
    { label: T('Lo que la romanización no muestra'), text: T('Tras k, t o p, la consonante simple siguiente sale tensa: {학교} (hakgyo) «escuela» suena como si tuviera {ㄲ} (kk). La romanización oficial lo deja fuera. También separa las palabras, y {못 먹어요} (mot meogeoyo) suena en el habla con «n» al final de la primera.') },
  ],
  examples: [
    { text: '진리가 너희를 자유케 하리라', translit: 'jilliga neohuireul jayuke harira', gloss: T('La verdad os hará libres.') },
    { text: '내게 능력 주시는 자 안에서', translit: 'naege neungnyeok jusineun ja aneseo', gloss: T('En aquel que me da poder.') },
    { text: '우리 같이 읽읍시다.', translit: 'uri gachi ilgeupsida.', gloss: T('Leamos juntos.') },
  ],
  tables: [
    { caption: T('Lo que se escribe y lo que se oye'), head: [T('Escritura'), T('Sonido'), T('Qué pasa')], rows: [['책이', 'chaegi', T('k pasa adelante y suena g')], ['먹는', 'meongneun', T('k pasa a ng')], ['합니다', 'hamnida', T('p pasa a m')], ['진리', 'jilli', T('n + l dan ll')], ['좋다', 'jota', T('h da soplo a la t')], ['좋아요', 'joayo', T('h desaparece')], ['같이', 'gachi', T('t pasa a ch')]] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Cómo se lee {합니다}?'), options: [T('hapnida'), T('habnida'), T('hamnida')], answer: 2, explanation: T('El sonido p pasa a m ante {ㄴ} (n).') },
  exercises: [
    { kind: 'fill', prompt: T('Escribe en hangul, con la grafía correcta, la palabra «verdad», que se oye «jilli»: ___'), answer: '진리', hint: T('La primera sílaba termina en {ㄴ} (n) en la escritura.'), explanation: T('Se escribe {ㄴ} + {ㄹ}, pero juntas suenan como dos «l»: {진리} (jilli).') },
    { kind: 'choose', prompt: T('¿En qué palabra no se oye la {ㅎ} (h)?'), options: [T('하나'), T('하늘'), T('좋아요')], answer: 2, explanation: T('Al final de la raíz y ante vocal, {ㅎ} desaparece: {좋아요} (joayo). Al comienzo de la palabra suena.') },
    { kind: 'match', prompt: T('Une la escritura con el sonido.'), pairs: [{ a: '먹는', b: 'meongneun' }, { a: '믿는', b: 'minneun' }, { a: '같이', b: 'gachi' }, { a: '좋다', b: 'jota' }], answer: [0, 1, 2, 3], explanation: T('Las letras quedan iguales, pero cada encuentro ajusta el sonido.') },
  ],
};
