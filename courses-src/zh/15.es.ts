import { C, T, V } from '../shared.mts';

export default {
  id: 15,
  title: T('Cómo se hace: {地} (de) y {得} (de)'),
  subtitle: T('慢慢地说 · 说得好'),
  section: T('El verbo'),
  bibleRef: ['JAS.1.19', 'GAL.5.7', 'JHN.20.4'],
  body: C(`Tres palabritas suenan igual, de, en tono neutro, y se escriben de modo distinto. {的} (de) une al nombre. Las otras dos unen al verbo.

## {地} (de): antes del verbo

Modo + {地} (de) + verbo. Se parece a nuestro «-mente»: {慢慢地说} (mànmàn de shuō) «hablar despacio», {快快地听} (kuàikuài de tīng) «escuchar rápido». Es común repetir el adjetivo: {慢慢} (mànmàn), {快快} (kuàikuài). Dice con qué actitud se actúa.

## {得} (de): después del verbo

Verbo + {得} (de) + adjetivo. Valora el resultado: {你说得好} (nǐ shuō de hǎo) «has hablado bien», {他跑得很快} (tā pǎo de hěn kuài) «él corre muy rápido». En este uso no hay {了} (le) después del verbo.

## La diferencia

En {慢慢地说} (mànmàn de shuō) se pide una manera de hablar. En {说得慢} (shuō de màn) se juzga cómo habló la persona. El primero va bien para órdenes y consejos; el segundo, para comentarios.

## Un poco

{一下} (yīxià) después del verbo hace breve la acción o más suave el pedido: {看一下} (kàn yīxià) «echar un vistazo». Es del habla de hoy.`),
  vocab: [
    V('地', '地', 'modo, antes del verbo (de)'),
    V('得', '得', 'valoración, después del verbo (de)'),
    V('快', '快', 'rápido (kuài)'),
    V('慢', '慢', 'lento (màn)'),
    V('跑', '跑', 'correr (pǎo)'),
    V('更', '更', 'más, aún más (gèng)'),
    V('动怒', '动怒', 'enojarse (dòngnù)'),
    V('先', '先', 'primero, antes (xiān)'),
    V('坟墓', '坟墓', 'sepulcro (fénmù)'),
    V('一下', '一下', 'un poco, un momento (yīxià)'),
  ],
  rules: [
    { n: '1', text: T('Modo + {地} (de) + verbo.') },
    { n: '2', text: T('Verbo + {得} (de) + valoración.') },
    { n: '3', text: T('{的} (de) va antes de un nombre, no de un verbo.') },
  ],
  notes: [
    { label: T('Los mismos caracteres, otro sonido'), text: T('Solo, {地} (dì) es «tierra, suelo», como en {天地} (tiāndì). Y {得} (dé) es «obtener», como en {得生命} (dé shēngmìng) «obtener vida».') },
  ],
  examples: [
    { text: '快快地听，慢慢地说，慢慢地动怒', translit: 'kuàikuài de tīng, mànmàn de shuō, mànmàn de dòngnù', gloss: T('listos para oír, lentos para hablar, lentos para enojarse') },
    { text: '你们向来跑得好', translit: 'Nǐmen xiànglái pǎo de hǎo', gloss: T('Vosotros siempre habéis corrido bien.') },
    { text: '那门徒比彼得跑得更快，先到了坟墓', translit: 'Nà méntú bǐ Bǐdé pǎo de gèng kuài, xiān dào le fénmù', gloss: T('Aquel discípulo corrió más rápido que Pedro y llegó primero al sepulcro.') },
  ],
  tables: [
    { caption: T('Las tres formas de escribir «de»'), head: [T('Carácter'), T('Molde'), T('Ejemplo')], rows: [['的', T('descripción + de + nombre'), '我的书 (wǒ de shū)'], ['地', T('modo + de + verbo'), '慢慢地说 (mànmàn de shuō)'], ['得', T('verbo + de + valoración'), '说得好 (shuō de hǎo)']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Has hablado bien» es:'), options: [T('你说得好 (nǐ shuō de hǎo)'), T('你好地说 (nǐ hǎo de shuō)'), T('你说好的 (nǐ shuō hǎo de)')], answer: 0, explanation: T('El juicio sobre la acción va después del verbo, con {得} (de).') },
  exercises: [
    { kind: 'fill', prompt: T('Elige entre 的, 地 y 得: «慢慢___说» («hablar despacio»).'), answer: '地', hint: T('Lo que sigue al hueco es un verbo.'), explanation: T('El modo antes del verbo pide {地} (de).') },
    { kind: 'choose', prompt: T('En {他跑得很快} (tā pǎo de hěn kuài), ¿qué introduce {得} (de)?'), options: [T('cómo corre'), T('adónde corre'), T('con quién corre')], answer: 0, explanation: T('Después de {得} (de) va la valoración: {很快} (hěn kuài) «muy rápido».') },
    { kind: 'match', prompt: T('Une la expresión con su sentido.'), pairs: [{ a: '快快地听 (kuàikuài de tīng)', b: T('escuchar rápido') }, { a: '跑得快 (pǎo de kuài)', b: T('correr rápido') }, { a: '说得好 (shuō de hǎo)', b: T('hablar bien') }, { a: '看一下 (kàn yīxià)', b: T('echar un vistazo') }], answer: [0, 1, 2, 3], explanation: T('Antes del verbo, {地} (de); después, {得} (de) o {一下} (yīxià).') },
  ],
};
