import { C, T, V } from '../shared.mts';

export default {
  id: 7,
  title: T('El verbo {是} (shì) y la frase con adjetivo'),
  subtitle: T('我是好牧人。'),
  section: T('La frase'),
  bibleRef: ['JHN.10.11', '1JN.4.8', '1CO.13.4'],
  body: C(`{是} (shì) une dos nombres: A {是} (shì) B. No cambia con la persona ni con el tiempo: sirve para «soy», «eres», «es», «era».

## Nombre con nombre

{我是好牧人} (wǒ shì hǎo mùrén) «yo soy el buen pastor». No hay artículo: {好牧人} (hǎo mùrén) puede ser «un buen pastor» o «el buen pastor», y el contexto decide.

## Más fuerza

{就是} (jiù shì) afirma con firmeza que son la misma cosa: {道就是神} (dào jiù shì Shén) «la Palabra es Dios».

## Con adjetivo, sin {是} (shì)

Cuando se describe con un adjetivo, lo normal es no usar {是} (shì). El adjetivo ya hace el papel del verbo, con {很} (hěn) delante: {山很高} (shān hěn gāo) «el monte es alto». {很} (hěn) quiere decir «muy», pero aquí, sin fuerza en la voz, casi solo completa la frase. En la Biblia aparece también {甚} (shèn) «muy», más literario.

## Una excepción aparente

En 1 Corintios 13:4 leemos {爱是恒久忍耐} (ài shì héngjiǔ rěnnài) «el amor es paciente por mucho tiempo». Allí {是} (shì) destaca lo que el amor es. En una descripción simple y neutra, prefiere {很} (hěn).`),
  vocab: [
    V('是', '是', 'ser (shì)'),
    V('就是', '就是', 'es justamente (jiù shì)'),
    V('好', '好', 'bueno (hǎo)'),
    V('牧人', '牧人', 'pastor (mùrén)'),
    V('世界', '世界', 'mundo (shìjiè)'),
    V('很', '很', 'muy (hěn)'),
    V('甚', '甚', 'muy (literario) (shèn)'),
    V('高', '高', 'alto (gāo)'),
    V('小', '小', 'pequeño (xiǎo)'),
    V('粮', '粮', 'pan, alimento (liáng)'),
  ],
  rules: [
    { n: '1', text: T('Nombre + {是} (shì) + nombre.') },
    { n: '2', text: T('Nombre + {很} (hěn) + adjetivo, sin {是} (shì).') },
    { n: '3', text: T('{是} (shì) no cambia con la persona ni con el tiempo.') },
  ],
  notes: [
    { label: T('Adjetivo sin {很} (hěn)'), text: T('Sin {很} (hěn), la frase corta suena a comparación: {山高} (shān gāo) sugiere «el monte es más alto (que otra cosa)».') },
  ],
  examples: [
    { text: '我是好牧人；好牧人为羊舍命。', translit: 'Wǒ shì hǎo mùrén; hǎo mùrén wèi yáng shě mìng.', gloss: T('Yo soy el buen pastor; el buen pastor da la vida por las ovejas.') },
    { text: '神就是爱', translit: 'Shén jiù shì ài', gloss: T('Dios es amor.') },
    { text: '神看着一切所造的都甚好。', translit: 'Shén kànzhe yīqiè suǒ zào de dōu shèn hǎo.', gloss: T('Dios vio que todo lo que había hecho era muy bueno.') },
    { text: '这本书很好。', translit: 'Zhè běn shū hěn hǎo.', gloss: T('Este libro es bueno.') },
  ],
  tables: [
    { caption: T('Dos modos de decir «es»'), head: [T('Lo que sigue'), T('Palabra'), T('Ejemplo')], rows: [[T('nombre'), '是 (shì)', '我是好牧人 (wǒ shì hǎo mùrén)'], [T('nombre, con énfasis'), '就是 (jiù shì)', '神就是爱 (Shén jiù shì ài)'], [T('adjetivo'), '很 (hěn)', '山很高 (shān hěn gāo)']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Este libro es bueno», en una descripción neutra:'), options: [T('这本书是好 (zhè běn shū shì hǎo)'), T('这本书很好 (zhè běn shū hěn hǎo)'), T('是这本书好 (shì zhè běn shū hǎo)')], answer: 1, explanation: T('Con adjetivo se usa {很} (hěn), no {是} (shì).') },
  exercises: [
    { kind: 'fill', prompt: T('Completa con «ser»: «神就___爱» («Dios es amor»).'), answer: '是', hint: T('El verbo que une dos nombres.'), explanation: T('{神} (Shén) y {爱} (ài) van unidos por {是} (shì); {就} (jiù) da firmeza.') },
    { kind: 'choose', prompt: T('¿Qué forma tiene {是} (shì) en «nosotros éramos»?'), options: [T('是 (shì) + 们 (men)'), T('是 (shì), sin cambio'), T('很 (hěn)')], answer: 1, explanation: T('El verbo chino no cambia con la persona ni con el tiempo.') },
    { kind: 'match', prompt: T('Une el comienzo con el final de la frase.'), pairs: [{ a: '神就是 (Shén jiù shì)', b: '爱 (ài)' }, { a: '山很 (shān hěn)', b: '高 (gāo)' }, { a: '五个 (wǔ gè)', b: '饼 (bǐng)' }], answer: [0, 1, 2], explanation: T('Después de {是} (shì) va un nombre; después de {很} (hěn), un adjetivo; después de {个} (gè), la cosa contada.') },
  ],
};
