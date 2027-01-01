import { C, T, V } from '../shared.mts';

export default {
  id: 14,
  title: T('La partícula {的} (de)'),
  subtitle: T('我的羊 · 世界的光 · 信他的人'),
  section: T('La frase'),
  bibleRef: ['JHN.10.14', 'JHN.8.12', 'JHN.3.18', 'MAT.16.16', 'JHN.17.17'],
  body: C(`{的} (de) une al nombre todo lo que lo describe. La regla es una sola: la descripción va antes, {的} (de) en medio, el nombre al final.

## De quién

{我的羊} (wǒ de yáng) «mis ovejas», {世界的光} (shìjiè de guāng) «la luz del mundo». El orden es contrario al del español: primero el dueño, después la cosa.

## Cómo es

Con adjetivo de dos sílabas o con {很} (hěn): {很高的山} (hěn gāo de shān) «un monte muy alto». El adjetivo corto y común prescinde de {的} (de): {好牧人} (hǎo mùrén), {新书} (xīn shū) «libro nuevo».

## Una frase entera

Lo que en español va después con «que» va aquí antes del nombre: {信他的人} (xìn tā de rén) «la persona que cree en él», {我给他的书} (wǒ gěi tā de shū) «el libro que yo le di».

## Sin el nombre

Si el nombre se entiende, desaparece y {的} (de) se queda: {信他的} (xìn tā de) «los que creen en él», {是我的} (shì wǒ de) «es mío».

## Cuando falta {的} (de)

Con parientes es común omitirlo: {我父} (wǒ fù) «mi Padre» (en la Biblia; hoy, {我父亲} (wǒ fùqīn)), {他母亲} (tā mǔqīn) «su madre».`),
  vocab: [
    V('的', '的', 'une la descripción al nombre (de)'),
    V('儿子', '儿子', 'hijo (érzi)'),
    V('独生子', '独生子', 'hijo único (dúshēngzǐ)'),
    V('父亲', '父亲', 'padre (fùqīn)'),
    V('母亲', '母亲', 'madre (mǔqīn)'),
    V('名字', '名字', 'nombre (míngzi)'),
    V('新', '新', 'nuevo (xīn)'),
    V('真', '真', 'verdadero (zhēn)'),
    V('葡萄树', '葡萄树', 'vid (pútaoshù)'),
    V('羊', '羊', 'oveja (yáng)'),
  ],
  rules: [
    { n: '1', text: T('Descripción + {的} (de) + nombre.') },
    { n: '2', text: T('Dueño primero, cosa después: {世界的光} (shìjiè de guāng).') },
    { n: '3', text: T('La frase que describe va antes del nombre: {信他的人} (xìn tā de rén).') },
  ],
  notes: [
    { label: T('Hallar el centro'), text: T('Ante una frase larga, busca el último {的} (de) y mira la palabra que sigue: en general es el nombre principal, y lo que va antes lo describe.') },
  ],
  examples: [
    { text: '信他的人，不被定罪', translit: 'Xìn tā de rén, bù bèi dìng zuì', gloss: T('El que cree en él no es condenado.') },
    { text: '你是基督，是永生神的儿子。', translit: 'Nǐ shì Jīdū, shì yǒngshēng Shén de érzi.', gloss: T('Tú eres el Cristo, el Hijo del Dios vivo.') },
    { text: '你的道就是真理。', translit: 'Nǐ de dào jiù shì zhēnlǐ.', gloss: T('Tu palabra es la verdad.') },
    { text: '这是我给他的书。', translit: 'Zhè shì wǒ gěi tā de shū.', gloss: T('Este es el libro que le di.') },
  ],
  tables: [
    { caption: T('Lo que va antes de {的} (de)'), head: [T('Descripción'), T('Nombre'), T('Sentido')], rows: [['我的 (wǒ de)', '羊 (yáng)', T('mis ovejas')], ['世界的 (shìjiè de)', '光 (guāng)', T('la luz del mundo')], ['很高的 (hěn gāo de)', '山 (shān)', T('un monte muy alto')], ['信他的 (xìn tā de)', '人 (rén)', T('la persona que cree en él')]] },
  ],
  exercise: { kind: 'choose', prompt: T('«La luz del mundo» es:'), options: [T('光的世界 (guāng de shìjiè)'), T('的世界光 (de shìjiè guāng)'), T('世界的光 (shìjiè de guāng)')], answer: 2, explanation: T('Lo que describe va antes: «mundo» + {的} (de) + «luz». {光的世界} (guāng de shìjiè) sería «el mundo de la luz».') },
  exercises: [
    { kind: 'fill', prompt: T('Completa Juan 10:14: «我认识我___羊» («conozco a mis ovejas»).'), answer: '的', hint: T('Va entre el dueño y la cosa.'), explanation: T('{我} (wǒ) + {的} (de) es «mi».') },
    { kind: 'choose', prompt: T('En {我给他的书} (wǒ gěi tā de shū), ¿cuál es el nombre principal?'), options: [T('我 (wǒ)'), T('他 (tā)'), T('书 (shū)')], answer: 2, explanation: T('Es «el libro que le di»: {我给他} (wǒ gěi tā) describe el libro.') },
    { kind: 'match', prompt: T('Une la expresión con su sentido.'), pairs: [{ a: '他的书 (tā de shū)', b: T('su libro') }, { a: '他给我的书 (tā gěi wǒ de shū)', b: T('el libro que él me dio') }, { a: '信他的人 (xìn tā de rén)', b: T('quien cree en él') }, { a: '他信的人 (tā xìn de rén)', b: T('la persona en quien él cree') }], answer: [0, 1, 2, 3], explanation: T('En las dos últimas, el orden de {信} (xìn) y {他} (tā) cambia quién cree.') },
  ],
};
