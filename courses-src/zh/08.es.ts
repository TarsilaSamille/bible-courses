import { C, T, V } from '../shared.mts';

export default {
  id: 8,
  title: T('El orden de las palabras'),
  subtitle: T('神爱世人。'),
  section: T('La frase'),
  bibleRef: ['JHN.3.16', 'JHN.14.4', 'JHN.3.2'],
  body: C(`Como las palabras no cambian de forma, la posición muestra quién hace qué.

## Sujeto, verbo, objeto

El orden básico es el mismo del español: {神爱世人} (Shén ài shìrén) «Dios ama a la gente del mundo». {他爱我} (tā ài wǒ) es «él me ama» y {我爱他} (wǒ ài tā) es «yo lo amo». El pronombre objeto va normalmente después del verbo, y no antes, como nuestro «me».

## Tiempo y lugar antes del verbo

Cuándo y dónde ocurre la acción van antes del verbo: {我今天在家看书} (wǒ jīntiān zài jiā kàn shū) «hoy leo en casa». La palabra de tiempo puede ir antes o después del sujeto: {今天我…} (jīntiān wǒ …) o {我今天…} (wǒ jīntiān …). En español esas palabras van a menudo al final; en chino, no.

En Juan 3:2, Nicodemo {夜里来见耶稣} (yèlǐ lái jiàn Yēsū): «de noche», «viene a ver», «a Jesús».

## El tema delante

Al chino le gusta poner primero el tema, aquello de lo que se habla, y luego el comentario. En Juan 14:4, {那条路，你们也知道} (nà tiáo lù, nǐmen yě zhīdào) es, al pie de la letra, «aquel camino, vosotros también lo conocéis». El objeto pasó al frente, y la coma muestra la pausa.`),
  vocab: [
    V('世人', '世人', 'gente del mundo (shìrén)'),
    V('今天', '今天', 'hoy (jīntiān)'),
    V('今日', '今日', 'hoy (literario) (jīnrì)'),
    V('夜里', '夜里', 'de noche (yèlǐ)'),
    V('家', '家', 'casa, familia (jiā)'),
    V('看', '看', 'mirar, leer (kàn)'),
    V('见', '见', 'ver, encontrarse con (jiàn)'),
    V('知道', '知道', 'saber, conocer (zhīdào)'),
    V('路', '路', 'camino (lù)'),
    V('和', '和', 'y, con (entre nombres) (hé)'),
  ],
  rules: [
    { n: '1', text: T('Sujeto + tiempo + lugar + verbo + objeto.') },
    { n: '2', text: T('El pronombre objeto va después del verbo.') },
    { n: '3', text: T('El tema puede ir delante, seguido de coma.') },
  ],
  notes: [
    { label: T('La palabra {和} (hé)'), text: T('{和} (hé) une nombres: {耶稣和门徒} (Yēsū hé méntú) «Jesús y los discípulos». Entre dos frases no se pone {和} (hé); basta la coma.') },
  ],
  examples: [
    { text: '神爱世人', translit: 'Shén ài shìrén', gloss: T('Dios ama a la gente del mundo.') },
    { text: '我往哪里去，你们知道；那条路，你们也知道', translit: 'Wǒ wǎng nǎlǐ qù, nǐmen zhīdào; nà tiáo lù, nǐmen yě zhīdào', gloss: T('Adónde voy, vosotros lo sabéis; aquel camino, también lo conocéis.') },
    { text: '我认识我的羊，我的羊也认识我', translit: 'Wǒ rènshi wǒ de yáng, wǒ de yáng yě rènshi wǒ', gloss: T('Yo conozco a mis ovejas, y mis ovejas me conocen.') },
    { text: '他今天在家。', translit: 'Tā jīntiān zài jiā.', gloss: T('Hoy él está en casa.') },
  ],
  tables: [
    { caption: T('La frase en orden'), head: [T('Sujeto'), T('Tiempo'), T('Lugar'), T('Verbo y objeto')], rows: [['我 (wǒ)', '今天 (jīntiān)', '在家 (zài jiā)', '看书 (kàn shū)'], [T('yo'), T('hoy'), T('en casa'), T('leo un libro')]] },
  ],
  exercise: { kind: 'choose', prompt: T('«Él me ama» es:'), options: [T('我爱他 (wǒ ài tā)'), T('他我爱 (tā wǒ ài)'), T('他爱我 (tā ài wǒ)')], answer: 2, explanation: T('Quien ama va antes del verbo; quien es amado, después.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa Juan 3:16 con «gente del mundo»: «神爱___»'), answer: '世人', hint: T('Dos caracteres; el último es «persona».'), explanation: T('El objeto va después del verbo {爱} (ài).') },
    { kind: 'choose', prompt: T('¿Dónde se pone {今天} (jīntiān) en {我看书} (wǒ kàn shū)?'), options: [T('después de 书 (shū)'), T('entre 看 (kàn) y 书 (shū)'), T('antes de 看 (kàn)')], answer: 2, explanation: T('La palabra de tiempo va antes del verbo: {我今天看书} (wǒ jīntiān kàn shū).') },
    { kind: 'match', prompt: T('Une la frase con su sentido.'), pairs: [{ a: '我爱他 (wǒ ài tā)', b: T('yo lo amo') }, { a: '他爱我 (tā ài wǒ)', b: T('él me ama') }, { a: '神爱我们 (Shén ài wǒmen)', b: T('Dios nos ama') }, { a: '我们爱神 (wǒmen ài Shén)', b: T('nosotros amamos a Dios') }], answer: [0, 1, 2, 3], explanation: T('Solo la posición muestra quién ama y quién es amado.') },
  ],
};
