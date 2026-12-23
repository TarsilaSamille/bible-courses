import { C, T, V } from '../shared.mts';

export default {
  id: 14,
  title: T('Lectura: dos pasajes de los Salmos'),
  subtitle: T('주의 말씀은 내 발에 등이요'),
  section: T('Lecturas'),
  bibleRef: ['PSA.119.105', 'PSA.121.1-2'],
  body: C(`Lee despacio, buscando primero las partículas y después el verbo al final.

## Salmo 119.105

{주의 말씀은 내 발에 등이요 내 길에 빛이니이다} (juui malsseumeun nae bare deungiyo nae gire bichiniida). El tema es {주의 말씀은} «la palabra del Señor»: {의} (ui) une al dueño con la cosa. Después vienen dos mitades iguales. {내 발에} es «para mis pies» y {내 길에} es «en mi camino». Cada mitad cierra con «ser»: {등이요} «es lámpara, y» y {빛이니이다} «es luz».

## Salmo 121.1

{내가 산을 향하여 눈을 들리라} (naega saneul hyanghayeo nuneul deullira) «levantaré los ojos hacia los montes». {내가} es el sujeto, {눈을} es el objeto y {들리라} es {들다} (deulda) «levantar» con el futuro solemne {-리라} (-rira). Después viene la pregunta: {나의 도움이 어디서 올꼬} (naui doumi eodiseo olkko) «¿de dónde vendrá mi socorro?». {나의} es la forma larga de {내} (nae) «mi».

## Salmo 121.2

{나의 도움이 천지를 지으신 여호와에게서로다} (naui doumi cheonjireul jieusin yeohowaegeseoroda). {천지를 지으신} «que hizo el cielo y la tierra» va antes de {여호와} (yeohowa) «Jehová» y lo describe. {에게서} (egeseo) quiere decir «de», hablando de alguien.`),
  vocab: [
    V('주', '주', 'Señor'),
    V('여호와', '여호와', 'Jehová'),
    V('발', '발', 'pie'),
    V('등', '등', 'lámpara'),
    V('눈', '눈', 'ojo'),
    V('들다', '들다', 'levantar'),
    V('도움', '도움', 'ayuda, socorro'),
    V('천지', '천지', 'cielo y tierra'),
    V('어디', '어디', 'dónde'),
    V('짓다', '짓다', 'hacer, construir'),
  ],
  rules: [
    { n: '1', text: T('{의} une al dueño con la cosa: {주의 말씀}.') },
    { n: '2', text: T('{나의} es la forma larga de {내}.') },
    { n: '3', text: T('Lo que describe va antes de lo descrito.') },
  ],
  notes: [
    { label: T('Finales solemnes de este texto'), text: T('{-니이다} (-niida) es un final antiguo y muy respetuoso, usado aquí al hablar con Dios. {-로다} (-roda) afirma con emoción. {-ㄹ꼬} (-lkko) hace una pregunta a uno mismo. Hoy se diría {빛입니다} (bichimnida) «es luz».') },
  ],
  examples: [
    { text: '주의 말씀은 내 발에 등이요', translit: 'juui malsseumeun nae bare deungiyo', gloss: T('La palabra del Señor es lámpara para mis pies.') },
    { text: '내가 산을 향하여 눈을 들리라', translit: 'naega saneul hyanghayeo nuneul deullira', gloss: T('Levantaré los ojos hacia los montes.') },
    { text: '나의 도움이 어디서 올꼬', translit: 'naui doumi eodiseo olkko', gloss: T('¿De dónde vendrá mi socorro?') },
  ],
  tables: [
    { caption: T('El Salmo 119.105 por partes'), head: [T('Texto'), T('Análisis'), T('Sentido')], rows: [['주의 (juui)', T('dueño + {의}'), T('del Señor')], ['말씀은 (malsseumeun)', T('nombre + tema'), T('la palabra')], ['내 발에 (nae bare)', T('«mi» + nombre + {에}'), T('para mis pies')], ['등이요 (deungiyo)', T('nombre + «ser» + «y»'), T('es lámpara, y')], ['내 길에 (nae gire)', T('«mi» + nombre + {에}'), T('en mi camino')], ['빛이니이다 (bichiniida)', T('nombre + «ser» solemne'), T('es luz')]] },
  ],
  exercise: { kind: 'choose', prompt: T('En el Salmo 119.105, ¿cuál es el tema de la frase?'), options: [T('내 발'), T('내 길'), T('주의 말씀')], answer: 2, explanation: T('{은} marca {주의 말씀} (juui malsseum) como tema; los otros dos llevan {에} (e).') },
  exercises: [
    { kind: 'fill', prompt: T('Escribe «ojo» con la partícula de objeto, como en el Salmo 121.1: ___ 들리라.'), answer: '눈을', hint: T('El nombre termina en {ㄴ} (n).'), explanation: T('Tras consonante, el objeto lleva {을}: {눈을} (nuneul).') },
    { kind: 'choose', prompt: T('En {천지를 지으신 여호와} (cheonjireul jieusin yeohowa), ¿qué hace {천지를 지으신}?'), options: [T('es el sujeto de la frase'), T('hace una pregunta'), T('describe a Jehová')], answer: 2, explanation: T('Es una descripción, «que hizo el cielo y la tierra», puesta antes del nombre.') },
    { kind: 'match', prompt: T('Une la palabra con su sentido.'), pairs: [{ a: '발', b: T('pie') }, { a: '눈', b: T('ojo') }, { a: '길', b: T('camino') }, { a: '도움', b: T('ayuda') }], answer: [0, 1, 2, 3], explanation: T('Todas están en los dos salmos leídos.') },
  ],
};
