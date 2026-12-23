import { C, T, V } from '../shared.mts';

export default {
  id: 22,
  title: T('Contar lo que alguien dijo'),
  subtitle: T('と言う (to iu), と思う (to omou)'),
  section: T('La frase'),
  bibleRef: ['GEN.1.3', 'JHN.14.6', 'MAT.9.9'],
  body: C(`Para citar, el japonés pone la partícula {と} (to) justo después de las palabras citadas, y luego viene el verbo de decir.

## Palabras exactas

Lo dicho va entre {「」}, que son las comillas japonesas: {「光あれ」と言われた} («Hikari are» to iwareta) «dijo: haya luz». Primero lo dicho, después {と}, después el verbo.

## El sentido, sin comillas

{来ると言った} (kuru to itta) es «dijo que viene» o «dijo que vendría». El verbo de dentro queda en la forma simple y en el tiempo en que la persona habló. En español cambiamos «viene» por «vendría»; en japonés {来る} (kuru) no cambia.

## Pensar y llamar

{と} sirve también para el pensamiento: {来ると思う} (kuru to omou) «creo que viene». Y para nombres: {ヨハネと呼ぶ} (Yohane to yobu) «llamarlo Juan».

## Una costumbre de la Biblia

Muchas veces el verbo va antes de lo dicho: {イエスは言われた} (Iesu wa iwareta) y enseguida {「…」}. Si la frase no continúa después de las comillas, {と} no aparece.

## Llamado

{という} (to iu) antes de un nombre es «llamado»: {マタイという人} (Matai to iu hito) «un hombre llamado Mateo».`),
  vocab: [
    V('と', 'と', 'to, marca lo que se cita'),
    V('言う', '言う', 'iu, decir'),
    V('思う', '思う', 'omou, pensar, creer'),
    V('答える', '答える', 'kotaeru, responder'),
    V('聞く', '聞く', 'kiku, oír, preguntar'),
    V('書く', '書く', 'kaku, escribir'),
    V('従う', '従う', 'shitagau, seguir'),
    V('真理', '真理', 'shinri, verdad'),
  ],
  rules: [
    { n: '1', text: T('Lo dicho + {と} (to) + verbo de decir.') },
    { n: '2', text: T('El verbo de dentro queda en el tiempo de las palabras originales.') },
    { n: '3', text: T('Nombre + {という} (to iu) + nombre: «llamado».') },
  ],
  notes: [
    { label: T('{だ} (da) antes de {と} (to)'), text: T('Si la frase citada termina en un nombre, conserva {だ} (da): {水だと思う} (mizu da to omou) «creo que es agua».') },
  ],
  examples: [
    { text: '神は「光あれ」と言われた', translit: 'Kami wa "Hikari are" to iwareta.', gloss: T('Dios dijo: «Haya luz».') },
    { text: 'イエスは彼に言われた、「わたしは道であり、真理であり、命である…」', translit: 'Iesu wa kare ni iwareta, "Watashi wa michi de ari, shinri de ari, inochi de aru…"', gloss: T('Jesús le dijo: «Yo soy el camino, la verdad y la vida».') },
    { text: 'マタイという人', translit: 'Matai to iu hito', gloss: T('Un hombre llamado Mateo.') },
  ],
  tables: [
    { caption: T('Verbos con と (to)'), head: [T('Expresión'), T('Lectura'), T('Sentido')], rows: [['と言う', 'to iu', T('decir que')], ['と思う', 'to omou', T('creer que')], ['と答える', 'to kotaeru', T('responder que')], ['と呼ぶ', 'to yobu', T('llamar')], ['と書く', 'to kaku', T('escribir que')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Ayer Juan dijo «vendré». ¿Cómo se cuenta eso?'), options: [T('ヨハネは来たと言った (Yohane wa kita to itta)'), T('ヨハネは来ると言った (Yohane wa kuru to itta)'), T('ヨハネは来る言ったと (Yohane wa kuru itta to)')], answer: 1, explanation: T('El verbo citado queda en el tiempo de las palabras originales: {来る} (kuru). Con {来た} (kita) sería «dijo que vino».') },
  exercises: [
    { kind: 'fill', prompt: T('Dios dijo «haya luz»: {「光あれ」} («Hikari are») ___ {言われた} (iwareta). Una letra de hiragana.'), answer: 'と', hint: T('Es la partícula que cierra la cita.'), explanation: T('{と} (to) va justo después de lo dicho, antes del verbo de decir.') },
    { kind: 'choose', prompt: T('¿Cómo se dice «creo que es agua»?'), options: [T('水を思う (mizu o omou)'), T('水だと思う (mizu da to omou)'), T('水だ思うと (mizu da omou to)')], answer: 1, explanation: T('Primero el pensamiento con {だ} (da), después {と} (to), después {思う} (omou).') },
    { kind: 'match', prompt: T('Une la expresión con su sentido.'), pairs: [{ a: 'と言う (to iu)', b: T('decir que') }, { a: 'と思う (to omou)', b: T('creer que') }, { a: 'と呼ぶ (to yobu)', b: T('llamar') }, { a: 'と答える (to kotaeru)', b: T('responder que') }], answer: [0, 1, 2, 3], explanation: T('En todas, {と} (to) muestra dónde termina lo que se dice o se piensa.') },
  ],
};
