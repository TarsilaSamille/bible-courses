import { C, T, V } from '../shared.mts';

export default {
  id: 27,
  title: T('Partículas e contagem'),
  subtitle: T('enim, autem, -que, nonne; semel, bis, ter'),
  section: T('Advérbios e partículas'),
  bibleRef: ['PSA.21.20', 'MAT.26.22', 'MAT.26.34', 'GEN.1.3'],
  body: C(`Partículas são palavras curtas que ligam frases ou dão o tom da pergunta. Muitas não abrem a frase.

## No segundo lugar

{enim} «pois», {autem} «mas, ora», {vero} «porém» e {quoque} «também» vêm depois da primeira palavra ou grupo: {Tu autem} «mas tu». Em português elas costumam passar para o começo.

## No começo

{sed} «mas», {nam} «pois» e {et} «e» costumam abrir a frase. {ergo} e {igitur} «portanto» variam de lugar.

## Colada ao fim

{-que} é «e», preso à segunda palavra: {cælum terraque} «o céu e a terra». Assim, {dixitque} é «e disse».

## Aos pares

{et … et} «tanto … como», {neque … neque} «nem … nem».

## Perguntas

{-ne} pergunta sem sugerir a resposta: {Venitne?} «ele veio?». {nonne} espera «sim», e {num} ou {numquid} espera em geral «não».

## Quantas vezes

{semel} «uma vez», {bis} «duas vezes», {ter} «três vezes», {quater} «quatro vezes». São advérbios e não se declinam.`),
  vocab: [
    V('enim', 'enim', 'pois, porque'),
    V('autem', 'autem', 'mas, ora'),
    V('vero', 'vero', 'porém; na verdade'),
    V('quoque', 'quoque', 'também'),
    V('sed', 'sed', 'mas'),
    V('nam', 'nam', 'pois'),
    V('ergo', 'ergo', 'portanto, então'),
    V('neque', 'neque', 'nem, e não'),
    V('nonne', 'nonne', 'não é verdade que…?'),
    V('numquid', 'numquid', 'será que…?'),
    V('ter', 'ter', 'três vezes'),
    V('nego', 'nego', 'negar (inf. negare)'),
  ],
  rules: [
    { n: '1', text: T('{enim}, {autem}, {vero} e {quoque} não abrem a frase.') },
    { n: '2', text: T('{-que} liga a palavra em que está presa à anterior.') },
    { n: '3', text: T('{nonne} espera «sim»; {num} e {numquid} esperam em geral «não».') },
  ],
  notes: [
    { label: T('Setenta vezes sete'), text: T('Em Mateus 18:21-22 Pedro pergunta {usque septies?} «até sete vezes?». Jesus responde {usque septuagies septies}. {septies} segue o padrão de {-ies} para números maiores, como {decies} «dez vezes».') },
  ],
  examples: [
    { text: 'Tu autem, Domine, ne elongaveris auxilium tuum a me', gloss: T('Mas tu, Senhor, não afastes de mim o teu socorro.') },
    { text: 'Numquid ego sum Domine?', gloss: T('Será que sou eu, Senhor?') },
    { text: 'antequam gallus cantet, ter me negabis', gloss: T('Antes que o galo cante, tu me negarás três vezes.') },
    { text: 'Dixitque Deus: Fiat lux.', gloss: T('E Deus disse: haja luz.') },
  ],
  tables: [
    { caption: T('O lugar das partículas'), head: [T('Partícula'), T('Sentido'), T('Lugar')], rows: [['sed', T('mas'), T('começo')], ['autem', T('mas, ora'), T('segundo')], ['nam', T('pois'), T('começo')], ['enim', T('pois'), T('segundo')], ['quoque', T('também'), T('depois da palavra destacada')], ['-que', T('e'), T('colada ao fim')]] },
  ],
  exercise: { kind: 'choose', prompt: T('A pergunta {Nonne Petrus venit?} espera a resposta:'), options: [T('sim'), T('não'), T('nenhuma das duas')], answer: 0, explanation: T('{nonne} contém {non}, como «não é que Pedro veio?», e espera um «sim».') },
  exercises: [
    { kind: 'fill', prompt: T('Complete: «Petrus ___ negavit» («Pedro negou três vezes»).'), answer: 'ter', hint: T('Advérbio de número, não {tres}.'), explanation: T('{tres} conta coisas; {ter} conta quantas vezes.') },
    { kind: 'choose', prompt: T('Qual frase põe a partícula no lugar certo?'), options: [T('Deus enim bonus est.'), T('Enim Deus bonus est.'), T('Deus bonus est enim.')], answer: 0, explanation: T('{enim} vem em segundo lugar, depois da primeira palavra.') },
    { kind: 'match', prompt: T('Ligue a partícula ao sentido.'), pairs: [{ a: 'enim', b: T('pois') }, { a: 'ergo', b: T('portanto') }, { a: 'quoque', b: T('também') }, { a: 'neque', b: T('nem') }], answer: [0, 1, 2, 3], explanation: T('{enim} explica, {ergo} conclui, {quoque} acrescenta e {neque} nega de novo.') },
  ],
};
