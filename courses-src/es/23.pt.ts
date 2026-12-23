import { C, T, V } from '../shared.mts';

export default {
  id: 23,
  title: T('Os pronomes pessoais'),
  subtitle: T('yo te amo, se lo doy'),
  section: T('Os pronomes'),
  bibleRef: ['JHN.10.27', 'JHN.21.15', 'LUK.10.35', 'JHN.1.10'],
  body: C(`O pronome fica no lugar de um nome. Ele muda conforme o papel na frase.

## Quem age

{yo}, {tú}, {él}, {ella}, {usted}, {nosotros}, {vosotros}, {ellos}, {ellas}, {ustedes}. Mulheres dizem {nosotras}.

## Quem recebe a ação

{me}, {te}, {lo}, {la}, {nos}, {os}, {los}, {las}: {te amo} «eu te amo», {las conozco} «eu as conheço». É o objeto direto.

## A quem

Só muda a terceira pessoa: {le}, {les}: {le doy pan} «dou-lhe pão». É o objeto indireto.

## Os dois juntos

Primeiro a pessoa, depois a coisa: {me lo da} «ele me dá isso». {le} e {les} viram {se} antes de {lo}, {la}, {los}, {las}: {se lo doy} «dou-lho, dou isso a ele».

## O lugar

Antes do verbo conjugado; no fim do infinitivo, do gerúndio e da ordem: {quiero verte} «quero te ver», {dímelo} «dize-mo». A frase pode começar por ele: {Me llama} «chama-me».

## Depois de preposição

{mí}, {ti}, {él}, {ella}: {para mí}, {a ti}. Muitas vezes os dois aparecem, para dar destaque: {a mí me ama}.`),
  vocab: [
    V('yo', 'yo', 'eu'),
    V('tú', 'tú', 'tu, você'),
    V('él', 'él', 'ele'),
    V('ella', 'ella', 'ela'),
    V('nosotros', 'nosotros', 'nós'),
    V('ellos', 'ellos', 'eles'),
    V('me', 'me', 'me'),
    V('te', 'te', 'te'),
    V('lo', 'lo', 'o, isso'),
    V('le', 'le', 'lhe'),
  ],
  rules: [
    { n: '1', text: T('Ordem: pessoa + coisa: {me lo}, {te la}, {nos los}.') },
    { n: '2', text: T('{le} ou {les} + {lo} vira {se lo}.') },
    { n: '3', text: T('Antes do verbo conjugado; preso ao infinitivo, ao gerúndio e à ordem.') },
  ],
  notes: [
    { label: T('le no lugar de lo'), text: T('Na Reina-Valera aparece {le} como objeto direto para um homem: {el mundo no le conoció} «o mundo não o conheceu». É um uso comum na Espanha e aceito no singular. Na América se diz {no lo conoció}.') },
  ],
  examples: [
    { text: 'y yo las conozco, y me siguen', gloss: T('E eu as conheço, e elas me seguem.') },
    { text: 'tú sabes que te amo', gloss: T('Tu sabes que te amo.') },
    { text: 'yo te lo pagaré cuando regrese', gloss: T('Eu te pagarei quando voltar.') },
  ],
  tables: [
    { caption: T('Os pronomes'), head: [T('Quem age'), T('Direto'), T('Indireto'), T('Com preposição')], rows: [['yo', 'me', 'me', 'mí'], ['tú', 'te', 'te', 'ti'], ['él', 'lo', 'le', 'él'], ['ella', 'la', 'le', 'ella'], ['nosotros', 'nos', 'nos', 'nosotros'], ['vosotros', 'os', 'os', 'vosotros'], ['ellos', 'los', 'les', 'ellos'], ['ellas', 'las', 'les', 'ellas']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Dou o pão a Pedro» com dois pronomes é:'), options: [T('Le lo doy'), T('Lo le doy'), T('Se lo doy')], answer: 2, explanation: T('{le} vira {se} antes de {lo}, e a pessoa vem primeiro.') },
  exercises: [
    { kind: 'fill', prompt: T('Troque {el libro} por um pronome: «Leo el libro. ___ leo cada día».'), answer: 'lo', hint: T('Objeto direto, masculino singular.'), explanation: T('O pronome concorda com o nome que substitui, em gênero e número.') },
    { kind: 'choose', prompt: T('Qual frase está certa?'), options: [T('Quiero ver tú'), T('Quiero ver ti'), T('Quiero verte')], answer: 2, explanation: T('O pronome gruda no fim do infinitivo. {tú} é quem age, e {ti} só vai depois de preposição.') },
    { kind: 'match', prompt: T('Ligue o sujeito ao pronome de objeto direto.'), pairs: [{ a: 'yo', b: 'me' }, { a: 'tú', b: 'te' }, { a: 'ella', b: 'la' }, { a: 'ellos', b: 'los' }], answer: [0, 1, 2, 3], explanation: T('Só na terceira pessoa o objeto direto mostra o gênero.') },
  ],
};
