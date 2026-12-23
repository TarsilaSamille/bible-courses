import { C, T, V } from '../shared.mts';

export default {
  id: 4,
  title: T('O artigo indefinido'),
  subtitle: T('un pastor, una mujer, unos pescadores'),
  section: T('O artigo'),
  bibleRef: ['JHN.4.7', 'JHN.3.1', 'MRK.4.36'],
  body: C(`O artigo indefinido apresenta algo pela primeira vez. As formas são {un}, {una}, {unos}, {unas}.

## un e uno

Antes de um nome masculino se escreve {un}: {un hombre} «um homem». {uno}, com {-o}, fica sozinho ou serve para contar: {uno de los doce} «um dos doze».

## O feminino

{una mujer} «uma mulher», {una casa}. Antes de {a} forte, o uso comum é {un}: {un alma} «uma alma».

## O plural

{unos} e {unas} querem dizer «alguns, algumas»: {unos pastores} «uns pastores». Antes de um número, indicam quantidade aproximada: {unos veinte hombres} «uns vinte homens».

## Quando ele some

Antes de {otro} «outro», {medio} «meio», {cien} «cem» e {mil} «mil» não se usa {un}: {otro día} «outro dia», {medio pan} «meio pão». Também se omite com a profissão simples: {Pedro es pescador} «Pedro é pescador». Com um adjetivo, ele volta: {es un buen pastor} «é um bom pastor».`),
  vocab: [
    V('pastor', 'pastor', 'pastor'),
    V('mujer', 'mujer', 'mulher'),
    V('pescador', 'pescador', 'pescador'),
    V('barca', 'barca', 'barco pequeno'),
    V('otro', 'otro', 'outro'),
    V('medio', 'medio', 'meio'),
    V('uno', 'uno', 'um'),
    V('doce', 'doce', 'doze'),
    V('veinte', 'veinte', 'vinte'),
    V('cien', 'cien', 'cem'),
  ],
  rules: [
    { n: '1', text: T('{un} antes do nome; {uno} sozinho.') },
    { n: '2', text: T('Sem {un} antes de {otro}, {medio}, {cien}, {mil}.') },
    { n: '3', text: T('{unos} + número = «mais ou menos».') },
  ],
  notes: [
    { label: T('Um outro'), text: T('Em português se pode dizer «um outro homem». Em espanhol é {otro hombre}, sem artigo antes.') },
  ],
  examples: [
    { text: 'Vino una mujer de Samaria a sacar agua', gloss: T('Veio uma mulher de Samaria tirar água.') },
    { text: 'Había un hombre de los fariseos', gloss: T('Havia um homem dentre os fariseus.') },
    { text: 'y había también con él otras barcas', gloss: T('E havia também com ele outros barcos.') },
  ],
  tables: [
    { caption: T('O artigo indefinido'), head: [T('Gênero'), 'Singular', 'Plural'], rows: [[T('masculino'), 'un pastor', 'unos pastores'], [T('feminino'), 'una mujer', 'unas mujeres']] },
  ],
  exercise: { kind: 'choose', prompt: T('Como se diz «outro dia»?'), options: [T('un otro día'), T('otro día'), T('uno otro día')], answer: 1, explanation: T('{otro} não aceita {un} antes.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete com o artigo indefinido: «Vino ___ mujer» («Veio uma mulher»).'), answer: 'una', hint: T('Feminino singular.'), explanation: T('{mujer} é feminino singular, por isso {una}.') },
    { kind: 'choose', prompt: T('{unos veinte hombres} quer dizer:'), options: [T('exatamente vinte homens'), T('mais ou menos vinte homens'), T('vinte vezes um homem')], answer: 1, explanation: T('Antes de número, {unos} indica quantidade aproximada.') },
    { kind: 'match', prompt: T('Ligue o artigo ao nome.'), pairs: [{ a: 'un', b: 'pastor' }, { a: 'una', b: 'barca' }, { a: 'unos', b: 'pescadores' }, { a: 'unas', b: 'mujeres' }], answer: [0, 1, 2, 3], explanation: T('O artigo segue o gênero e o número do nome.') },
  ],
};
