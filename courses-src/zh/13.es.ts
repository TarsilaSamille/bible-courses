import { C, T, V } from '../shared.mts';

export default {
  id: 13,
  title: T('Unir frases: {因为} (yīnwèi), {所以} (suǒyǐ), {但} (dàn), {而} (ér)'),
  subtitle: T('因为 · 所以 · 但 · 却 · 而'),
  section: T('La frase'),
  bibleRef: ['1JN.4.19', 'JHN.4.24', 'LUK.15.24', 'MAT.5.3'],
  body: C(`En chino dos frases pueden ir una al lado de otra con solo una coma. Cuando se quiere mostrar la relación entre ellas, se usan estas palabras.

## Causa y resultado

{因为} (yīnwèi) es «porque» y {所以} (suǒyǐ) es «por eso». En español se usa solo una de las dos; en chino pueden ir juntas: {因为他病了，所以他没有来} (yīnwèi tā bìng le, suǒyǐ tā méiyǒu lái) «él no vino porque se enfermó». También se puede usar una sola.

La causa puede ir después, como en 1 Juan 4:19.

## Contraste

{但} (dàn) y {但是} (dànshì) son «pero» y abren la segunda frase. {却} (què) es «sin embargo» y tiene otro lugar: va después del sujeto, junto al verbo. {黑暗却不接受光} (hēi'àn què bù jiēshòu guāng): primero «las tinieblas», después {却} (què).

## {而} (ér)

{而} (ér) es de la lengua escrita. Une verbos o adjetivos y puede sumar u oponer, según el sentido. {死而复活} (sǐ ér fùhuó) es «morir y volver a vivir»: ahí hay contraste.

## Atención

{和} (hé) une nombres. Para unir frases no uses {和} (hé): usa la coma o una de las palabras de arriba.`),
  vocab: [
    V('因为', '因为', 'porque (yīnwèi)'),
    V('所以', '所以', 'por eso (suǒyǐ)'),
    V('但', '但', 'pero (dàn)'),
    V('但是', '但是', 'pero (dànshì)'),
    V('却', '却', 'sin embargo (què)'),
    V('而', '而', 'y; pero (escrito) (ér)'),
    V('或', '或', 'o (huò)'),
    V('死', '死', 'morir (sǐ)'),
    V('复活', '复活', 'resucitar (fùhuó)'),
    V('有福', '有福', 'ser dichoso, bendito (yǒu fú)'),
    V('虚心', '虚心', 'humilde, sin orgullo (xūxīn)'),
  ],
  rules: [
    { n: '1', text: T('{因为} (yīnwèi) y {所以} (suǒyǐ) pueden aparecer juntos en la misma frase.') },
    { n: '2', text: T('{但} (dàn) abre la frase; {却} (què) va después del sujeto.') },
    { n: '3', text: T('{和} (hé) une nombres, no frases.') },
  ],
  notes: [
    { label: T('Las bienaventuranzas'), text: T('En Mateo 5:3-10 cada versículo tiene el mismo molde: «… {有福了} (yǒu fú le) {因为} (yīnwèi)…». Primero va quién es dichoso, después la razón.') },
  ],
  examples: [
    { text: '虚心的人有福了！因为天国是他们的。', translit: 'Xūxīn de rén yǒu fú le! Yīnwèi tiānguó shì tāmen de.', gloss: T('Dichosos los humildes, porque el reino de los cielos es de ellos.') },
    { text: '神是个灵…所以拜他的必须用心灵和诚实拜他。', translit: 'Shén shì gè líng… suǒyǐ bài tā de bìxū yòng xīnlíng hé chéngshí bài tā.', gloss: T('Dios es espíritu; por eso quienes lo adoran deben adorarlo en espíritu y sinceridad.') },
    { text: '我这个儿子是死而复活，失而又得的。', translit: 'Wǒ zhège érzi shì sǐ ér fùhuó, shī ér yòu dé de.', gloss: T('Este hijo mío estaba muerto y volvió a vivir, estaba perdido y fue hallado.') },
  ],
  tables: [
    { caption: T('Palabras que unen'), head: [T('Palabra'), T('Sentido'), T('Lugar')], rows: [['因为 (yīnwèi)', T('porque'), T('antes de la causa')], ['所以 (suǒyǐ)', T('por eso'), T('antes del resultado')], ['但 (dàn)', T('pero'), T('al comienzo de la segunda frase')], ['却 (què)', T('sin embargo'), T('después del sujeto')], ['和 (hé)', T('y, con'), T('entre nombres')]] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Dónde va {却} (què) en «las tinieblas, sin embargo, no aceptan la luz»?'), options: [T('antes de 黑暗 (hēi\'àn)'), T('después de 黑暗 (hēi\'àn)'), T('al final de la frase')], answer: 1, explanation: T('{却} (què) es un adverbio: va después del sujeto y antes del verbo.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa con «por eso», la palabra que forma pareja con {因为} (yīnwèi): «因为他病了，___他没有来。»'), answer: '所以', hint: T('Tiene dos caracteres.'), explanation: T('La primera parte da la causa con {因为} (yīnwèi); la segunda da el resultado con {所以} (suǒyǐ).') },
    { kind: 'choose', prompt: T('¿Cuál de estas usa bien {和} (hé)?'), options: [T('他来和我去 (tā lái hé wǒ qù)'), T('耶稣和门徒 (Yēsū hé méntú)'), T('他病了和没有来 (tā bìng le hé méiyǒu lái)')], answer: 1, explanation: T('{和} (hé) une dos nombres. Entre dos frases se usa la coma u otra palabra de enlace.') },
    { kind: 'match', prompt: T('Une la palabra con su sentido.'), pairs: [{ a: '因为 (yīnwèi)', b: T('porque') }, { a: '所以 (suǒyǐ)', b: T('por eso') }, { a: '但是 (dànshì)', b: T('pero') }, { a: '或 (huò)', b: T('o') }], answer: [0, 1, 2, 3], explanation: T('Las dos primeras muestran causa y resultado; {但是} (dànshì) muestra contraste y {或} (huò) da una opción.') },
  ],
};
