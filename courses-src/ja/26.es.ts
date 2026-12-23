import { C, T, V } from '../shared.mts';

export default {
  id: 26,
  title: T('は (wa) y が (ga)'),
  subtitle: T('言があった。言は… (kotoba ga atta. kotoba wa…)'),
  section: T('Partículas'),
  bibleRef: ['JHN.1.1', 'JHN.6.35', '1JN.4.10'],
  body: C(`Las dos partículas pueden ir después de quien hace la acción, pero dicen cosas diferentes.

## {は} (wa): el tema

{は} presenta aquello de lo que se va a hablar, en general algo ya conocido. Es como «en cuanto a». La información nueva viene después: {神は愛である} (Kami wa ai de aru) «Dios es amor».

## {が} (ga): quién es

{が} señala quién actúa o qué existe, muchas veces como información nueva. Por eso la palabra de pregunta lleva {が}: {だれが来ましたか} (dare ga kimashita ka) «¿quién vino?». La respuesta también: {ヨハネが来ました} (Yohane ga kimashita) «vino Juan».

## Juan 1:1 muestra las dos

{初めに言があった} (hajime ni kotoba ga atta) pone la Palabra en escena, con {が}. La frase siguiente ya la conoce: {言は神と共にあった} (kotoba wa Kami to tomo ni atta).

## {は} para el contraste

{は} también opone dos cosas: {水はあるが、パンはない} (mizu wa aru ga, pan wa nai) «agua hay, pero pan no». La {が} después del verbo es otra palabra: «pero».

## Dentro de una descripción

En la frase que describe un nombre, quien actúa lleva {が}, no {は}: {神が造った人} (Kami ga tsukutta hito) «la persona que Dios hizo».`),
  vocab: [
    V('は', 'は', 'wa, marca el tema'),
    V('が', 'が', 'ga, marca quién actúa o existe'),
    V('初め', '初め', 'hajime, principio'),
    V('言', '言', 'kotoba, la Palabra (Juan 1)'),
    V('共に', '共に', 'tomo ni, junto'),
    V('罪', '罪', 'tsumi, pecado'),
    V('痛い', '痛い', 'itai, dolorido'),
    V('頭', '頭', 'atama, cabeza'),
  ],
  rules: [
    { n: '1', text: T('Tema conocido: {は} (wa).') },
    { n: '2', text: T('Pregunta y respuesta sobre «quién»: {が} (ga).') },
    { n: '3', text: T('Contraste entre dos cosas: {は} (wa).') },
  ],
  notes: [
    { label: T('Las dos en la misma frase'), text: T('{わたしは頭が痛い} (watashi wa atama ga itai) es «me duele la cabeza»: el tema soy yo, y lo que duele es la cabeza.') },
  ],
  examples: [
    { text: '初めに言があった。言は神と共にあった', translit: 'Hajime ni kotoba ga atta. Kotoba wa Kami to tomo ni atta.', gloss: T('En el principio existía la Palabra. La Palabra estaba con Dios.') },
    { text: 'わたしが命のパンである', translit: 'Watashi ga inochi no pan de aru.', gloss: T('Yo soy quien es el pan de la vida.') },
    { text: 'わたしたちが神を愛したのではなく、神がわたしたちを愛して', translit: 'Watashitachi ga Kami o aishita no de wa naku, Kami ga watashitachi o aishite.', gloss: T('No fuimos nosotros los que amamos a Dios, fue Dios quien nos amó.') },
  ],
  tables: [
    { caption: T('Cuándo usarlas'), head: [T('Situación'), T('Partícula'), T('Ejemplo')], rows: [[T('tema conocido'), 'は (wa)', '神は愛である (Kami wa ai de aru)'], [T('algo entra en escena'), 'が (ga)', '光があった (hikari ga atta)'], [T('la pregunta «¿quién?»'), 'が (ga)', 'だれが来ましたか (dare ga kimashita ka)'], [T('contraste'), 'は (wa)', '水はある (mizu wa aru)']] },
  ],
  exercise: { kind: 'choose', prompt: T('Alguien pregunta {だれが来ましたか} (dare ga kimashita ka) «¿quién vino?». ¿Cuál es la respuesta natural?'), options: [T('ヨハネは来ました (Yohane wa kimashita)'), T('ヨハネを来ました (Yohane o kimashita)'), T('ヨハネが来ました (Yohane ga kimashita)')], answer: 2, explanation: T('«Juan» es la información nueva que pide la pregunta, por eso lleva {が} (ga).') },
  exercises: [
    { kind: 'fill', prompt: T('«¿Quién vino?»: {だれ} (dare) ___ {来ましたか} (kimashita ka). Una letra de hiragana.'), answer: 'が', hint: T('La palabra de pregunta no puede ser el tema ya conocido.'), explanation: T('Quien actúa es desconocido, así que {だれ} (dare) lleva {が} (ga).') },
    { kind: 'choose', prompt: T('¿Por qué la segunda frase de Juan 1:1 dice {言は} (kotoba wa), y no {言が} (kotoba ga)?'), options: [T('porque la frase es una pregunta'), T('porque la Palabra recibe la acción'), T('porque la Palabra ya fue presentada')], answer: 2, explanation: T('La primera frase la pone en escena con {が} (ga); después es el tema conocido.') },
    { kind: 'match', prompt: T('Une la partícula con su papel.'), pairs: [{ a: 'は (wa)', b: T('tema conocido') }, { a: 'が (ga)', b: T('quién actúa, información nueva') }, { a: 'を (o)', b: T('lo que recibe la acción') }, { a: 'の (no)', b: T('el dueño') }], answer: [0, 1, 2, 3], explanation: T('Cada partícula va justo después del nombre y muestra su papel.') },
  ],
};
