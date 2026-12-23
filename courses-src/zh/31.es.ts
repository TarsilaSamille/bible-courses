import { C, T, V } from '../shared.mts';

export default {
  id: 31,
  title: T('Lectura: Salmo 119'),
  subtitle: T('你的话是我脚前的灯，是我路上的光。'),
  section: T('Lecturas'),
  bibleRef: ['PSA.119.11', 'PSA.119.18', 'PSA.119.105'],
  body: C(`El Salmo 119 es el más largo de la Biblia: 176 versículos en 22 bloques de ocho. En hebreo, los ocho versículos de un bloque empiezan con la misma letra, y los bloques siguen el alfabeto. El chino no tiene alfabeto, y ese juego se pierde en la traducción. Lo que se ve bien en chino es otra cosa: muchos nombres para la palabra de Dios.

## Versículo 11

{我将你的话藏在心里} (wǒ jiāng nǐ de huà cáng zài xīnlǐ): {将} (jiāng) pone el objeto antes del verbo, como {把} (bǎ). El lugar va después del verbo, con {在} (zài)… {里} (lǐ). {免得我得罪你} (miǎnde wǒ dézuì nǐ) da el propósito: «para no pecar contra ti».

## Versículo 18

{求你开我的眼睛} (qiú nǐ kāi wǒ de yǎnjing) es un pedido: {求} (qiú) «ruego» + {你} (nǐ) + lo que se pide. {使我看出} (shǐ wǒ kànchū) tiene {我} (wǒ) en medio: él me abre los ojos, y yo veo.

## Versículo 105

{你的话} (nǐ de huà) es el sujeto de dos {是} (shì). Cada mitad tiene una descripción con {的} (de): {我脚前的灯} (wǒ jiǎo qián de dēng) «la lámpara delante de mis pies», {我路上的光} (wǒ lùshàng de guāng) «la luz en mi camino».`),
  vocab: [
    V('律法', '律法', 'ley (lǜfǎ)'),
    V('法度', '法度', 'testimonio, estatuto (fǎdù)'),
    V('训词', '训词', 'precepto (xùncí)'),
    V('律例', '律例', 'decreto (lǜlì)'),
    V('命令', '命令', 'mandamiento (mìnglìng)'),
    V('典章', '典章', 'ordenanza, juicio (diǎnzhāng)'),
    V('话', '话', 'palabra (huà)'),
    V('灯', '灯', 'lámpara (dēng)'),
    V('脚', '脚', 'pie (jiǎo)'),
    V('藏', '藏', 'esconder, guardar (cáng)'),
    V('眼睛', '眼睛', 'ojo (yǎnjing)'),
    V('免得', '免得', 'para que no (miǎnde)'),
  ],
  rules: [
    { n: '1', text: T('{求你} (qiú nǐ) + verbo: pedido a Dios.') },
    { n: '2', text: T('{将} (jiāng) + objeto + verbo + {在} (zài) + lugar.') },
    { n: '3', text: T('{免得} (miǎnde) presenta lo que se quiere evitar.') },
  ],
  notes: [
    { label: T('Pistas en el dibujo'), text: T('{话} (huà) y {训词} (xùncí) llevan {讠}, la forma estrecha de «habla». {律法} (lǜfǎ) y {法度} (fǎdù) tienen en común {法} (fǎ) «ley, método».') },
  ],
  examples: [
    { text: '你的话是我脚前的灯，是我路上的光。', translit: 'Nǐ de huà shì wǒ jiǎo qián de dēng, shì wǒ lùshàng de guāng.', gloss: T('Tu palabra es la lámpara delante de mis pies y la luz en mi camino.') },
    { text: '我将你的话藏在心里，免得我得罪你。', translit: 'Wǒ jiāng nǐ de huà cáng zài xīnlǐ, miǎnde wǒ dézuì nǐ.', gloss: T('Guardo tu palabra en el corazón, para no pecar contra ti.') },
    { text: '求你开我的眼睛，使我看出你律法中的奇妙。', translit: 'Qiú nǐ kāi wǒ de yǎnjing, shǐ wǒ kànchū nǐ lǜfǎ zhōng de qímiào.', gloss: T('Abre mis ojos, para que yo vea las maravillas de tu ley.') },
  ],
  tables: [
    { caption: T('Nombres para la palabra de Dios'), head: [T('Palabra'), T('Sentido'), T('Versículo')], rows: [['律法 (lǜfǎ)', T('ley'), '119.1'], ['法度 (fǎdù)', T('testimonio'), '119.2'], ['训词 (xùncí)', T('precepto'), '119.4'], ['律例 (lǜlì)', T('decreto'), '119.5'], ['命令 (mìnglìng)', T('mandamiento'), '119.6'], ['话 (huà)', T('palabra'), '119.9'], ['典章 (diǎnzhāng)', T('ordenanza'), '119.13']] },
  ],
  exercise: { kind: 'choose', prompt: T('En {我将你的话藏在心里} (wǒ jiāng nǐ de huà cáng zài xīnlǐ), ¿qué se guarda?'), options: [T('我 (wǒ)'), T('你的话 (nǐ de huà)'), T('心里 (xīnlǐ)')], answer: 1, explanation: T('{将} (jiāng) trae el objeto, {你的话} (nǐ de huà), antes del verbo {藏} (cáng).') },
  exercises: [
    { kind: 'fill', prompt: T('Completa el Salmo 119:105 con «luz»: «你的话是我脚前的灯，是我路上的___。»'), answer: '光', hint: T('Es la palabra de «la luz del mundo».'), explanation: T('{灯} (dēng) es la lámpara; {光} (guāng) es la luz que da.') },
    { kind: 'choose', prompt: T('¿Qué tiene el Salmo 119 en hebreo que el chino no muestra?'), options: [T('versículos numerados'), T('bloques que siguen las letras del alfabeto'), T('varios nombres para la ley')], answer: 1, explanation: T('El chino se escribe con caracteres, sin alfabeto. Los varios nombres para la ley se mantienen en la traducción.') },
    { kind: 'match', prompt: T('Une la palabra con su sentido.'), pairs: [{ a: '律法 (lǜfǎ)', b: T('ley') }, { a: '命令 (mìnglìng)', b: T('mandamiento') }, { a: '灯 (dēng)', b: T('lámpara') }, { a: '眼睛 (yǎnjing)', b: T('ojo') }], answer: [0, 1, 2, 3], explanation: T('{灯} (dēng) tiene {火} (huǒ) «fuego» a la izquierda, una pista del sentido.') },
  ],
};
