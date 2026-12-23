import { C, T, V } from '../shared.mts';

export default {
  id: 9,
  title: T('Os verbos mais usados'),
  subtitle: T('有 · 来 · 去 · 说 · 听 · 信'),
  section: T('O verbo'),
  bibleRef: ['JHN.10.27', 'JHN.10.28', 'JHN.14.1'],
  body: C(`O verbo chinês tem uma forma só. {我信} (wǒ xìn), {你信} (nǐ xìn), {他们信} (tāmen xìn): «creio», «crês», «creem». Quem age se vê pelo sujeito, e o tempo, pelo contexto.

## {有} (yǒu): ter e haver

Com uma pessoa antes, é «ter»: {我有书} (wǒ yǒu shū) «tenho um livro». Sem ninguém antes, ou com um lugar, é «haver»: {有光} (yǒu guāng) «há luz».

## Vir e ir

{来} (lái) é «vir» para perto de quem fala; {去} (qù) é «ir» para longe.

## Tentar e conseguir

{看} (kàn) é «olhar» e {听} (tīng) é «escutar». Com {见} (jiàn) no fim, o ato dá resultado: {看见} (kànjiàn) «ver», {听见} (tīngjiàn) «ouvir». Pode-se olhar sem ver.

## {给} (gěi): dar a alguém

Quem recebe vem logo depois do verbo, e a coisa vem em seguida: {我给你水} (wǒ gěi nǐ shuǐ) «eu te dou água».

## Verbo e objeto juntos

Alguns verbos pedem um objeto mesmo quando não se diz qual. «Comer», sem dizer o quê, é {吃饭} (chī fàn), ao pé da letra «comer arroz».`),
  vocab: [
    V('有', '有', 'ter, haver (yǒu)'),
    V('来', '来', 'vir (lái)'),
    V('去', '去', 'ir (qù)'),
    V('说', '说', 'dizer (shuō)'),
    V('听', '听', 'escutar (tīng)'),
    V('听见', '听见', 'ouvir (tīngjiàn)'),
    V('看见', '看见', 'ver (kànjiàn)'),
    V('信', '信', 'crer (xìn)'),
    V('喝', '喝', 'beber (hē)'),
    V('给', '给', 'dar (gěi)'),
    V('声音', '声音', 'voz, som (shēngyīn)'),
    V('永生', '永生', 'vida eterna (yǒngshēng)'),
  ],
  rules: [
    { n: '1', text: T('O verbo tem a mesma forma para todas as pessoas.') },
    { n: '2', text: T('{看见} (kànjiàn), {听见} (tīngjiàn): {见} (jiàn) indica que se conseguiu perceber.') },
    { n: '3', text: T('{给} (gěi) + pessoa + coisa.') },
  ],
  notes: [
    { label: T('{听} (tīng) também é obedecer'), text: T('Em {听你的话} (tīng nǐ de huà), «escutar as tuas palavras», {听} (tīng) pode querer dizer «obedecer», como o nosso «dar ouvidos».') },
  ],
  examples: [
    { text: '我的羊听我的声音，我也认识他们，他们也跟着我。', translit: 'Wǒ de yáng tīng wǒ de shēngyīn, wǒ yě rènshi tāmen, tāmen yě gēnzhe wǒ.', gloss: T('As minhas ovelhas ouvem a minha voz; eu as conheço, e elas me seguem.') },
    { text: '你们信神，也当信我。', translit: 'Nǐmen xìn Shén, yě dāng xìn wǒ.', gloss: T('Credes em Deus; crede também em mim.') },
    { text: '神说：“要有光”，就有了光。', translit: 'Shén shuō: "Yào yǒu guāng", jiù yǒu le guāng.', gloss: T('Deus disse: «Haja luz», e houve luz.') },
    { text: '请你给我水喝。', translit: 'Qǐng nǐ gěi wǒ shuǐ hē.', gloss: T('Por favor, dá-me água para beber.') },
  ],
  tables: [
    { caption: T('Olhar e ver'), head: [T('Ato'), T('Sentido'), T('Resultado'), T('Sentido')], rows: [['看 (kàn)', T('olhar'), '看见 (kànjiàn)', T('ver')], ['听 (tīng)', T('escutar'), '听见 (tīngjiàn)', T('ouvir')]] },
  ],
  exercise: { kind: 'choose', prompt: T('«Eu te dou água» é:'), options: [T('我给你水 (wǒ gěi nǐ shuǐ)'), T('我你给水 (wǒ nǐ gěi shuǐ)'), T('你给我水 (nǐ gěi wǒ shuǐ)')], answer: 0, explanation: T('Quem dá vem antes de {给} (gěi); quem recebe vem logo depois.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete João 14.1 com «crer»: «你们___神» («vós credes em Deus»).'), answer: '信', hint: T('Um caractere: «pessoa» à esquerda, «fala» à direita.'), explanation: T('{信} (xìn) vem direto antes do objeto, sem preposição.') },
    { kind: 'choose', prompt: T('Em {有光} (yǒu guāng), {有} (yǒu) quer dizer:'), options: [T('haver'), T('ser'), T('ver')], answer: 0, explanation: T('Não há dono da luz antes do verbo; por isso é «haver», não «ter».') },
    { kind: 'match', prompt: T('Ligue o verbo ao sentido.'), pairs: [{ a: '来 (lái)', b: T('vir') }, { a: '去 (qù)', b: T('ir') }, { a: '说 (shuō)', b: T('dizer') }, { a: '喝 (hē)', b: T('beber') }], answer: [0, 1, 2, 3], explanation: T('{喝} (hē) tem {口} (kǒu) «boca» à esquerda, uma pista do sentido.') },
  ],
};
