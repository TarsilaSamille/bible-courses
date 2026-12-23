import { C, T, V } from '../shared.mts';

export default {
  id: 15,
  title: T('Como se faz: {地} (de) e {得} (de)'),
  subtitle: T('慢慢地说 · 说得好'),
  section: T('O verbo'),
  bibleRef: ['JAS.1.19', 'GAL.5.7', 'JHN.20.4'],
  body: C(`Três palavrinhas soam igual, de, em tom neutro, e se escrevem de modo diferente. {的} (de) liga ao nome. As outras duas ligam ao verbo.

## {地} (de): antes do verbo

Modo + {地} (de) + verbo. Parece o nosso «-mente»: {慢慢地说} (mànmàn de shuō) «falar devagar», {快快地听} (kuàikuài de tīng) «escutar depressa». É comum repetir o adjetivo: {慢慢} (mànmàn), {快快} (kuàikuài). Diz com que atitude se age.

## {得} (de): depois do verbo

Verbo + {得} (de) + adjetivo. Avalia o resultado: {你说得好} (nǐ shuō de hǎo) «falaste bem», {他跑得很快} (tā pǎo de hěn kuài) «ele corre muito rápido». Nesse uso não há {了} (le) depois do verbo.

## A diferença

Em {慢慢地说} (mànmàn de shuō), pede-se um jeito de falar. Em {说得慢} (shuō de màn), julga-se como a pessoa falou. O primeiro serve bem para ordens e conselhos; o segundo, para comentários.

## Um pouco

{一下} (yīxià) depois do verbo deixa a ação breve ou o pedido mais leve: {看一下} (kàn yīxià) «dar uma olhada». É da fala de hoje.`),
  vocab: [
    V('地', '地', 'modo, antes do verbo (de)'),
    V('得', '得', 'avaliação, depois do verbo (de)'),
    V('快', '快', 'rápido (kuài)'),
    V('慢', '慢', 'lento (màn)'),
    V('跑', '跑', 'correr (pǎo)'),
    V('更', '更', 'mais, ainda mais (gèng)'),
    V('动怒', '动怒', 'irar-se (dòngnù)'),
    V('先', '先', 'primeiro, antes (xiān)'),
    V('坟墓', '坟墓', 'sepulcro (fénmù)'),
    V('一下', '一下', 'um pouco, rapidinho (yīxià)'),
  ],
  rules: [
    { n: '1', text: T('Modo + {地} (de) + verbo.') },
    { n: '2', text: T('Verbo + {得} (de) + avaliação.') },
    { n: '3', text: T('{的} (de) vai antes de nome, não de verbo.') },
  ],
  notes: [
    { label: T('Os mesmos caracteres, outro som'), text: T('Sozinho, {地} (dì) é «terra, chão», como em {天地} (tiāndì). E {得} (dé) é «obter», como em {得生命} (dé shēngmìng) «obter vida».') },
  ],
  examples: [
    { text: '快快地听，慢慢地说，慢慢地动怒', translit: 'kuàikuài de tīng, mànmàn de shuō, mànmàn de dòngnù', gloss: T('prontos para ouvir, lentos para falar, lentos para se irar') },
    { text: '你们向来跑得好', translit: 'Nǐmen xiànglái pǎo de hǎo', gloss: T('Vós sempre correstes bem.') },
    { text: '那门徒比彼得跑得更快，先到了坟墓', translit: 'Nà méntú bǐ Bǐdé pǎo de gèng kuài, xiān dào le fénmù', gloss: T('Aquele discípulo correu mais rápido que Pedro e chegou primeiro ao sepulcro.') },
  ],
  tables: [
    { caption: T('As três formas de escrever «de»'), head: [T('Caractere'), T('Molde'), T('Exemplo')], rows: [['的', T('descrição + de + nome'), '我的书 (wǒ de shū)'], ['地', T('modo + de + verbo'), '慢慢地说 (mànmàn de shuō)'], ['得', T('verbo + de + avaliação'), '说得好 (shuō de hǎo)']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Falaste bem» é:'), options: [T('你说得好 (nǐ shuō de hǎo)'), T('你好地说 (nǐ hǎo de shuō)'), T('你说好的 (nǐ shuō hǎo de)')], answer: 0, explanation: T('O juízo sobre a ação vem depois do verbo, com {得} (de).') },
  exercises: [
    { kind: 'fill', prompt: T('Escolha entre 的, 地 e 得: «慢慢___说» («falar devagar»).'), answer: '地', hint: T('O que vem depois da lacuna é um verbo.'), explanation: T('Modo antes do verbo pede {地} (de).') },
    { kind: 'choose', prompt: T('Em {他跑得很快} (tā pǎo de hěn kuài), o que {得} (de) apresenta?'), options: [T('como ele corre'), T('para onde ele corre'), T('com quem ele corre')], answer: 0, explanation: T('Depois de {得} (de) vem a avaliação: {很快} (hěn kuài) «muito rápido».') },
    { kind: 'match', prompt: T('Ligue a expressão ao sentido.'), pairs: [{ a: '快快地听 (kuàikuài de tīng)', b: T('escutar depressa') }, { a: '跑得快 (pǎo de kuài)', b: T('correr rápido') }, { a: '说得好 (shuō de hǎo)', b: T('falar bem') }, { a: '看一下 (kàn yīxià)', b: T('dar uma olhada') }], answer: [0, 1, 2, 3], explanation: T('Antes do verbo, {地} (de); depois dele, {得} (de) ou {一下} (yīxià).') },
  ],
};
