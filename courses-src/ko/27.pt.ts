import { C, T, V } from '../shared.mts';

export default {
  id: 27,
  title: T('Lugar, destino e pessoa: {에}, {에서}, {에게}'),
  subtitle: T('집에, 집에서, 친구에게'),
  section: T('As partículas'),
  bibleRef: ['MAT.6.10', 'JHN.2.1', 'PSA.136.1'],
  body: C(`O português usa «em», «a» e «de». O coreano escolhe a partícula olhando para o verbo e para o nome: lugar ou pessoa?

## Estar e ir: e

{에} (e) marca onde algo está, para onde se vai e quando: {집에 있어요} (jibe isseoyo) «está em casa», {교회에 가요} (gyohoee gayo) «vai à igreja», {아침에} (achime) «de manhã».

## Agir e partir: eseo

{에서} (eseo) marca onde a ação acontece e de onde se vem: {집에서 읽어요} (jibeseo ilgeoyo) «lê em casa», {한국에서 왔어요} (hangugeseo wasseoyo) «veio da Coreia». Compare: com {있다} (itda) «estar», {에}; com {읽다} (ikda) «ler», {에서}.

## Para alguém: ege, hante, kke

Para pessoas e animais, «a, para» é {에게} (ege) na escrita e {한테} (hante) na fala: {친구에게 줘요} (chinguege jwoyo) «dou ao amigo». Para quem se respeita, {께} (kke): {하나님께 기도해요} (hananimkke gidohaeyo) «oro a Deus».

## De alguém: egeseo

«Receber de alguém» usa {에게서} (egeseo) ou {한테서} (hanteseo): {친구에게서 들었어요} (chinguegeseo deureosseoyo) «ouvi do amigo». Com respeito, também {께} (kke).`),
  vocab: [
    V('에', '에', 'em, a (lugar, tempo)'),
    V('에서', '에서', 'em (ação); de (origem)'),
    V('에게', '에게', 'a, para (pessoa)'),
    V('한테', '한테', 'a, para (pessoa, na fala)'),
    V('께', '께', 'a, para (com respeito)'),
    V('한국', '한국', 'Coreia'),
    V('받다', '받다', 'receber'),
    V('감사하다', '감사하다', 'agradecer'),
    V('뜻', '뜻', 'vontade; sentido'),
    V('혼인', '혼인', 'casamento'),
  ],
  rules: [
    { n: '1', text: T('{에}: estar, ir, tempo. {에서}: ação, origem.') },
    { n: '2', text: T('Para pessoas: {에게} (escrita), {한테} (fala), {께} (respeito).') },
    { n: '3', text: T('De uma pessoa: {에게서}, {한테서}.') },
  ],
  notes: [
    { label: T('Tempo sem partícula'), text: T('{오늘} (oneul), {어제} (eoje), {내일} (naeil) e {지금} (jigeum) não levam {에} (e). Já dias, horas e partes do dia levam: {세 시에} (se sie) «às três».') },
  ],
  examples: [
    { text: '뜻이 하늘에서 이룬 것 같이 땅에서도 이루어지이다', translit: 'tteusi haneureseo irun geot gachi ttangeseodo irueojiida', gloss: T('Seja feita a tua vontade, como no céu, também na terra.') },
    { text: '갈릴리 가나에 혼인이 있어', translit: 'gallilli ganae honini isseo', gloss: T('Houve um casamento em Caná da Galileia.') },
    { text: '여호와께 감사하라', translit: 'yeohowakke gamsahara', gloss: T('Dai graças a Jeová.') },
  ],
  tables: [
    { caption: T('Qual partícula usar'), head: [T('Relação'), T('Lugar'), T('Pessoa')], rows: [[T('estar em, estar com'), '집에 있어요 (jibe isseoyo)', '친구에게 있어요 (chinguege isseoyo)'], [T('ir a, dar a'), '집에 가요 (jibe gayo)', '친구에게 줘요 (chinguege jwoyo)'], [T('agir em'), '집에서 읽어요 (jibeseo ilgeoyo)', T('não se usa')], [T('vir de, ouvir de'), '집에서 왔어요 (jibeseo wasseoyo)', '친구에게서 들었어요 (chinguegeseo deureosseoyo)']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Estudo na escola» é:'), options: [T('학교에서 공부해요'), T('학교에 공부해요'), T('학교에게 공부해요')], answer: 0, explanation: T('Estudar é uma ação, e o lugar da ação leva {에서} (eseo).') },
  exercises: [
    { kind: 'fill', prompt: T('Escreva «Deus» com a partícula de respeito que quer dizer «a»: ___ 기도해요. («Oro a Deus.»)'), answer: ['하나님께', '하느님께'], hint: T('Não é {에게} (ege), e sim a forma para quem se respeita.'), explanation: T('{께} (kke) faz o papel de {에게} (ege) quando a pessoa merece respeito: {하나님께} (hananimkke).') },
    { kind: 'choose', prompt: T('Por que se diz {집에 있어요} (jibe isseoyo), com {에}?'), options: [T('{있다} diz onde se está'), T('{집} termina em consoante'), T('{집} é uma pessoa')], answer: 0, explanation: T('Com {있다} (itda), o lugar leva {에}; {에서} fica para as ações. {에} não muda conforme o som final.') },
    { kind: 'match', prompt: T('Ligue a expressão ao sentido.'), pairs: [{ a: '교회에 가요', b: T('vai à igreja') }, { a: '교회에서 와요', b: T('vem da igreja') }, { a: '친구에게 줘요', b: T('dá ao amigo') }, { a: '친구에게서 들어요', b: T('ouve do amigo') }], answer: [0, 1, 2, 3], explanation: T('A partícula e o verbo juntos dão a direção.') },
  ],
};
