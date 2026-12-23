import { C, T, V } from '../shared.mts';

export default {
  id: 12,
  title: T('Hablar de quien se respeta'),
  subtitle: T('-시-, 께서, 계시다, 말씀'),
  section: T('La frase'),
  bibleRef: ['JHN.1.1', 'JHN.11.25', 'PSA.23.1'],
  body: C(`El tono del final muestra respeto a quien escucha. Otra marca, {-시-} (-si-), muestra respeto a la persona de quien se habla.

## La sílaba -si-

{-시-} va tras vocal y {-으시-} (-eusi-) tras consonante, justo después de la raíz. Con {-어요} (-eoyo) da {-세요} (-seyo): {아버지가 가세요} (abeojiga gaseyo) «mi padre va». En el tono formal: {가십니다} (gasimnida). No se usa para hablar de uno mismo.

## La partícula de respeto

{께서} (kkeseo) sustituye a {이/가} para personas muy respetadas: {하나님께서 사랑하십니다} (hananimkkeseo saranghasimnida) «Dios ama».

## Verbos que cambian de palabra

{있다} (itda) «estar» pasa a {계시다} (gyesida). {먹다} (meokda) pasa a {드시다} (deusida). {자다} (jada) pasa a {주무시다} (jumusida). Aquí no basta añadir una sílaba.

## Nombres de respeto

{님} (nim) se une a los títulos: {목사님} (moksanim) «pastor», {선생님} (seonsaengnim) «profesor». Algunos nombres tienen forma propia: {말} (mal) «palabra» pasa a {말씀} (malsseum), y {이름} (ireum) «nombre» pasa a {성함} (seongham).`),
  vocab: [
    V('계시다', '계시다', 'estar (con respeto)'),
    V('드시다', '드시다', 'comer (con respeto)'),
    V('주무시다', '주무시다', 'dormir (con respeto)'),
    V('말씀', '말씀', 'palabra (con respeto)'),
    V('목사님', '목사님', 'pastor'),
    V('예수님', '예수님', 'Jesús (con respeto)'),
    V('주님', '주님', 'el Señor'),
    V('할머니', '할머니', 'abuela'),
    V('할아버지', '할아버지', 'abuelo'),
    V('성함', '성함', 'nombre (con respeto)'),
  ],
  rules: [
    { n: '1', text: T('{-시-} tras vocal, {-으시-} tras consonante; con {-어요} pasa a {-세요}.') },
    { n: '2', text: T('{께서} es la partícula de sujeto con respeto.') },
    { n: '3', text: T('No uses {-시-} ni {님} para ti mismo.') },
  ],
  notes: [
    { label: T('Cristo y Dios en la KRV'), text: T('La Biblia antigua usa {예수께서} (yesukkeseo), con {께서} (kkeseo), pero sin {님} (nim). Hoy, en la iglesia, se dice {예수님} (yesunim). En {계시니라} (gyesinira) «estaba» y {하나님이시니라} (hananimisinira) «era Dios», de Juan 1.1, ya reconoces {계시다} (gyesida) y {-시-} (-si-).') },
  ],
  examples: [
    { text: '할머니께서 집에 계세요.', translit: 'halmeonikkeseo jibe gyeseyo.', gloss: T('La abuela está en casa.') },
    { text: '목사님께서 말씀하십니다.', translit: 'moksanimkkeseo malsseumhasimnida.', gloss: T('El pastor habla.') },
    { text: '태초에 말씀이 계시니라', translit: 'taechoe malsseumi gyesinira', gloss: T('En el principio estaba la Palabra.') },
    { text: '예수께서 가라사대 나는 부활이요 생명이니', translit: 'yesukkeseo garasadae naneun buhwariyo saengmyeongini', gloss: T('Jesús dijo: Yo soy la resurrección y la vida.') },
  ],
  tables: [
    { caption: T('Formas comunes y de respeto'), head: [T('Sentido'), T('Común'), T('Con respeto')], rows: [[T('va'), '가요 (gayo)', '가세요 (gaseyo)'], [T('lee'), '읽어요 (ilgeoyo)', '읽으세요 (ilgeuseyo)'], [T('está'), '있어요 (isseoyo)', '계세요 (gyeseyo)'], [T('come'), '먹어요 (meogeoyo)', '드세요 (deuseyo)'], [T('duerme'), '자요 (jayo)', '주무세요 (jumuseyo)']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Mi padre lee», con respeto, es:'), options: [T('아버지께서 읽으세요'), T('아버지께서 읽어요'), T('아버지께서 읽세요')], answer: 0, explanation: T('El respeto aparece en el verbo con {-으세요} (-euseyo) tras consonante.') },
  exercises: [
    { kind: 'fill', prompt: T('Escribe la forma de respeto de {자요} (jayo): 할아버지께서 ___. («El abuelo duerme.»)'), answer: '주무세요', hint: T('El verbo del diccionario es {주무시다} (jumusida).'), explanation: T('{자다} (jada) cambia de palabra: {주무시다} (jumusida) con {-어요} (-eoyo) da {주무세요} (jumuseyo).') },
    { kind: 'choose', prompt: T('¿De quién no debes hablar con {-시-} (-si-)?'), options: [T('de ti mismo'), T('de tu abuelo'), T('del pastor')], answer: 0, explanation: T('{-시-} (-si-) honra a la otra persona; usarlo para uno mismo suena mal.') },
    { kind: 'match', prompt: T('Une la palabra común con la de respeto.'), pairs: [{ a: '있다', b: '계시다' }, { a: '먹다', b: '드시다' }, { a: '말', b: '말씀' }, { a: '이름', b: '성함' }], answer: [0, 1, 2, 3], explanation: T('Algunas palabras cambian por completo cuando se habla con respeto.') },
  ],
};
