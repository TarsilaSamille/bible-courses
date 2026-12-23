import { C, T, V } from '../shared.mts';

export default {
  id: 3,
  title: T('Los cuatro tonos'),
  subtitle: T('mā · má · mǎ · mà'),
  section: T('Escritura y sonidos'),
  bibleRef: ['JHN.10.30', '1JN.4.19'],
  body: C(`En mandarín, la melodía de la sílaba es parte de la palabra. Cambiar el tono es cambiar de palabra.

## Los cuatro

El primer tono es alto y plano: {妈} (mā) «madre». El segundo sube, como quien pregunta «¿eh?»: {麻} (má) «cáñamo». El tercero es bajo y, al final de la frase, sube un poco: {马} (mǎ) «caballo». El cuarto cae de golpe, como una orden: {骂} (mà) «insultar».

Hay además un tono neutro, corto y débil, sin marca: {吗} (ma), la palabrita que cierra preguntas.

## Pares para practicar

{买} (mǎi) es «comprar» y {卖} (mài) es «vender». {主} (zhǔ) es «Señor» y {住} (zhù) es «vivir, habitar». Las letras son iguales; solo el tono las separa.

## Tonos que cambian al hablar

Dos terceros tonos seguidos: el primero se dice en segundo tono. {你好} (nǐ hǎo) «hola» suena ní hǎo.

{不} (bù) «no» pasa al segundo tono ante un cuarto: {不是} (bù shì) «no es» suena bú shì.

{一} (yī) «uno» pasa al segundo tono ante un cuarto, y al cuarto tono ante los demás: {一天} (yī tiān) «un día» suena yì tiān. En los ordinales y las fechas se queda en el primer tono. El pinyin se sigue escribiendo con el tono original.`),
  vocab: [
    V('妈', '妈', 'mamá (mā)'),
    V('马', '马', 'caballo (mǎ)'),
    V('买', '买', 'comprar (mǎi)'),
    V('卖', '卖', 'vender (mài)'),
    V('主', '主', 'Señor (zhǔ)'),
    V('住', '住', 'vivir, habitar (zhù)'),
    V('你', '你', 'tú (nǐ)'),
    V('我', '我', 'yo (wǒ)'),
    V('不', '不', 'no (bù)'),
    V('一', '一', 'uno (yī)'),
    V('天', '天', 'día, cielo (tiān)'),
  ],
  rules: [
    { n: '1', text: T('1.º alto (ā), 2.º sube (á), 3.º bajo (ǎ), 4.º cae (à).') },
    { n: '2', text: T('3.º + 3.º se dice 2.º + 3.º.') },
    { n: '3', text: T('{不} (bù) suena bú ante un cuarto tono.') },
  ],
  notes: [
    { label: T('Dónde va la marca'), text: T('La marca va sobre {a} o {e}, si la hay: {好} (hǎo). En {ou} va sobre la {o}: {口} (kǒu). En los demás casos, sobre la última vocal: {水} (shuǐ).') },
  ],
  examples: [
    { text: '我与父原为一。', translit: 'Wǒ yǔ Fù yuán wéi yī.', gloss: T('Yo y el Padre somos uno.') },
    { text: '我们爱，因为神先爱我们。', translit: 'Wǒmen ài, yīnwèi Shén xiān ài wǒmen.', gloss: T('Nosotros amamos porque Dios nos amó primero.') },
    { text: '妈妈买马吗？', translit: 'Māma mǎi mǎ ma?', gloss: T('¿Mamá compra un caballo?') },
  ],
  tables: [
    { caption: T('La misma sílaba, cinco palabras'), head: [T('Tono'), 'Pinyin', T('Carácter'), T('Sentido')], rows: [[T('1.º, alto'), 'mā', '妈', T('madre')], [T('2.º, sube'), 'má', '麻', T('cáñamo')], [T('3.º, bajo'), 'mǎ', '马', T('caballo')], [T('4.º, cae'), 'mà', '骂', T('insultar')], [T('neutro'), 'ma', '吗', T('partícula de pregunta')]] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Cuál de estas palabras está en el cuarto tono?'), options: [T('卖 (mài)'), T('买 (mǎi)'), T('妈 (mā)')], answer: 0, explanation: T('La marca à señala la caída: {卖} (mài) «vender». {买} (mǎi) tiene el tercer tono.') },
  exercises: [
    { kind: 'fill', prompt: T('Escribe el número (1 a 4) del tono de {天} (tiān): ___'), answer: '1', hint: T('La marca es una línea recta.'), explanation: T('La línea recta sobre la vocal es el tono alto y plano.') },
    { kind: 'choose', prompt: T('¿Cómo se pronuncia {你好} (nǐ hǎo) al hablar?'), options: [T('ní hǎo'), T('nì hǎo'), T('nǐ háo')], answer: 0, explanation: T('Ante otro tercer tono, el primero sube como un segundo tono.') },
    { kind: 'match', prompt: T('Une la palabra con su sentido.'), pairs: [{ a: '买 (mǎi)', b: T('comprar') }, { a: '卖 (mài)', b: T('vender') }, { a: '主 (zhǔ)', b: T('Señor') }, { a: '住 (zhù)', b: T('habitar') }], answer: [0, 1, 2, 3], explanation: T('En cada par las letras son iguales, y el tono decide el sentido.') },
  ],
};
