import { C, T, V } from '../shared.mts';

export default {
  id: 11,
  title: T('Dizer não'),
  subtitle: T('안 가요, 못 가요, 가지 마세요'),
  section: T('O verbo'),
  bibleRef: ['ISA.41.10', '1CO.13.4', 'JHN.14.6'],
  body: C(`O coreano separa «não quero, não faço» de «não consigo», e tem uma forma própria para proibir.

## O não simples

{안} (an) vem logo antes do verbo: {안 가요} (an gayo) «não vou». Nos verbos de nome + {하다} (hada), ele entra no meio: {공부 안 해요} (gongbu an haeyo) «não estudo».

## Não conseguir

{못} (mot) também vem antes do verbo e diz que não é possível: {못 가요} (mot gayo) «não posso ir».

## A forma longa

{-지 않다} (-ji anta) tem o mesmo sentido de {안}, num tom mais de escrita: {가지 않아요} (gaji anayo) «não vou». Com {못}, a forma longa é {-지 못하다} (-ji motada): {가지 못해요} (gaji motaeyo) «não posso ir».

## Não existir, não ser

O contrário de {있다} (itda) é {없다} (eopda): {물이 없어요} (muri eopseoyo) «não há água». O contrário de {이다} (ida) é {아니다} (anida): {책이 아니에요} (chaegi anieyo) «não é um livro».

## Proibir

{-지 마세요} (-ji maseyo) pede que não se faça: {가지 마세요} (gaji maseyo) «não vá, por favor».`),
  vocab: [
    V('안', '안', 'não'),
    V('못', '못', 'não poder'),
    V('않다', '않다', 'não (forma longa)'),
    V('못하다', '못하다', 'não conseguir'),
    V('없다', '없다', 'não haver, não ter'),
    V('아니다', '아니다', 'não ser'),
    V('두려워하다', '두려워하다', 'temer'),
    V('자랑하다', '자랑하다', 'gabar-se'),
    V('울다', '울다', 'chorar'),
    V('말다', '말다', 'não fazer (em proibição)'),
  ],
  rules: [
    { n: '1', text: T('{안} nega; {못} diz que não é possível.') },
    { n: '2', text: T('{있다} nega-se com {없다}, e {이다} com {아니다}.') },
    { n: '3', text: T('Para proibir, use {-지 마세요}, não {안}.') },
  ],
  notes: [
    { label: T('A proibição na KRV'), text: T('A Bíblia antiga usa {말라} (malla), do mesmo verbo {말다} (malda) que está em {마세요} (maseyo): {두려워 말라} (duryeowo malla) «não temas» (Isaías 41.10). Falando com alguém hoje, seria {두려워하지 마세요} (duryeowohaji maseyo).') },
  ],
  examples: [
    { text: '저는 오늘 학교에 안 가요.', translit: 'jeoneun oneul hakgyoe an gayo.', gloss: T('Hoje não vou à escola.') },
    { text: '두려워 말라 내가 너와 함께 함이니라', translit: 'duryeowo malla naega neowa hamkke haminira', gloss: T('Não temas, pois eu estou contigo.') },
    { text: '사랑은 자랑하지 아니하며', translit: 'sarangeun jaranghaji anihamyeo', gloss: T('O amor não se gaba.') },
    { text: '울지 마세요.', translit: 'ulji maseyo.', gloss: T('Não chore.') },
  ],
  tables: [
    { caption: T('Cinco maneiras de negar'), head: [T('Ideia'), T('Forma curta'), T('Forma longa')], rows: [[T('não vou'), '안 가요 (an gayo)', '가지 않아요 (gaji anayo)'], [T('não posso ir'), '못 가요 (mot gayo)', '가지 못해요 (gaji motaeyo)'], [T('não há'), '없어요 (eopseoyo)', T('não há')], [T('não é um livro'), '책이 아니에요 (chaegi anieyo)', T('não há')], [T('não vá!'), T('não há'), '가지 마세요 (gaji maseyo)']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Não posso ir» (é impossível para mim) é:'), options: [T('안 가요'), T('가지 마세요'), T('못 가요')], answer: 2, explanation: T('{못} (mot) diz que não é possível. {안 가요} (an gayo) só nega, e {가지 마세요} (gaji maseyo) proíbe.') },
  exercises: [
    { kind: 'fill', prompt: T('Escreva o contrário de {있어요} (isseoyo), numa palavra: 물이 ___. («Não há água.»)'), answer: '없어요', hint: T('O verbo do dicionário é {없다} (eopda).'), explanation: T('{있다} (itda) tem um contrário próprio, {없다} (eopda), com {-어요} (-eoyo) no presente.') },
    { kind: 'choose', prompt: T('Onde entra {안} (an) em {기도해요} (gidohaeyo) «oro»?'), options: [T('기도해요 안'), T('기도해 안 요'), T('기도 안 해요')], answer: 2, explanation: T('Nos verbos de nome + {하다} (hada), {안} (an) fica entre o nome e {하다} (hada).') },
    { kind: 'match', prompt: T('Ligue a frase ao sentido.'), pairs: [{ a: '안 먹어요', b: T('não como') }, { a: '못 먹어요', b: T('não consigo comer') }, { a: '먹지 마세요', b: T('não coma') }, { a: '빵이 아니에요', b: T('não é pão') }], answer: [0, 1, 2, 3], explanation: T('Cada negação tem seu uso: negar, dizer que é impossível, proibir e dizer que não é.') },
  ],
};
