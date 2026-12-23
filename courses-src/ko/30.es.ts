import { C, T, V } from '../shared.mts';

export default {
  id: 30,
  title: T('Lectura: 1 Tesalonicenses 5.16-18'),
  subtitle: T('항상 기뻐하라 쉬지 말고 기도하라'),
  section: T('Lecturas'),
  bibleRef: ['1TH.5.16-18'],
  body: C(`Son tres órdenes cortas y una explicación. El sujeto no aparece: la orden ya supone «vosotros».

## Versículo 16

{항상 기뻐하라} (hangsang gippeohara) «alegraos siempre». {항상} «siempre» va antes del verbo. {기뻐하라} es {기뻐하다} (gippeohada) «alegrarse» con el final de orden {-라} (-ra).

## Versículo 17

{쉬지 말고 기도하라} (swiji malgo gidohara) «orad sin parar». {쉬다} (swida) es «descansar, parar». {-지 말고} (-ji malgo) junta la prohibición de {말다} (malda) con {-고} (-go) «y»: «no paréis, y orad». El segundo verbo es {기도하다} (gidohada) «orar».

## Versículo 18, la orden

{범사에 감사하라} (beomsae gamsahara) «dad gracias en todo». {범사} (beomsa) quiere decir «todas las cosas»; {에} (e) muestra en qué situación.

## Versículo 18, la razón

{이는} «esto» es el tema y retoma lo dicho. La frase cierra con {하나님의 뜻이니라} (hananimui tteusinira) «es la voluntad de Dios»: {의} (ui) une a Dios con {뜻} (tteut) «voluntad», e {이니라} es «ser» en el tono solemne. En medio está {너희를 향하신} (neohuireul hyanghasin) «dirigida a vosotros», que describe {뜻} (tteut) y lleva la marca de respeto {-시-} (-si-), porque la voluntad es de Dios.`),
  vocab: [
    V('항상', '항상', 'siempre'),
    V('기뻐하다', '기뻐하다', 'alegrarse'),
    V('쉬다', '쉬다', 'descansar, parar'),
    V('기도하다', '기도하다', 'orar'),
    V('범사', '범사', 'todas las cosas (literario)'),
    V('감사하다', '감사하다', 'dar gracias'),
    V('그리스도', '그리스도', 'Cristo'),
    V('안', '안', 'parte de dentro'),
    V('향하다', '향하다', 'dirigirse a'),
    V('뜻', '뜻', 'voluntad'),
  ],
  rules: [
    { n: '1', text: T('{-(으)라}: orden en el tono de la Biblia y de los textos escritos.') },
    { n: '2', text: T('{-지 말고} + orden: «no hagas esto, y haz aquello».') },
    { n: '3', text: T('{안에서}: «dentro de, en».') },
  ],
  notes: [
    { label: T('Cómo se diría hoy'), text: T('El mismo mensaje dicho a un grupo: {항상 기뻐하세요. 쉬지 말고 기도하세요. 모든 일에 감사하세요.} (hangsang gippeohaseyo. swiji malgo gidohaseyo. modeun ire gamsahaseyo.) El final {-세요} (-seyo) convierte la orden en petición cortés.') },
  ],
  examples: [
    { text: '항상 기뻐하라', translit: 'hangsang gippeohara', gloss: T('Alegraos siempre.') },
    { text: '쉬지 말고 기도하라', translit: 'swiji malgo gidohara', gloss: T('Orad sin parar.') },
    { text: '범사에 감사하라', translit: 'beomsae gamsahara', gloss: T('Dad gracias en todo.') },
    { text: '너희를 향하신 하나님의 뜻이니라', translit: 'neohuireul hyanghasin hananimui tteusinira', gloss: T('Es la voluntad de Dios para vosotros.') },
  ],
  tables: [
    { caption: T('El versículo 18 por partes'), head: [T('Texto'), T('Partes'), T('Sentido')], rows: [['범사에 (beomsae)', T('nombre + {에}'), T('en todo')], ['감사하라 (gamsahara)', T('verbo + orden'), T('dad gracias')], ['이는 (ineun)', T('«esto» + tema'), T('esto')], ['그리스도 예수 안에서 (geuriseudo yesu aneseo)', T('nombre + «dentro» + {에서}'), T('en Cristo Jesús')], ['너희를 향하신 (neohuireul hyanghasin)', T('objeto + verbo que describe'), T('dirigida a vosotros')], ['하나님의 뜻이니라 (hananimui tteusinira)', T('dueño + nombre + «ser»'), T('es la voluntad de Dios')]] },
  ],
  exercise: { kind: 'choose', prompt: T('En {쉬지 말고 기도하라} (swiji malgo gidohara), ¿qué acción se prohíbe?'), options: [T('parar'), T('orar'), T('agradecer')], answer: 0, explanation: T('{-지 말고} (-ji malgo) se une a {쉬다} (swida) «parar»; {기도하라} (gidohara) es la orden positiva.') },
  exercises: [
    { kind: 'fill', prompt: T('Escribe {감사하다} (gamsahada) «agradecer» como orden en el tono de la KRV: 범사에 ___.'), answer: '감사하라', hint: T('Cambia {-다} (-da) por el final de orden de {기뻐하라} (gippeohara).'), explanation: T('El final de orden es {-라} (-ra), unido a la raíz {감사하} (gamsaha).') },
    { kind: 'choose', prompt: T('¿Por qué {향하신} (hyanghasin) lleva {시}?'), options: [T('por respeto a Dios'), T('por respeto a «vosotros»'), T('para mostrar futuro')], answer: 0, explanation: T('La palabra describe la voluntad de Dios, y la honra va para él.') },
    { kind: 'match', prompt: T('Une la palabra con su sentido.'), pairs: [{ a: '항상', b: T('siempre') }, { a: '범사', b: T('todas las cosas') }, { a: '뜻', b: T('voluntad') }, { a: '안', b: T('dentro') }], answer: [0, 1, 2, 3], explanation: T('En este texto {안} (an) es el nombre «parte de dentro», no la negación.') },
  ],
};
