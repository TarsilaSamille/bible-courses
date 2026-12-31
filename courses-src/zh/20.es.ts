import { C, T, V } from '../shared.mts';

export default {
  id: 20,
  title: T('Días, meses y horas'),
  subtitle: T('年 · 月 · 日 · 今天'),
  section: T('Números y tiempo'),
  bibleRef: ['GEN.1.5', 'GEN.1.31', 'JHN.4.40', 'HEB.13.8'],
  body: C(`El chino cuenta el tiempo de mayor a menor: año, mes, día, hora.

## La fecha

{二〇二六年十二月二十二日} (èr líng èr liù nián shí'èryuè èrshí'èr rì) es 22 de diciembre de 2026. El año se lee cifra por cifra. Los meses son números: {一月} (yīyuè) «enero», {二月} (èryuè) «febrero», hasta {十二月} (shí'èryuè).

## La semana

{星期} (xīngqī) es «semana». De lunes a sábado se añade de uno a seis: {星期一} (xīngqīyī) «lunes». Domingo es {星期日} (xīngqīrì) o {星期天} (xīngqītiān).

## Día: {日} (rì) y {天} (tiān)

{日} (rì) aparece en las fechas y en la Biblia: {第三日} (dì-sān rì) «el tercer día». En el habla se cuenta con {天} (tiān): {两天} (liǎng tiān) «dos días». {年} (nián) y {天} (tiān) no necesitan clasificador; {月} (yuè), al contar, pide {个} (gè): {三个月} (sān gè yuè) «tres meses».

## Hora

{三点} (sān diǎn) es «las tres» en el reloj. {三个小时} (sān gè xiǎoshí) es la duración de tres horas.

## Cuándo y cuánto tiempo

«Cuándo» va antes del verbo: {他今天来} (tā jīntiān lái). «Cuánto tiempo» va después: {他住了两天} (tā zhù le liǎng tiān) «él se quedó dos días».`),
  vocab: [
    V('年', '年', 'año (nián)'),
    V('月', '月', 'mes (yuè)'),
    V('日', '日', 'día (escrito) (rì)'),
    V('天', '天', 'día (hablado) (tiān)'),
    V('星期', '星期', 'semana (xīngqī)'),
    V('点', '点', 'hora del reloj (diǎn)'),
    V('小时', '小时', 'hora (duración) (xiǎoshí)'),
    V('昨日', '昨日', 'ayer (literario; en el habla, 昨天 zuótiān) (zuórì)'),
    V('明天', '明天', 'mañana (míngtiān)'),
    V('早晨', '早晨', 'mañana (parte del día) (zǎochen)'),
    V('晚上', '晚上', 'noche (wǎnshang)'),
    V('岁', '岁', 'años de edad (suì)'),
  ],
  rules: [
    { n: '1', text: T('De mayor a menor: año, mes, día, hora.') },
    { n: '2', text: T('Cuándo: antes del verbo. Cuánto tiempo: después del verbo.') },
    { n: '3', text: T('{三月} (sānyuè) es «marzo»; {三个月} (sān gè yuè) son «tres meses».') },
  ],
  notes: [
    { label: T('La edad'), text: T('La edad se dice con {岁} (suì), sin {是} (shì) ni «tener»: {他三十岁} (tā sānshí suì) «él tiene treinta años».') },
  ],
  examples: [
    { text: '有晚上，有早晨，这是头一日。', translit: 'Yǒu wǎnshang, yǒu zǎochen, zhè shì tóu yī rì.', gloss: T('Hubo tarde y hubo mañana: este fue el primer día.') },
    { text: '他便在那里住了两天。', translit: 'Tā biàn zài nàlǐ zhù le liǎng tiān.', gloss: T('Y él se quedó allí dos días.') },
    { text: '耶稣基督昨日、今日、一直到永远，是一样的。', translit: 'Yēsū Jīdū zuórì, jīnrì, yīzhí dào yǒngyuǎn, shì yīyàng de.', gloss: T('Jesucristo es el mismo ayer, hoy y siempre.') },
  ],
  tables: [
    { caption: T('Punto en el tiempo y duración'), head: [T('Cuándo'), T('Sentido'), T('Cuánto tiempo'), T('Sentido')], rows: [['三月 (sānyuè)', T('marzo'), '三个月 (sān gè yuè)', T('tres meses')], ['三日 (sān rì)', T('el día tres'), '三天 (sān tiān)', T('tres días')], ['三点 (sān diǎn)', T('las tres'), '三个小时 (sān gè xiǎoshí)', T('tres horas')]] },
  ],
  exercise: { kind: 'choose', prompt: T('«Tres meses» (duración) es:'), options: [T('三月 (sānyuè)'), T('月三个 (yuè sān gè)'), T('三个月 (sān gè yuè)')], answer: 2, explanation: T('Para contar meses se pone {个} (gè); sin él, {三月} (sānyuè) es el mes de marzo.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa Juan 4:40 con la palabra «día» que se usa para contar: «他便在那里住了两___» («él se quedó allí dos días»).'), answer: '天', hint: T('El mismo carácter significa «cielo».'), explanation: T('{两天} (liǎng tiān) es la duración, y por eso va después del verbo {住} (zhù).') },
    { kind: 'choose', prompt: T('¿En qué orden se escribe la fecha?'), options: [T('día, mes, año'), T('mes, día, año'), T('año, mes, día')], answer: 2, explanation: T('Va de mayor a menor: {年} (nián), {月} (yuè), {日} (rì).') },
    { kind: 'match', prompt: T('Une la palabra con su sentido.'), pairs: [{ a: '今天 (jīntiān)', b: T('hoy') }, { a: '明天 (míngtiān)', b: T('mañana') }, { a: '昨日 (zuórì)', b: T('ayer') }, { a: '早晨 (zǎochen)', b: T('la mañana (parte del día)') }], answer: [0, 1, 2, 3], explanation: T('{天} (tiān) y {日} (rì) quieren decir «día» en las tres primeras.') },
  ],
};
