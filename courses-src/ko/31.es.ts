import { C, T, V } from '../shared.mts';

export default {
  id: 31,
  title: T('Todas las partículas y Mateo 5.14-16'),
  subtitle: T('너희는 세상의 빛이라'),
  section: T('Lecturas'),
  bibleRef: ['MAT.5.14', 'MAT.5.16'],
  body: C(`Dos versículos de Mateo reúnen casi todo lo que has aprendido sobre las partículas.

## Versículo 14, primera parte

{너희는 세상의 빛이라} (neohuineun sesangui bichira) «vosotros sois la luz del mundo». {너희는} es el tema, {세상의} es «del mundo» y {빛이라} es «es luz», con {-라} (-ra) solemne.

## Versículo 14, segunda parte

{산위에 있는 동네가 숨기우지 못할 것이요} (sanwie inneun dongnega sumgiuji motal geosiyo) «la ciudad que está sobre un monte no puede quedar escondida». {산위에 있는} describe {동네} (dongne) «ciudad, aldea», que es el sujeto, con {가} (ga). {-지 못할} (-ji motal) es la negación de posibilidad.

## Versículo 16

{너희 빛을 사람 앞에 비취게 하여} (neohui bicheul saram ape bichwige hayeo) «haciendo brillar vuestra luz delante de la gente». {빛을} es el objeto; {앞에} es «delante de». {-게 하다} (-ge hada) quiere decir «hacer que». Después, {너희 착한 행실을 보고} (neohui chakan haengsireul bogo) «viendo vuestras buenas obras». {하늘에 계신 너희 아버지께} (haneure gyesin neohui abeojikke) es «a vuestro Padre que está en el cielo»: {에} para el lugar, {께} para quien recibe la honra. {영광을 돌리게 하라} (yeonggwangeul dollige hara) es «haced que den gloria».

## Un método de lectura

Busca el verbo al final, después las partículas y, por último, lo que describe cada nombre.`),
  vocab: [
    V('앞', '앞', 'frente, parte delantera'),
    V('비취다', '비취다', 'brillar, alumbrar (grafía antigua)'),
    V('착하다', '착하다', 'ser bueno, bondadoso'),
    V('행실', '행실', 'conducta, obras'),
    V('영광', '영광', 'gloria'),
    V('돌리다', '돌리다', 'dar, devolver'),
    V('숨기다', '숨기다', 'esconder'),
    V('위', '위', 'encima, parte de arriba'),
    V('동네', '동네', 'aldea'),
    V('등불', '등불', 'lámpara, luz de candil'),
  ],
  rules: [
    { n: '1', text: T('El verbo primero: está al final de la frase.') },
    { n: '2', text: T('Después las partículas: dan el papel de cada nombre.') },
    { n: '3', text: T('{-게 하다}: hacer que algo pase.') },
  ],
  notes: [
    { label: T('El «estar» de Dios'), text: T('En {하늘에 계신 아버지} (haneure gyesin abeoji) «Padre que está en el cielo» se usa {계시다} (gyesida), la forma de respeto de {있다} (itda). Así empieza el Padrenuestro en Mateo 6.9: {하늘에 계신 우리 아버지여} (haneure gyesin uri abeojiyeo).') },
  ],
  examples: [
    { text: '너희는 세상의 빛이라', translit: 'neohuineun sesangui bichira', gloss: T('Vosotros sois la luz del mundo.') },
    { text: '너희 빛을 사람 앞에 비취게 하여', translit: 'neohui bicheul saram ape bichwige hayeo', gloss: T('Haciendo brillar vuestra luz delante de la gente.') },
    { text: '하늘에 계신 너희 아버지께 영광을 돌리게 하라', translit: 'haneure gyesin neohui abeojikke yeonggwangeul dollige hara', gloss: T('Haced que den gloria a vuestro Padre que está en el cielo.') },
  ],
  tables: [
    { caption: T('Las partículas reunidas'), head: [T('Partícula'), T('Función'), T('Ejemplo')], rows: [['은/는', T('tema, contraste'), '너희는 (neohuineun)'], ['이/가', T('sujeto'), '동네가 (dongnega)'], ['을/를', T('objeto'), '빛을 (bicheul)'], ['의 (ui)', T('dueño'), '세상의 (sesangui)'], ['에 (e)', T('lugar, destino, tiempo'), '하늘에 (haneure)'], ['에서 (eseo)', T('lugar de la acción, origen'), '집에서 (jibeseo)'], ['에게, 한테 (ege, hante)', T('a alguien'), '친구에게 (chinguege)'], ['께 (kke)', T('a alguien, con respeto'), '아버지께 (abeojikke)'], ['께서 (kkeseo)', T('sujeto, con respeto'), '예수께서 (yesukkeseo)'], ['(으)로', T('rumbo, medio'), '길로 (gillo)'], ['부터, 까지 (buteo, kkaji)', T('desde, hasta'), '지금부터 (jigeumbuteo)'], ['과/와, 하고 (gwa/wa, hago)', T('y, con'), '하늘과 땅 (haneulgwa ttang)'], ['도, 만, 마다 (do, man, mada)', T('también, solo, cada'), '너희도 (neohuido)']] },
  ],
  exercise: { kind: 'choose', prompt: T('En {아버지께 영광을 돌리다} (abeojikke yeonggwangeul dollida), ¿quién recibe la gloria?'), options: [T('las personas'), T('el Padre'), T('no se dice')], answer: 1, explanation: T('{께} (kke) marca, con respeto, a la persona a quien se da algo.') },
  exercises: [
    { kind: 'fill', prompt: T('Escribe «luz» con la partícula de objeto, como en el versículo 16: 너희 ___ 사람 앞에 비취게 하여.'), answer: '빛을', hint: T('El nombre es {빛} (bit), con consonante final.'), explanation: T('Tras consonante, el objeto lleva {을} (eul): {빛을} (bicheul).') },
    { kind: 'choose', prompt: T('En {산위에 있는 동네가} (sanwie inneun dongnega), ¿cuál es el sujeto?'), options: [T('산'), T('동네'), T('위')], answer: 1, explanation: T('{가} está en {동네} (dongne); {산위에 있는} solo describe dónde está la ciudad.') },
    { kind: 'match', prompt: T('Une la palabra con la función de su partícula.'), pairs: [{ a: '너희는', b: T('tema') }, { a: '빛을', b: T('objeto') }, { a: '세상의', b: T('dueño') }, { a: '하늘에', b: T('lugar') }], answer: [0, 1, 2, 3], explanation: T('Con las partículas en la mano, la frase se abre pieza por pieza.') },
  ],
};
