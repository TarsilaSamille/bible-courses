import { C, T, V } from '../shared.mts';

export default {
  id: 10,
  title: T('Ligar frases: e, mas, porque, se'),
  subtitle: T('-고, -지만, -아서, -(으)면'),
  section: T('A frase'),
  bibleRef: ['JHN.8.31', 'REV.3.20', '1CO.13.4'],
  body: C(`Em português, «e», «mas» e «se» são palavras soltas. Em coreano, essas ideias costumam ser terminações do primeiro verbo.

## E, mas

{-고} (-go) soma duas ações: {책을 읽고 기도해요} (chaegeul ilgo gidohaeyo) «leio um livro e oro». {-지만} (-jiman) opõe: {작지만 좋아요} (jakjiman joayo) «é pequeno, mas é bom».

## Porque

{-아서} (-aseo) ou {-어서} (-eoseo) dá a causa, com a mesma escolha de vogal do presente; {하다} (hada) dá {해서} (haeseo): {물이 없어서 못 마셔요} (muri eopseoseo mot masyeoyo) «como não há água, não posso beber». O verbo antes dela não recebe marca de passado: {비가 와서 안 갔어요} (biga waseo an gasseoyo) «não fui porque choveu».

## Se

{-면} (-myeon) vem depois de vogal e de {ㄹ} (l); {-으면} (-eumyeon), depois das outras consoantes: {가면} (gamyeon) «se vou», {먹으면} (meogeumyeon) «se como».

## Quem mostra o tempo e o tom

O primeiro verbo fica incompleto, e o último fecha tudo. É no último que se veem o tom e, muitas vezes, o tempo da frase inteira: {먹고 갔어요} (meokgo gasseoyo) «comeu e foi».`),
  vocab: [
    V('그리고', '그리고', 'e'),
    V('하지만', '하지만', 'mas, porém'),
    V('그래서', '그래서', 'por isso'),
    V('비', '비', 'chuva'),
    V('작다', '작다', 'ser pequeno'),
    V('없다', '없다', 'não haver'),
    V('열다', '열다', 'abrir'),
    V('문', '문', 'porta'),
    V('듣다', '듣다', 'ouvir'),
    V('참다', '참다', 'suportar, ter paciência'),
  ],
  rules: [
    { n: '1', text: T('{-고} soma, {-지만} opõe, {-아서/-어서} dá a causa, {-(으)면} dá a condição.') },
    { n: '2', text: T('Antes de {-아서/-어서} não se põe a marca de passado.') },
    { n: '3', text: T('O último verbo fecha a frase e dá o tom.') },
  ],
  notes: [
    { label: T('Ligar duas frases separadas'), text: T('Também há palavras soltas, no começo da segunda frase: {그리고} (geurigo) «e», {하지만} (hajiman) «mas», {그래서} (geuraeseo) «por isso». {비가 와요. 그래서 안 가요.} (biga wayo. geuraeseo an gayo.) «Está chovendo. Por isso não vou.»') },
  ],
  examples: [
    { text: '빵을 먹고 물을 마셨어요.', translit: 'ppangeul meokgo mureul masyeosseoyo.', gloss: T('Comi pão e bebi água.') },
    { text: '너희가 내 말에 거하면', translit: 'neohuiga nae mare geohamyeon', gloss: T('Se vocês permanecerem na minha palavra.') },
    { text: '내 음성을 듣고 문을 열면', translit: 'nae eumseongeul deutgo muneul yeolmyeon', gloss: T('Se ouve a minha voz e abre a porta.') },
    { text: '사랑은 오래 참고', translit: 'sarangeun orae chamgo', gloss: T('O amor suporta por muito tempo.') },
  ],
  tables: [
    { caption: T('As terminações de ligação'), head: [T('Ideia'), T('Terminação'), T('Com {먹다}'), T('Com {가다}')], rows: [[T('e'), '-고 (-go)', '먹고 (meokgo)', '가고 (gago)'], [T('mas'), '-지만 (-jiman)', '먹지만 (meokjiman)', '가지만 (gajiman)'], [T('porque'), '-아서/-어서 (-aseo/-eoseo)', '먹어서 (meogeoseo)', '가서 (gaseo)'], [T('se'), '-면/-으면 (-myeon/-eumyeon)', '먹으면 (meogeumyeon)', '가면 (gamyeon)']] },
  ],
  exercise: { kind: 'choose', prompt: T('Que terminação quer dizer «se»?'), options: [T('-지만'), T('-(으)면'), T('-고')], answer: 1, explanation: T('{-면} (-myeon) e {-으면} (-eumyeon) dão a condição; {-지만} (-jiman) é «mas» e {-고} (-go) é «e».') },
  exercises: [
    { kind: 'fill', prompt: T('Junte {읽다} (ikda) «ler» à terminação que quer dizer «e»: 성경을 ___ 기도해요. («Leio a Bíblia e oro.»)'), answer: '읽고', hint: T('Tire {-다} (-da) e junte a terminação ao radical, sem mais nada.'), explanation: T('{-고} (-go) se junta direto ao radical: {읽고} (ilgo).') },
    { kind: 'choose', prompt: T('Como se diz «não fui porque choveu»?'), options: [T('비가 왔어서 안 갔어요'), T('비가 와서 안 갔어요'), T('비가 오지만 안 갔어요')], answer: 1, explanation: T('Antes de {-아서} (-aseo) não vai marca de passado; só o último verbo mostra o tempo.') },
    { kind: 'match', prompt: T('Ligue a forma ao sentido.'), pairs: [{ a: '가고', b: T('vai e…') }, { a: '가지만', b: T('vai, mas…') }, { a: '가서', b: T('porque vai…') }, { a: '가면', b: T('se vai…') }], answer: [0, 1, 2, 3], explanation: T('O radical {가} (ga) não muda; a terminação diz como a frase continua.') },
  ],
};
