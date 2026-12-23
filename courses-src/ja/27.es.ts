import { C, T, V } from '../shared.mts';

export default {
  id: 27,
  title: T('に (ni) y へ (e)'),
  subtitle: T('家にいる (ie ni iru), 父のところへ (chichi no tokoro e)'),
  section: T('Partículas'),
  bibleRef: ['GEN.12.1', 'LUK.15.18', 'JHN.2.1'],
  body: C(`{に} (ni) marca un punto: un lugar, una hora, una persona. {へ}, que como partícula se lee e, marca la dirección.

## {に} con lugar

Dónde está algo: {家にいる} (ie ni iru) «estar en casa». Adónde se llega: {地に行く} (chi ni iku) «ir a la tierra».

## {に} con tiempo

Hora y fecha fijas: {三時に} (sanji ni) «a las tres», {三日目に} (mikkame ni) «al tercer día». Palabras como {今日} (kyō) «hoy» en general van sin partícula.

## {に} con persona

A quién se da o se dice: {子供に与える} (kodomo ni ataeru) «dar al niño».

## {に} con resultado

{なる} (naru) «llegar a ser» pide {に}: {王になる} (ō ni naru) «llegar a ser rey».

## {へ} (e)

{へ} señala el rumbo: {父のところへ帰る} (chichi no tokoro e kaeru) «volver a donde está el padre». Con verbos de ir y venir, {に} y {へ} sirven muchas veces los dos. Para decir dónde está algo, solo {に}.

Antes de {の} (no) se usa {へ}: {神への愛} (Kami e no ai) «el amor a Dios».`),
  vocab: [
    V('に', 'に', 'ni, en, a'),
    V('へ', 'へ', 'e, hacia, a'),
    V('なる', 'なる', 'naru, llegar a ser'),
    V('家', '家', 'ie, casa'),
    V('示す', '示す', 'shimesu, mostrar'),
    V('三日目', '三日目', 'mikkame, tercer día'),
    V('婚礼', '婚礼', 'konrei, boda'),
    V('王', '王', 'ō, rey'),
  ],
  rules: [
    { n: '1', text: T('Dónde está algo: {に} (ni).') },
    { n: '2', text: T('Hora fija: {に} (ni).') },
    { n: '3', text: T('Dirección: {へ} (e); también antes de {の} (no).') },
  ],
  notes: [
    { label: T('Al comienzo de una carta'), text: T('Después del nombre de quien recibe, la carta lleva {へ} (e): {ヨハネへ} (Yohane e) «para Juan». Muchas cartas del Nuevo Testamento en japonés lo hacen así.') },
  ],
  examples: [
    { text: 'わたしが示す地に行きなさい', translit: 'Watashi ga shimesu chi ni ikinasai.', gloss: T('Ve a la tierra que yo mostraré.') },
    { text: '三日目にガリラヤのカナに婚礼があって', translit: 'Mikkame ni Gariraya no Kana ni konrei ga atte.', gloss: T('Al tercer día hubo una boda en Caná de Galilea.') },
    { text: '立って、父のところへ帰って', translit: 'Tatte, chichi no tokoro e kaette.', gloss: T('Me levantaré, volveré a mi padre y…') },
  ],
  tables: [
    { caption: T('Los usos de に (ni)'), head: [T('Uso'), T('Ejemplo'), T('Sentido')], rows: [[T('lugar'), '家にいる (ie ni iru)', T('estar en casa')], [T('destino'), '町に行く (machi ni iku)', T('ir a la ciudad')], [T('hora'), '三時に来る (sanji ni kuru)', T('venir a las tres')], [T('persona'), '子供に与える (kodomo ni ataeru)', T('dar al niño')], [T('resultado'), '王になる (ō ni naru)', T('llegar a ser rey')]] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Cómo se dice «hay agua en la casa»?'), options: [T('家に水がある (ie ni mizu ga aru)'), T('家へ水がある (ie e mizu ga aru)'), T('家を水がある (ie o mizu ga aru)')], answer: 0, explanation: T('Para decir dónde está algo se usa {に} (ni); {へ} (e) es dirección.') },
  exercises: [
    { kind: 'fill', prompt: T('«Viene a las tres»: {三時} (sanji) ___ {来ます} (kimasu). Una letra de hiragana.'), answer: 'に', hint: T('La hora fija es un punto en el tiempo.'), explanation: T('La hora fija lleva {に} (ni).') },
    { kind: 'choose', prompt: T('¿Cómo se dice «el amor a Dios»?'), options: [T('神への愛 (Kami e no ai)'), T('神にの愛 (Kami ni no ai)'), T('愛への神 (ai e no kami)')], answer: 0, explanation: T('Antes de {の} (no) la dirección se dice con {へ} (e), y la palabra principal, {愛} (ai), va al final.') },
    { kind: 'match', prompt: T('¿Qué marca {に} (ni) en cada frase?'), pairs: [{ a: '家にいる (ie ni iru)', b: T('lugar donde está') }, { a: '三時に来る (sanji ni kuru)', b: T('hora') }, { a: '子供に与える (kodomo ni ataeru)', b: T('quien recibe') }, { a: '王になる (ō ni naru)', b: T('resultado') }], answer: [0, 1, 2, 3], explanation: T('El verbo y el nombre muestran cuál de los usos está en la frase.') },
  ],
};
