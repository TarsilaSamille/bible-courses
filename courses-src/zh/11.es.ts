import { C, T, V } from '../shared.mts';

export default {
  id: 11,
  title: T('{了} (le), {过} (guo) y {着} (zhe)'),
  subtitle: T('耶稣哭了。'),
  section: T('El verbo'),
  bibleRef: ['JHN.11.35', 'MAT.4.17', 'MAT.12.3'],
  body: C(`El verbo chino no tiene pasado ni futuro. Lo que muestra, con palabritas de tono neutro, es cómo se presenta la acción: completa, vivida o en curso.

## {了} (le) después del verbo: acción completa

{他吃了饼} (tā chī le bǐng) «él comió el pan». La acción se ve entera. Muchas veces eso cae en el pasado, pero no siempre: en {明天我吃了饭就去} (míngtiān wǒ chī le fàn jiù qù), «mañana, después de comer, iré», la comida todavía no ha ocurrido.

## {了} (le) al final de la frase: algo cambió

{天国近了} (tiānguó jìn le) «el reino de los cielos se ha acercado»: antes no estaba cerca, ahora sí. {他病了} (tā bìng le) «se ha puesto enfermo».

## {过} (guo): ya ocurrió alguna vez

{我念过这本书} (wǒ niàn guo zhè běn shū) «he leído este libro». Habla de experiencia.

## {着} (zhe): la situación continúa

{他们跟着我} (tāmen gēnzhe wǒ) «ellos me siguen, me van siguiendo». La acción o el estado dura.

## Con {没有} (méiyǒu)

{没} (méi) y {没有} (méiyǒu) prescinden del {了} (le) de acción completa: {他没吃} (tā méi chī) «él no comió». En cambio {过} (guo) se queda: {他没念过} (tā méi niàn guo) «él nunca lo ha leído».`),
  vocab: [
    V('了', '了', 'acción completa; cambio (le)'),
    V('过', '过', 'experiencia (guo)'),
    V('着', '着', 'continuidad (zhe)'),
    V('哭', '哭', 'llorar (kū)'),
    V('念', '念', 'leer en voz alta, leer (niàn)'),
    V('近', '近', 'cerca (jìn)'),
    V('天国', '天国', 'reino de los cielos (tiānguó)'),
    V('明天', '明天', 'mañana (míngtiān)'),
    V('跟', '跟', 'seguir (gēn)'),
    V('病', '病', 'enfermar; enfermedad (bìng)'),
    V('已经', '已经', 'ya (yǐjīng)'),
  ],
  rules: [
    { n: '1', text: T('Verbo + {了} (le): la acción se ve completa.') },
    { n: '2', text: T('Frase + {了} (le): la situación cambió.') },
    { n: '3', text: T('Para negar el hecho: {没} (méi) + verbo, sin {了} (le).') },
  ],
  notes: [
    { label: T('{了} (le) no es obligatorio'), text: T('Un hecho pasado puede ir sin {了} (le). {神爱世人} (Shén ài shìrén) en Juan 3:16 habla de algo ya hecho, y no aparece ninguna palabrita.') },
  ],
  examples: [
    { text: '耶稣哭了。', translit: 'Yēsū kū le.', gloss: T('Jesús lloró.') },
    { text: '天国近了，你们应当悔改！', translit: 'Tiānguó jìn le, nǐmen yīngdāng huǐgǎi!', gloss: T('El reino de los cielos se ha acercado; ¡arrepentíos!') },
    { text: '你们没有念过吗？', translit: 'Nǐmen méiyǒu niàn guo ma?', gloss: T('¿Nunca lo habéis leído?') },
    { text: '他们也跟着我。', translit: 'Tāmen yě gēnzhe wǒ.', gloss: T('Ellos también me siguen.') },
  ],
  tables: [
    { caption: T('Las tres palabritas'), head: [T('Palabra'), T('Muestra'), T('Ejemplo'), T('Sentido')], rows: [['了 (le)', T('acción completa'), '他吃了饼 (tā chī le bǐng)', T('él comió el pan')], ['过 (guo)', T('experiencia'), '他念过这本书 (tā niàn guo zhè běn shū)', T('él ha leído este libro')], ['着 (zhe)', T('continuidad'), '他跟着我 (tā gēnzhe wǒ)', T('él me sigue')]] },
  ],
  exercise: { kind: 'choose', prompt: T('«Él no comió» es:'), options: [T('他没吃了 (tā méi chī le)'), T('他吃了 (tā chī le)'), T('他没吃 (tā méi chī)')], answer: 2, explanation: T('Con {没} (méi) el hecho no ocurrió, y por eso no cabe el {了} (le) de acción completa.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa Juan 11:35: «耶稣哭___。» («Jesús lloró.»)'), answer: '了', hint: T('La acción se ve como completa.'), explanation: T('{了} (le) presenta el llanto como un hecho entero.') },
    { kind: 'choose', prompt: T('¿Qué muestra {了} (le) en {天国近了} (tiānguó jìn le)?'), options: [T('que la frase es una pregunta'), T('que el sujeto está en plural'), T('que la situación cambió')], answer: 2, explanation: T('Al final de la frase, {了} (le) indica una situación nueva: ahora está cerca.') },
    { kind: 'match', prompt: T('Une la forma con su sentido.'), pairs: [{ a: '吃了 (chī le)', b: T('comió') }, { a: '吃过 (chī guo)', b: T('ha comido alguna vez') }, { a: '没吃 (méi chī)', b: T('no comió') }, { a: '不吃 (bù chī)', b: T('no quiere comer') }], answer: [0, 1, 2, 3], explanation: T('{了} (le) y {过} (guo) van después del verbo; las negaciones, antes.') },
  ],
};
