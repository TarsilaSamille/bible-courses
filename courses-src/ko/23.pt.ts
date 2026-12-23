import { C, T, V } from '../shared.mts';

export default {
  id: 23,
  title: T('Coisa, tempo e possibilidade: nomes que dependem de outros'),
  subtitle: T('것, 수, 때, 번'),
  section: T('O nome'),
  bibleRef: ['PHP.4.13', 'ROM.5.8', '1CO.13.7'],
  body: C(`Alguns nomes curtos não andam sozinhos. Precisam de um verbo ou de um número antes e, juntos, formam expressões muito úteis.

## geot: coisa, ato

Depois de um verbo com {-는} (-neun), {것} (geot) faz um nome da ação: {읽는 것} (ingneun geot) «ler», {노래하는 것} (noraehaneun geot) «cantar». Na fala, vira muitas vezes {거} (geo).

## su: possibilidade

{-ㄹ 수 있다} (-l su itda), ou {-을 수 있다} (-eul su itda) depois de consoante, quer dizer «poder»: {할 수 있어요} (hal su isseoyo) «posso fazer». Para «não poder», troque por {없다} (eopda): {할 수 없어요} (hal su eopseoyo).

## ttae: momento

{-ㄹ 때} (-l ttae) ou {-을 때} (-eul ttae) quer dizer «quando»: {기도할 때} (gidohal ttae) «quando oro». Também se junta a {그} (geu): {그때} (geuttae) «naquela hora».

## ttaemun: causa

{때문에} (ttaemune) depois de um nome quer dizer «por causa de»: {비 때문에} (bi ttaemune) «por causa da chuva».

## Mais contadores

{번} (beon) conta vezes: {세 번} (se beon) «três vezes». {잔} (jan) conta copos: {물 한 잔} (mul han jan) «um copo de água».`),
  vocab: [
    V('것', '것', 'coisa, ato de'),
    V('수', '수', 'possibilidade'),
    V('때', '때', 'momento, hora'),
    V('때문', '때문', 'causa'),
    V('번', '번', 'vez'),
    V('잔', '잔', 'copo, xícara'),
    V('모든', '모든', 'todo, todos'),
    V('죄인', '죄인', 'pecador'),
    V('아직', '아직', 'ainda'),
    V('바라다', '바라다', 'esperar, desejar'),
  ],
  rules: [
    { n: '1', text: T('{-는} + {것}: a ação vira nome.') },
    { n: '2', text: T('{-(으)ㄹ} + {수} + {있다/없다}: poder, não poder.') },
    { n: '3', text: T('{-(으)ㄹ} + {때}: quando. Nome + {때문에}: por causa de.') },
  ],
  notes: [
    { label: T('Duas maneiras de «não poder»'), text: T('{못 가요} (mot gayo) e {갈 수 없어요} (gal su eopseoyo) querem dizer quase o mesmo. A primeira é mais curta e comum na fala; a segunda destaca que não há possibilidade.') },
  ],
  examples: [
    { text: '내가 모든 것을 할 수 있느니라', translit: 'naega modeun geoseul hal su inneunira', gloss: T('Tudo posso.') },
    { text: '우리가 아직 죄인 되었을 때에', translit: 'uriga ajik joein doeeosseul ttaee', gloss: T('Quando ainda éramos pecadores.') },
    { text: '모든 것을 참으며 모든 것을 믿으며', translit: 'modeun geoseul chameumyeo modeun geoseul mideumyeo', gloss: T('Tudo suporta, tudo crê.') },
    { text: '성경을 세 번 읽었어요.', translit: 'seonggyeongeul se beon ilgeosseoyo.', gloss: T('Li a Bíblia três vezes.') },
  ],
  tables: [
    { caption: T('Expressões com nomes dependentes'), head: [T('Sentido'), T('Com {가다}'), T('Com {먹다}')], rows: [[T('o ato de'), '가는 것 (ganeun geot)', '먹는 것 (meongneun geot)'], [T('poder'), '갈 수 있다 (gal su itda)', '먹을 수 있다 (meogeul su itda)'], [T('não poder'), '갈 수 없다 (gal su eopda)', '먹을 수 없다 (meogeul su eopda)'], [T('quando'), '갈 때 (gal ttae)', '먹을 때 (meogeul ttae)']] },
  ],
  exercise: { kind: 'choose', prompt: T('Como se diz «quando leio»?'), options: [T('읽는 것'), T('읽을 수'), T('읽을 때')], answer: 2, explanation: T('{때} (ttae) é o momento; {읽을} (ilgeul) é {읽다} (ikda) com {-을} (-eul).') },
  exercises: [
    { kind: 'fill', prompt: T('Complete com uma sílaba, em hangul: 저는 할 ___ 있어요. («Eu posso fazer.»)'), answer: '수', hint: T('É o nome que quer dizer «possibilidade».'), explanation: T('{-ㄹ 수 있다} (-l su itda) é «poder», ao pé da letra «há possibilidade de».') },
    { kind: 'choose', prompt: T('O que quer dizer {친구 때문에} (chingu ttaemune)?'), options: [T('quando o amigo vem'), T('para o amigo'), T('por causa do amigo')], answer: 2, explanation: T('{때문에} (ttaemune) depois de um nome dá a causa.') },
    { kind: 'match', prompt: T('Ligue a expressão ao sentido.'), pairs: [{ a: '두 번', b: T('duas vezes') }, { a: '두 잔', b: T('dois copos') }, { a: '두 권', b: T('dois livros') }, { a: '두 명', b: T('duas pessoas') }], answer: [0, 1, 2, 3], explanation: T('O número é o mesmo; o contador diz o que se conta.') },
  ],
};
