import { C, T, V } from '../shared.mts';

export default {
  id: 16,
  title: T('Este, esse, aquele e as perguntas'),
  subtitle: T('이것, 그것, 저것, 누구, 무엇'),
  section: T('Os pronomes'),
  bibleRef: ['LUK.22.19', 'ROM.8.31', 'JHN.1.38'],
  body: C(`O coreano separa três distâncias, como o português faz com «este», «esse» e «aquele».

## Três distâncias

{이} (i) é perto de quem fala, {그} (geu) é perto de quem ouve ou já conhecido na conversa, {저} (jeo) é longe dos dois. Vêm antes do nome: {이 책} (i chaek) «este livro», {그 사람} (geu saram) «essa pessoa», {저 산} (jeo san) «aquele monte».

## Coisa e lugar

Com {것} (geot) «coisa», formam-se {이것} (igeot) «isto», {그것} (geugeot) «isso», {저것} (jeogeot) «aquilo». Para lugares há {여기} (yeogi) «aqui», {거기} (geogi) «aí», {저기} (jeogi) «ali».

## Palavras de pergunta

{누구} (nugu) «quem», {무엇} (mueot) «o que», {어디} (eodi) «onde», {언제} (eonje) «quando», {왜} (wae) «por que». Na fala, {무엇} costuma virar {뭐} (mwo). Com a partícula de sujeito, «quem» é {누가} (nuga).

## Ficam no lugar da resposta

A palavra de pergunta não vai para o começo da frase. Ela ocupa o lugar da resposta: {지금 뭐를 읽어요?} (jigeum mworeul ilgeoyo?) «o que você está lendo agora?».`),
  vocab: [
    V('이것', '이것', 'isto'),
    V('그것', '그것', 'isso'),
    V('저것', '저것', 'aquilo'),
    V('여기', '여기', 'aqui'),
    V('거기', '거기', 'aí'),
    V('누구', '누구', 'quem'),
    V('무엇', '무엇', 'o que'),
    V('언제', '언제', 'quando'),
    V('왜', '왜', 'por que'),
    V('몸', '몸', 'corpo'),
  ],
  rules: [
    { n: '1', text: T('{이} perto de mim, {그} perto de você, {저} longe de nós.') },
    { n: '2', text: T('«Quem» como sujeito é {누가}.') },
    { n: '3', text: T('A palavra de pergunta fica no lugar da resposta.') },
  ],
  notes: [
    { label: T('Tema e sujeito na mesma frase'), text: T('Uma frase pode ter os dois: {저는 책이 있어요} (jeoneun chaegi isseoyo) «eu tenho um livro», ao pé da letra «quanto a mim, livro existe». O mesmo ocorre com {좋다} (jota) e com {필요하다} (piryohada) «ser necessário»: {저는 물이 필요해요} (jeoneun muri piryohaeyo) «preciso de água».') },
  ],
  examples: [
    { text: '이것은 너희를 위하여 주는 내 몸이라', translit: 'igeoseun neohuireul wihayeo juneun nae momira', gloss: T('Isto é o meu corpo, que dou por vós.') },
    { text: '누가 우리를 대적하리요', translit: 'nuga urireul daejeokariyo', gloss: T('Quem se oporá a nós?') },
    { text: '무엇을 구하느냐', translit: 'mueoseul guhaneunya', gloss: T('O que buscais?') },
    { text: '교회가 어디에 있어요?', translit: 'gyohoega eodie isseoyo?', gloss: T('Onde fica a igreja?') },
  ],
  tables: [
    { caption: T('As três distâncias'), head: [T('Distância'), T('Antes do nome'), T('Coisa'), T('Lugar')], rows: [[T('perto de mim'), '이 (i)', '이것 (igeot)', '여기 (yeogi)'], [T('perto de você'), '그 (geu)', '그것 (geugeot)', '거기 (geogi)'], [T('longe dos dois'), '저 (jeo)', '저것 (jeogeot)', '저기 (jeogi)']] },
  ],
  exercise: { kind: 'choose', prompt: T('O livro está na mão de quem ouve você. Você diz:'), options: [T('이 책'), T('그 책'), T('저 책')], answer: 1, explanation: T('{그} (geu) aponta para o que está perto de quem ouve.') },
  exercises: [
    { kind: 'fill', prompt: T('Escreva «quem» já com a partícula de sujeito: ___ 왔어요? («Quem veio?»)'), answer: '누가', hint: T('{누구} (nugu) perde uma sílaba antes de {가} (ga).'), explanation: T('A forma de sujeito de {누구} (nugu) é {누가} (nuga).') },
    { kind: 'choose', prompt: T('Qual pergunta tem a ordem natural?'), options: [T('뭐를 먹어요 친구가?'), T('친구가 뭐를 먹어요?'), T('먹어요 친구가 뭐를?')], answer: 1, explanation: T('A palavra {뭐} (mwo) fica no lugar do objeto, antes do verbo, e o verbo fecha a frase.') },
    { kind: 'match', prompt: T('Ligue a palavra ao sentido.'), pairs: [{ a: '어디', b: T('onde') }, { a: '언제', b: T('quando') }, { a: '왜', b: T('por que') }, { a: '무엇', b: T('o que') }], answer: [0, 1, 2, 3], explanation: T('São as perguntas mais usadas, e nenhuma muda de lugar na frase.') },
  ],
};
