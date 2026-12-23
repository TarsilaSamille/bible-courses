import { C, T, V } from '../shared.mts';

export default {
  id: 17,
  title: T('Comparar: {比} (bǐ), {最} (zuì) e {太} (tài)'),
  subtitle: T('比万有都大 · 最大的是爱'),
  section: T('Adjetivos e advérbios'),
  bibleRef: ['1CO.13.13', 'JHN.10.29', 'EXO.18.18'],
  body: C(`O adjetivo chinês não muda de forma. As palavras em volta fazem a comparação.

## Mais do que

A {比} (bǐ) B + adjetivo: {约翰比彼得快} (Yuēhàn bǐ Bǐdé kuài) «João é mais rápido que Pedro». Não é preciso dizer «mais»: {比} (bǐ) já basta. Para reforçar, põe-se {更} (gèng) ou {还} (hái) antes do adjetivo: {更快} (gèng kuài), {还快} (hái kuài) «ainda mais rápido». Com {比} (bǐ) não se usa {很} (hěn).

## O mais de todos

{最} (zuì) + adjetivo: {最大} (zuì dà) «o maior». Diante de um nome entra {的} (de): {最大的诫命} (zuì dà de jièmìng) «o maior mandamento».

## Demais

{太} (tài) + adjetivo diz que passou da medida: {太重} (tài zhòng) «pesado demais». Na fala costuma fechar com {了} (le), e pode ser um elogio: {太好了} (tài hǎo le) «que ótimo!».

## Igual

{和} (hé)… {一样} (yīyàng) + adjetivo: {他和我一样高} (tā hé wǒ yīyàng gāo) «ele é tão alto quanto eu».

## Graus

Do fraco ao forte: {高} (gāo) em comparação, {很高} (hěn gāo) «alto», {更高} (gèng gāo) «mais alto», {最高} (zuì gāo) «o mais alto».`),
  vocab: [
    V('比', '比', 'do que (comparação) (bǐ)'),
    V('更', '更', 'mais ainda (gèng)'),
    V('最', '最', 'o mais (zuì)'),
    V('太', '太', 'demais (tài)'),
    V('重', '重', 'pesado (zhòng)'),
    V('一样', '一样', 'igual (yīyàng)'),
    V('诫命', '诫命', 'mandamento (jièmìng)'),
    V('甜', '甜', 'doce (tián)'),
    V('蜜', '蜜', 'mel (mì)'),
    V('事', '事', 'assunto, coisa (shì)'),
  ],
  rules: [
    { n: '1', text: T('A + {比} (bǐ) + B + adjetivo, sem {很} (hěn).') },
    { n: '2', text: T('{最} (zuì) + adjetivo: o grau mais alto.') },
    { n: '3', text: T('{太} (tài) + adjetivo: passou da medida.') },
  ],
  notes: [
    { label: T('«Não tão… quanto»'), text: T('Para a comparação negativa usa-se {没有} (méiyǒu): {彼得没有约翰快} (Bǐdé méiyǒu Yuēhàn kuài) «Pedro não é tão rápido quanto João».') },
  ],
  examples: [
    { text: '其中最大的是爱。', translit: 'Qízhōng zuì dà de shì ài.', gloss: T('O maior deles é o amor.') },
    { text: '他比万有都大', translit: 'Tā bǐ wànyǒu dōu dà', gloss: T('Ele é maior do que tudo.') },
    { text: '这事太重', translit: 'Zhè shì tài zhòng', gloss: T('Esta tarefa é pesada demais.') },
    { text: '在我口中比蜜更甜！', translit: 'Zài wǒ kǒu zhōng bǐ mì gèng tián!', gloss: T('Na minha boca é mais doce que o mel!') },
  ],
  tables: [
    { caption: T('Os graus do adjetivo'), head: [T('Palavra'), T('Exemplo'), T('Sentido')], rows: [['很 (hěn)', '很大 (hěn dà)', T('grande')], ['更 (gèng)', '更大 (gèng dà)', T('maior ainda')], ['最 (zuì)', '最大 (zuì dà)', T('o maior')], ['太 (tài)', '太大 (tài dà)', T('grande demais')]] },
  ],
  exercise: { kind: 'choose', prompt: T('«João é mais rápido que Pedro» é:'), options: [T('彼得比约翰快 (Bǐdé bǐ Yuēhàn kuài)'), T('约翰快比彼得 (Yuēhàn kuài bǐ Bǐdé)'), T('约翰比彼得快 (Yuēhàn bǐ Bǐdé kuài)')], answer: 2, explanation: T('Quem ganha vem primeiro; {比} (bǐ) e o outro termo ficam antes do adjetivo.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete com «o mais»: «其中___大的是爱» («o maior deles é o amor»).'), answer: '最', hint: T('É o grau mais alto.'), explanation: T('{最} (zuì) compara com todos os outros: fé, esperança e amor.') },
    { kind: 'choose', prompt: T('Qual frase está errada?'), options: [T('他比我高 (tā bǐ wǒ gāo)'), T('他比我更高 (tā bǐ wǒ gèng gāo)'), T('他比我很高 (tā bǐ wǒ hěn gāo)')], answer: 2, explanation: T('Com {比} (bǐ) não se usa {很} (hěn). Para reforçar, use {更} (gèng).') },
    { kind: 'match', prompt: T('Ligue a expressão ao sentido.'), pairs: [{ a: '太重 (tài zhòng)', b: T('pesado demais') }, { a: '更重 (gèng zhòng)', b: T('mais pesado') }, { a: '最重 (zuì zhòng)', b: T('o mais pesado') }, { a: '一样重 (yīyàng zhòng)', b: T('de igual peso') }], answer: [0, 1, 2, 3], explanation: T('O adjetivo {重} (zhòng) não muda; muda a palavra que vem antes.') },
  ],
};
