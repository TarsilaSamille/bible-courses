import { C, T, V } from '../shared.mts';

export default {
  id: 1,
  title: T('Os caracteres'),
  subtitle: T('人 · 口 · 日 · 木 · 明'),
  section: T('Escrita e sons'),
  bibleRef: ['JHN.1.4', 'MAT.5.14'],
  body: C(`O chinês se escreve com caracteres. Em geral, cada caractere vale uma sílaba e tem um sentido: {人} (rén) «pessoa», {口} (kǒu) «boca», {日} (rì) «sol, dia», {木} (mù) «árvore, madeira». O desenho não diz com exatidão como se lê, e por isso se aprende cada caractere junto com o som.

## Os traços

Um traço é uma linha feita sem levantar a caneta. {人} (rén) tem dois traços e {木} (mù) tem quatro. {口} (kǒu) tem três: o lado de cima e o lado direito são um traço só, dobrado.

Escreve-se de cima para baixo e da esquerda para a direita. Quando duas linhas se cruzam, a horizontal costuma vir primeiro, como em {十} (shí) «dez».

## As partes

Muitos caracteres são feitos de outros. {明} (míng) «claro» junta {日} (rì) e {月} (yuè) «lua». {休} (xiū) «descansar» junta {木} (mù) e {亻}, a forma estreita de {人} (rén).

## Sentido e som

Em grande parte dos caracteres, um lado sugere o sentido e o outro sugere o som. Em {妈} (mā) «mãe», {女} (nǚ) «mulher» dá o sentido e {马} (mǎ) «cavalo» empresta apenas o som. A parte pela qual o dicionário classifica o caractere se chama radical: em {妈} (mā) é {女} (nǚ).`),
  vocab: [
    V('人', '人', 'pessoa (rén)'),
    V('口', '口', 'boca (kǒu)'),
    V('日', '日', 'sol, dia (rì)'),
    V('月', '月', 'lua, mês (yuè)'),
    V('木', '木', 'árvore, madeira (mù)'),
    V('水', '水', 'água (shuǐ)'),
    V('火', '火', 'fogo (huǒ)'),
    V('山', '山', 'monte (shān)'),
    V('女', '女', 'mulher, feminino (nǚ)'),
    V('明', '明', 'claro, brilhante (míng)'),
  ],
  rules: [
    { n: '1', text: T('Em geral, um caractere vale uma sílaba.') },
    { n: '2', text: T('Ordem dos traços: de cima para baixo, da esquerda para a direita.') },
    { n: '3', text: T('O radical é a parte que classifica o caractere no dicionário.') },
  ],
  notes: [
    { label: T('Simplificado e tradicional'), text: T('Alguns caracteres têm duas formas. «Porta» é {门} (mén) na escrita simplificada, usada na China continental, e {門} (mén) na tradicional, usada em Taiwan e Hong Kong. O som e o sentido são os mesmos.') },
  ],
  examples: [
    { text: '这生命就是人的光', translit: 'Zhè shēngmìng jiù shì rén de guāng', gloss: T('Esta vida é a luz das pessoas.') },
    { text: '你们是世上的光。', translit: 'Nǐmen shì shìshàng de guāng.', gloss: T('Vós sois a luz do mundo.') },
    { text: '山 · 水 · 火', translit: 'shān · shuǐ · huǒ', gloss: T('monte, água, fogo') },
  ],
  tables: [
    { caption: T('Caracteres feitos de partes'), head: [T('Caractere'), T('Partes'), 'Pinyin', T('Sentido')], rows: [['明', '日 + 月', 'míng', T('claro')], ['休', '亻 + 木', 'xiū', T('descansar')], ['林', '木 + 木', 'lín', T('bosque')], ['好', '女 + 子', 'hǎo', T('bom')], ['妈', '女 + 马', 'mā', T('mãe')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Em {妈} (mā), qual parte sugere o som?'), options: [T('女 (nǚ)'), T('马 (mǎ)'), T('口 (kǒu)')], answer: 1, explanation: T('{马} (mǎ) se lê quase como {妈} (mā); {女} (nǚ) dá o sentido, porque mãe é mulher.') },
  exercises: [
    { kind: 'fill', prompt: T('Escreva em chinês o caractere que significa «bom»: ___'), answer: '好', hint: T('Tem duas partes; a da esquerda é «mulher».'), explanation: T('{好} (hǎo) é feito de {女} (nǚ) e {子} (zǐ).') },
    { kind: 'choose', prompt: T('{日} (rì) é {口} (kǒu) com mais uma linha horizontal no meio. Quantos traços tem?'), options: [T('3'), T('4'), T('5')], answer: 1, explanation: T('{口} (kǒu) tem três traços, porque o canto superior direito se faz sem levantar a caneta. Com mais um, são quatro.') },
    { kind: 'match', prompt: T('Ligue o caractere ao sentido.'), pairs: [{ a: '山', b: T('monte') }, { a: '水', b: T('água') }, { a: '火', b: T('fogo') }, { a: '口', b: T('boca') }], answer: [0, 1, 2, 3], explanation: T('Estes quatro aparecem também como parte de muitos outros caracteres.') },
  ],
};
