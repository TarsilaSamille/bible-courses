import { C, T, V } from '../shared.mts';

export default {
  id: 7,
  title: T('O subjuntivo e o futuro do subjuntivo'),
  subtitle: T('que ele venha, quando ele vier'),
  section: T('Os modos do verbo'),
  bibleRef: ['JHN.3.16', 'JHN.14.3', 'MAT.16.24'],
  body: C(`O indicativo afirma um fato: {ele vem}. O subjuntivo fala de desejo, dúvida ou finalidade: {quero que ele venha}.

## O presente do subjuntivo

Parte-se da forma de «eu» e troca-se a vogal: {amo}, {ame}; {recebo}, {receba}; {parto}, {parta}. O irregular também passa: {tenho}, {tenha}; {faço}, {faça}; {digo}, {diga}; {venho}, {venha}. Fogem à regra {seja}, {esteja}, {vá}, {haja}, {saiba}, {dê}, {queira}.

## Onde aparece

Depois de {que} com desejo ou ordem, e depois de {para que}: {para que todo aquele que nele crê não pereça}.

## O futuro do subjuntivo

O português guarda uma forma própria para a condição ou o tempo que ainda vem. Tira-se {-am} do «eles» do perfeito: {falaram}, {falar}; {vieram}, {vier}; {fizeram}, {fizer}; {foram}, {for}; {tiveram}, {tiver}; {quiseram}, {quiser}.

Usa-se depois de {se}, {quando}, {onde} e {quem}, com sentido futuro: {se eu for}, {quando orares}, {onde eu estiver}. É forma viva: no Brasil se diz {se Deus quiser} todo dia.

Nos verbos regulares, {falar} do futuro do subjuntivo é igual ao infinitivo.`),
  vocab: [
    V('pereça', 'perecer', 'se perca, morra'),
    V('para que', 'para que', 'com o fim de que'),
    V('se', 'se', 'no caso de'),
    V('onde', 'onde', 'no lugar em que'),
    V('quem', 'quem', 'a pessoa que'),
    V('querer', 'querer', 'ter vontade de'),
    V('preparar', 'preparar', 'deixar pronto'),
    V('lugar', 'lugar', 'espaço, posição'),
    V('eterna', 'eterno', 'sem fim'),
    V('orar', 'orar', 'falar com Deus'),
  ],
  rules: [
    { n: '1', text: T('{para que} pede subjuntivo.') },
    { n: '2', text: T('Condição ou tempo futuro depois de {se} e {quando}: futuro do subjuntivo.') },
    { n: '3', text: T('Futuro do subjuntivo: «eles» do perfeito sem {-am}.') },
  ],
  notes: [
    { label: T('for: ser e ir'), text: T('Como {foram} é de {ser} e de {ir}, {for} também é dos dois: {se eu for} «se eu partir» em João 14.3; {se for bom}, «no caso de ser bom».') },
  ],
  examples: [
    { text: 'não pereça, mas tenha a vida eterna', gloss: T('Não se perca, e sim viva para sempre.') },
    { text: 'se eu for e vos preparar lugar, virei outra vez', gloss: T('No caso de eu ir e arrumar um lugar para vocês, voltarei.') },
    { text: 'Se alguém quiser vir após mim', gloss: T('Quem tiver vontade de me seguir.') },
  ],
  tables: [
    { caption: T('As duas formas'), head: [T('Pessoa'), T('vir, presente do subjuntivo'), T('vir, futuro do subjuntivo'), T('falar, futuro do subjuntivo')], rows: [['eu', 'venha', 'vier', 'falar'], ['tu', 'venhas', 'vieres', 'falares'], ['ele, você', 'venha', 'vier', 'falar'], ['nós', 'venhamos', 'viermos', 'falarmos'], ['vós', 'venhais', 'vierdes', 'falardes'], ['eles, vocês', 'venham', 'vierem', 'falarem']] },
  ],
  exercise: { kind: 'choose', prompt: T('Qual frase está certa?'), options: [T('Quando ele vem, falaremos.'), T('Quando ele vier, falaremos.'), T('Quando ele venha, falaremos.')], answer: 1, explanation: T('Tempo futuro depois de {quando} pede o futuro do subjuntivo.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete: «Se Deus ___, partiremos amanhã» (querer).'), answer: 'quiser', hint: T('Parta do «eles» do perfeito.'), explanation: T('Tira-se {-am} de {quiseram} e fica {quiser}.') },
    { kind: 'choose', prompt: T('{para que tenhais paz} diz:'), options: [T('uma pergunta'), T('uma finalidade'), T('um fato passado')], answer: 1, explanation: T('{para que} apresenta o fim que se deseja, com o verbo no subjuntivo.') },
    { kind: 'match', prompt: T('Ligue o «eles» do perfeito ao futuro do subjuntivo.'), pairs: [{ a: 'fizeram', b: 'fizer' }, { a: 'foram', b: 'for' }, { a: 'tiveram', b: 'tiver' }, { a: 'disseram', b: 'disser' }], answer: [0, 1, 2, 3], explanation: T('A regra é uma só: sai {-am}.') },
  ],
};
