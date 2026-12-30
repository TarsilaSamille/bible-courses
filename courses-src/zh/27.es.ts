import { C, T, V } from '../shared.mts';

export default {
  id: 27,
  title: T('{之} (zhī), {者} (zhě), {其} (qí) y {所} (suǒ)'),
  subtitle: T('天国之子 · 圣者 · 其中 · 所造的'),
  section: T('El chino escrito'),
  bibleRef: ['MAT.13.38', 'HEB.11.1', 'PSA.118.24', '1CO.13.13'],
  body: C(`Estas cuatro palabras vienen del chino antiguo y siguen vivas en la escritura formal y en la Biblia.

## {之} (zhī): el «de» literario

Hace el trabajo de {的} (de) entre descripción y nombre: {天国之子} (tiānguó zhī zǐ) «los hijos del reino de los cielos». Aparece también en expresiones fijas, como {之前} (zhīqián) «antes de».

## {者} (zhě): el que

Va después de un verbo o adjetivo y forma el nombre de la persona: {牧者} (mùzhě) «el que pastorea», {圣者} (shèngzhě) «el Santo», {使者} (shǐzhě) «mensajero, enviado».

## {其} (qí): su, de ello

Señala algo ya nombrado: {其中} (qízhōng) «entre ellos, en medio de eso», {其次} (qícì) «el siguiente».

## {所} (suǒ): aquello que se hace

{所} (suǒ) va antes del verbo y señala su objeto, aquello que recibe la acción: {我所爱的} (wǒ suǒ ài de) «aquel a quien amo», {神所造的} (Shén suǒ zào de) «lo que Dios hizo». El orden es: quien actúa + {所} (suǒ) + verbo + {的} (de). {所} (suǒ) se distingue de {者} (zhě), que señala a quien actúa.`),
  vocab: [
    V('之', '之', 'de (literario) (zhī)'),
    V('者', '者', 'el que (zhě)'),
    V('其', '其', 'su, de ello (qí)'),
    V('所', '所', 'lo que (objeto del verbo) (suǒ)'),
    V('其中', '其中', 'entre ellos (qízhōng)'),
    V('使者', '使者', 'mensajero (shǐzhě)'),
    V('圣者', '圣者', 'el Santo (shèngzhě)'),
    V('望', '望', 'esperar, esperanza (wàng)'),
    V('造', '造', 'hacer, crear (zào)'),
    V('定', '定', 'fijar, determinar (dìng)'),
    V('事', '事', 'cosa, asunto (shì)'),
  ],
  rules: [
    { n: '1', text: T('Descripción + {之} (zhī) + nombre, en estilo elevado.') },
    { n: '2', text: T('{者} (zhě) señala a quien actúa o es así.') },
    { n: '3', text: T('Quien actúa + {所} (suǒ) + verbo + {的} (de): el objeto de la acción.') },
  ],
  notes: [
    { label: T('{所} (suǒ) en otras palabras'), text: T('En {所以} (suǒyǐ) «por eso», {所} (suǒ) ya es parte de la palabra y no se analiza. Busca el molde {所} (suǒ) + verbo.') },
  ],
  examples: [
    { text: '好种就是天国之子', translit: 'Hǎo zhǒng jiù shì tiānguó zhī zǐ', gloss: T('La buena semilla son los hijos del reino de los cielos.') },
    { text: '信就是所望之事的实底', translit: 'Xìn jiù shì suǒ wàng zhī shì de shídǐ', gloss: T('La fe es el fundamento de las cosas que se esperan.') },
    { text: '这是耶和华所定的日子', translit: 'Zhè shì Yēhéhuá suǒ dìng de rìzi', gloss: T('Este es el día que el Señor ha fijado.') },
    { text: '其中最大的是爱。', translit: 'Qízhōng zuì dà de shì ài.', gloss: T('El mayor de ellos es el amor.') },
  ],
  tables: [
    { caption: T('Las cuatro partículas'), head: [T('Palabra'), T('Papel'), T('Ejemplo'), T('En el habla')], rows: [['之 (zhī)', T('une al nombre'), '天国之子 (tiānguó zhī zǐ)', '的 (de)'], ['者 (zhě)', T('quien actúa'), '使者 (shǐzhě)', '的人 (de rén)'], ['其 (qí)', T('señala algo nombrado'), '其中 (qízhōng)', '他的 (tā de), 他们的 (tāmen de)'], ['所 (suǒ)', T('el objeto del verbo'), '神所造的 (Shén suǒ zào de)', T('(puede faltar)')]] },
  ],
  exercise: { kind: 'choose', prompt: T('«Aquel a quien amo» es:'), options: [T('我所爱的 (wǒ suǒ ài de)'), T('所我爱的 (suǒ wǒ ài de)'), T('爱我的 (ài wǒ de)')], answer: 0, explanation: T('{所} (suǒ) va justo antes del verbo, después de quien actúa. {爱我的} (ài wǒ de) es «quien me ama».') },
  exercises: [
    { kind: 'fill', prompt: T('Completa el Salmo 118:24: «这是耶和华___定的日子» («este es el día que el Señor ha fijado»).'), answer: '所', hint: T('Va antes del verbo y señala su objeto, el día.'), explanation: T('El día es lo que el Señor ha fijado: el objeto de {定} (dìng).') },
    { kind: 'choose', prompt: T('¿Qué palabra del habla común equivale a {之} (zhī) en {天国之子} (tiānguó zhī zǐ)?'), options: [T('的 (de)'), T('是 (shì)'), T('在 (zài)')], answer: 0, explanation: T('Los dos unen la descripción al nombre; {之} (zhī) es más elevado.') },
    { kind: 'match', prompt: T('Une la palabra con su sentido.'), pairs: [{ a: '牧者 (mùzhě)', b: T('quien pastorea') }, { a: '其中 (qízhōng)', b: T('entre ellos') }, { a: '所造的 (suǒ zào de)', b: T('lo que fue hecho') }, { a: '天国之子 (tiānguó zhī zǐ)', b: T('hijos del reino de los cielos') }], answer: [0, 1, 2, 3], explanation: T('{者} (zhě) muestra a quien actúa, y {所} (suǒ) muestra lo que recibe la acción.') },
  ],
};
