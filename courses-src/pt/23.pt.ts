import { C, T, V } from '../shared.mts';

export default {
  id: 23,
  title: T('O passado antes do passado e a ação em curso'),
  subtitle: T('dissera, tinha dito, estava dormindo'),
  section: T('O verbo: forma e tempo'),
  bibleRef: ['MAT.26.75', 'MRK.5.33', 'MAT.8.24', 'MAT.28.20'],
  body: C(`Além de {falou} e {falava}, há formas que situam uma ação em relação a outra.

## O mais-que-perfeito

É o passado anterior a outro passado: {tinha acontecido} «aconteceu antes». Forma-se com {tinha} ou {havia} + particípio, que aqui não muda: {ela tinha falado}.

## A forma de uma palavra

A Almeida usa também {dissera} «tinha dito», {fizera} «tinha feito», {mandara} «tinha mandado». Tira-se o {-m} do «eles» do perfeito: {disseram}, {dissera}. Hoje ela vive na escrita; na fala diz-se {tinha dito}.

## estar + -ndo

O gerúndio, em {-ando}, {-endo}, {-indo}, mostra a ação em curso: {estava dormindo}. Sozinho, liga duas ações: {E ele, despertando, repreendeu o vento}.

## tenho falado

{tenho} + particípio diz, no português de hoje, o que se repete até agora: {tenho orado} «venho orando nestes dias». Um fato único pede {falei}. Na Almeida o uso é mais largo: {eu vos tenho mandado} é «eu mandei a vocês».`),
  vocab: [
    V('dissera', 'dizer', 'tinha dito'),
    V('fizera', 'fazer', 'tinha feito'),
    V('acontecer', 'acontecer', 'suceder'),
    V('dormir', 'dormir', 'repousar em sono'),
    V('despertar', 'despertar', 'acordar'),
    V('guardar', 'guardar', 'conservar; cumprir'),
    V('mandar', 'mandar', 'ordenar; enviar'),
    V('lembrar', 'lembrar', 'trazer à memória'),
    V('chorar', 'chorar', 'derramar lágrimas'),
    V('galo', 'galo', 'ave que canta de manhã'),
  ],
  rules: [
    { n: '1', text: T('Passado antes de outro passado: {tinha} + particípio, ou {-ra}.') },
    { n: '2', text: T('Depois de {ter}, o particípio não muda.') },
    { n: '3', text: T('{estar} + {-ndo}: ação em curso.') },
  ],
  notes: [
    { label: T('Disseram: qual deles?'), text: T('No «eles», o perfeito e a forma de uma palavra são iguais: {disseram} pode ser «falaram» ou «tinham falado». O contexto decide.') },
  ],
  examples: [
    { text: 'E lembrou-se Pedro das palavras de Jesus, que lhe dissera', gloss: T('Pedro recordou o que Jesus tinha dito a ele antes.') },
    { text: 'a mulher, que sabia o que lhe tinha acontecido', gloss: T('Ela conhecia o que antes se passou com ela.') },
    { text: 'ele, porém, estava dormindo', gloss: T('Mas ele dormia naquele momento.') },
  ],
  tables: [
    { caption: T('Quatro olhares sobre o passado'), head: [T('Forma'), T('O que mostra')], rows: [['ele falou', T('fato completo')], ['ele falava', T('costume ou cenário')], ['ele tinha falado, falara', T('antes de outro passado')], ['ele estava falando', T('em curso naquele momento')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Em {Ele viu que a mãe saíra}, o que aconteceu primeiro?'), options: [T('ele viu'), T('as duas coisas ao mesmo tempo'), T('a mãe saiu')], answer: 2, explanation: T('{saíra} é «tinha saído», anterior a {viu}.') },
  exercises: [
    { kind: 'fill', prompt: T('Troque {dissera} por duas palavras: «ele tinha ___».'), answer: 'dito', hint: T('É o particípio irregular do verbo.'), explanation: T('{dissera} e {tinha dito} dizem o mesmo; {dizer} faz {dito}.') },
    { kind: 'choose', prompt: T('No português de hoje, {tenho lido o livro} diz:'), options: [T('li uma vez, ontem'), T('vou ler amanhã'), T('venho lendo, várias vezes até agora')], answer: 2, explanation: T('{tenho} + particípio marca repetição até o presente.') },
    { kind: 'match', prompt: T('Ligue a forma de uma palavra à de duas.'), pairs: [{ a: 'fizera', b: 'tinha feito' }, { a: 'vira', b: 'tinha visto' }, { a: 'viera', b: 'tinha vindo' }, { a: 'mandara', b: 'tinha mandado' }], answer: [0, 1, 2, 3], explanation: T('As duas dizem «antes de outro passado».') },
  ],
};
