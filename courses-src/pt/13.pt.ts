import { C, T, V } from '../shared.mts';

export default {
  id: 13,
  title: T('O gênero do substantivo'),
  subtitle: T('o problema, a mão, a bondade, o mandamento'),
  section: T('O substantivo'),
  bibleRef: ['1CO.13.13', 'PSA.23.6', 'JHN.13.34'],
  body: C(`{-o} e {-a} ajudam, mas muitos nomes têm outros finais. Alguns finais dão boa pista.

## Finais femininos

{-dade}: {a bondade}, {a verdade}. {-ção}: {a nação}, {a tentação}. {-gem}: {a margem}, {a viagem}. {-eza}: {a tristeza}. {-ice}: {a velhice}.

## Finais masculinos

{-mento}: {o mandamento}, {o casamento}. {-or} em geral: {o amor}, {o temor}. Um grupo de palavras vindas do grego em {-ma}: {o problema}, {o tema}, {o sistema}.

## -ão não decide

Nomes concretos em {-ão} são muitas vezes masculinos: {o pão}, {o coração}, {o chão}. Mas {a mão} e {a multidão} são femininos.

## Pessoas e animais

O feminino se faz de várias maneiras: {filho}, {filha}; {pastor}, {pastora}; {irmão}, {irmã}. Às vezes a palavra é outra: {homem}, {mulher}; {pai}, {mãe}; {boi}, {vaca}; {rei}, {rainha}. {profeta} é masculino, e o feminino é {profetisa}.

## Uma forma para os dois

{o jovem}, {a jovem}; {o estudante}, {a estudante}: só o artigo muda.`),
  vocab: [
    V('bondade', 'bondade', 'qualidade de quem é bom'),
    V('misericórdia', 'misericórdia', 'compaixão que age'),
    V('esperança', 'esperança', 'confiança no que virá'),
    V('mandamento', 'mandamento', 'ordem de Deus'),
    V('mão', 'mão', 'parte do corpo com dedos'),
    V('coração', 'coração', 'centro da pessoa'),
    V('multidão', 'multidão', 'muita gente junta'),
    V('mulher', 'mulher', 'pessoa do sexo feminino'),
    V('irmã', 'irmão', 'filha dos mesmos pais'),
    V('rainha', 'rainha', 'mulher que reina'),
  ],
  rules: [
    { n: '1', text: T('{-dade}, {-ção}, {-gem}: feminino, em geral. Uma exceção é {o coração}.') },
    { n: '2', text: T('{-mento}: masculino.') },
    { n: '3', text: T('{-ão} pode ser dos dois gêneros: {o pão}, {a mão}.') },
  ],
  notes: [
    { label: T('Cuidado com o final'), text: T('{o dia}, {o mapa} e {o planeta} terminam em {-a} e são masculinos. {a tribo} termina em {-o} e é feminino.') },
  ],
  examples: [
    { text: 'a fé, a esperança e o amor, estes três', gloss: T('Os três: a confiança, a esperança e o amor.') },
    { text: 'a bondade e a misericórdia me seguirão', gloss: T('O bem e a compaixão irão comigo.') },
    { text: 'Um novo mandamento vos dou', gloss: T('Dou a vocês uma ordem nova.') },
  ],
  tables: [
    { caption: T('Finais e gênero'), head: [T('Final'), T('Gênero'), T('Exemplo')], rows: [['-dade', T('feminino'), 'a bondade'], ['-ção', T('feminino'), 'a nação'], ['-gem', T('feminino'), 'a viagem'], ['-mento', T('masculino'), 'o mandamento'], ['-or', T('quase sempre masculino'), 'o temor (a dor, a cor)'], ['-ão', T('dos dois'), 'o pão, a mão']] },
  ],
  exercise: { kind: 'choose', prompt: T('Qual artigo está certo?'), options: [T('a casamento'), T('o casamento'), T('as casamento')], answer: 1, explanation: T('{-mento} forma nomes masculinos.') },
  exercises: [
    { kind: 'fill', prompt: T('Ponha o artigo definido: «___ mão do pai».'), answer: 'a', hint: T('Este nome em -ão é feminino.'), explanation: T('{mão} é feminino, apesar do final: {a mão}, {as mãos}.') },
    { kind: 'choose', prompt: T('Em qual par só o artigo mostra a diferença?'), options: [T('o rei, a rainha'), T('o jovem, a jovem'), T('o irmão, a irmã')], answer: 1, explanation: T('{jovem} tem a mesma forma para homem e mulher.') },
    { kind: 'match', prompt: T('Ligue o masculino ao feminino.'), pairs: [{ a: 'homem', b: 'mulher' }, { a: 'irmão', b: 'irmã' }, { a: 'profeta', b: 'profetisa' }, { a: 'boi', b: 'vaca' }], answer: [0, 1, 2, 3], explanation: T('Dois pares mudam o final e dois trocam a palavra inteira.') },
  ],
};
