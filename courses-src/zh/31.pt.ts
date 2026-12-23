import { C, T, V } from '../shared.mts';

export default {
  id: 31,
  title: T('Leitura: Salmo 119'),
  subtitle: T('你的话是我脚前的灯，是我路上的光。'),
  section: T('Leituras'),
  bibleRef: ['PSA.119.11', 'PSA.119.18', 'PSA.119.105'],
  body: C(`O Salmo 119 é o mais longo da Bíblia: 176 versículos em 22 blocos de oito. Em hebraico, os oito versículos de um bloco começam com a mesma letra, e os blocos seguem o alfabeto. O chinês não tem alfabeto, e esse jogo se perde na tradução. O que se vê bem em chinês é outra coisa: muitos nomes para a palavra de Deus.

## Versículo 11

{我将你的话藏在心里} (wǒ jiāng nǐ de huà cáng zài xīnlǐ): {将} (jiāng) põe o objeto antes do verbo, como {把} (bǎ). O lugar vem depois do verbo, com {在} (zài)… {里} (lǐ). {免得我得罪你} (miǎnde wǒ dézuì nǐ) dá o propósito: «para que eu não peque contra ti».

## Versículo 18

{求你开我的眼睛} (qiú nǐ kāi wǒ de yǎnjing) é um pedido: {求} (qiú) «rogo» + {你} (nǐ) + o que se pede. {使我看出} (shǐ wǒ kànchū) tem {我} (wǒ) no meio: ele me abre os olhos, e eu vejo.

## Versículo 105

{你的话} (nǐ de huà) é o sujeito de dois {是} (shì). Cada metade tem uma descrição com {的} (de): {我脚前的灯} (wǒ jiǎo qián de dēng) «a lâmpada diante dos meus pés», {我路上的光} (wǒ lùshàng de guāng) «a luz no meu caminho».`),
  vocab: [
    V('律法', '律法', 'lei (lǜfǎ)'),
    V('法度', '法度', 'testemunho, estatuto (fǎdù)'),
    V('训词', '训词', 'preceito (xùncí)'),
    V('律例', '律例', 'decreto (lǜlì)'),
    V('命令', '命令', 'mandamento (mìnglìng)'),
    V('典章', '典章', 'ordenança, juízo (diǎnzhāng)'),
    V('话', '话', 'palavra (huà)'),
    V('灯', '灯', 'lâmpada (dēng)'),
    V('脚', '脚', 'pé (jiǎo)'),
    V('藏', '藏', 'esconder, guardar (cáng)'),
    V('眼睛', '眼睛', 'olho (yǎnjing)'),
    V('免得', '免得', 'para que não (miǎnde)'),
  ],
  rules: [
    { n: '1', text: T('{求你} (qiú nǐ) + verbo: pedido a Deus.') },
    { n: '2', text: T('{将} (jiāng) + objeto + verbo + {在} (zài) + lugar.') },
    { n: '3', text: T('{免得} (miǎnde) apresenta o que se quer evitar.') },
  ],
  notes: [
    { label: T('Pistas no desenho'), text: T('{话} (huà) e {训词} (xùncí) trazem {讠}, a forma estreita de «fala». {律法} (lǜfǎ) e {法度} (fǎdù) têm {法} (fǎ) «lei, método» em comum.') },
  ],
  examples: [
    { text: '你的话是我脚前的灯，是我路上的光。', translit: 'Nǐ de huà shì wǒ jiǎo qián de dēng, shì wǒ lùshàng de guāng.', gloss: T('A tua palavra é lâmpada diante dos meus pés e luz no meu caminho.') },
    { text: '我将你的话藏在心里，免得我得罪你。', translit: 'Wǒ jiāng nǐ de huà cáng zài xīnlǐ, miǎnde wǒ dézuì nǐ.', gloss: T('Guardo a tua palavra no coração, para não pecar contra ti.') },
    { text: '求你开我的眼睛，使我看出你律法中的奇妙。', translit: 'Qiú nǐ kāi wǒ de yǎnjing, shǐ wǒ kànchū nǐ lǜfǎ zhōng de qímiào.', gloss: T('Abre os meus olhos, para que eu veja as maravilhas da tua lei.') },
  ],
  tables: [
    { caption: T('Nomes para a palavra de Deus'), head: [T('Palavra'), T('Sentido'), T('Versículo')], rows: [['律法 (lǜfǎ)', T('lei'), '119.1'], ['法度 (fǎdù)', T('testemunho'), '119.2'], ['训词 (xùncí)', T('preceito'), '119.4'], ['律例 (lǜlì)', T('decreto'), '119.5'], ['命令 (mìnglìng)', T('mandamento'), '119.6'], ['话 (huà)', T('palavra'), '119.9'], ['典章 (diǎnzhāng)', T('ordenança'), '119.13']] },
  ],
  exercise: { kind: 'choose', prompt: T('Em {我将你的话藏在心里} (wǒ jiāng nǐ de huà cáng zài xīnlǐ), o que é guardado?'), options: [T('我 (wǒ)'), T('你的话 (nǐ de huà)'), T('心里 (xīnlǐ)')], answer: 1, explanation: T('{将} (jiāng) traz o objeto, {你的话} (nǐ de huà), para antes do verbo {藏} (cáng).') },
  exercises: [
    { kind: 'fill', prompt: T('Complete o Salmo 119.105 com «luz»: «你的话是我脚前的灯，是我路上的___。»'), answer: '光', hint: T('É a palavra de «a luz do mundo».'), explanation: T('{灯} (dēng) é a lâmpada; {光} (guāng) é a luz que ela dá.') },
    { kind: 'choose', prompt: T('O que o Salmo 119 tem em hebraico e o chinês não mostra?'), options: [T('versículos numerados'), T('blocos que seguem as letras do alfabeto'), T('vários nomes para a lei')], answer: 1, explanation: T('O chinês se escreve com caracteres, sem alfabeto. Os vários nomes para a lei se mantêm na tradução.') },
    { kind: 'match', prompt: T('Ligue a palavra ao sentido.'), pairs: [{ a: '律法 (lǜfǎ)', b: T('lei') }, { a: '命令 (mìnglìng)', b: T('mandamento') }, { a: '灯 (dēng)', b: T('lâmpada') }, { a: '眼睛 (yǎnjing)', b: T('olho') }], answer: [0, 1, 2, 3], explanation: T('{灯} (dēng) tem {火} (huǒ) «fogo» à esquerda, uma pista do sentido.') },
  ],
};
