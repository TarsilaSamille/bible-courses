import { C, T, V } from '../shared.mts';

export default {
  id: 24,
  title: T('As Bíblias em coreano'),
  subtitle: T('개역한글, 개역개정, 새번역'),
  section: T('Leituras'),
  bibleRef: ['JHN.11.25', 'JHN.1.5'],
  body: C(`O leitor coreano encontra várias traduções, e cada uma fala num tom.

## Do começo até 1961

O primeiro Novo Testamento completo em coreano saiu em 1887, feito por John Ross com colaboradores coreanos. A Bíblia inteira saiu em 1911. Depois de revisões, chegou-se ao {개역한글} (gaeyeokhangeul) de 1961, a KRV.

## As mais recentes

O {개역개정} (gaeyeokgaejeong), de 1998, atualiza palavras da KRV e mantém o tom solene; é muito usado nas igrejas protestantes. O {새번역} (saebeonyeok) usa uma língua mais próxima da atual. O {공동번역} (gongdongbeonyeok), de 1977, foi preparado por católicos e protestantes juntos.

## O nome de Deus

Os protestantes dizem {하나님} (hananim); os católicos dizem {하느님} (haneunim). As duas formas costumam ser ligadas a {하늘} (haneul) «céu», com o respeito de {님} (nim). Muitos protestantes ouvem também {하나} (hana) «um» na primeira.

## Palavras antigas da KRV

{가라사대} (garasadae) introduz a fala de Jesus ou de Deus, e hoje se diria {말씀하셨다} (malsseumhasyeotda) «disse». {가로되} (garodoe) faz o mesmo, em geral para as outras pessoas.`),
  vocab: [
    V('번역', '번역', 'tradução'),
    V('구약', '구약', 'Antigo Testamento'),
    V('신약', '신약', 'Novo Testamento'),
    V('장', '장', 'capítulo'),
    V('절', '절', 'versículo'),
    V('하느님', '하느님', 'Deus (uso católico)'),
    V('말씀하시다', '말씀하시다', 'dizer (com respeito)'),
    V('어둠', '어둠', 'trevas'),
    V('부활', '부활', 'ressurreição'),
    V('복음', '복음', 'evangelho'),
  ],
  rules: [
    { n: '1', text: T('{개역한글} é de 1961; {개역개정} é de 1998 e guarda o tom solene.') },
    { n: '2', text: T('{하나님} é o uso protestante; {하느님}, o católico.') },
    { n: '3', text: T('{가라사대} e {가로되} anunciam uma fala.') },
  ],
  notes: [
    { label: T('Como se cita um versículo'), text: T('Capítulo é {장} (jang) e versículo é {절} (jeol), com os números da série chinesa: João 3.16 se lê {요한복음 삼 장 십육 절} (yohanbogeum sam jang simnyuk jeol). Nos Salmos usa-se {편} (pyeon) em vez de {장} (jang): {시편 이십삼 편} (sipyeon isipsam pyeon).') },
  ],
  examples: [
    { text: '예수께서 가라사대 나는 부활이요 생명이니', translit: 'yesukkeseo garasadae naneun buhwariyo saengmyeongini', gloss: T('Jesus disse: Eu sou a ressurreição e a vida.') },
    { text: '빛이 어두움에 비취되', translit: 'bichi eoduume bichwidoe', gloss: T('A luz brilha nas trevas.') },
    { text: '예수님께서 말씀하셨어요.', translit: 'yesunimkkeseo malsseumhasyeosseoyo.', gloss: T('Jesus disse.') },
  ],
  tables: [
    { caption: T('Palavras da KRV e de hoje'), head: ['KRV', T('Hoje'), T('Sentido')], rows: [['가라사대 (garasadae)', '말씀하셨다 (malsseumhasyeotda)', T('disse')], ['저희 (jeohui)', '그들 (geudeul)', T('eles')], ['어두움 (eoduum)', '어둠 (eodum)', T('trevas')], ['독생자 (doksaengja)', '외아들 (oeadeul)', T('filho único')], ['사랑하라 (saranghara)', '사랑하세요 (saranghaseyo)', T('ame')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Que tradução foi preparada por católicos e protestantes juntos?'), options: [T('공동번역'), T('개역한글'), T('개역개정')], answer: 0, explanation: T('{공동} (gongdong) quer dizer «conjunto»: é a tradução conjunta de 1977.') },
  exercises: [
    { kind: 'fill', prompt: T('Escreva em hangul a palavra que os católicos coreanos usam para «Deus»: ___'), answer: '하느님', hint: T('Compare com {하늘} (haneul) «céu».'), explanation: T('Os católicos dizem {하느님} (haneunim), e os protestantes, {하나님} (hananim).') },
    { kind: 'choose', prompt: T('Na KRV, para que serve {가라사대} (garasadae)?'), options: [T('introduzir uma fala'), T('fazer uma pergunta'), T('negar uma ação')], answer: 0, explanation: T('Vem logo antes das palavras de Jesus ou de Deus.') },
    { kind: 'match', prompt: T('Ligue a palavra da KRV à de hoje.'), pairs: [{ a: '저희', b: '그들' }, { a: '어두움', b: '어둠' }, { a: '독생자', b: '외아들' }, { a: '가라사대', b: '말씀하셨다' }], answer: [0, 1, 2, 3], explanation: T('O sentido é o mesmo; a forma da direita é a que se usa hoje.') },
  ],
};
