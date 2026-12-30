import { C, T, V } from '../shared.mts';

export default {
  id: 31,
  title: T('Leitura: a tempestade em Marcos 4.37-41'),
  subtitle: T('houve grande bonança'),
  section: T('O sentido e as orações subordinadas'),
  bibleRef: ['MRK.4.37-41'],
  body: C(`Para analisar um trecho longo, conte os verbos, separe as orações e classifique uma por uma.

## Versículo 37

Há três orações. {levantou-se grande temporal de vento}: o sujeito vem depois do verbo. {e subiam as ondas por cima do barco} é coordenada aditiva. {de maneira que já se enchia de água} é adverbial consecutiva.

## Versículo 38

{estava … dormindo} é locução verbal: uma oração. {dizendo-lhe} não traz conectivo e tem o verbo no gerúndio: é uma oração reduzida. Em {não te importa que pereçamos?}, {que pereçamos} é subjetiva.

## Versículo 39

{repreendeu o vento} tem objeto direto; {disse ao mar} tem objeto indireto. {Cala-te, aquieta-te} são duas ordens coordenadas. {houve grande bonança} não tem sujeito: {haver} significa existir.

## Versículos 40 e 41

{Por que sois tão tímidos?}: {tímidos} é predicativo, e o sujeito oculto é {vós}. Em {o vento e o mar lhe obedecem}, o sujeito é composto, e {lhe} é objeto indireto.`),
  vocab: [
    V('temporal', 'temporal', 'tempestade'),
    V('vento', 'vento', 'ar em movimento'),
    V('ondas', 'onda', 'elevações da água'),
    V('popa', 'popa', 'parte de trás do barco'),
    V('almofada', 'almofada', 'objeto macio para apoiar a cabeça'),
    V('repreendeu', 'repreender', 'censurou com firmeza'),
    V('bonança', 'bonança', 'calma do mar'),
    V('tímidos', 'tímido', 'medrosos'),
    V('mar', 'mar', 'grande extensão de água salgada'),
  ],
  rules: [
    { n: '1', text: T('Primeiro conte os verbos; a locução verbal conta como um.') },
    { n: '2', text: T('Oração reduzida: sem conjunção nem pronome relativo, com infinitivo, gerúndio ou particípio.') },
    { n: '3', text: T('Classifique cada oração pela relação que tem com as outras.') },
  ],
  notes: [
    { label: T('Desenvolver a reduzida'), text: T('Para achar o valor de uma reduzida, ponha um conectivo. {despertando, repreendeu o vento} vira {quando despertou, repreendeu o vento}: o valor é de tempo.') },
  ],
  examples: [
    { text: 'de maneira que já se enchia de água', gloss: T('Consecutiva: o resultado das ondas sobre o barco.') },
    { text: 'repreendeu o vento e disse ao mar: Cala-te, aquieta-te', gloss: T('Quatro verbos, quatro orações: «repreendeu», «disse», «cala-te», «aquieta-te».') },
    { text: 'e houve grande bonança', gloss: T('Coordenada aditiva sem sujeito; «grande bonança» é objeto direto.') },
  ],
  tables: [
    { caption: T('Marcos 4 em orações'), head: [T('Oração'), T('Classificação')], rows: [['e subiam as ondas', T('coordenada aditiva')], ['de maneira que já se enchia de água', T('adverbial consecutiva')], ['dizendo-lhe', T('reduzida de gerúndio')], ['que pereçamos', T('substantiva subjetiva')], ['e houve grande bonança', T('coordenada aditiva, sem sujeito')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Qual é o sujeito de {houve grande bonança}?'), options: [T('grande bonança'), T('não há sujeito'), T('oculto: ele')], answer: 1, explanation: T('{houve} significa existiu e é impessoal. {grande bonança} é objeto direto.') },
  exercises: [
    { kind: 'fill', prompt: T('Troque {o vento} por pronome: {repreendeu o vento}, «repreendeu-___».'), answer: 'o', hint: T('Objeto direto, masculino, singular.'), explanation: T('{repreender} é transitivo direto; {lhe} serviria a {disse ao mar}.') },
    { kind: 'choose', prompt: T('Quantas orações há em {repreendeu o vento e disse ao mar}?'), options: [T('uma só'), T('duas, coordenadas'), T('duas, uma delas adjetiva')], answer: 1, explanation: T('Há dois verbos, {repreendeu} e {disse}, ligados por {e}.') },
    { kind: 'match', prompt: T('Ligue a oração à sua classificação.'), pairs: [{ a: 'de maneira que já se enchia de água', b: T('adverbial consecutiva') }, { a: 'que pereçamos', b: T('substantiva subjetiva') }, { a: 'dizendo-lhe', b: T('reduzida de gerúndio') }, { a: 'e disse ao mar', b: T('coordenada aditiva') }], answer: [0, 1, 2, 3], explanation: T('Veja o conectivo; se não houver, veja a forma do verbo.') },
  ],
};
