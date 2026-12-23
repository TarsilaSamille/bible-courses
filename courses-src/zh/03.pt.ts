import { C, T, V } from '../shared.mts';

export default {
  id: 3,
  title: T('Os quatro tons'),
  subtitle: T('mā · má · mǎ · mà'),
  section: T('Escrita e sons'),
  bibleRef: ['JHN.10.30', '1JN.4.19'],
  body: C(`Em mandarim, a melodia da sílaba faz parte da palavra. Mudar o tom é mudar de palavra.

## Os quatro

O primeiro tom é alto e reto: {妈} (mā) «mãe». O segundo sobe, como quem pergunta «hã?»: {麻} (má) «cânhamo». O terceiro é baixo e, no fim da frase, sobe um pouco: {马} (mǎ) «cavalo». O quarto cai de repente, como uma ordem: {骂} (mà) «xingar».

Há ainda o tom neutro, curto e fraco, sem sinal: {吗} (ma), a palavrinha que fecha perguntas.

## Pares para treinar

{买} (mǎi) é «comprar» e {卖} (mài) é «vender». {主} (zhǔ) é «Senhor» e {住} (zhù) é «morar». As letras são iguais; só o tom separa.

## Tons que mudam na fala

Dois terceiros tons seguidos: o primeiro se diz no segundo tom. {你好} (nǐ hǎo) «olá» soa ní hǎo.

{不} (bù) «não» passa ao segundo tom antes de um quarto: {不是} (bù shì) «não é» soa bú shì.

{一} (yī) «um» passa ao segundo tom antes de um quarto e ao quarto tom antes dos outros: {一天} (yī tiān) «um dia» soa yì tiān. Nos ordinais e nas datas, fica no primeiro tom. O pinyin continua a ser escrito com o tom original.`),
  vocab: [
    V('妈', '妈', 'mãe, mamãe (mā)'),
    V('马', '马', 'cavalo (mǎ)'),
    V('买', '买', 'comprar (mǎi)'),
    V('卖', '卖', 'vender (mài)'),
    V('主', '主', 'Senhor (zhǔ)'),
    V('住', '住', 'morar (zhù)'),
    V('你', '你', 'tu, você (nǐ)'),
    V('我', '我', 'eu (wǒ)'),
    V('不', '不', 'não (bù)'),
    V('一', '一', 'um (yī)'),
    V('天', '天', 'dia, céu (tiān)'),
  ],
  rules: [
    { n: '1', text: T('1.º alto (ā), 2.º sobe (á), 3.º baixo (ǎ), 4.º cai (à).') },
    { n: '2', text: T('3.º + 3.º se fala 2.º + 3.º.') },
    { n: '3', text: T('{不} (bù) soa bú antes de um quarto tom.') },
  ],
  notes: [
    { label: T('Onde fica o sinal'), text: T('O sinal vai sobre {a} ou {e}, se houver: {好} (hǎo). Em {ou}, vai sobre o {o}: {口} (kǒu). Nos outros casos, sobre a última vogal: {水} (shuǐ).') },
  ],
  examples: [
    { text: '我与父原为一。', translit: 'Wǒ yǔ Fù yuán wéi yī.', gloss: T('Eu e o Pai somos um.') },
    { text: '我们爱，因为神先爱我们。', translit: 'Wǒmen ài, yīnwèi Shén xiān ài wǒmen.', gloss: T('Nós amamos porque Deus nos amou primeiro.') },
    { text: '妈妈买马吗？', translit: 'Māma mǎi mǎ ma?', gloss: T('A mamãe compra um cavalo?') },
  ],
  tables: [
    { caption: T('A mesma sílaba, cinco palavras'), head: [T('Tom'), 'Pinyin', T('Caractere'), T('Sentido')], rows: [[T('1.º, alto'), 'mā', '妈', T('mãe')], [T('2.º, sobe'), 'má', '麻', T('cânhamo')], [T('3.º, baixo'), 'mǎ', '马', T('cavalo')], [T('4.º, cai'), 'mà', '骂', T('xingar')], [T('neutro'), 'ma', '吗', T('partícula de pergunta')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Qual destas palavras está no quarto tom?'), options: [T('卖 (mài)'), T('买 (mǎi)'), T('妈 (mā)')], answer: 0, explanation: T('O sinal à marca a queda: {卖} (mài) «vender». {买} (mǎi) tem o terceiro tom.') },
  exercises: [
    { kind: 'fill', prompt: T('Digite o número (1 a 4) do tom de {天} (tiān): ___'), answer: '1', hint: T('O sinal é uma linha reta.'), explanation: T('A linha reta sobre a vogal é o tom alto e reto.') },
    { kind: 'choose', prompt: T('Como se pronuncia {你好} (nǐ hǎo) na fala?'), options: [T('ní hǎo'), T('nì hǎo'), T('nǐ háo')], answer: 0, explanation: T('Diante de outro terceiro tom, o primeiro sobe, como um segundo tom.') },
    { kind: 'match', prompt: T('Ligue a palavra ao sentido.'), pairs: [{ a: '买 (mǎi)', b: T('comprar') }, { a: '卖 (mài)', b: T('vender') }, { a: '主 (zhǔ)', b: T('Senhor') }, { a: '住 (zhù)', b: T('morar') }], answer: [0, 1, 2, 3], explanation: T('Em cada par as letras são iguais, e o tom decide o sentido.') },
  ],
};
