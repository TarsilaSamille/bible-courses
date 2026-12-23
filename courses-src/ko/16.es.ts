import { C, T, V } from '../shared.mts';

export default {
  id: 16,
  title: T('Este, ese, aquel y las preguntas'),
  subtitle: T('이것, 그것, 저것, 누구, 무엇'),
  section: T('Los pronombres'),
  bibleRef: ['LUK.22.19', 'ROM.8.31', 'JHN.1.38'],
  body: C(`El coreano separa tres distancias, como el español hace con «este», «ese» y «aquel».

## Tres distancias

{이} (i) es cerca de quien habla, {그} (geu) es cerca de quien escucha o ya conocido en la conversación, {저} (jeo) es lejos de los dos. Van antes del nombre: {이 책} (i chaek) «este libro», {그 사람} (geu saram) «esa persona», {저 산} (jeo san) «aquel monte».

## Cosa y lugar

Con {것} (geot) «cosa» se forman {이것} (igeot) «esto», {그것} (geugeot) «eso», {저것} (jeogeot) «aquello». Para lugares hay {여기} (yeogi) «aquí», {거기} (geogi) «ahí», {저기} (jeogi) «allí».

## Palabras de pregunta

{누구} (nugu) «quién», {무엇} (mueot) «qué», {어디} (eodi) «dónde», {언제} (eonje) «cuándo», {왜} (wae) «por qué». En el habla, {무엇} suele pasar a {뭐} (mwo). Con la partícula de sujeto, «quién» es {누가} (nuga).

## Se quedan en el lugar de la respuesta

La palabra de pregunta no va al comienzo de la frase. Ocupa el lugar de la respuesta: {지금 뭐를 읽어요?} (jigeum mworeul ilgeoyo?) «¿qué lees ahora?».`),
  vocab: [
    V('이것', '이것', 'esto'),
    V('그것', '그것', 'eso'),
    V('저것', '저것', 'aquello'),
    V('여기', '여기', 'aquí'),
    V('거기', '거기', 'ahí'),
    V('누구', '누구', 'quién'),
    V('무엇', '무엇', 'qué'),
    V('언제', '언제', 'cuándo'),
    V('왜', '왜', 'por qué'),
    V('몸', '몸', 'cuerpo'),
  ],
  rules: [
    { n: '1', text: T('{이} cerca de mí, {그} cerca de ti, {저} lejos de nosotros.') },
    { n: '2', text: T('«Quién» como sujeto es {누가}.') },
    { n: '3', text: T('La palabra de pregunta se queda en el lugar de la respuesta.') },
  ],
  notes: [
    { label: T('Tema y sujeto en la misma frase'), text: T('Una frase puede tener los dos: {저는 책이 있어요} (jeoneun chaegi isseoyo) «tengo un libro», al pie de la letra «en cuanto a mí, libro existe». Lo mismo pasa con {좋다} (jota) y con {필요하다} (piryohada) «ser necesario»: {저는 물이 필요해요} (jeoneun muri piryohaeyo) «necesito agua».') },
  ],
  examples: [
    { text: '이것은 너희를 위하여 주는 내 몸이라', translit: 'igeoseun neohuireul wihayeo juneun nae momira', gloss: T('Esto es mi cuerpo, que doy por vosotros.') },
    { text: '누가 우리를 대적하리요', translit: 'nuga urireul daejeokariyo', gloss: T('¿Quién se opondrá a nosotros?') },
    { text: '무엇을 구하느냐', translit: 'mueoseul guhaneunya', gloss: T('¿Qué buscáis?') },
    { text: '교회가 어디에 있어요?', translit: 'gyohoega eodie isseoyo?', gloss: T('¿Dónde está la iglesia?') },
  ],
  tables: [
    { caption: T('Las tres distancias'), head: [T('Distancia'), T('Ante un nombre'), T('Cosa'), T('Lugar')], rows: [[T('cerca de mí'), '이 (i)', '이것 (igeot)', '여기 (yeogi)'], [T('cerca de ti'), '그 (geu)', '그것 (geugeot)', '거기 (geogi)'], [T('lejos de los dos'), '저 (jeo)', '저것 (jeogeot)', '저기 (jeogi)']] },
  ],
  exercise: { kind: 'choose', prompt: T('El libro está en la mano de quien te escucha. Dices:'), options: [T('이 책'), T('그 책'), T('저 책')], answer: 1, explanation: T('{그} (geu) señala lo que está cerca de quien escucha.') },
  exercises: [
    { kind: 'fill', prompt: T('Escribe «quién» ya con la partícula de sujeto: ___ 왔어요? («¿Quién vino?»)'), answer: '누가', hint: T('{누구} (nugu) pierde una sílaba ante {가} (ga).'), explanation: T('La forma de sujeto de {누구} (nugu) es {누가} (nuga).') },
    { kind: 'choose', prompt: T('¿Qué pregunta tiene el orden natural?'), options: [T('뭐를 먹어요 친구가?'), T('친구가 뭐를 먹어요?'), T('먹어요 친구가 뭐를?')], answer: 1, explanation: T('La palabra {뭐} (mwo) se queda en el lugar del objeto, antes del verbo, y el verbo cierra la frase.') },
    { kind: 'match', prompt: T('Une la palabra con su sentido.'), pairs: [{ a: '어디', b: T('dónde') }, { a: '언제', b: T('cuándo') }, { a: '왜', b: T('por qué') }, { a: '무엇', b: T('qué') }], answer: [0, 1, 2, 3], explanation: T('Son las preguntas más usadas, y ninguna cambia de lugar en la frase.') },
  ],
};
