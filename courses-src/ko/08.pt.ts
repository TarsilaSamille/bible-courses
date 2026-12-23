import { C, T, V } from '../shared.mts';

export default {
  id: 8,
  title: T('Passado, futuro e ação em curso'),
  subtitle: T('갔어요, 갈 거예요, 가고 있어요'),
  section: T('O verbo'),
  bibleRef: ['JHN.19.30', 'JHN.8.32', 'GEN.1.3'],
  body: C(`O tempo entra entre o radical e o final. O final de tom continua o mesmo.

## O passado

Junte {-았-} (-at-) ou {-었-} (-eot-) ao radical, com a mesma escolha de vogal do presente: {앉다} (anda) dá {앉았어요} (anjasseoyo) «sentou-se», {먹다} (meokda) dá {먹었어요} (meogeosseoyo) «comeu». Quando há vogais que se juntam: {가다} (gada) dá {갔어요} (gasseoyo), {오다} (oda) dá {왔어요} (wasseoyo). {하다} (hada) dá {했어요} (haesseoyo). Depois da marca de passado vem sempre {-어요}, nunca {-아요}.

## O futuro

O futuro comum junta {-ㄹ 거예요} (-l geoyeyo) depois de vogal e {-을 거예요} (-eul geoyeyo) depois de consoante: {갈 거예요} (gal geoyeyo) «vou ir», {먹을 거예요} (meogeul geoyeyo) «vou comer».

## A ação em curso

{-고 있어요} (-go isseoyo) mostra o que está acontecendo: {읽고 있어요} (ilgo isseoyo) «estou lendo». O presente simples também pode ter esse sentido.

## Tom formal

Basta trocar o final: {갔습니다} (gatseumnida), {갈 겁니다} (gal geomnida), {읽고 있습니다} (ilgo itseumnida).`),
  vocab: [
    V('어제', '어제', 'ontem'),
    V('오늘', '오늘', 'hoje'),
    V('내일', '내일', 'amanhã'),
    V('지금', '지금', 'agora'),
    V('갔어요', '가다', 'foi'),
    V('했어요', '하다', 'fez'),
    V('이루다', '이루다', 'cumprir, realizar'),
    V('만나다', '만나다', 'encontrar-se com'),
    V('자다', '자다', 'dormir'),
    V('얻다', '얻다', 'obter'),
  ],
  rules: [
    { n: '1', text: T('Passado: {-았어요} ou {-었어요}; com {하다}, {했어요}.') },
    { n: '2', text: T('Futuro: {-ㄹ 거예요} depois de vogal, {-을 거예요} depois de consoante.') },
    { n: '3', text: T('Ação em curso: radical + {-고 있어요}.') },
  ],
  notes: [
    { label: T('O futuro solene da KRV'), text: T('Na Bíblia antiga, {-리라} (-rira) costuma indicar o que vai acontecer: {하리라} (harira) «fará», {얻으리라} (eodeurira) «obterá». O passado é quase o de hoje: {이루었다} (irueotda) «está cumprido».') },
  ],
  examples: [
    { text: '어제 친구를 만났어요.', translit: 'eoje chingureul mannasseoyo.', gloss: T('Ontem encontrei um amigo.') },
    { text: '지금 성경을 읽고 있어요.', translit: 'jigeum seonggyeongeul ilgo isseoyo.', gloss: T('Agora estou lendo a Bíblia.') },
    { text: '다 이루었다', translit: 'da irueotda', gloss: T('Tudo está cumprido.') },
    { text: '진리가 너희를 자유케 하리라', translit: 'jilliga neohuireul jayuke harira', gloss: T('A verdade tornará vocês livres.') },
  ],
  tables: [
    { caption: T('Os tempos no tom do dia a dia'), head: [T('Verbo'), T('Passado'), T('Presente'), T('Futuro')], rows: [['가다 (gada)', '갔어요 (gasseoyo)', '가요 (gayo)', '갈 거예요 (gal geoyeyo)'], ['먹다 (meokda)', '먹었어요 (meogeosseoyo)', '먹어요 (meogeoyo)', '먹을 거예요 (meogeul geoyeyo)'], ['하다 (hada)', '했어요 (haesseoyo)', '해요 (haeyo)', '할 거예요 (hal geoyeyo)'], ['보다 (boda)', '봤어요 (bwasseoyo)', '봐요 (bwayo)', '볼 거예요 (bol geoyeyo)']] },
  ],
  exercise: { kind: 'choose', prompt: T('Qual é o passado de {읽다} (ikda) «ler»?'), options: [T('읽았어요'), T('읽을 거예요'), T('읽었어요')], answer: 2, explanation: T('A vogal {ㅣ} (i) pede {-었어요} (-eosseoyo). {읽을 거예요} (ilgeul geoyeyo) é futuro.') },
  exercises: [
    { kind: 'fill', prompt: T('Escreva {오다} (oda) «vir» no passado, no tom do dia a dia: 어제 친구가 ___. («Ontem o amigo veio.»)'), answer: '왔어요', hint: T('As duas vogais se juntam, como no presente {와요} (wayo).'), explanation: T('{오} (o) + {-았어요} (-asseoyo) se funde em {왔어요} (wasseoyo).') },
    { kind: 'choose', prompt: T('Que frase combina com {내일} (naeil) «amanhã»?'), options: [T('만났어요'), T('만나고 있어요'), T('만날 거예요')], answer: 2, explanation: T('{-ㄹ 거예요} marca o futuro: {만날 거예요} (mannal geoyeyo) «vou encontrar».') },
    { kind: 'match', prompt: T('Ligue a forma ao sentido.'), pairs: [{ a: '잤어요', b: T('dormiu') }, { a: '자고 있어요', b: T('está dormindo') }, { a: '잘 거예요', b: T('vai dormir') }], answer: [0, 1, 2], explanation: T('O verbo é {자다} (jada): passado com {-았-}, ação em curso com {-고 있어요} (-go isseoyo), futuro com {-ㄹ 거예요}.') },
  ],
};
