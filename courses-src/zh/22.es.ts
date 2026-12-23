import { C, T, V } from '../shared.mts';

export default {
  id: 22,
  title: T('Preguntar'),
  subtitle: T('吗 · 谁 · 什么 · 哪里'),
  section: T('Pronombres y preguntas'),
  bibleRef: ['JHN.11.26', 'JHN.18.38', 'JHN.14.5'],
  body: C(`La pregunta en chino no cambia el orden de las palabras. Hay tres modos de preguntar.

## {吗} (ma) al final

Se pone {吗} (ma) al final de una afirmación y se vuelve pregunta de sí o no: {你信} (nǐ xìn) «crees», {你信吗} (nǐ xìn ma) «¿crees?». La respuesta repite el verbo: {我信} (wǒ xìn) o {我不信} (wǒ bù xìn).

## La palabra de pregunta en el lugar de la respuesta

{谁} (shéi) «quién», {什么} (shénme) «qué», {哪里} (nǎlǐ) «dónde», {怎样} (zěnyàng) y {怎么} (zěnme) «cómo», {为什么} (wèishénme) «por qué». Van donde iría la respuesta: {他是谁} (tā shì shéi) es, palabra por palabra, «¿él es quién?», y {你要什么} (nǐ yào shénme), «¿quieres qué?». En esas preguntas, en general, no se usa {吗} (ma).

## Verbo + {不} (bù) + verbo

Se ofrecen los dos lados: {你去不去} (nǐ qù bù qù) «¿vas o no vas?». En Mateo 12:10 preguntan a Jesús si curar en sábado {可以不可以} (kěyǐ bù kěyǐ) «está permitido o no».

## {呢} (ne)

{呢} (ne) al final suaviza la pregunta o la devuelve: {你呢} (nǐ ne) «¿y tú?». En la Biblia acompaña muchas preguntas con {什么} (shénme) y {怎么} (zěnme).`),
  vocab: [
    V('吗', '吗', 'partícula de pregunta (ma)'),
    V('谁', '谁', 'quién (shéi)'),
    V('什么', '什么', 'qué (shénme)'),
    V('哪里', '哪里', 'dónde (nǎlǐ)'),
    V('怎么', '怎么', 'cómo (zěnme)'),
    V('怎样', '怎样', 'cómo, de qué modo (zěnyàng)'),
    V('为什么', '为什么', 'por qué (wèishénme)'),
    V('呢', '呢', 'partícula que suaviza (ne)'),
    V('知道', '知道', 'saber (zhīdào)'),
    V('路', '路', 'camino (lù)'),
  ],
  rules: [
    { n: '1', text: T('Afirmación + {吗} (ma): pregunta de sí o no.') },
    { n: '2', text: T('La palabra de pregunta va en el lugar de la respuesta.') },
    { n: '3', text: T('Con verbo + {不} (bù) + verbo no se usa {吗} (ma).') },
  ],
  notes: [
    { label: T('No confundir'), text: T('{谁} (shéi) también se lee shuí. Y no confundas {哪里} (nǎlǐ) «¿dónde?», con tercer tono y {口} (kǒu) a la izquierda, con {那里} (nàlǐ) «allí».') },
  ],
  examples: [
    { text: '你信这话吗？', translit: 'Nǐ xìn zhè huà ma?', gloss: T('¿Crees esto?') },
    { text: '真理是什么呢？', translit: 'Zhēnlǐ shì shénme ne?', gloss: T('¿Qué es la verdad?') },
    { text: '我们不知道你往哪里去，怎么知道那条路呢？', translit: 'Wǒmen bù zhīdào nǐ wǎng nǎlǐ qù, zěnme zhīdào nà tiáo lù ne?', gloss: T('No sabemos adónde vas; ¿cómo sabremos el camino?') },
    { text: '安息日治病可以不可以？', translit: 'Ānxīrì zhì bìng kěyǐ bù kěyǐ?', gloss: T('¿Está permitido curar en sábado?') },
  ],
  tables: [
    { caption: T('Pregunta y respuesta'), head: [T('Pregunta'), T('Respuesta'), T('Qué cambia')], rows: [['他是谁？', '他是约翰。', '谁 (shéi) → 约翰 (Yuēhàn)'], ['你要什么？', '我要水。', '什么 (shénme) → 水 (shuǐ)'], ['他在哪里？', '他在家。', '哪里 (nǎlǐ) → 家 (jiā)'], ['你信吗？', '我信。', T('吗 (ma) desaparece')]] },
  ],
  exercise: { kind: 'choose', prompt: T('«¿Quién es él?» es:'), options: [T('谁他是？ (shéi tā shì)'), T('他是谁？ (tā shì shéi)'), T('是他谁？ (shì tā shéi)')], answer: 1, explanation: T('{谁} (shéi) va en el lugar de la respuesta, después de {是} (shì).') },
  exercises: [
    { kind: 'fill', prompt: T('Completa Juan 11:26: «你信这话___？» («¿Crees esto?»)'), answer: ['吗', '嗎'], hint: T('La respuesta será sí o no.'), explanation: T('{吗} (ma) convierte la afirmación en pregunta de sí o no.') },
    { kind: 'choose', prompt: T('¿Cómo se responde «sí» a {你去吗} (nǐ qù ma)?'), options: [T('我吗 (wǒ ma)'), T('我去 (wǒ qù)'), T('我不去 (wǒ bù qù)')], answer: 1, explanation: T('Se repite el verbo de la pregunta.') },
    { kind: 'match', prompt: T('Une la palabra de pregunta con su sentido.'), pairs: [{ a: '谁 (shéi)', b: T('quién') }, { a: '哪里 (nǎlǐ)', b: T('dónde') }, { a: '怎么 (zěnme)', b: T('cómo') }, { a: '为什么 (wèishénme)', b: T('por qué') }], answer: [0, 1, 2, 3], explanation: T('{为什么} (wèishénme) contiene {什么} (shénme): al pie de la letra, «por qué cosa».') },
  ],
};
