import { C, T, V } from '../shared.mts';

export default {
  id: 25,
  title: T('Leitura: Salmo 23'),
  subtitle: T('여호와는 나의 목자시니'),
  section: T('Leituras'),
  bibleRef: ['PSA.23.1-6'],
  body: C(`O salmo está no tom solene da KRV. As peças, porém, são as que você já conhece.

## Versículo 1

{여호와는 나의 목자시니} (yeohowaneun naui mokjasini): {여호와는} é o tema e {목자시니} é {목자} (mokja) «pastor» + «ser» com respeito + {니} (ni), que liga à frase seguinte. {내가 부족함이 없으리로다} (naega bujokami eopseuriroda): {부족함} «falta» é um nome feito de {부족하다} (bujokada) «faltar», e {없으리로다} é {없다} (eopda) no futuro solene. Sentido: «não terei falta».

## Versículo 2

{그가 나를 푸른 초장에 누이시며} (geuga nareul pureun chojange nuisimyeo): {나를} é o objeto e {푸른} «verde» descreve {초장} (chojang) «pasto». {누이시며} é «faz deitar», com respeito, e {-며} (-myeo) quer dizer «e».

## Versículo 3

{의의 길로 인도하시는도다} (uiui gillo indohasineundoda) «guia pelo caminho da justiça». Em {의의}, a primeira sílaba é o nome {의} (ui) «justiça» e a segunda é a partícula «de». {길로} mostra por onde se vai.

## Versículo 4

{주께서 나와 함께 하심이라} (jukkeseo nawa hamkke hasimira) «porque o Senhor está comigo». Até aqui se falava de Deus como «ele»; agora o salmista se dirige a ele e o chama de {주} (ju) «Senhor».`),
  vocab: [
    V('목자', '목자', 'pastor de ovelhas'),
    V('부족하다', '부족하다', 'faltar, ser insuficiente'),
    V('푸르다', '푸르다', 'ser verde, azul'),
    V('초장', '초장', 'pasto'),
    V('영혼', '영혼', 'alma'),
    V('의', '의', 'justiça'),
    V('인도하다', '인도하다', 'guiar'),
    V('골짜기', '골짜기', 'vale'),
    V('잔', '잔', 'cálice, copo'),
    V('영원히', '영원히', 'para sempre'),
  ],
  rules: [
    { n: '1', text: T('{-시니}: «ser» com respeito + ligação.') },
    { n: '2', text: T('{-(으)ㅁ} faz um nome do verbo: {부족함}.') },
    { n: '3', text: T('{-로다} e {-도다} são finais solenes de afirmação.') },
  ],
  notes: [
    { label: T('O mesmo versículo em língua de hoje'), text: T('Numa conversa, o versículo 1 poderia ser: {여호와는 제 목자세요. 저는 부족함이 없어요.} (yeohowaneun je mokjaseyo. jeoneun bujokami eopseoyo.) Mudam os finais e o pronome {나} (na), que passa ao humilde {저} (jeo).') },
  ],
  examples: [
    { text: '여호와는 나의 목자시니', translit: 'yeohowaneun naui mokjasini', gloss: T('Jeová é o meu pastor.') },
    { text: '내 영혼을 소생시키시고', translit: 'nae yeonghoneul sosaengsikisigo', gloss: T('Ele reanima a minha alma.') },
    { text: '내 잔이 넘치나이다', translit: 'nae jani neomchinaida', gloss: T('O meu cálice transborda.') },
    { text: '내가 여호와의 집에 영원히 거하리로다', translit: 'naega yeohowaui jibe yeongwonhi geohariroda', gloss: T('Habitarei para sempre na casa de Jeová.') },
  ],
  tables: [
    { caption: T('Palavras do Salmo 23 em partes'), head: [T('Texto'), T('Partes'), T('Sentido')], rows: [['여호와는 (yeohowaneun)', T('nome + tema'), T('Jeová')], ['나를 (nareul)', T('pronome + objeto'), T('me')], ['푸른 초장에 (pureun chojange)', T('adjetivo + nome + {에}'), T('em pasto verde')], ['의의 길로 (uiui gillo)', T('nome + {의} + nome + {로}'), T('pelo caminho da justiça')], ['주께서 (jukkeseo)', T('nome + sujeito com respeito'), T('o Senhor')], ['잔이 (jani)', T('nome + sujeito'), T('o cálice')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Em {목자시니} (mokjasini), o que {시} mostra?'), options: [T('tempo passado'), T('respeito a Jeová'), T('negação')], answer: 1, explanation: T('É a peça de respeito {-시-} (-si-), unida ao verbo «ser».') },
  exercises: [
    { kind: 'fill', prompt: T('Escreva «cálice» com a partícula de sujeito, como no versículo 5: 내 ___ 넘치나이다.'), answer: '잔이', hint: T('O nome é {잔} (jan), com consoante final.'), explanation: T('Depois de consoante, o sujeito leva {이} (i): {잔이} (jani).') },
    { kind: 'choose', prompt: T('Em {의의 길} (uiui gil), o que é a segunda sílaba {의}?'), options: [T('o nome «justiça»'), T('a partícula «de»'), T('um final de verbo')], answer: 1, explanation: T('A primeira é o nome «justiça»; a segunda o liga a {길} (gil) «caminho».') },
    { kind: 'match', prompt: T('Ligue a palavra ao sentido.'), pairs: [{ a: '목자', b: T('pastor') }, { a: '초장', b: T('pasto') }, { a: '영혼', b: T('alma') }, { a: '골짜기', b: T('vale') }], answer: [0, 1, 2, 3], explanation: T('As quatro aparecem nos versículos 1 a 4.') },
  ],
};
