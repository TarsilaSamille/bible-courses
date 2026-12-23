import { C, T, V } from '../shared.mts';

export default {
  id: 22,
  title: T('Perguntar'),
  subtitle: T('吗 · 谁 · 什么 · 哪里'),
  section: T('Pronomes e perguntas'),
  bibleRef: ['JHN.11.26', 'JHN.18.38', 'JHN.14.5'],
  body: C(`A pergunta em chinês não muda a ordem das palavras. Há três modos de perguntar.

## {吗} (ma) no fim

Põe-se {吗} (ma) no fim de uma afirmação e ela vira pergunta de sim ou não: {你信} (nǐ xìn) «crês», {你信吗} (nǐ xìn ma) «crês?». A resposta repete o verbo: {我信} (wǒ xìn) ou {我不信} (wǒ bù xìn).

## A palavra de pergunta no lugar da resposta

{谁} (shéi) «quem», {什么} (shénme) «o quê», {哪里} (nǎlǐ) «onde», {怎样} (zěnyàng) e {怎么} (zěnme) «como», {为什么} (wèishénme) «por quê». Ficam onde ficaria a resposta: {他是谁} (tā shì shéi) é, palavra por palavra, «ele é quem?», e {你要什么} (nǐ yào shénme), «queres o quê?». Nessas perguntas, em geral, não se usa {吗} (ma).

## Verbo + {不} (bù) + verbo

Oferecem-se os dois lados: {你去不去} (nǐ qù bù qù) «vais ou não vais?». Em Mateus 12.10 perguntam a Jesus se curar no sábado {可以不可以} (kěyǐ bù kěyǐ) «é permitido ou não».

## {呢} (ne)

{呢} (ne) no fim suaviza a pergunta ou devolve a palavra: {你呢} (nǐ ne) «e tu?». Na Bíblia acompanha muitas perguntas com {什么} (shénme) e {怎么} (zěnme).`),
  vocab: [
    V('吗', '吗', 'partícula de pergunta (ma)'),
    V('谁', '谁', 'quem (shéi)'),
    V('什么', '什么', 'o quê, que (shénme)'),
    V('哪里', '哪里', 'onde (nǎlǐ)'),
    V('怎么', '怎么', 'como (zěnme)'),
    V('怎样', '怎样', 'como, de que modo (zěnyàng)'),
    V('为什么', '为什么', 'por quê (wèishénme)'),
    V('呢', '呢', 'partícula que suaviza (ne)'),
    V('知道', '知道', 'saber (zhīdào)'),
    V('路', '路', 'caminho (lù)'),
  ],
  rules: [
    { n: '1', text: T('Afirmação + {吗} (ma): pergunta de sim ou não.') },
    { n: '2', text: T('A palavra de pergunta fica no lugar da resposta.') },
    { n: '3', text: T('Com verbo + {不} (bù) + verbo não se usa {吗} (ma).') },
  ],
  notes: [
    { label: T('Não confundir'), text: T('{谁} (shéi) também se lê shuí. E não confunda {哪里} (nǎlǐ) «onde?», com terceiro tom e {口} (kǒu) à esquerda, com {那里} (nàlǐ) «ali».') },
  ],
  examples: [
    { text: '你信这话吗？', translit: 'Nǐ xìn zhè huà ma?', gloss: T('Crês nisto?') },
    { text: '真理是什么呢？', translit: 'Zhēnlǐ shì shénme ne?', gloss: T('O que é a verdade?') },
    { text: '我们不知道你往哪里去，怎么知道那条路呢？', translit: 'Wǒmen bù zhīdào nǐ wǎng nǎlǐ qù, zěnme zhīdào nà tiáo lù ne?', gloss: T('Não sabemos para onde vais; como saberemos o caminho?') },
    { text: '安息日治病可以不可以？', translit: 'Ānxīrì zhì bìng kěyǐ bù kěyǐ?', gloss: T('É permitido curar no sábado?') },
  ],
  tables: [
    { caption: T('Pergunta e resposta'), head: [T('Pergunta'), T('Resposta'), T('O que muda')], rows: [['他是谁？', '他是约翰。', '谁 (shéi) → 约翰 (Yuēhàn)'], ['你要什么？', '我要水。', '什么 (shénme) → 水 (shuǐ)'], ['他在哪里？', '他在家。', '哪里 (nǎlǐ) → 家 (jiā)'], ['你信吗？', '我信。', T('吗 (ma) some')]] },
  ],
  exercise: { kind: 'choose', prompt: T('«Quem é ele?» é:'), options: [T('谁他是？ (shéi tā shì)'), T('他是谁？ (tā shì shéi)'), T('是他谁？ (shì tā shéi)')], answer: 1, explanation: T('{谁} (shéi) fica no lugar da resposta, depois de {是} (shì).') },
  exercises: [
    { kind: 'fill', prompt: T('Complete João 11.26: «你信这话___？» («Crês nisto?»)'), answer: ['吗', '嗎'], hint: T('A resposta será sim ou não.'), explanation: T('{吗} (ma) transforma a afirmação em pergunta de sim ou não.') },
    { kind: 'choose', prompt: T('Como se responde «sim» a {你去吗} (nǐ qù ma)?'), options: [T('我吗 (wǒ ma)'), T('我去 (wǒ qù)'), T('我不去 (wǒ bù qù)')], answer: 1, explanation: T('Repete-se o verbo da pergunta.') },
    { kind: 'match', prompt: T('Ligue a palavra de pergunta ao sentido.'), pairs: [{ a: '谁 (shéi)', b: T('quem') }, { a: '哪里 (nǎlǐ)', b: T('onde') }, { a: '怎么 (zěnme)', b: T('como') }, { a: '为什么 (wèishénme)', b: T('por quê') }], answer: [0, 1, 2, 3], explanation: T('{为什么} (wèishénme) contém {什么} (shénme): ao pé da letra, «por causa de quê».') },
  ],
};
