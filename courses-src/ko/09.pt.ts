import { C, T, V } from '../shared.mts';

export default {
  id: 9,
  title: T('A ordem da frase: o verbo no fim'),
  subtitle: T('저는 집에서 책을 읽어요'),
  section: T('A frase'),
  bibleRef: ['JHN.1.2', 'JHN.11.35'],
  body: C(`A ordem comum do coreano é sujeito, objeto, verbo. O verbo fecha a frase: {친구가 빵을 먹어요} (chinguga ppangeul meogeoyo), ao pé da letra «amigo pão come».

## Onde vão as outras peças

O tempo costuma vir cedo; o lugar vem antes do objeto: {저는 오늘 집에서 책을 읽어요} (jeoneun oneul jibeseo chaegeul ilgeoyo) «hoje eu leio um livro em casa». A partícula {에서} (eseo) marca o lugar onde a ação acontece.

## O advérbio

Palavras como {많이} (mani) «muito» e {잘} (jal) «bem» ficam em geral logo antes do verbo: {물을 많이 마셔요} (mureul mani masyeoyo) «bebo muita água».

## Por que a ordem é flexível

A partícula já diz o papel de cada nome. Por isso é possível trocar os nomes de lugar para dar destaque: {빵을 친구가 먹어요} (ppangeul chinguga meogeoyo) continua sendo «o amigo come o pão». O que quase não sai do lugar é o verbo.

## Perguntas

A pergunta mantém a mesma ordem. Só a voz sobe no fim: {친구가 빵을 먹어요?} (chinguga ppangeul meogeoyo?).`),
  vocab: [
    V('많이', '많이', 'muito'),
    V('잘', '잘', 'bem'),
    V('마시다', '마시다', 'beber'),
    V('교회', '교회', 'igreja'),
    V('학교', '학교', 'escola'),
    V('아침', '아침', 'manhã'),
    V('눈물', '눈물', 'lágrimas'),
    V('함께', '함께', 'junto'),
    V('매일', '매일', 'todos os dias'),
    V('공부하다', '공부하다', 'estudar'),
  ],
  rules: [
    { n: '1', text: T('Ordem comum: sujeito, objeto, verbo.') },
    { n: '2', text: T('Tempo cedo, lugar antes do objeto, advérbio junto do verbo.') },
    { n: '3', text: T('A pergunta não muda a ordem das palavras.') },
  ],
  notes: [
    { label: T('O que já se sabe pode faltar'), text: T('Se o contexto deixa claro, o coreano omite o sujeito e até o objeto: {읽었어요} (ilgeosseoyo) sozinho pode ser «eu li». Uma frase completa pode ter só o verbo.') },
  ],
  examples: [
    { text: '저는 매일 성경을 읽어요.', translit: 'jeoneun maeil seonggyeongeul ilgeoyo.', gloss: T('Eu leio a Bíblia todos os dias.') },
    { text: '친구가 학교에서 한국어를 공부해요.', translit: 'chinguga hakgyoeseo hangugeoreul gongbuhaeyo.', gloss: T('O amigo estuda coreano na escola.') },
    { text: '예수께서 눈물을 흘리시더라', translit: 'yesukkeseo nunmureul heullisideora', gloss: T('Jesus derramou lágrimas.') },
    { text: '그가 태초에 하나님과 함께 계셨고', translit: 'geuga taechoe hananimgwa hamkke gyesyeotgo', gloss: T('Ele estava com Deus no princípio.') },
  ],
  tables: [
    { caption: T('Uma frase peça por peça'), head: [T('Peça'), T('Coreano'), T('Sentido')], rows: [[T('tema'), '저는 (jeoneun)', T('eu')], [T('tempo'), '아침에 (achime)', T('de manhã')], [T('lugar'), '집에서 (jibeseo)', T('em casa')], [T('objeto'), '물을 (mureul)', T('água')], [T('advérbio'), '많이 (mani)', T('muito')], [T('verbo'), '마셔요 (masyeoyo)', T('bebo')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Qual frase segue a ordem comum do coreano?'), options: [T('저는 물을 마셔요'), T('저는 마셔요 물을'), T('마셔요 물을 저는')], answer: 0, explanation: T('O verbo fecha a frase, depois do sujeito e do objeto.') },
  exercises: [
    { kind: 'fill', prompt: T('Escreva «casa» com a partícula do lugar da ação: 저는 ___ 공부해요. («Eu estudo em casa.»)'), answer: '집에서', hint: T('«Casa» é {집} (jip).'), explanation: T('O lugar onde se faz algo leva {에서} (eseo), colado ao nome.') },
    { kind: 'choose', prompt: T('Em {빵을 친구가 먹어요} (ppangeul chinguga meogeoyo), quem come?'), options: [T('o amigo'), T('o pão'), T('não se sabe')], answer: 0, explanation: T('{가} marca o sujeito, mesmo que ele não venha primeiro.') },
    { kind: 'match', prompt: T('Ligue a palavra ao seu lugar na frase {저는 집에서 책을 읽어요} (jeoneun jibeseo chaegeul ilgeoyo).'), pairs: [{ a: '저는', b: T('tema') }, { a: '집에서', b: T('lugar') }, { a: '책을', b: T('objeto') }, { a: '읽어요', b: T('verbo') }], answer: [0, 1, 2, 3], explanation: T('As partículas {는}, {에서} e {을} dão o papel de cada nome.') },
  ],
};
