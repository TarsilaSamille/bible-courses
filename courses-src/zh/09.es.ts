import { C, T, V } from '../shared.mts';

export default {
  id: 9,
  title: T('Los verbos más usados'),
  subtitle: T('有 · 来 · 去 · 说 · 听 · 信'),
  section: T('El verbo'),
  bibleRef: ['JHN.10.27', 'JHN.10.28', 'JHN.14.1'],
  body: C(`El verbo chino tiene una sola forma. {我信} (wǒ xìn), {你信} (nǐ xìn), {他们信} (tāmen xìn): «creo», «crees», «creen». Quién actúa se ve por el sujeto, y el tiempo, por el contexto.

## {有} (yǒu): tener y haber

Con una persona delante, es «tener»: {我有书} (wǒ yǒu shū) «tengo un libro». Sin nadie delante, o con un lugar, es «haber»: {有光} (yǒu guāng) «hay luz».

## Venir e ir

{来} (lái) es «venir» hacia quien habla; {去} (qù) es «ir» lejos.

## Intentar y lograr

{看} (kàn) es «mirar» y {听} (tīng) es «escuchar». Con {见} (jiàn) al final, el acto da resultado: {看见} (kànjiàn) «ver», {听见} (tīngjiàn) «oír». Se puede mirar sin ver.

## {给} (gěi): dar a alguien

Quien recibe va justo después del verbo, y luego va la cosa: {我给你水} (wǒ gěi nǐ shuǐ) «te doy agua».

## Verbo y objeto juntos

Algunos verbos piden un objeto aunque no se diga cuál. «Comer», sin decir qué, es {吃饭} (chī fàn), al pie de la letra «comer arroz».`),
  vocab: [
    V('有', '有', 'tener, haber (yǒu)'),
    V('来', '来', 'venir (lái)'),
    V('去', '去', 'ir (qù)'),
    V('说', '说', 'decir (shuō)'),
    V('听', '听', 'escuchar (tīng)'),
    V('听见', '听见', 'oír (tīngjiàn)'),
    V('看见', '看见', 'ver (kànjiàn)'),
    V('信', '信', 'creer (xìn)'),
    V('喝', '喝', 'beber (hē)'),
    V('给', '给', 'dar (gěi)'),
    V('声音', '声音', 'voz, sonido (shēngyīn)'),
    V('永生', '永生', 'vida eterna (yǒngshēng)'),
  ],
  rules: [
    { n: '1', text: T('El verbo tiene la misma forma para todas las personas.') },
    { n: '2', text: T('{看见} (kànjiàn), {听见} (tīngjiàn): {见} (jiàn) indica que se logró percibir.') },
    { n: '3', text: T('{给} (gěi) + persona + cosa.') },
  ],
  notes: [
    { label: T('{听} (tīng) también es obedecer'), text: T('En {听你的话} (tīng nǐ de huà), «escuchar tus palabras», {听} (tīng) puede querer decir «obedecer», como en «hazme caso».') },
  ],
  examples: [
    { text: '我的羊听我的声音，我也认识他们，他们也跟着我。', translit: 'Wǒ de yáng tīng wǒ de shēngyīn, wǒ yě rènshi tāmen, tāmen yě gēnzhe wǒ.', gloss: T('Mis ovejas escuchan mi voz; yo las conozco, y ellas me siguen.') },
    { text: '你们信神，也当信我。', translit: 'Nǐmen xìn Shén, yě dāng xìn wǒ.', gloss: T('Creéis en Dios; creed también en mí.') },
    { text: '神说：“要有光”，就有了光。', translit: 'Shén shuō: "Yào yǒu guāng", jiù yǒu le guāng.', gloss: T('Dios dijo: «Haya luz», y hubo luz.') },
    { text: '请你给我水喝。', translit: 'Qǐng nǐ gěi wǒ shuǐ hē.', gloss: T('Por favor, dame agua para beber.') },
  ],
  tables: [
    { caption: T('Mirar y ver'), head: [T('Acto'), T('Sentido'), T('Resultado'), T('Sentido')], rows: [['看 (kàn)', T('mirar'), '看见 (kànjiàn)', T('ver')], ['听 (tīng)', T('escuchar'), '听见 (tīngjiàn)', T('oír')]] },
  ],
  exercise: { kind: 'choose', prompt: T('«Te doy agua» es:'), options: [T('我给你水 (wǒ gěi nǐ shuǐ)'), T('我你给水 (wǒ nǐ gěi shuǐ)'), T('你给我水 (nǐ gěi wǒ shuǐ)')], answer: 0, explanation: T('Quien da va antes de {给} (gěi); quien recibe, justo después.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa Juan 14:1 con «creer»: «你们___神» («vosotros creéis en Dios»).'), answer: '信', hint: T('Un carácter: «persona» a la izquierda, «habla» a la derecha.'), explanation: T('{信} (xìn) va directamente antes del objeto, sin preposición.') },
    { kind: 'choose', prompt: T('En {有光} (yǒu guāng), {有} (yǒu) quiere decir:'), options: [T('haber'), T('ser'), T('ver')], answer: 0, explanation: T('No hay dueño de la luz antes del verbo; por eso es «haber», no «tener».') },
    { kind: 'match', prompt: T('Une el verbo con su sentido.'), pairs: [{ a: '来 (lái)', b: T('venir') }, { a: '去 (qù)', b: T('ir') }, { a: '说 (shuō)', b: T('decir') }, { a: '喝 (hē)', b: T('beber') }], answer: [0, 1, 2, 3], explanation: T('{喝} (hē) tiene {口} (kǒu) «boca» a la izquierda, una pista del sentido.') },
  ],
};
