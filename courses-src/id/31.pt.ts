import { C, T, V } from '../shared.mts';

export default {
  id: 31,
  section: T('Leitura'),
  title: T('A carta de Tiago'),
  subtitle: T('conselhos, ordens e proibições: -lah, hendaklah e jangan'),
  body: C(`## Uma carta de conselhos

{Yakobus} (Tiago) é quase toda feita de conselhos práticos: como enfrentar provações, como falar, como tratar os pobres, como mostrar a fé em obras. Por isso a TB usa nela, mais do que em qualquer outra carta, as formas indonésias de pedir, ordenar e proibir. Esta lição lê o capítulo 1 com essas formas na mão.

## Três maneiras de pedir

O indonésio tem três degraus para dizer a alguém o que fazer:

- **O verbo com {-lah}**: o sufixo {-lah} transforma o verbo numa ordem clara. Tiago abre com {anggaplah} «considerai» (v. 2), depois {biarkanlah} «deixai» (v. 4) e {ingatlah} «lembrai-vos» (v. 19).
- **{hendaklah} + verbo**: um conselho firme, mais formal, como «convém que». Em {hendaklah ia memintakannya kepada Allah} (v. 5), quem tem falta de sabedoria «peça-a a Deus». Em {hendaklah kamu menjadi pelaku firman} (v. 22), «sede praticantes da palavra».
- **{jangan} ou {janganlah}**: a proibição, «não». {janganlah sesat} (v. 16) é «não vos enganeis».

O verbo em si não muda: quem carrega a ordem é {-lah}, {hendaklah} ou {jangan}.

## Condição e finalidade

Os conselhos vêm presos a condições e propósitos, e a TB os marca com palavras próprias:

- {apabila} e {jika} «se, quando»: {apabila kamu jatuh ke dalam berbagai-bagai pencobaan} (v. 2). {jika} é mais curto e comum; {apabila} soa mais formal.
- {supaya} «para que»: a perseverança deve dar fruto {supaya kamu menjadi sempurna} (v. 4).
- {sebab} «porque»: {sebab kamu tahu} (v. 3).

## Substantivos feitos de verbos e adjetivos

Tiago fala de qualidades e de pessoas que agem. Para isso o indonésio forma substantivos com afixos:

- **{ke-…-an}** faz um substantivo abstrato: {bahagia} «feliz» → {kebahagiaan} «felicidade» (v. 2); {tekun} «perseverante» → {ketekunan} «perseverança» (v. 3); {kurang} «menos» → {kekurangan} «falta» (v. 4-5).
- **{pe-}** faz «quem faz»: {pelaku} «quem pratica» e {pendengar} «quem ouve» (v. 22). O versículo opõe os dois: {pelaku firman dan bukan hanya pendengar saja}.
- **{pe-…-an}** faz o resultado ou o processo: {pencobaan} «provação» (v. 2).

## yang kukasihi

{saudara-saudara yang kukasihi} (v. 16 e 19) é «irmãos a quem eu amo». {ku-} é «eu» colado na frente do verbo, numa construção passiva: «que por mim são amados». O português prefere a ativa; o indonésio, numa oração com {yang}, prefere esta forma.

## A regra de leitura

Quando um versículo de Tiago parecer só uma frase solta, procure primeiro {-lah}, {hendaklah} ou {jangan}: é ali que está o conselho. Depois procure {jika}, {apabila} e {supaya}: é ali que está a condição e o motivo.`),
  vocab: [
    V('anggaplah', 'anggap', 'considerai (ordem)'),
    V('ingatlah', 'ingat', 'lembrai-vos (ordem)'),
    V('hendaklah', 'hendak', 'convém que, deve (conselho)'),
    V('jangan', 'jangan', 'não (proibição)'),
    V('apabila', 'apabila', 'se, quando'),
    V('jika', 'jika', 'se'),
    V('supaya', 'supaya', 'para que'),
    V('sebab', 'sebab', 'porque'),
    V('kebahagiaan', 'bahagia', 'felicidade'),
    V('ketekunan', 'tekun', 'perseverança'),
    V('kekurangan', 'kurang', 'falta'),
    V('pencobaan', 'coba', 'provação'),
    V('pelaku', 'laku', 'quem pratica'),
    V('pendengar', 'dengar', 'ouvinte'),
    V('hikmat', 'hikmat', 'sabedoria'),
    V('iman', 'iman', 'fé'),
    V('perbuatan', 'buat', 'obra, ação'),
    V('saudara', 'saudara', 'irmão'),
  ],
  rules: [
    {
      n: '1',
      text: T('{-lah} no verbo faz uma ordem: {ingat} «lembrar» → {ingatlah} «lembrai-vos».'),
    },
    {
      n: '2',
      text: T('{hendaklah} + verbo é um conselho firme e formal: «convém que, deve».'),
    },
    {
      n: '3',
      text: T('{jangan} (ou {janganlah}) antes do verbo é a proibição: «não».'),
    },
    {
      n: '4',
      text: T('{ke-…-an} forma substantivo abstrato ({kebahagiaan}); {pe-} forma quem faz ({pelaku}, {pendengar}).'),
    },
    {
      n: '5',
      text: T('Em {yang kukasihi}, {ku-} é «eu» na frente do verbo: «a quem eu amo».'),
    },
  ],
  notes: [
    {
      label: T('Edições da TB'),
      text: T('A redação da TB pode variar um pouco entre edições. Se a sua cópia trouxer outra palavra num ponto isolado, as formas de ordem e de conselho estudadas aqui continuam as mesmas.'),
    },
    {
      label: T('Cuidado'),
      text: T('{-lah} também aparece fora de ordens, como ênfase: {itulah} «é isso». Numa ordem, ele vem colado ao verbo no começo da frase.'),
    },
  ],
  examples: [
    { text: 'Ingatlah hal ini.', gloss: T('Lembrai-vos disto.') },
    { text: 'Bacalah surat itu.', gloss: T('Leia a carta.') },
    { text: 'Hendaklah kamu berdoa.', gloss: T('Convém que vocês orem.') },
    { text: 'Jangan takut.', gloss: T('Não tenha medo.') },
    { text: 'Janganlah sesat.', gloss: T('Não vos enganeis.') },
    { text: 'Jika hujan, kami tinggal di rumah.', gloss: T('Se chover, ficamos em casa.') },
    { text: 'Ia belajar supaya pandai.', gloss: T('Ele estuda para ficar inteligente.') },
    { text: 'Ketekunan menghasilkan buah.', gloss: T('A perseverança dá fruto.') },
    { text: 'Ia pelaku firman, bukan hanya pendengar.', gloss: T('Ele pratica a palavra, não só a ouve.') },
    { text: 'Saudara-saudara yang kukasihi.', gloss: T('Irmãos a quem eu amo.') },
  ],
  tables: [
    {
      caption: T('Pedir, aconselhar e proibir'),
      head: [T('Forma'), T('Força'), T('Exemplo em Tiago 1')],
      rows: [
        ['verbo + -lah', T('ordem'), 'ingatlah (v. 19)'],
        ['hendaklah + verbo', T('conselho firme'), 'hendaklah kamu menjadi (v. 22)'],
        ['jangan / janganlah', T('proibição'), 'janganlah sesat (v. 16)'],
      ],
    },
    {
      caption: T('Substantivos com afixo'),
      head: [T('Raiz'), T('Afixo'), T('Substantivo'), T('Sentido')],
      rows: [
        ['bahagia', 'ke-…-an', 'kebahagiaan', T('felicidade')],
        ['tekun', 'ke-…-an', 'ketekunan', T('perseverança')],
        ['laku', 'pe-', 'pelaku', T('quem pratica')],
        ['dengar', 'pe-', 'pendengar', T('ouvinte')],
        ['coba', 'pe-…-an', 'pencobaan', T('provação')],
      ],
    },
  ],
  exercise: {
    kind: 'choose',
    prompt: T('Qual forma é uma proibição?'),
    options: [T('janganlah sesat'), T('ingatlah hal ini'), T('hendaklah kamu berdoa'), T('supaya kamu sempurna')],
    answer: 0,
  },
  exercises: [
    {
      kind: 'fill',
      prompt: T('Complete com a ordem: «Leia!» = Baca___.'),
      answer: 'lah',
      hint: T('O sufixo que transforma o verbo em ordem.'),
    },
    {
      kind: 'choose',
      prompt: T('Em {pelaku firman}, o que o prefixo {pe-} faz?'),
      options: [T('forma «quem faz»'), T('forma uma ordem'), T('nega o verbo'), T('marca o passado')],
      answer: 0,
    },
    {
      kind: 'match',
      prompt: T('Ligue a palavra ao sentido'),
      pairs: [
        { a: T('{jika}'), b: T('se') },
        { a: T('{supaya}'), b: T('para que') },
        { a: T('{sebab}'), b: T('porque') },
        { a: T('{jangan}'), b: T('não (proibição)') },
      ],
      answer: [0, 1, 2, 3],
    },
  ],
};
