import { C, T, V } from '../shared.mts';

export default {
  id: 3,
  title: T('Hiragana'),
  subtitle: T('あ (a), い (i), う (u), え (e), お (o)'),
  section: T('Escritura'),
  bibleRef: ['JHN.1.5'],
  body: C(`El {hiragana} tiene 46 letras básicas. Cada una es una vocal, una consonante con vocal, o el sonido {ん} (n).

## Lee por filas

La tabla sigue el orden a, i, u, e, o. En la fila de la k: {か} (ka), {き} (ki), {く} (ku), {け} (ke), {こ} (ko). Cuatro letras se salen de lo esperado: {し} (shi), {ち} (chi), {つ} (tsu), {ふ} (fu). La sh suena como en «show» del inglés.

## Dos rayitas y un circulito

Dos rayitas vuelven sonoro el sonido: {か} (ka) pasa a {が} (ga), {さ} (sa) a {ざ} (za), {た} (ta) a {だ} (da), {は} (ha) a {ば} (ba). El circulito hace p: {ぱ} (pa).

## Letras pequeñas

{ゃ}, {ゅ}, {ょ} pequeñas se unen a la letra anterior: {しゅ} (shu) es un solo tiempo. La {っ} pequeña es una pausa que dobla la consonante: {まって} (matte) «espera».

## Vocal larga

La o larga se escribe en general con {う}: {とうさん} (tōsan) «papá». En algunas palabras va con {お}: {おおきい} (ōkii) «grande».

## Tres letras especiales

Como partículas, es decir, palabritas que muestran la función del nombre, {は} se lee wa, {へ} se lee e, {を} se lee o.`),
  vocab: [
    V('やみ', 'やみ', 'yami, tinieblas'),
    V('わたし', 'わたし', 'watashi, yo'),
    V('あなた', 'あなた', 'anata, tú'),
    V('すべて', 'すべて', 'subete, todo'),
    V('ここ', 'ここ', 'koko, aquí'),
    V('はじめ', 'はじめ', 'hajime, principio'),
    V('しるし', 'しるし', 'shirushi, señal'),
    V('めぐみ', 'めぐみ', 'megumi, gracia'),
  ],
  rules: [
    { n: '1', text: T('El orden de las vocales es a, i, u, e, o.') },
    { n: '2', text: T('Dos rayitas: {か} (ka) pasa a {が} (ga).') },
    { n: '3', text: T('Como partículas: {は} (wa), {へ} (e), {を} (o).') },
  ],
  notes: [
    { label: T('La e seguida de i'), text: T('{えい} suele sonar como una e larga: {せんせい} (sensei) «maestro». En romaji mantenemos ei.') },
  ],
  examples: [
    { text: 'やみの中に輝いている', translit: 'Yami no naka ni kagayaite iru.', gloss: T('Brilla en las tinieblas.') },
    { text: 'かみ、しゅ、ひかり', translit: 'kami, shu, hikari.', gloss: T('Dios, Señor, luz.') },
    { text: 'めぐみ、まこと、しるし', translit: 'megumi, makoto, shirushi.', gloss: T('Gracia, verdad, señal.') },
  ],
  tables: [
    { caption: T('Las letras básicas, más ん (n)'), head: [T('Fila'), 'a', 'i', 'u', 'e', 'o'], rows: [[T('vocales'), 'あ a', 'い i', 'う u', 'え e', 'お o'], ['k', 'か ka', 'き ki', 'く ku', 'け ke', 'こ ko'], ['s', 'さ sa', 'し shi', 'す su', 'せ se', 'そ so'], ['t', 'た ta', 'ち chi', 'つ tsu', 'て te', 'と to'], ['n', 'な na', 'に ni', 'ぬ nu', 'ね ne', 'の no'], ['h', 'は ha', 'ひ hi', 'ふ fu', 'へ he', 'ほ ho'], ['m', 'ま ma', 'み mi', 'む mu', 'め me', 'も mo'], ['y', 'や ya', '·', 'ゆ yu', '·', 'よ yo'], ['r', 'ら ra', 'り ri', 'る ru', 'れ re', 'ろ ro'], ['w', 'わ wa', '·', '·', '·', 'を o']] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Cómo se lee {しゅ}, «Señor»?'), options: [T('shu'), T('shiyu'), T('su')], answer: 0, explanation: T('La {ゅ} pequeña se une a {し} (shi) y forma un solo tiempo.') },
  exercises: [
    { kind: 'fill', prompt: T('Escribe kami en hiragana, dos letras: ___'), answer: 'かみ', hint: T('Busca una en la fila de la k y otra en la fila de la m.'), explanation: T('{か} (ka) más {み} (mi) da {かみ} (kami).') },
    { kind: 'choose', prompt: T('Como partícula, {は} se lee:'), options: [T('wa'), T('ha'), T('ba')], answer: 0, explanation: T('Dentro de las palabras es ha; como partícula es wa.') },
    { kind: 'match', prompt: T('Une la letra con su sonido.'), pairs: [{ a: 'し', b: 'shi' }, { a: 'ち', b: 'chi' }, { a: 'つ', b: 'tsu' }, { a: 'ふ', b: 'fu' }], answer: [0, 1, 2, 3], explanation: T('Son las cuatro letras que rompen el patrón de su fila.') },
  ],
};
