import { C, T, V } from '../shared.mts';

export default {
  id: 12,
  title: T('Verbos irregulares de cada dia'),
  subtitle: T('voy, tengo, vengo, hago, digo, doy'),
  section: T('Os verbos'),
  bibleRef: ['JHN.14.2', 'MAT.5.6', 'JHN.10.28'],
  body: C(`Os verbos mais usados são também os mais irregulares. Quase todos fogem da regra na forma de «eu».

## Eu com -go

{tengo} «tenho», {vengo} «venho», {hago} «faço», {digo} «digo», {pongo} «ponho», {salgo} «saio», {oigo} «ouço».

## Eu com -oy

{soy}, {estoy}, {voy} «vou», {doy} «dou».

## Outros

{sé} «sei», de {saber}; {veo} «vejo», de {ver}. Os em {-cer} costumam fazer {-zco}: {conozco} «conheço».

## Ter e dever

{tener} indica posse, idade e sensações: {tengo hambre} «tenho fome», {tengo sed} «tenho sede». Com {que} e infinitivo, indica obrigação: {tengo que orar} «tenho que orar».

## Ir a

{ir} + {a} + infinitivo fala do que está para acontecer: {voy a preparar} «vou preparar». O {a} é obrigatório, e em português não existe.

## Há

«Há» é {hay}, igual no singular e no plural: {hay luz}, {hay muchas moradas} «há muitas moradas».`),
  vocab: [
    V('ir', 'ir', 'ir'),
    V('tener', 'tener', 'ter'),
    V('venir', 'venir', 'vir'),
    V('hacer', 'hacer', 'fazer'),
    V('decir', 'decir', 'dizer'),
    V('dar', 'dar', 'dar'),
    V('saber', 'saber', 'saber'),
    V('conocer', 'conocer', 'conhecer'),
    V('hambre', 'hambre', 'fome'),
    V('sed', 'sed', 'sede'),
  ],
  rules: [
    { n: '1', text: T('Em «eu»: {tengo}, {vengo}, {hago}, {digo}; {voy}, {doy}.') },
    { n: '2', text: T('{ir a} + infinitivo: o que está para acontecer.') },
    { n: '3', text: T('{hay} serve para o singular e para o plural.') },
  ],
  notes: [
    { label: T('saber e conocer'), text: T('{saber} é ter a informação: {sé dónde está}. {conocer} é ter contato com alguém ou algo: {conozco al pastor} «conheço o pastor».') },
  ],
  examples: [
    { text: 'voy, pues, a preparar lugar para vosotros', gloss: T('Vou, pois, preparar lugar para vós.') },
    { text: 'y yo les doy vida eterna', gloss: T('E eu lhes dou vida eterna.') },
    { text: 'los que tienen hambre y sed de justicia', gloss: T('Os que têm fome e sede de justiça') },
  ],
  tables: [
    { caption: T('Presente de cinco irregulares'), head: [T('Pessoa'), 'ir', 'tener', 'venir', 'hacer', 'decir'], rows: [['yo', 'voy', 'tengo', 'vengo', 'hago', 'digo'], ['tú', 'vas', 'tienes', 'vienes', 'haces', 'dices'], ['él, ella, usted', 'va', 'tiene', 'viene', 'hace', 'dice'], ['nosotros', 'vamos', 'tenemos', 'venimos', 'hacemos', 'decimos'], ['vosotros', 'vais', 'tenéis', 'venís', 'hacéis', 'decís'], ['ellos, ustedes', 'van', 'tienen', 'vienen', 'hacen', 'dicen']] },
  ],
  exercise: { kind: 'choose', prompt: T('Como se diz «dou» ({dar})?'), options: [T('doy'), T('do'), T('dao')], answer: 0, explanation: T('{dar} faz «eu» em {-oy}, como {voy}, {soy} e {estoy}.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete: «Yo ___ la verdad» ({decir}, presente).'), answer: 'digo', hint: T('É um dos verbos com {-go} em «eu».'), explanation: T('{decir} muda a vogal e ganha {-g-}: {digo}.') },
    { kind: 'choose', prompt: T('Qual frase está certa?'), options: [T('Voy a orar'), T('Voy orar'), T('Va a oro')], answer: 0, explanation: T('Entre {ir} e o infinitivo entra {a}.') },
    { kind: 'match', prompt: T('Ligue a forma ao infinitivo.'), pairs: [{ a: 'vengo', b: 'venir' }, { a: 'va', b: 'ir' }, { a: 'hace', b: 'hacer' }, { a: 'sé', b: 'saber' }], answer: [0, 1, 2, 3], explanation: T('{va} não se parece com {ir}, e {sé} perde quase todo o verbo. São formas para guardar de memória.') },
  ],
};
