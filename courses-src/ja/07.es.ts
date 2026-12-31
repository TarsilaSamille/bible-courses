import { C, T, V } from '../shared.mts';

export default {
  id: 7,
  title: T('Los verbos esenciales'),
  subtitle: T('ある (aru), いる (iru), 行く (iku), 来る (kuru)'),
  section: T('El verbo'),
  bibleRef: ['GEN.1.3', 'JHN.1.6', '1JN.4.8'],
  body: C(`El verbo japonés cierra la frase. No cambia con la persona: {行く} (iku) es «voy, vas, va, vamos, van».

## Ser

En la conversación cortés se dice {です} (desu); entre amigos, {だ} (da). Muchas Biblias usan la forma escrita {である} (de aru): {神は愛である} (Kami wa ai de aru) «Dios es amor».

## Haber y estar

Son dos verbos. {ある} (aru) sirve para cosas; {いる} (iru), para personas y animales. Lo que existe lleva la partícula {が} (ga): {水がある} (mizu ga aru) «hay agua», {子供がいる} (kodomo ga iru) «hay un niño».

## Ir, venir, hacer

{行く} (iku) «ir», {来る} (kuru) «venir», {する} (suru) «hacer». Con un nombre delante, {する} forma muchos verbos: {感謝する} (kansha suru) «dar gracias».

## Dos partículas útiles

{を} (o) marca lo que recibe la acción: {パンを食べる} (pan o taberu) «comer pan». {に} (ni) marca el destino o el lugar donde algo está: {町に行く} (machi ni iku) «ir a la ciudad».`),
  vocab: [
    V('ある', 'ある', 'aru, haber, estar (cosas)'),
    V('いる', 'いる', 'iru, haber, estar (personas, animales)'),
    V('行く', '行く', 'iku, ir'),
    V('来る', '来る', 'kuru, venir'),
    V('する', 'する', 'suru, hacer'),
    V('言う', '言う', 'iu, decir'),
    V('見る', '見る', 'miru, ver'),
    V('食べる', '食べる', 'taberu, comer'),
    V('知る', '知る', 'shiru, saber, conocer'),
    V('感謝する', '感謝する', 'kansha suru, dar gracias'),
  ],
  rules: [
    { n: '1', text: T('El verbo va al final y no cambia con la persona.') },
    { n: '2', text: T('Cosas: {ある} (aru). Personas y animales: {いる} (iru).') },
    { n: '3', text: T('{を} (o) marca el objeto; {に} (ni) marca el destino.') },
  ],
  notes: [
    { label: T('Cuando la Biblia usa {ある} (aru) para personas'), text: T('En el estilo literario {ある} (aru) también aparece con personas. Juan 1:6 dice {ひとりの人があって} (hitori no hito ga atte) «hubo un hombre».') },
  ],
  examples: [
    { text: '光があった', translit: 'Hikari ga atta.', gloss: T('Hubo luz.') },
    { text: '子供が水を飲む。', translit: 'Kodomo ga mizu o nomu.', gloss: T('El niño bebe agua.') },
    { text: 'わたしは町に行く。', translit: 'Watashi wa machi ni iku.', gloss: T('Yo voy a la ciudad.') },
  ],
  tables: [
    { caption: T('Verbos con su partícula'), head: [T('Frase'), T('Lectura'), T('Sentido')], rows: [['水がある', 'mizu ga aru', T('hay agua')], ['人がいる', 'hito ga iru', T('hay una persona')], ['町に来る', 'machi ni kuru', T('venir a la ciudad')], ['光を見る', 'hikari o miru', T('ver la luz')], ['神を知る', 'Kami o shiru', T('conocer a Dios')]] },
  ],
  exercise: { kind: 'choose', prompt: T('En el japonés de hoy, ¿cómo se dice «hay un niño»?'), options: [T('子供がある (kodomo ga aru)'), T('子供がいる (kodomo ga iru)'), T('子供をいる (kodomo o iru)')], answer: 1, explanation: T('Con personas se usa {いる} (iru), y quien existe lleva {が} (ga).') },
  exercises: [
    { kind: 'fill', prompt: T('«Hay agua»: {水} (mizu) {が} (ga) ___. El verbo en dos letras de hiragana.'), answer: 'ある', hint: T('El agua es una cosa, no una persona.'), explanation: T('Para cosas el verbo es {ある} (aru); {いる} (iru) es para personas y animales.') },
    { kind: 'choose', prompt: T('¿Qué frase quiere decir «comer pan»?'), options: [T('パンに食べる (pan ni taberu)'), T('パンを食べる (pan o taberu)'), T('食べるパンを (taberu pan o)')], answer: 1, explanation: T('El pan recibe la acción, lleva {を} (o), y el verbo cierra la frase.') },
    { kind: 'match', prompt: T('Une el verbo con su sentido.'), pairs: [{ a: '行く (iku)', b: T('ir') }, { a: '来る (kuru)', b: T('venir') }, { a: '見る (miru)', b: T('ver') }, { a: '言う (iu)', b: T('decir') }], answer: [0, 1, 2, 3], explanation: T('Los cuatro están en la forma de diccionario, que termina en sonido de u.') },
  ],
};
