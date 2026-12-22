import { C, T, V } from '../shared.mts';

export default {
  id: 12,
  title: T('O prefixo ber-'),
  subtitle: T('berdoa, berjalan, berkata'),
  section: T('Prefixos e sufixos'),
  bibleRef: ['PSA.23.4', 'MAT.6.9'],
  body: C(`{ber-} forma verbos que não passam a ação a um objeto. Muitas vezes o sentido é «ter» ou «fazer» o que a raiz diz.

## Com nomes

{doa} «oração» dá {berdoa} «orar». {kata} «palavra» dá {berkata} «dizer». {buah} «fruto» dá {berbuah} «dar fruto». {dosa} «pecado» dá {berdosa} «pecar» ou «ser pecador».

## Com ações

{jalan} dá {berjalan} «andar», {diri} dá {berdiri} «ficar de pé», {henti} dá {berhenti} «parar».

## Raízes especiais

O r some quando a raiz começa com r ou tem «er» na primeira sílaba: {kerja} dá {bekerja} «trabalhar». E {ajar} dá {belajar} «estudar, aprender».

## ber- e meN-

Compare {belajar} «aprender» com {mengajar} «ensinar», da mesma raiz. {ber-} fica no sujeito; {meN-} vai até outra pessoa ou coisa.`),
  vocab: [
    V('berkata', 'kata', 'dizer'),
    V('berjalan', 'jalan', 'andar'),
    V('berdiri', 'diri', 'ficar de pé'),
    V('berhenti', 'henti', 'parar'),
    V('berbuah', 'buah', 'dar fruto'),
    V('berdosa', 'dosa', 'pecar'),
    V('bekerja', 'kerja', 'trabalhar'),
    V('belajar', 'ajar', 'estudar, aprender'),
    V('mengajar', 'ajar', 'ensinar'),
    V('lembah', 'lembah', 'vale'),
  ],
  rules: [
    { n: '1', text: T('{ber-} + raiz: verbo sem objeto direto.') },
    { n: '2', text: T('{ber-} vira {be-} antes de r e em {bekerja}; com {ajar} é {bel-}.') },
    { n: '3', text: T('A pessoa atingida entra com preposição: {berkata kepada dia} «dizer a ele».') },
  ],
  notes: [
    { label: T('ber- com roupas e idade'), text: T('{ber-} também diz o que alguém traz ou tem: {berbaju putih} «de roupa branca», {berumur dua belas tahun} «ter doze anos».') },
  ],
  examples: [
    { text: 'Sekalipun aku berjalan dalam lembah kekelaman', gloss: T('Ainda que eu ande pelo vale da sombra') },
    { text: 'Karena itu berdoalah demikian', gloss: T('Portanto, orai assim.') },
    { text: 'Kami belajar bahasa Indonesia.', gloss: T('Nós estudamos indonésio.') },
  ],
  tables: [
    { caption: T('Mesma raiz, dois verbos'), head: [T('Raiz'), 'ber-', 'meN-'], rows: [['ajar', T('belajar (aprender)'), T('mengajar (ensinar)')], ['henti', T('berhenti (parar)'), T('menghentikan (fazer parar)')], ['buah', T('berbuah (dar fruto)'), T('membuahkan (produzir)')]] },
  ],
  exercise: { kind: 'choose', prompt: T('«O professor ensina» pede qual verbo?'), options: [T('mengajar'), T('belajar'), T('berajar')], answer: 0, explanation: T('{mengajar} leva a ação a outra pessoa. {belajar} é o que faz o aluno.') },
  exercises: [
    { kind: 'fill', prompt: T('Forme «trabalhar» a partir de {kerja}: ___'), answer: 'bekerja', hint: T('O r do prefixo some.'), explanation: T('A primeira sílaba de {kerja} já tem «er», então {ber-} perde o r.') },
    { kind: 'choose', prompt: T('{berbuah} significa:'), options: [T('dar fruto'), T('colher fruto'), T('comer fruto')], answer: 0, explanation: T('{ber-} + nome é, em geral, «ter» ou «produzir» aquilo.') },
    { kind: 'match', prompt: T('Ligue o verbo ao sentido.'), pairs: [{ a: 'berdiri', b: T('ficar de pé') }, { a: 'berhenti', b: T('parar') }, { a: 'berkata', b: T('dizer') }, { a: 'berdosa', b: T('pecar') }], answer: [0, 1, 2, 3], explanation: T('Nenhum deles pede objeto direto.') },
  ],
};
