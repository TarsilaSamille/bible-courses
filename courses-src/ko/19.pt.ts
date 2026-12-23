import { C, T, V } from '../shared.mts';

export default {
  id: 19,
  title: T('O que descreve vem antes do nome'),
  subtitle: T('큰 산, 읽는 사람, 친구의 책'),
  section: T('A frase'),
  bibleRef: ['JHN.11.25', 'REV.21.1', 'PSA.1.1'],
  body: C(`Tudo o que descreve um nome fica à esquerda dele: adjetivo, dono e até uma frase inteira.

## Adjetivo + nome

O adjetivo recebe {-ㄴ} (-n) depois de vogal e {-은} (-eun) depois de consoante: {크다} (keuda) dá {큰 산} (keun san) «monte grande», {작다} (jakda) dá {작은 집} (jageun jip) «casa pequena».

## O dono

{의} (ui) liga o dono à coisa: {친구의 책} (chinguui chaek) «o livro do amigo». Nesse uso, muitos leem {의} como «e». Na fala ele pode sumir: {친구 책} (chingu chaek).

## Uma frase antes do nome

O português diz «a pessoa que lê»; o coreano diz «lê-pessoa», sem palavra para «que». O final do verbo mostra o tempo: {-는} (-neun) para o que acontece agora, {읽는 사람} (ingneun saram) «a pessoa que lê»; {-ㄴ} (-n) ou {-은} (-eun) para o que já aconteceu, {읽은 책} (ilgeun chaek) «o livro que li»; {-ㄹ} (-l) ou {-을} (-eul) para o que vai acontecer, {읽을 책} (ilgeul chaek) «o livro que vou ler».

## Empilhar

As peças se somam, e o nome fica por último: {제가 읽는 이 작은 책} (jega ingneun i jageun chaek) «este livro pequeno que eu leio».`),
  vocab: [
    V('큰', '크다', 'grande (antes do nome)'),
    V('작은', '작다', 'pequeno (antes do nome)'),
    V('좋은', '좋다', 'bom (antes do nome)'),
    V('새', '새', 'novo'),
    V('복', '복', 'bênção, felicidade'),
    V('자', '자', 'aquele que, pessoa (literário)'),
    V('목자', '목자', 'pastor de ovelhas'),
    V('양', '양', 'ovelha'),
    V('선하다', '선하다', 'ser bom, bondoso'),
    V('죽다', '죽다', 'morrer'),
  ],
  rules: [
    { n: '1', text: T('Adjetivo antes do nome: {-ㄴ} depois de vogal, {-은} depois de consoante.') },
    { n: '2', text: T('Verbo de ação antes do nome: {-는} agora, {-(으)ㄴ} já feito, {-(으)ㄹ} por fazer.') },
    { n: '3', text: T('O nome descrito fica por último.') },
  ],
  notes: [
    { label: T('Dois casos à parte'), text: T('{새} (sae) «novo» já é uma forma pronta e não muda: {새 책} (sae chaek) «livro novo». {있다} (itda) e {없다} (eopda) levam {-는} (-neun): {복 있는 사람} (bok inneun saram) «pessoa abençoada», ao pé da letra «pessoa em quem há bênção».') },
  ],
  examples: [
    { text: '나를 믿는 자는 죽어도 살겠고', translit: 'nareul minneun janeun jugeodo salgetgo', gloss: T('Quem crê em mim viverá, ainda que morra.') },
    { text: '새 하늘과 새 땅을 보니', translit: 'sae haneulgwa sae ttangeul boni', gloss: T('Vi um novo céu e uma nova terra.') },
    { text: '복 있는 사람은', translit: 'bok inneun sarameun', gloss: T('A pessoa abençoada.') },
    { text: '이것은 제가 어제 읽은 책이에요.', translit: 'igeoseun jega eoje ilgeun chaegieyo.', gloss: T('Este é o livro que li ontem.') },
  ],
  tables: [
    { caption: T('Antes do nome'), head: [T('Dicionário'), T('Final'), T('Exemplo'), T('Sentido')], rows: [['크다 (keuda)', '-ㄴ', '큰 산 (keun san)', T('monte grande')], ['좋다 (jota)', '-은', '좋은 책 (joeun chaek)', T('livro bom')], ['가다 (gada)', '-는', '가는 사람 (ganeun saram)', T('pessoa que vai')], ['가다 (gada)', '-ㄴ', '간 사람 (gan saram)', T('pessoa que foi')], ['가다 (gada)', '-ㄹ', '갈 사람 (gal saram)', T('pessoa que vai ir')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Como se diz «livro bom»?'), options: [T('책 좋은'), T('좋은 책'), T('좋다 책')], answer: 1, explanation: T('O adjetivo vem antes do nome e recebe {-은} (-eun) depois de consoante.') },
  exercises: [
    { kind: 'fill', prompt: T('Escreva {작다} (jakda) «ser pequeno» na forma usada antes do nome: ___ 집 («casa pequena»).'), answer: '작은', hint: T('O radical termina em consoante.'), explanation: T('Depois de consoante, o adjetivo leva {-은} (-eun): {작은} (jageun).') },
    { kind: 'choose', prompt: T('O que é {읽을 책} (ilgeul chaek)?'), options: [T('o livro que li'), T('o livro que vou ler'), T('a pessoa que lê')], answer: 1, explanation: T('{-을} (-eul) antes do nome aponta para algo que ainda vai acontecer.') },
    { kind: 'match', prompt: T('Ligue a expressão ao sentido.'), pairs: [{ a: '오는 사람', b: T('pessoa que vem') }, { a: '온 사람', b: T('pessoa que veio') }, { a: '올 사람', b: T('pessoa que virá') }], answer: [0, 1, 2], explanation: T('O verbo é {오다} (oda) «vir»; {-는} (-neun), {-ㄴ} e {-ㄹ} mostram o tempo.') },
  ],
};
