import { C, T, V } from '../shared.mts';

export default {
  id: 25,
  title: T('Lectura: Salmo 23'),
  subtitle: T('여호와는 나의 목자시니'),
  section: T('Lecturas'),
  bibleRef: ['PSA.23.1-6'],
  body: C(`El salmo está en el tono solemne de la KRV. Las piezas, sin embargo, son las que ya conoces.

## Versículo 1

{여호와는 나의 목자시니} (yeohowaneun naui mokjasini): {여호와는} es el tema y {목자시니} es {목자} (mokja) «pastor» + «ser» con respeto + {니} (ni), que une con la frase siguiente. {내가 부족함이 없으리로다} (naega bujokami eopseuriroda): {부족함} «falta» es un nombre hecho de {부족하다} (bujokada) «faltar», y {없으리로다} es {없다} (eopda) en el futuro solemne. Sentido: «no tendré falta».

## Versículo 2

{그가 나를 푸른 초장에 누이시며} (geuga nareul pureun chojange nuisimyeo): {나를} es el objeto y {푸른} «verde» describe {초장} (chojang) «pasto». {누이시며} es «hace acostar», con respeto, y {-며} (-myeo) quiere decir «y».

## Versículo 3

{의의 길로 인도하시는도다} (uiui gillo indohasineundoda) «guía por el camino de la justicia». En {의의}, la primera sílaba es el nombre {의} (ui) «justicia» y la segunda es la partícula «de». {길로} muestra por dónde se va.

## Versículo 4

{주께서 나와 함께 하심이라} (jukkeseo nawa hamkke hasimira) «porque el Señor está conmigo». Hasta aquí se hablaba de Dios como «él»; ahora el salmista se dirige a él y lo llama {주} (ju) «Señor».`),
  vocab: [
    V('목자', '목자', 'pastor de ovejas'),
    V('부족하다', '부족하다', 'faltar, ser insuficiente'),
    V('푸르다', '푸르다', 'ser verde, azul'),
    V('초장', '초장', 'pasto'),
    V('영혼', '영혼', 'alma'),
    V('의', '의', 'justicia'),
    V('인도하다', '인도하다', 'guiar'),
    V('골짜기', '골짜기', 'valle'),
    V('잔', '잔', 'copa, vaso'),
    V('영원히', '영원히', 'para siempre'),
  ],
  rules: [
    { n: '1', text: T('{-시니}: «ser» con respeto + enlace.') },
    { n: '2', text: T('{-(으)ㅁ} hace un nombre del verbo: {부족함}.') },
    { n: '3', text: T('{-로다} y {-도다} son finales solemnes de afirmación.') },
  ],
  notes: [
    { label: T('El mismo versículo en lengua de hoy'), text: T('En una conversación, el versículo 1 podría ser: {여호와는 제 목자세요. 저는 부족함이 없어요.} (yeohowaneun je mokjaseyo. jeoneun bujokami eopseoyo.) Cambian los finales y el pronombre {나} (na), que pasa al humilde {저} (jeo).') },
  ],
  examples: [
    { text: '여호와는 나의 목자시니', translit: 'yeohowaneun naui mokjasini', gloss: T('Jehová es mi pastor.') },
    { text: '내 영혼을 소생시키시고', translit: 'nae yeonghoneul sosaengsikisigo', gloss: T('Él reanima mi alma.') },
    { text: '내 잔이 넘치나이다', translit: 'nae jani neomchinaida', gloss: T('Mi copa rebosa.') },
    { text: '내가 여호와의 집에 영원히 거하리로다', translit: 'naega yeohowaui jibe yeongwonhi geohariroda', gloss: T('Habitaré para siempre en la casa de Jehová.') },
  ],
  tables: [
    { caption: T('Palabras del Salmo 23 por partes'), head: [T('Texto'), T('Partes'), T('Sentido')], rows: [['여호와는 (yeohowaneun)', T('nombre + tema'), T('Jehová')], ['나를 (nareul)', T('pronombre + objeto'), T('me')], ['푸른 초장에 (pureun chojange)', T('adjetivo + nombre + {에}'), T('en pasto verde')], ['의의 길로 (uiui gillo)', T('nombre + {의} + nombre + {로}'), T('por el camino de la justicia')], ['주께서 (jukkeseo)', T('nombre + sujeto con respeto'), T('el Señor')], ['잔이 (jani)', T('nombre + sujeto'), T('la copa')]] },
  ],
  exercise: { kind: 'choose', prompt: T('En {목자시니} (mokjasini), ¿qué muestra {시}?'), options: [T('tiempo pasado'), T('respeto a Jehová'), T('negación')], answer: 1, explanation: T('Es la pieza de respeto {-시-} (-si-), unida al verbo «ser».') },
  exercises: [
    { kind: 'fill', prompt: T('Escribe «copa» con la partícula de sujeto, como en el versículo 5: 내 ___ 넘치나이다.'), answer: '잔이', hint: T('El nombre es {잔} (jan), con consonante final.'), explanation: T('Tras consonante, el sujeto lleva {이} (i): {잔이} (jani).') },
    { kind: 'choose', prompt: T('En {의의 길} (uiui gil), ¿qué es la segunda sílaba {의}?'), options: [T('el nombre «justicia»'), T('la partícula «de»'), T('un final de verbo')], answer: 1, explanation: T('La primera es el nombre «justicia»; la segunda lo une a {길} (gil) «camino».') },
    { kind: 'match', prompt: T('Une la palabra con su sentido.'), pairs: [{ a: '목자', b: T('pastor') }, { a: '초장', b: T('pasto') }, { a: '영혼', b: T('alma') }, { a: '골짜기', b: T('valle') }], answer: [0, 1, 2, 3], explanation: T('Las cuatro aparecen en los versículos 1 a 4.') },
  ],
};
