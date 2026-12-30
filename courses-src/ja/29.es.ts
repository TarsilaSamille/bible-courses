import { C, T, V } from '../shared.mts';

export default {
  id: 29,
  title: T('Todavía y ya'),
  subtitle: T('まだ (mada), もう (mō)'),
  section: T('Adverbios'),
  bibleRef: ['JHN.2.4', 'ROM.5.8', 'MAT.28.6', 'REV.21.6'],
  body: C(`{まだ} (mada) y {もう} (mō) cambian de traducción según el verbo sea afirmativo o negativo.

## {まだ} (mada): nada ha cambiado

Con afirmativa es «todavía»: {まだいます} (mada imasu) «todavía está aquí». Con negativa es «todavía no»: {まだ来ていません} (mada kite imasen) «todavía no ha llegado».

## {もう} (mō): algo ha cambiado

Con afirmativa es «ya»: {もう来ました} (mō kimashita) «ya llegó». Con negativa es «ya no»: {もういません} (mō imasen) «ya no está».

## La forma del verbo

Para «todavía no ha ocurrido» se usa {ていない} (te inai) o {ていません} (te imasen), y no el pasado: {まだ食べていません} (mada tabete imasen) «todavía no he comido». El japonés describe el estado de ahora.

## Parientes formales

{すでに} (sude ni) es «ya», y {もはや} (mohaya), con negativa, es «ya no». Aparecen mucho en la Biblia.

## Un truco

Pregunta si la situación ha cambiado. Si sigue igual, {まだ}. Si ha cambiado, {もう}.`),
  vocab: [
    V('まだ', 'まだ', 'mada, todavía'),
    V('もう', 'もう', 'mō, ya'),
    V('すでに', 'すでに', 'sude ni, ya (formal)'),
    V('もはや', 'もはや', 'mohaya, ya no (formal, con negativa)'),
    V('罪人', '罪人', 'tsumibito, pecador'),
    V('死', '死', 'shi, muerte'),
    V('事', '事', 'koto, hecho, cosa'),
    V('成る', '成る', 'naru, cumplirse'),
  ],
  rules: [
    { n: '1', text: T('{まだ} (mada) + negativa: «todavía no».') },
    { n: '2', text: T('{もう} (mō) + negativa: «ya no».') },
    { n: '3', text: T('«Todavía no» pide {ていない} (te inai), no el pasado.') },
  ],
  notes: [
    { label: T('{もう} (mō) con número'), text: T('Antes de un número, {もう} (mō) quiere decir «más»: {もう一つ} (mō hitotsu) «uno más».') },
  ],
  examples: [
    { text: 'わたしの時は、まだきていません', translit: 'Watashi no toki wa, mada kite imasen.', gloss: T('Mi hora todavía no ha llegado.') },
    { text: 'まだ罪人であった時', translit: 'mada tsumibito de atta toki', gloss: T('Cuando todavía éramos pecadores.') },
    { text: 'もうここにはおられない', translit: 'Mō koko ni wa orarenai.', gloss: T('Ya no está aquí.') },
    { text: '事はすでに成った', translit: 'Koto wa sude ni natta.', gloss: T('Ya está hecho.') },
  ],
  tables: [
    { caption: T('Cuatro combinaciones'), head: [T('Adverbio'), T('Con afirmativa'), T('Con negativa')], rows: [['まだ (mada)', T('todavía'), T('todavía no')], ['もう (mō)', T('ya'), T('ya no')]] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Cómo se dice «todavía no he comido»?'), options: [T('もう食べました (mō tabemashita)'), T('もう食べません (mō tabemasen)'), T('まだ食べていません (mada tabete imasen)')], answer: 2, explanation: T('{まだ} (mada) con {ていません} (te imasen) dice que la situación todavía no ha cambiado.') },
  exercises: [
    { kind: 'fill', prompt: T('«Ya no está aquí», palabra de cada día: ___ {ここにいません} (koko ni imasen). Dos letras de hiragana.'), answer: 'もう', hint: T('La situación ha cambiado: antes estaba.'), explanation: T('{もう} (mō) con negativa es «ya no»; {まだ} (mada) sería «todavía no».') },
    { kind: 'choose', prompt: T('En Juan 2:4, {まだきていません} (mada kite imasen) dice que la hora:'), options: [T('ya llegó'), T('ya pasó'), T('todavía no ha llegado')], answer: 2, explanation: T('{まだ} (mada) con negativa es «todavía no».') },
    { kind: 'match', prompt: T('Une la frase con su sentido.'), pairs: [{ a: 'まだいます (mada imasu)', b: T('todavía está') }, { a: 'まだ来ていません (mada kite imasen)', b: T('todavía no ha llegado') }, { a: 'もう来ました (mō kimashita)', b: T('ya llegó') }, { a: 'もういません (mō imasen)', b: T('ya no está') }], answer: [0, 1, 2, 3], explanation: T('Mira dos cosas: el adverbio y si el verbo es negativo.') },
  ],
};
