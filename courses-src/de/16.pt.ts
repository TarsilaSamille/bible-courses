import { C, T, V } from '../shared.mts';

export default {
  id: 16,
  title: T('Os advérbios'),
  subtitle: T('sehr gut, hier, dort, gern'),
  section: T('Adjetivos e advérbios'),
  bibleRef: ['GEN.1.31', 'LUK.10.28', 'LUK.2.9'],
  body: C(`O advérbio diz como, onde ou quanto. Ele não tem terminação.

## Do adjetivo ao advérbio

O alemão usa o próprio adjetivo, sem acrescentar nada: {Er ist gut} «ele é bom», {Er singt gut} «ele canta bem». Não há um final como o nosso «-mente».

## Grau e foco

{sehr} «muito», {nur} «só» e {auch} «também» vêm antes da palavra que destacam: {sehr gut} «muito bom», {nur ein Brot} «só um pão», {auch du} «também tu». Quando reforça um verbo, {sehr} vem depois do verbo conjugado: {sie fürchteten sich sehr} «tiveram muito medo». {genug} «bastante» vem depois do adjetivo: {gut genug} «bom o bastante».

## Lugar

{hier} «aqui», {dort} «ali», {da} «aí, ali». {hin} indica ir para longe de quem fala; {her}, vir para perto: {Komm her!} «vem cá!».

## gern

Diz que se faz algo com gosto: {Ich lese gern} «gosto de ler».

## O verbo fica em segundo

Se a frase começa com o advérbio, o verbo vem logo depois, e o sujeito passa para trás dele: {Hier wohnt der König} «aqui mora o rei».`),
  vocab: [
    V('sehr', 'sehr', 'muito'),
    V('nur', 'nur', 'só'),
    V('auch', 'auch', 'também'),
    V('genug', 'genug', 'bastante'),
    V('hier', 'hier', 'aqui'),
    V('dort', 'dort', 'ali'),
    V('gern', 'gern', 'com gosto'),
    V('singen', 'singen', 'cantar'),
    V('wohnen', 'wohnen', 'morar'),
    V('lesen', 'lesen', 'ler'),
  ],
  rules: [
    { n: '1', text: T('O adjetivo serve de advérbio sem terminação.') },
    { n: '2', text: T('{sehr}, {nur}, {auch} antes da palavra que destacam; {genug} depois do adjetivo.') },
    { n: '3', text: T('Advérbio no começo: verbo em segundo lugar, sujeito depois.') },
  ],
  notes: [
    { label: T('Onde fica nicht'), text: T('{nicht} vem antes da palavra negada: {nicht hier} «não aqui». Quando nega a frase inteira, vai perto do fim, depois do objeto definido: {Ich kenne den Mann nicht} «não conheço o homem».') },
  ],
  examples: [
    { text: 'es war sehr gut', gloss: T('Era muito bom.') },
    { text: 'Du hast recht geantwortet', gloss: T('Respondeste bem.') },
    { text: 'und sie fürchteten sich sehr', gloss: T('E tiveram muito medo.') },
    { text: 'Dort singen die Kinder gern.', gloss: T('Ali as crianças gostam de cantar.') },
  ],
  tables: [
    { caption: T('Advérbios comuns'), head: [T('Tipo'), T('Alemão'), T('Sentido')], rows: [[T('lugar'), 'hier, da, dort', T('aqui, aí, ali')], [T('grau'), 'sehr, genug', T('muito, bastante')], [T('foco'), 'nur, auch', T('só, também')], [T('modo'), 'gut, gern', T('bem, com gosto')]] },
  ],
  exercise: { kind: 'choose', prompt: T('«Ele canta bem» é:'), options: [T('Er singt guter.'), T('Er singt gut.'), T('Er singt gutes.')], answer: 1, explanation: T('Como advérbio, {gut} não recebe terminação.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete: «Es war ___ gut» («Era muito bom»).'), answer: 'sehr', hint: T('Advérbio de grau, antes do adjetivo.'), explanation: T('{sehr} reforça adjetivos; {viel} indica quantidade.') },
    { kind: 'choose', prompt: T('Qual frase tem a ordem certa?'), options: [T('Hier der König wohnt.'), T('Hier wohnt der König.'), T('Der König hier wohnt.')], answer: 1, explanation: T('Com {hier} no começo, o verbo ocupa o segundo lugar.') },
    { kind: 'match', prompt: T('Ligue o advérbio ao sentido.'), pairs: [{ a: 'hier', b: T('aqui') }, { a: 'dort', b: T('ali') }, { a: 'nur', b: T('só') }, { a: 'auch', b: T('também') }], answer: [0, 1, 2, 3], explanation: T('{nur} limita e {auch} acrescenta: {nur du}, {auch du}.') },
  ],
};
