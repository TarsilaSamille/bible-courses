import { C, T, V } from '../shared.mts';

export default {
  id: 22,
  title: T('Dónde va el espacio'),
  subtitle: T('아버지가 방에 들어가세요'),
  section: T('La escritura'),
  bibleRef: ['MAT.5.14', 'JHN.13.34'],
  body: C(`El coreano separa las palabras con espacio, pero la partícula queda pegada al nombre. Saberlo ayuda a encontrar dónde empieza cada palabra.

## Lo que va junto

Partícula y nombre: {집에서} (jibeseo). Terminación y raíz: {읽었어요} (ilgeosseoyo). El verbo «ser» y el nombre: {책입니다} (chaegimnida). Pueden unirse dos partículas: {집에서도} (jibeseodo) «también en casa».

## Lo que va separado

Una palabra de otra: {좋은 책} (joeun chaek). El número del contador: {세 권} (se gwon). La negación del verbo: {안 가요} (an gayo). Palabras cortas que dependen de la anterior, como {것} (geot) «cosa»: {읽는 것} (ingneun geot) «leer, el acto de leer».

## Un espacio cambia el sentido

{아버지가 방에 들어가세요} (abeojiga bange deureogaseyo) es «mi padre entra en la habitación». Si mueves el espacio, {아버지 가방에 들어가세요} (abeoji gabange deureogaseyo) pasa a ser «entra en el bolso de mi padre». {방} (bang) es «habitación» y {가방} (gabang) es «bolso».

## Números

Los números escritos con letras se separan cada diez mil. Por debajo de eso van juntos: {이십오} (isibo) «veinticinco».`),
  vocab: [
    V('방', '방', 'habitación'),
    V('가방', '가방', 'bolso'),
    V('들어가다', '들어가다', 'entrar'),
    V('것', '것', 'cosa'),
    V('위', '위', 'parte de arriba'),
    V('동네', '동네', 'aldea, barrio'),
    V('계명', '계명', 'mandamiento'),
    V('띄어쓰기', '띄어쓰기', 'separación de palabras'),
    V('단어', '단어', 'palabra (vocablo)'),
    V('문장', '문장', 'frase'),
  ],
  rules: [
    { n: '1', text: T('Las partículas, las terminaciones e {이다} van pegadas.') },
    { n: '2', text: T('Los contadores, {안}, {못} y {것} van separados.') },
    { n: '3', text: T('Busca la partícula: marca el final de la palabra.') },
  ],
  notes: [
    { label: T('El espacio en la KRV'), text: T('El texto de 1961 no siempre sigue la norma actual. En Mateo 5.14 está {산위에} (sanwie), que hoy se escribe {산 위에} (san wie) «sobre un monte». En Juan 13.34 está {사랑한것 같이} (saranghangeot gachi), que hoy es {사랑한 것 같이} (saranghan geot gachi) o {사랑한 것같이} (saranghan geotgachi).') },
  ],
  examples: [
    { text: '산위에 있는 동네가', translit: 'sanwie inneun dongnega', gloss: T('La ciudad que está sobre un monte.') },
    { text: '새 계명을 너희에게 주노니', translit: 'sae gyemyeongeul neohuiege junoni', gloss: T('Os doy un mandamiento nuevo.') },
    { text: '가방이 방에 있어요.', translit: 'gabangi bange isseoyo.', gloss: T('El bolso está en la habitación.') },
  ],
  tables: [
    { caption: T('Junto o separado'), head: [T('Piezas'), T('Escritura'), T('Regla')], rows: [['책 + 을', '책을 (chaegeul)', T('partícula: junto')], ['책 + 입니다', '책입니다 (chaegimnida)', T('«ser»: junto')], ['책 + 두 + 권', '책 두 권 (chaek du gwon)', T('contador: separado')], ['안 + 가요', '안 가요 (an gayo)', T('negación: separado')], ['읽는 + 것', '읽는 것 (ingneun geot)', T('{것}: separado')]] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Qué escritura es correcta para «dos libros»?'), options: [T('책두 권'), T('책 두 권'), T('책두권')], answer: 1, explanation: T('Nombre, número y contador son tres palabras separadas.') },
  exercises: [
    { kind: 'fill', prompt: T('Une en una sola palabra «Dios» y la partícula de tema: ___ 사랑이에요. («Dios es amor.»)'), answer: ['하나님은', '하느님은'], hint: T('El nombre termina en {ㅁ} (m), y no hay espacio.'), explanation: T('Tras consonante, la partícula de tema es {은} (eun), pegada al nombre: {하나님은} (hananimeun).') },
    { kind: 'choose', prompt: T('En {아버지가 방에 들어가세요} (abeojiga bange deureogaseyo), ¿quién entra?'), options: [T('el bolso'), T('el padre'), T('la habitación')], answer: 1, explanation: T('{가} está pegado a {아버지} (abeoji) y lo marca como sujeto.') },
    { kind: 'match', prompt: T('Une la expresión con su sentido.'), pairs: [{ a: '방에', b: T('en la habitación') }, { a: '가방에', b: T('en el bolso') }, { a: '산 위에', b: T('sobre el monte') }, { a: '집에', b: T('en casa') }], answer: [0, 1, 2, 3], explanation: T('{에} (e) va pegado al nombre y muestra el lugar.') },
  ],
};
