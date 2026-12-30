import { C, T, V } from '../shared.mts';

export default {
  id: 29,
  title: T('Ainda e já'),
  subtitle: T('まだ (mada), もう (mō)'),
  section: T('Advérbios'),
  bibleRef: ['JHN.2.4', 'ROM.5.8', 'MAT.28.6', 'REV.21.6'],
  body: C(`{まだ} (mada) e {もう} (mō) mudam de tradução conforme o verbo é afirmativo ou negativo.

## {まだ} (mada): nada mudou

Com afirmativa é «ainda»: {まだいます} (mada imasu) «ainda está aqui». Com negativa é «ainda não»: {まだ来ていません} (mada kite imasen) «ainda não chegou».

## {もう} (mō): algo mudou

Com afirmativa é «já»: {もう来ました} (mō kimashita) «já chegou». Com negativa é «já não, não mais»: {もういません} (mō imasen) «já não está».

## A forma do verbo

Para «ainda não aconteceu» usa-se {ていない} (te inai) ou {ていません} (te imasen), e não o passado: {まだ食べていません} (mada tabete imasen) «ainda não comi». Em português o passado parece natural, mas o japonês descreve o estado de agora.

## Parentes formais

{すでに} (sude ni) é «já», e {もはや} (mohaya) é, com negativa, «não mais». Aparecem muito na Bíblia.

## Um truque

Pergunte se a situação mudou. Se continua igual, {まだ}. Se mudou, {もう}.`),
  vocab: [
    V('まだ', 'まだ', 'mada, ainda'),
    V('もう', 'もう', 'mō, já'),
    V('すでに', 'すでに', 'sude ni, já (formal)'),
    V('もはや', 'もはや', 'mohaya, não mais (formal, com negativa)'),
    V('罪人', '罪人', 'tsumibito, pecador'),
    V('死', '死', 'shi, morte'),
    V('事', '事', 'koto, fato, coisa'),
    V('成る', '成る', 'naru, realizar-se'),
  ],
  rules: [
    { n: '1', text: T('{まだ} (mada) + negativa: «ainda não».') },
    { n: '2', text: T('{もう} (mō) + negativa: «não mais».') },
    { n: '3', text: T('«Ainda não» pede {ていない} (te inai), não o passado.') },
  ],
  notes: [
    { label: T('{もう} (mō) com número'), text: T('Antes de um número, {もう} (mō) quer dizer «mais»: {もう一つ} (mō hitotsu) «mais um».') },
  ],
  examples: [
    { text: 'わたしの時は、まだきていません', translit: 'Watashi no toki wa, mada kite imasen.', gloss: T('A minha hora ainda não chegou.') },
    { text: 'まだ罪人であった時', translit: 'mada tsumibito de atta toki', gloss: T('Quando ainda éramos pecadores.') },
    { text: 'もうここにはおられない', translit: 'Mō koko ni wa orarenai.', gloss: T('Ele já não está aqui.') },
    { text: '事はすでに成った', translit: 'Koto wa sude ni natta.', gloss: T('Já está feito.') },
  ],
  tables: [
    { caption: T('Quatro combinações'), head: [T('Advérbio'), T('Com afirmativa'), T('Com negativa')], rows: [['まだ (mada)', T('ainda'), T('ainda não')], ['もう (mō)', T('já'), T('não mais')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Como se diz «ainda não comi»?'), options: [T('もう食べました (mō tabemashita)'), T('もう食べません (mō tabemasen)'), T('まだ食べていません (mada tabete imasen)')], answer: 2, explanation: T('{まだ} (mada) com {ていません} (te imasen) diz que a situação ainda não mudou.') },
  exercises: [
    { kind: 'fill', prompt: T('«Já não está aqui», palavra do dia a dia: ___ {ここにいません} (koko ni imasen). Duas letras de hiragana.'), answer: 'もう', hint: T('A situação mudou: antes estava.'), explanation: T('{もう} (mō) com negativa é «não mais»; {まだ} (mada) seria «ainda não».') },
    { kind: 'choose', prompt: T('Em João 2:4, {まだきていません} (mada kite imasen) diz que a hora:'), options: [T('já chegou'), T('já passou'), T('ainda não chegou')], answer: 2, explanation: T('{まだ} (mada) com negativa é «ainda não».') },
    { kind: 'match', prompt: T('Ligue a frase ao sentido.'), pairs: [{ a: 'まだいます (mada imasu)', b: T('ainda está') }, { a: 'まだ来ていません (mada kite imasen)', b: T('ainda não chegou') }, { a: 'もう来ました (mō kimashita)', b: T('já chegou') }, { a: 'もういません (mō imasen)', b: T('já não está') }], answer: [0, 1, 2, 3], explanation: T('Veja duas coisas: o advérbio e se o verbo é negativo.') },
  ],
};
