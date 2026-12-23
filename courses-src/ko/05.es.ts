import { C, T, V } from '../shared.mts';

export default {
  id: 5,
  title: T('Yo, tú, nosotros'),
  subtitle: T('나, 저, 너, 우리'),
  section: T('Los pronombres'),
  bibleRef: ['MAT.5.8', 'MAT.5.14', 'PSA.100.3'],
  body: C(`El pronombre coreano muestra la relación entre quien habla y quien escucha. Por eso hay más de un «yo».

## Dos «yo»

{나} (na) es el «yo» común, con amigos, con niños y en la escritura. {저} (jeo) es el «yo» humilde, usado con desconocidos, con personas mayores y en el trabajo. Quien empieza debe preferir {저}.

## Formas con partícula

Con la partícula de sujeto, las dos cambian: {나} da {내가} (naega) y {저} da {제가} (jega). «Mi» es {내} (nae) o, con humildad, {제} (je): {제 이름} (je ireum) «mi nombre».

## Hablar con el otro

{너} (neo) es «tú» solo para amigos y para gente más joven. Con los demás, el coreano suele usar el nombre o el título: {선생님} (seonsaengnim) «profesor», incluso hablando con él. {당신} (dangsin) existe, pero entre extraños puede sonar grosero.

## Nosotros y él

{우리} (uri) es «nosotros» y también «nuestro»: {우리 집} (uri jip) «nuestra casa». Muchos dicen {우리} donde en español se diría «mi». {그} (geu) «él» y {그녀} (geunyeo) «ella» son más de la escritura que del habla.`),
  vocab: [
    V('나', '나', 'yo (común)'),
    V('저', '저', 'yo (humilde)'),
    V('너', '너', 'tú (íntimo)'),
    V('너희', '너희', 'vosotros, ustedes (íntimo)'),
    V('우리', '우리', 'nosotros, nuestro'),
    V('내', '내', 'mi (común)'),
    V('제', '제', 'mi (humilde)'),
    V('그', '그', 'él; ese'),
    V('당신', '당신', 'usted, tú (uso limitado)'),
    V('선생님', '선생님', 'profesor'),
  ],
  rules: [
    { n: '1', text: T('{나} es el «yo» común; {저} es el «yo» humilde.') },
    { n: '2', text: T('Con la partícula de sujeto: {내가} y {제가}.') },
    { n: '3', text: T('Para dirigirte a alguien con respeto, usa el título o el nombre.') },
  ],
  notes: [
    { label: T('{저} en la Biblia antigua'), text: T('En la versión KRV, {저} (jeo) y {저희} (jeohui) muchas veces quieren decir «él» y «ellos», un uso antiguo: {저희가 하나님을 볼 것임이요} (jeohuiga hananimeul bol geosimiyo) es «ellos verán a Dios» (Mateo 5.8). Hoy {저희} es el «nosotros» humilde.') },
  ],
  examples: [
    { text: '저는 물이 좋아요.', translit: 'jeoneun muri joayo.', gloss: T('Me gusta el agua.') },
    { text: '너희는 세상의 빛이라', translit: 'neohuineun sesangui bichira', gloss: T('Vosotros sois la luz del mundo.') },
    { text: '우리는 그의 것이니', translit: 'urineun geuui geosini', gloss: T('Nosotros somos suyos.') },
  ],
  tables: [
    { caption: T('Los pronombres y sus formas'), head: [T('Pronombre'), T('Tema'), T('Sujeto'), T('Posesivo')], rows: [['나 (na)', '나는 (naneun)', '내가 (naega)', '내 (nae)'], ['저 (jeo)', '저는 (jeoneun)', '제가 (jega)', '제 (je)'], ['너 (neo)', '너는 (neoneun)', '네가 (nega)', '네 (ne)'], ['우리 (uri)', '우리는 (urineun)', '우리가 (uriga)', '우리 (uri)']] },
  ],
  exercise: { kind: 'choose', prompt: T('Con un desconocido mayor, ¿qué «yo» usas?'), options: [T('나'), T('너'), T('저')], answer: 2, explanation: T('{저} (jeo) es el «yo» humilde. {나} (na) es para gente cercana, y {너} (neo) quiere decir «tú».') },
  exercises: [
    { kind: 'fill', prompt: T('Escribe el «yo» humilde ya con la partícula de sujeto: ___ 읽어요 («yo leo»).'), answer: '제가', hint: T('El pronombre cambia de vocal ante {가} (ga).'), explanation: T('{저} (jeo) no queda igual ante {가} (ga): la forma es {제가} (jega).') },
    { kind: 'choose', prompt: T('¿Qué significa {우리 집} (uri jip)?'), options: [T('la casa de él'), T('la casa de ellos'), T('nuestra casa')], answer: 2, explanation: T('{우리} (uri) es «nosotros» y, ante un nombre, «nuestro».') },
    { kind: 'match', prompt: T('Une el pronombre con su sentido de hoy.'), pairs: [{ a: '저', b: T('yo, con humildad') }, { a: '너', b: T('tú, íntimo') }, { a: '우리', b: T('nosotros') }, { a: '그', b: T('él') }], answer: [0, 1, 2, 3], explanation: T('En la Biblia antigua {저} (jeo) puede ser «él»; hoy es el «yo» humilde.') },
  ],
};
