import { C, T, V } from '../shared.mts';

export default {
  id: 21,
  title: T('Palavras que vieram do chinês'),
  subtitle: T('천국, 성경, 생명'),
  section: T('A escrita'),
  bibleRef: ['LUK.1.35', 'MAT.5.3', 'GEN.1.1'],
  body: C(`Grande parte do vocabulário coreano veio do chinês. Os ideogramas chineses usados em coreano se chamam {한자} (hanja). Hoje quase tudo se escreve em hangul, mas os pedaços dessas palavras continuam lá.

## Cada sílaba tem um sentido

{천국} (cheonguk) «reino dos céus» junta {天} (cheon) «céu» e {國} (guk) «país». Quem aprende uma sílaba reconhece outras palavras: {천사} (cheonsa) «anjo» é «enviado do céu».

## Uma leitura para cada ideograma

Em geral, cada ideograma tem uma só leitura em coreano. A mesma sílaba, porém, pode vir de ideogramas diferentes: {천} (cheon) é «céu» em {천국} (cheonguk) e «mil» em {오천} (ocheon) «cinco mil».

## A palavra nativa ao lado

Muitas ideias têm as duas formas. Sozinho, «céu» é a palavra nativa {하늘} (haneul); dentro de compostos, é {천}. «Pessoa» é {사람} (saram), mas em {한국인} (hangugin) «coreano» aparece {인} (in).

## Uma família útil

{聖} (seong) «santo» forma {성경} (seonggyeong) «Bíblia», {성령} (seongnyeong) «Espírito Santo» e {성도} (seongdo) «santo, membro da igreja».`),
  vocab: [
    V('한자', '한자', 'ideogramas chineses'),
    V('천국', '천국', 'reino dos céus'),
    V('천사', '천사', 'anjo'),
    V('성령', '성령', 'Espírito Santo'),
    V('성도', '성도', 'santo, fiel'),
    V('영생', '영생', 'vida eterna'),
    V('태초', '태초', 'princípio de tudo'),
    V('한국인', '한국인', 'coreano (pessoa)'),
    V('자녀', '자녀', 'filhos'),
    V('여자', '여자', 'mulher'),
  ],
  rules: [
    { n: '1', text: T('Nas palavras vindas do chinês, cada sílaba costuma ter um sentido próprio.') },
    { n: '2', text: T('Sozinha, a ideia costuma usar a palavra nativa; em compostos, a sílaba chinesa.') },
    { n: '3', text: T('A mesma sílaba pode vir de ideogramas diferentes.') },
  ],
  notes: [
    { label: T('Quando a leitura muda no começo'), text: T('Na Coreia do Sul, alguns ideogramas perdem o som inicial no começo da palavra. {女} «mulher» é {녀} (nyeo) em {자녀} (janyeo) «filhos», mas {여} (yeo) em {여자} (yeoja) «mulher».') },
  ],
  examples: [
    { text: '성령이 네게 임하시고', translit: 'seongnyeongi nege imhasigo', gloss: T('O Espírito Santo virá sobre ti.') },
    { text: '천국이 저희 것임이요', translit: 'cheongugi jeohui geosimiyo', gloss: T('O reino dos céus é deles.') },
    { text: '태초에 하나님이 천지를 창조하시니라', translit: 'taechoe hananimi cheonjireul changjohasinira', gloss: T('No princípio Deus criou o céu e a terra.') },
  ],
  tables: [
    { caption: T('Ideogramas e suas palavras'), head: [T('Ideograma'), T('Leitura'), T('Sentido'), T('Palavra nativa'), T('Em composto')], rows: [['天', '천 (cheon)', T('céu'), '하늘 (haneul)', '천사 (cheonsa)'], ['國', '국 (guk)', T('país'), '나라 (nara)', '한국 (hanguk)'], ['人', '인 (in)', T('pessoa'), '사람 (saram)', '한국인 (hangugin)'], ['水', '수 (su)', T('água'), '물 (mul)', '생수 (saengsu)'], ['火', '화 (hwa)', T('fogo'), '불 (bul)', '화산 (hwasan)']] },
  ],
  exercise: { kind: 'choose', prompt: T('Que sentido têm {천국} (cheonguk) «reino dos céus» e {천사} (cheonsa) «anjo» em comum?'), options: [T('céu'), T('mil'), T('santo')], answer: 0, explanation: T('As duas começam com {天}, lido {천} (cheon). «Mil» também se lê assim, mas é outro ideograma.') },
  exercises: [
    { kind: 'fill', prompt: T('Escreva em hangul a palavra nativa que corresponde a {天} «céu»: ___'), answer: '하늘', hint: T('Tem duas sílabas e começa com {ㅎ} (h).'), explanation: T('Sozinho, «céu» é {하늘} (haneul); {천} (cheon) aparece dentro de compostos.') },
    { kind: 'choose', prompt: T('Hoje, como um texto coreano comum escreve {천국} (cheonguk)?'), options: [T('em hangul'), T('só em ideogramas'), T('em letras latinas')], answer: 0, explanation: T('A palavra veio do chinês, mas a escrita comum de hoje é o hangul.') },
    { kind: 'match', prompt: T('Ligue a palavra ao sentido.'), pairs: [{ a: '성경', b: T('Bíblia') }, { a: '성령', b: T('Espírito Santo') }, { a: '천사', b: T('anjo') }, { a: '천국', b: T('reino dos céus') }], answer: [0, 1, 2, 3], explanation: T('{성} (seong) «santo» une as duas primeiras; {천} (cheon) «céu» une as outras duas.') },
  ],
};
