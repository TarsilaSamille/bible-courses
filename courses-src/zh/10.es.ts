import { C, T, V } from '../shared.mts';

export default {
  id: 10,
  title: T('Negar: {不} (bù) y {没} (méi)'),
  subtitle: T('我不怕。他没有来。'),
  section: T('El verbo'),
  bibleRef: ['JHN.1.5', 'JHN.2.3', 'JHN.2.4', 'LUK.1.30'],
  body: C(`El chino tiene dos negaciones principales, y las dos van antes del verbo.

## {不} (bù)

{不} (bù) niega lo general, el presente, el futuro o la voluntad: {我不怕} (wǒ bù pà) «no temo», {他不来} (tā bù lái) «él no viene» o «no quiere venir». Niega también {是} (shì) y los adjetivos: {他不是我的朋友} (tā bù shì wǒ de péngyou) «él no es mi amigo», {不好} (bù hǎo) «no es bueno».

## {没} (méi) y {没有} (méiyǒu)

{没} (méi) es la negación de {有} (yǒu) «tener, haber»: {我没有书} (wǒ méiyǒu shū) «no tengo libro». No se dice {不} (bù) con {有} (yǒu).

Ante otro verbo, {没} (méi) o {没有} (méiyǒu) dice que algo no ocurrió: {他没有来} (tā méiyǒu lái) «él no vino».

## La misma frase, dos sentidos

{他不吃} (tā bù chī) es «él no come» o «no quiere comer». {他没吃} (tā méi chī) es «él no comió».

## Prohibir

{不要} (bùyào) es «no hagas»: {不要怕} (bùyào pà) «no temas». {不可} (bùkě) es más solemne, común en los mandamientos: {不可杀人} (bùkě shā rén) «no matarás».

## Todavía no

{还没有} (hái méiyǒu) es «todavía no»: {时候还没有到} (shíhou hái méiyǒu dào) «la hora todavía no ha llegado».`),
  vocab: [
    V('不', '不', 'no (bù)'),
    V('没', '没', 'no (pasado; con 有 yǒu) (méi)'),
    V('没有', '没有', 'no tener, no haber (méiyǒu)'),
    V('不要', '不要', 'no (orden) (bùyào)'),
    V('不可', '不可', 'no se debe (bùkě)'),
    V('还', '还', 'todavía (hái)'),
    V('黑暗', '黑暗', 'tinieblas (hēi\'àn)'),
    V('却', '却', 'pero, sin embargo (què)'),
    V('接受', '接受', 'aceptar, recibir (jiēshòu)'),
    V('时候', '时候', 'hora, momento (shíhou)'),
    V('到', '到', 'llegar (dào)'),
    V('朋友', '朋友', 'amigo (péngyou)'),
  ],
  rules: [
    { n: '1', text: T('{不} (bù) + verbo o adjetivo: presente, futuro, voluntad, costumbre.') },
    { n: '2', text: T('{没} (méi) o {没有} (méiyǒu) + verbo: no ocurrió.') },
    { n: '3', text: T('{有} (yǒu) se niega con {没} (méi).') },
  ],
  notes: [
    { label: T('El tono de {不} (bù)'), text: T('En {不是} (bù shì) y {不要} (bùyào) el segundo carácter tiene el cuarto tono, y por eso {不} (bù) suena bú. En {不可} (bùkě) y {不怕} (bù pà) mira el tono siguiente: {可} (kě) tiene el tercero, {怕} (pà) el cuarto.') },
  ],
  examples: [
    { text: '黑暗却不接受光。', translit: 'Hēi\'àn què bù jiēshòu guāng.', gloss: T('Pero las tinieblas no aceptan la luz.') },
    { text: '他们没有酒了。', translit: 'Tāmen méiyǒu jiǔ le.', gloss: T('Ya no tienen vino.') },
    { text: '我的时候还没有到。', translit: 'Wǒ de shíhou hái méiyǒu dào.', gloss: T('Mi hora todavía no ha llegado.') },
    { text: '马利亚，不要怕！', translit: 'Mǎlìyà, bùyào pà!', gloss: T('¡María, no temas!') },
  ],
  tables: [
    { caption: T('{不} (bù) o {没} (méi)'), head: [T('Frase'), 'Pinyin', T('Sentido')], rows: [['他不来。', 'Tā bù lái.', T('él no viene')], ['他没有来。', 'Tā méiyǒu lái.', T('él no vino')], ['他没有书。', 'Tā méiyǒu shū.', T('él no tiene libro')], ['他不是门徒。', 'Tā bù shì méntú.', T('él no es discípulo')]] },
  ],
  exercise: { kind: 'choose', prompt: T('«Él no vino» (el hecho no ocurrió) es:'), options: [T('他不来 (tā bù lái)'), T('他没有来 (tā méiyǒu lái)'), T('他不要来 (tā bùyào lái)')], answer: 1, explanation: T('{没有} (méiyǒu) ante el verbo niega un hecho pasado. {不} (bù) habla del presente, del futuro o de la voluntad.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa Juan 1:5: «黑暗却___接受光» («las tinieblas no aceptan la luz»).'), answer: '不', hint: T('La frase está en presente; un carácter.'), explanation: T('{不} (bù) niega el presente o la voluntad: no la aceptan.') },
    { kind: 'choose', prompt: T('¿Cuál es la negación de {我有书} (wǒ yǒu shū)?'), options: [T('我不有书 (wǒ bù yǒu shū)'), T('我没有书 (wǒ méiyǒu shū)'), T('我不是书 (wǒ bù shì shū)')], answer: 1, explanation: T('El verbo {有} (yǒu) solo acepta {没} (méi).') },
    { kind: 'match', prompt: T('Une la negación con su sentido.'), pairs: [{ a: '不是 (bù shì)', b: T('no es') }, { a: '没有 (méiyǒu)', b: T('no tener') }, { a: '不要 (bùyào)', b: T('no hagas') }, { a: '还没有 (hái méiyǒu)', b: T('todavía no') }], answer: [0, 1, 2, 3], explanation: T('{没} (méi) va con {有} (yǒu), y {还} (hái) añade «todavía».') },
  ],
};
