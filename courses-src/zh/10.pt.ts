import { C, T, V } from '../shared.mts';

export default {
  id: 10,
  title: T('Negar: {不} (bù) e {没} (méi)'),
  subtitle: T('我不怕。他没有来。'),
  section: T('O verbo'),
  bibleRef: ['JHN.1.5', 'JHN.2.3', 'JHN.2.4', 'LUK.1.30'],
  body: C(`O chinês tem duas negações principais, e as duas vêm antes do verbo.

## {不} (bù)

{不} (bù) nega o que é geral, o presente, o futuro ou a vontade: {我不怕} (wǒ bù pà) «não temo», {他不来} (tā bù lái) «ele não vem» ou «não quer vir». Nega também {是} (shì) e os adjetivos: {他不是我的朋友} (tā bù shì wǒ de péngyou) «ele não é meu amigo», {不好} (bù hǎo) «não é bom».

## {没} (méi) e {没有} (méiyǒu)

{没} (méi) é a negação de {有} (yǒu) «ter, haver»: {我没有书} (wǒ méiyǒu shū) «não tenho livro». Não se diz {不} (bù) com {有} (yǒu).

Antes de outro verbo, {没} (méi) ou {没有} (méiyǒu) diz que algo não aconteceu: {他没有来} (tā méiyǒu lái) «ele não veio».

## A mesma frase, dois sentidos

{他不吃} (tā bù chī) é «ele não come» ou «não quer comer». {他没吃} (tā méi chī) é «ele não comeu».

## Proibir

{不要} (bùyào) é «não faças»: {不要怕} (bùyào pà) «não temas». {不可} (bùkě) é mais solene, comum nos mandamentos: {不可杀人} (bùkě shā rén) «não matarás».

## Ainda não

{还没有} (hái méiyǒu) é «ainda não»: {时候还没有到} (shíhou hái méiyǒu dào) «a hora ainda não chegou».`),
  vocab: [
    V('不', '不', 'não (bù)'),
    V('没', '没', 'não (passado; com 有 yǒu) (méi)'),
    V('没有', '没有', 'não ter, não haver (méiyǒu)'),
    V('不要', '不要', 'não (ordem) (bùyào)'),
    V('不可', '不可', 'não se deve (bùkě)'),
    V('还', '还', 'ainda (hái)'),
    V('黑暗', '黑暗', 'trevas (hēi\'àn)'),
    V('却', '却', 'porém, contudo (què)'),
    V('接受', '接受', 'aceitar, receber (jiēshòu)'),
    V('时候', '时候', 'hora, momento (shíhou)'),
    V('到', '到', 'chegar (dào)'),
    V('朋友', '朋友', 'amigo (péngyou)'),
  ],
  rules: [
    { n: '1', text: T('{不} (bù) + verbo ou adjetivo: presente, futuro, vontade, costume.') },
    { n: '2', text: T('{没} (méi) ou {没有} (méiyǒu) + verbo: não aconteceu.') },
    { n: '3', text: T('{有} (yǒu) se nega com {没} (méi).') },
  ],
  notes: [
    { label: T('O tom de {不} (bù)'), text: T('Em {不是} (bù shì) e {不要} (bùyào) o segundo caractere tem o quarto tom, e por isso {不} (bù) soa bú. Em {不可} (bùkě) e {不怕} (bù pà) veja o tom seguinte: {可} (kě) tem o terceiro, {怕} (pà) o quarto.') },
  ],
  examples: [
    { text: '黑暗却不接受光。', translit: 'Hēi\'àn què bù jiēshòu guāng.', gloss: T('As trevas, porém, não aceitam a luz.') },
    { text: '他们没有酒了。', translit: 'Tāmen méiyǒu jiǔ le.', gloss: T('Eles não têm mais vinho.') },
    { text: '我的时候还没有到。', translit: 'Wǒ de shíhou hái méiyǒu dào.', gloss: T('A minha hora ainda não chegou.') },
    { text: '马利亚，不要怕！', translit: 'Mǎlìyà, bùyào pà!', gloss: T('Maria, não temas!') },
  ],
  tables: [
    { caption: T('{不} (bù) ou {没} (méi)'), head: [T('Frase'), 'Pinyin', T('Sentido')], rows: [['他不来。', 'Tā bù lái.', T('ele não vem')], ['他没有来。', 'Tā méiyǒu lái.', T('ele não veio')], ['他没有书。', 'Tā méiyǒu shū.', T('ele não tem livro')], ['他不是门徒。', 'Tā bù shì méntú.', T('ele não é discípulo')]] },
  ],
  exercise: { kind: 'choose', prompt: T('«Ele não veio» (o fato não aconteceu) é:'), options: [T('他不来 (tā bù lái)'), T('他没有来 (tā méiyǒu lái)'), T('他不要来 (tā bùyào lái)')], answer: 1, explanation: T('{没有} (méiyǒu) antes do verbo nega um fato passado. {不} (bù) fala do presente, do futuro ou da vontade.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete João 1.5: «黑暗却___接受光» («as trevas não aceitam a luz»).'), answer: '不', hint: T('A frase está no presente; um caractere.'), explanation: T('{不} (bù) nega o presente ou a vontade: elas não aceitam.') },
    { kind: 'choose', prompt: T('Qual é a negação de {我有书} (wǒ yǒu shū)?'), options: [T('我不有书 (wǒ bù yǒu shū)'), T('我没有书 (wǒ méiyǒu shū)'), T('我不是书 (wǒ bù shì shū)')], answer: 1, explanation: T('O verbo {有} (yǒu) só aceita {没} (méi).') },
    { kind: 'match', prompt: T('Ligue a negação ao sentido.'), pairs: [{ a: '不是 (bù shì)', b: T('não é') }, { a: '没有 (méiyǒu)', b: T('não ter') }, { a: '不要 (bùyào)', b: T('não faças') }, { a: '还没有 (hái méiyǒu)', b: T('ainda não') }], answer: [0, 1, 2, 3], explanation: T('{没} (méi) vai com {有} (yǒu), e {还} (hái) acrescenta «ainda».') },
  ],
};
