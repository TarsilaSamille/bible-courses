import { C, T, V } from '../shared.mts';

export default {
  id: 4,
  title: T('Sem espaços entre as palavras'),
  subtitle: T('起初，神创造天地。'),
  section: T('Escrita e sons'),
  bibleRef: ['GEN.1.1', 'JHN.14.6'],
  body: C(`O chinês não separa as palavras com espaço: {神创造天地} (Shén chuàngzào tiāndì) «Deus cria céu e terra». Quem lê precisa descobrir onde cada palavra acaba.

## Uma ou duas sílabas

As palavras muito comuns costumam ter um caractere: {神} (Shén) «Deus», {爱} (ài) «amar», {道} (dào) «caminho, Palavra». Muitas outras têm dois: {生命} (shēngmìng) «vida», {创造} (chuàngzào) «criar», {门徒} (méntú) «discípulo».

## Juntar sentidos

Nas palavras de dois caracteres, o sentido das partes ajuda. {天使} (tiānshǐ) «anjo» é {天} (tiān) «céu» mais {使} (shǐ) «enviado». {道路} (dàolù) «caminho» junta dois caracteres de sentido próximo.

## Nomes próprios

Nos nomes estrangeiros, os caracteres valem só pelo som: {耶稣} (Yēsū) «Jesus», {约翰} (Yuēhàn) «João». Não procure sentido em cada parte. O pinyin usa maiúscula; o caractere não muda.

## A pontuação ajuda

A vírgula {，} separa partes da frase. A vírgula de lista {、} separa coisas da mesma lista: {道路、真理、生命} (dàolù, zhēnlǐ, shēngmìng). O ponto final é um pequeno círculo: {。}.`),
  vocab: [
    V('神', '神', 'Deus (Shén)'),
    V('爱', '爱', 'amar, amor (ài)'),
    V('道', '道', 'caminho, Palavra (dào)'),
    V('起初', '起初', 'no princípio (qǐchū)'),
    V('创造', '创造', 'criar (chuàngzào)'),
    V('天地', '天地', 'céu e terra (tiāndì)'),
    V('天使', '天使', 'anjo (tiānshǐ)'),
    V('门徒', '门徒', 'discípulo (méntú)'),
    V('生命', '生命', 'vida (shēngmìng)'),
    V('真理', '真理', 'verdade (zhēnlǐ)'),
    V('耶稣', '耶稣', 'Jesus (Yēsū)'),
  ],
  rules: [
    { n: '1', text: T('Não há espaço entre as palavras; a maioria tem um ou dois caracteres.') },
    { n: '2', text: T('Nos nomes estrangeiros, os caracteres indicam o som.') },
    { n: '3', text: T('{、} separa itens de uma lista; {，} separa partes da frase.') },
  ],
  notes: [
    { label: T('Como achar o corte'), text: T('Marque primeiro o que já conhece, como {神} (Shén) e {耶稣} (Yēsū). O que sobra entre duas palavras conhecidas costuma ser uma palavra de dois caracteres.') },
  ],
  examples: [
    { text: '起初，神创造天地。', translit: 'Qǐchū, Shén chuàngzào tiāndì.', gloss: T('No princípio, Deus criou o céu e a terra.') },
    { text: '太初有道，道与神同在，道就是神。', translit: 'Tàichū yǒu Dào, Dào yǔ Shén tóng zài, Dào jiù shì Shén.', gloss: T('No princípio havia a Palavra; a Palavra estava com Deus; a Palavra era Deus.') },
    { text: '有一个人，是从神那里差来的，名叫约翰。', translit: 'Yǒu yī gè rén, shì cóng Shén nàlǐ chāi lái de, míng jiào Yuēhàn.', gloss: T('Houve um homem enviado da parte de Deus, chamado João.') },
  ],
  tables: [
    { caption: T('Gênesis 1.1, palavra por palavra'), head: [T('Palavra'), 'Pinyin', T('Sentido')], rows: [['起初', 'qǐchū', T('no princípio')], ['神', 'Shén', T('Deus')], ['创造', 'chuàngzào', T('criar')], ['天地', 'tiāndì', T('céu e terra')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Qual é o corte certo de {耶稣爱门徒} (Yēsū ài méntú) «Jesus ama os discípulos»?'), options: [T('耶 / 稣爱 / 门徒'), T('耶稣 / 爱 / 门徒'), T('耶稣 / 爱门 / 徒')], answer: 1, explanation: T('{耶稣} (Yēsū) e {门徒} (méntú) têm dois caracteres cada um; {爱} (ài) é uma palavra sozinha.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete Gênesis 1.1 com «criar»: «起初，神___天地。»'), answer: ['创造', '創造'], hint: T('É uma palavra de dois caracteres.'), explanation: T('{创造} (chuàngzào) fica entre quem age, {神} (Shén), e aquilo que é feito, {天地} (tiāndì).') },
    { kind: 'choose', prompt: T('O que o sinal {、} separa em {道路、真理、生命} (dàolù, zhēnlǐ, shēngmìng)?'), options: [T('duas frases completas'), T('itens de uma lista'), T('as sílabas de uma palavra')], answer: 1, explanation: T('São três nomes seguidos na mesma lista.') },
    { kind: 'match', prompt: T('Ligue a palavra ao sentido.'), pairs: [{ a: '天使 (tiānshǐ)', b: T('anjo') }, { a: '门徒 (méntú)', b: T('discípulo') }, { a: '真理 (zhēnlǐ)', b: T('verdade') }, { a: '生命 (shēngmìng)', b: T('vida') }], answer: [0, 1, 2, 3], explanation: T('As quatro têm dois caracteres e funcionam como uma palavra só.') },
  ],
};
