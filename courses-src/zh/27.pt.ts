import { C, T, V } from '../shared.mts';

export default {
  id: 27,
  title: T('{之} (zhī), {者} (zhě), {其} (qí) e {所} (suǒ)'),
  subtitle: T('天国之子 · 圣者 · 其中 · 所造的'),
  section: T('O chinês escrito'),
  bibleRef: ['MAT.13.38', 'HEB.11.1', 'PSA.118.24', '1CO.13.13'],
  body: C(`Estas quatro palavras vêm do chinês antigo e continuam vivas na escrita formal e na Bíblia.

## {之} (zhī): o «de» literário

Faz o trabalho de {的} (de) entre descrição e nome: {天国之子} (tiānguó zhī zǐ) «os filhos do reino dos céus». Aparece também em expressões fixas, como {之前} (zhīqián) «antes de».

## {者} (zhě): aquele que

Vem depois de um verbo ou adjetivo e forma o nome da pessoa: {牧者} (mùzhě) «o que pastoreia», {圣者} (shèngzhě) «o Santo», {使者} (shǐzhě) «mensageiro, enviado».

## {其} (qí): dele, disso

Aponta para algo já citado: {其中} (qízhōng) «entre eles, no meio disso», {其次} (qícì) «o seguinte».

## {所} (suǒ): aquilo que se faz

{所} (suǒ) vem antes do verbo e aponta para o objeto dele, para aquilo que recebe a ação: {我所爱的} (wǒ suǒ ài de) «aquele que eu amo», {神所造的} (Shén suǒ zào de) «o que Deus fez». A ordem é: quem age + {所} (suǒ) + verbo + {的} (de). {所} (suǒ) é diferente de {者} (zhě), que aponta para quem age.`),
  vocab: [
    V('之', '之', 'de (literário) (zhī)'),
    V('者', '者', 'aquele que (zhě)'),
    V('其', '其', 'dele, disso (qí)'),
    V('所', '所', 'o que (objeto do verbo) (suǒ)'),
    V('其中', '其中', 'entre eles (qízhōng)'),
    V('使者', '使者', 'mensageiro (shǐzhě)'),
    V('圣者', '圣者', 'o Santo (shèngzhě)'),
    V('望', '望', 'esperar, esperança (wàng)'),
    V('造', '造', 'fazer, criar (zào)'),
    V('定', '定', 'fixar, determinar (dìng)'),
    V('事', '事', 'coisa, assunto (shì)'),
  ],
  rules: [
    { n: '1', text: T('Descrição + {之} (zhī) + nome, em estilo elevado.') },
    { n: '2', text: T('{者} (zhě) aponta para quem age ou é assim.') },
    { n: '3', text: T('Quem age + {所} (suǒ) + verbo + {的} (de): o objeto da ação.') },
  ],
  notes: [
    { label: T('{所} (suǒ) em outras palavras'), text: T('Em {所以} (suǒyǐ) «por isso», {所} (suǒ) já faz parte da palavra e não se analisa. Procure o molde {所} (suǒ) + verbo.') },
  ],
  examples: [
    { text: '好种就是天国之子', translit: 'Hǎo zhǒng jiù shì tiānguó zhī zǐ', gloss: T('A boa semente são os filhos do reino dos céus.') },
    { text: '信就是所望之事的实底', translit: 'Xìn jiù shì suǒ wàng zhī shì de shídǐ', gloss: T('A fé é o fundamento das coisas que se esperam.') },
    { text: '这是耶和华所定的日子', translit: 'Zhè shì Yēhéhuá suǒ dìng de rìzi', gloss: T('Este é o dia que o Senhor determinou.') },
    { text: '其中最大的是爱。', translit: 'Qízhōng zuì dà de shì ài.', gloss: T('O maior deles é o amor.') },
  ],
  tables: [
    { caption: T('As quatro partículas'), head: [T('Palavra'), T('Papel'), T('Exemplo'), T('Na fala')], rows: [['之 (zhī)', T('liga ao nome'), '天国之子 (tiānguó zhī zǐ)', '的 (de)'], ['者 (zhě)', T('quem age'), '使者 (shǐzhě)', '的人 (de rén)'], ['其 (qí)', T('aponta para algo citado'), '其中 (qízhōng)', '他的 (tā de), 他们的 (tāmen de)'], ['所 (suǒ)', T('o objeto do verbo'), '神所造的 (Shén suǒ zào de)', T('(pode faltar)')]] },
  ],
  exercise: { kind: 'choose', prompt: T('«Aquele que eu amo» é:'), options: [T('我所爱的 (wǒ suǒ ài de)'), T('所我爱的 (suǒ wǒ ài de)'), T('爱我的 (ài wǒ de)')], answer: 0, explanation: T('{所} (suǒ) fica logo antes do verbo, depois de quem age. {爱我的} (ài wǒ de) é «quem me ama».') },
  exercises: [
    { kind: 'fill', prompt: T('Complete o Salmo 118.24: «这是耶和华___定的日子» («este é o dia que o Senhor determinou»).'), answer: '所', hint: T('Vem antes do verbo e aponta para o objeto dele, o dia.'), explanation: T('O dia é aquilo que o Senhor determinou: o objeto de {定} (dìng).') },
    { kind: 'choose', prompt: T('Que palavra da fala comum equivale a {之} (zhī) em {天国之子} (tiānguó zhī zǐ)?'), options: [T('的 (de)'), T('是 (shì)'), T('在 (zài)')], answer: 0, explanation: T('Os dois ligam a descrição ao nome; {之} (zhī) é mais elevado.') },
    { kind: 'match', prompt: T('Ligue a palavra ao sentido.'), pairs: [{ a: '牧者 (mùzhě)', b: T('quem pastoreia') }, { a: '其中 (qízhōng)', b: T('entre eles') }, { a: '所造的 (suǒ zào de)', b: T('o que foi feito') }, { a: '天国之子 (tiānguó zhī zǐ)', b: T('filhos do reino dos céus') }], answer: [0, 1, 2, 3], explanation: T('{者} (zhě) mostra quem age, e {所} (suǒ) mostra o que recebe a ação.') },
  ],
};
