import { C, T, V } from '../shared.mts';

export default {
  id: 30,
  title: T('Orações adverbiais: leitura de João 3.16'),
  subtitle: T('de tal maneira que deu, para que tenha'),
  section: T('O sentido e as orações subordinadas'),
  bibleRef: ['JHN.3.16', 'PSA.23.4', 'MAT.6.6'],
  body: C(`A oração adverbial faz o papel de um adjunto adverbial: dá a circunstância em que ocorre o que diz a principal.

## O conectivo mostra o valor

{porque} indica causa; {se}, condição; {quando}, tempo; {para que}, finalidade; {ainda que}, concessão, isto é, um obstáculo que não impede. {tal… que} e {tanto… que} indicam consequência.

## João 3.16

A oração principal é {Deus amou o mundo de tal maneira}. O {porque} do começo a liga ao que veio antes.

{que deu o seu Filho unigênito} é consecutiva: {de tal maneira} anuncia o resultado.

{para que todo aquele … não pereça} é final: diz com que propósito.

{que nele crê} fica dentro da anterior. É adjetiva restritiva e se refere a {todo aquele}.

{mas tenha a vida eterna} se coordena com {não pereça} e tem o mesmo valor final. Por isso os dois verbos estão no subjuntivo.`),
  vocab: [
    V('causa', 'causa', 'motivo de um fato'),
    V('condição', 'condição', 'fato de que outro depende'),
    V('finalidade', 'finalidade', 'propósito'),
    V('concessão', 'concessão', 'obstáculo que não impede'),
    V('maneira', 'maneira', 'modo'),
    V('unigênito', 'unigênito', 'único filho'),
    V('pereça', 'perecer', 'morra, se perca'),
    V('eterna', 'eterno', 'sem fim'),
    V('aposento', 'aposento', 'quarto'),
  ],
  rules: [
    { n: '1', text: T('Pergunte que circunstância a oração dá à principal; depois confira o conectivo.') },
    { n: '2', text: T('{para que} e {ainda que} pedem subjuntivo.') },
    { n: '3', text: T('{tal} ou {tanto} na principal anuncia uma consecutiva com {que}.') },
  ],
  notes: [
    { label: T('{porque}: causa ou explicação?'), text: T('Se diz o motivo do fato, é causal: {chorou porque perdeu o filho}. Se justifica uma ordem ou uma opinião, é explicativa, coordenada: {vem, porque te chamam}. Há casos em que as duas leituras são possíveis.') },
  ],
  examples: [
    { text: 'Deus amou o mundo de tal maneira que deu o seu Filho unigênito', gloss: T('Oração principal e consecutiva: «de tal maneira… que».') },
    { text: 'Ainda que eu andasse pelo vale da sombra da morte, não temeria', gloss: T('Concessiva: o vale existe, mas não traz medo.') },
    { text: 'quando orares, entra no teu aposento', gloss: T('Temporal, com futuro do subjuntivo.') },
  ],
  tables: [
    { caption: T('As nove adverbiais'), head: [T('Tipo'), T('Conectivo'), T('Exemplo')], rows: [[T('causal'), 'porque', 'Chorou porque o filho partiu.'], [T('condicional'), 'se', 'Se pedires, receberás.'], [T('temporal'), 'quando', 'Quando chegou, dormiam.'], [T('final'), 'para que', 'Fala para que ouçam.'], [T('concessiva'), 'ainda que', 'Ainda que chova, irei.'], [T('consecutiva'), 'tanto… que', 'Chorou tanto que adoeceu.'], [T('comparativa'), 'como', 'Brilhou como brilha o sol.'], [T('conformativa'), 'conforme', 'Fez conforme prometeu.'], [T('proporcional'), 'à medida que', 'Crescia à medida que ouvia.']] },
  ],
  exercise: { kind: 'choose', prompt: T('Em João 3.16, {que deu o seu Filho unigênito} é:'), options: [T('consecutiva'), T('final'), T('adjetiva')], answer: 0, explanation: T('{de tal maneira}, na principal, anuncia o resultado que {que} introduz.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete com a conjunção de condição: «___ me amardes, guardareis os meus mandamentos.»'), answer: 'Se', hint: T('Duas letras; pede aqui o futuro do subjuntivo.'), explanation: T('Guardar os mandamentos depende de amar: é uma condição.') },
    { kind: 'choose', prompt: T('Em {para que todo aquele que nele crê não pereça}, {para que} indica:'), options: [T('finalidade'), T('causa'), T('tempo')], answer: 0, explanation: T('Diz com que propósito o Filho foi dado, e pede subjuntivo.') },
    { kind: 'match', prompt: T('Ligue o conectivo ao seu valor.'), pairs: [{ a: 'quando', b: T('tempo') }, { a: 'ainda que', b: T('concessão') }, { a: 'para que', b: T('finalidade') }, { a: 'se', b: T('condição') }], answer: [0, 1, 2, 3], explanation: T('Cada conectivo abre uma circunstância para a oração principal.') },
  ],
};
