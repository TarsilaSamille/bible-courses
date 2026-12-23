import { C, T, V } from '../shared.mts';

export default {
  id: 17,
  title: T('Comparar: {比} (bǐ), {最} (zuì) y {太} (tài)'),
  subtitle: T('比万有都大 · 最大的是爱'),
  section: T('Adjetivos y adverbios'),
  bibleRef: ['1CO.13.13', 'JHN.10.29', 'EXO.18.18'],
  body: C(`El adjetivo chino no cambia de forma. Las palabras de alrededor hacen la comparación.

## Más que

A {比} (bǐ) B + adjetivo: {约翰比彼得快} (Yuēhàn bǐ Bǐdé kuài) «Juan es más rápido que Pedro». No hace falta decir «más»: {比} (bǐ) ya basta. Para reforzar se pone {更} (gèng) o {还} (hái) antes del adjetivo: {更快} (gèng kuài), {还快} (hái kuài) «aún más rápido». Con {比} (bǐ) no se usa {很} (hěn).

## El más de todos

{最} (zuì) + adjetivo: {最大} (zuì dà) «el mayor». Ante un nombre entra {的} (de): {最大的诫命} (zuì dà de jièmìng) «el mayor mandamiento».

## Demasiado

{太} (tài) + adjetivo dice que se pasó de la medida: {太重} (tài zhòng) «demasiado pesado». En el habla suele cerrar con {了} (le), y puede ser un elogio: {太好了} (tài hǎo le) «¡qué bien!».

## Igual

{和} (hé)… {一样} (yīyàng) + adjetivo: {他和我一样高} (tā hé wǒ yīyàng gāo) «él es tan alto como yo».

## Grados

De débil a fuerte: {高} (gāo) en comparación, {很高} (hěn gāo) «alto», {更高} (gèng gāo) «más alto», {最高} (zuì gāo) «el más alto».`),
  vocab: [
    V('比', '比', 'que (comparación) (bǐ)'),
    V('更', '更', 'aún más (gèng)'),
    V('最', '最', 'el más (zuì)'),
    V('太', '太', 'demasiado (tài)'),
    V('重', '重', 'pesado (zhòng)'),
    V('一样', '一样', 'igual (yīyàng)'),
    V('诫命', '诫命', 'mandamiento (jièmìng)'),
    V('甜', '甜', 'dulce (tián)'),
    V('蜜', '蜜', 'miel (mì)'),
    V('事', '事', 'asunto, cosa (shì)'),
  ],
  rules: [
    { n: '1', text: T('A + {比} (bǐ) + B + adjetivo, sin {很} (hěn).') },
    { n: '2', text: T('{最} (zuì) + adjetivo: el grado más alto.') },
    { n: '3', text: T('{太} (tài) + adjetivo: se pasó de la medida.') },
  ],
  notes: [
    { label: T('«No tan… como»'), text: T('Para la comparación negativa se usa {没有} (méiyǒu): {彼得没有约翰快} (Bǐdé méiyǒu Yuēhàn kuài) «Pedro no es tan rápido como Juan».') },
  ],
  examples: [
    { text: '其中最大的是爱。', translit: 'Qízhōng zuì dà de shì ài.', gloss: T('El mayor de ellos es el amor.') },
    { text: '他比万有都大', translit: 'Tā bǐ wànyǒu dōu dà', gloss: T('Él es mayor que todo.') },
    { text: '这事太重', translit: 'Zhè shì tài zhòng', gloss: T('Esta tarea es demasiado pesada.') },
    { text: '在我口中比蜜更甜！', translit: 'Zài wǒ kǒu zhōng bǐ mì gèng tián!', gloss: T('¡En mi boca es más dulce que la miel!') },
  ],
  tables: [
    { caption: T('Los grados del adjetivo'), head: [T('Palabra'), T('Ejemplo'), T('Sentido')], rows: [['很 (hěn)', '很大 (hěn dà)', T('grande')], ['更 (gèng)', '更大 (gèng dà)', T('aún mayor')], ['最 (zuì)', '最大 (zuì dà)', T('el mayor')], ['太 (tài)', '太大 (tài dà)', T('demasiado grande')]] },
  ],
  exercise: { kind: 'choose', prompt: T('«Juan es más rápido que Pedro» es:'), options: [T('彼得比约翰快 (Bǐdé bǐ Yuēhàn kuài)'), T('约翰快比彼得 (Yuēhàn kuài bǐ Bǐdé)'), T('约翰比彼得快 (Yuēhàn bǐ Bǐdé kuài)')], answer: 2, explanation: T('Quien gana va primero; {比} (bǐ) y el otro término van antes del adjetivo.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa con «el más»: «其中___大的是爱» («el mayor de ellos es el amor»).'), answer: '最', hint: T('Es el grado más alto.'), explanation: T('{最} (zuì) compara con todos los demás: fe, esperanza y amor.') },
    { kind: 'choose', prompt: T('¿Qué frase es incorrecta?'), options: [T('他比我高 (tā bǐ wǒ gāo)'), T('他比我更高 (tā bǐ wǒ gèng gāo)'), T('他比我很高 (tā bǐ wǒ hěn gāo)')], answer: 2, explanation: T('Con {比} (bǐ) no se usa {很} (hěn). Para reforzar, usa {更} (gèng).') },
    { kind: 'match', prompt: T('Une la expresión con su sentido.'), pairs: [{ a: '太重 (tài zhòng)', b: T('demasiado pesado') }, { a: '更重 (gèng zhòng)', b: T('más pesado') }, { a: '最重 (zuì zhòng)', b: T('el más pesado') }, { a: '一样重 (yīyàng zhòng)', b: T('de igual peso') }], answer: [0, 1, 2, 3], explanation: T('El adjetivo {重} (zhòng) no cambia; cambia la palabra que va antes.') },
  ],
};
