import { C, T, V } from '../shared.mts';

export default {
  id: 34,
  title: T('A ordem da frase'),
  subtitle: T('Heute hat er ein Buch gelesen'),
  section: T('A ordem da frase'),
  bibleRef: ['PSA.121.2', '1JN.4.16', 'MAT.5.14'],
  body: C(`A frase alemã parece difícil até se notar onde fica o verbo conjugado. São três posições.

## Em segundo: a frase comum

Antes dele cabe um só bloco: o sujeito, o tempo, o lugar ou o objeto. {Er liest heute}, {Heute liest er}. A pergunta com {wer}, {was}, {wo} é igual: {Wo wohnst du?}

## Em primeiro: pergunta e ordem

{Glaubst du das?} «crês nisto?», {Komm!}

## No fim: a oração dependente

{Ich weiß, dass er heute kommt}.

## A moldura

Quando há duas partes de verbo, a conjugada fica em segundo e a outra fecha a frase: {Er hat gestern ein Buch gelesen}, {Er will heute kommen}, {Er steht früh auf}. O resto cabe dentro.

## A oração relativa

«Que, quem» se traduz por {der}, {die}, {das}, com o gênero do nome anterior, depois de vírgula e com o verbo no fim: {der Mann, der hier wohnt} «o homem que mora aqui». O caso depende do papel na nova oração: {der Mann, den ich kenne} «o homem que conheço».`),
  vocab: [
    V('früh', 'früh', 'cedo'),
    V('kaufen', 'kaufen', 'comprar'),
    V('fast', 'fast', 'quase'),
    V('aber', 'aber', 'mas'),
    V('oder', 'oder', 'ou'),
    V('welcher', 'welcher', 'qual, que'),
    V('die Hilfe', 'Hilfe', 'ajuda, socorro'),
    V('die Bibel', 'Bibel', 'Bíblia'),
  ],
  rules: [
    { n: '1', text: T('Verbo conjugado: segundo na frase comum, primeiro na pergunta de sim ou não, último na dependente.') },
    { n: '2', text: T('Particípio, infinitivo e partícula fecham a frase principal.') },
    { n: '3', text: T('Relativo: gênero do nome anterior, caso do papel na sua oração.') },
  ],
  notes: [
    { label: T('A ordem antiga'), text: T('A Bíblia de 1912 às vezes deixa algo depois do verbo final: {Wir haben seinen Stern gesehen im Morgenland}. Hoje se diria {Wir haben seinen Stern im Morgenland gesehen}. Também usa {welcher} e {welches} como relativos.') },
  ],
  examples: [
    { text: 'Meine Hilfe kommt von dem HERRN, der Himmel und Erde gemacht hat.', gloss: T('O meu socorro vem do Senhor, que fez o céu e a terra.') },
    { text: 'und wer in der Liebe bleibt, der bleibt in Gott', gloss: T('E quem permanece no amor permanece em Deus.') },
    { text: 'die Stadt, die auf einem Berge liegt', gloss: T('A cidade que está sobre um monte.') },
    { text: 'Gestern hat meine Schwester ein Buch gekauft.', gloss: T('Ontem minha irmã comprou um livro.') },
  ],
  tables: [
    { caption: T('O pronome relativo'), head: [T('Papel'), 'Masc.', 'Fem.', T('Neutro'), 'Plural'], rows: [[T('sujeito'), 'der', 'die', 'das', 'die'], [T('objeto direto'), 'den', 'die', 'das', 'die'], [T('dativo'), 'dem', 'der', 'dem', 'denen'], [T('genitivo'), 'dessen', 'deren', 'dessen', 'deren']] },
  ],
  exercise: { kind: 'choose', prompt: T('Qual frase tem a ordem certa hoje?'), options: [T('Gestern er hat ein Buch gelesen.'), T('Gestern hat er ein Buch gelesen.'), T('Gestern hat er gelesen ein Buch.')], answer: 1, explanation: T('{hat} fica em segundo lugar, e o particípio fecha a frase.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete com o relativo: «der Mann, ___ ich kenne» («o homem que conheço»).'), answer: 'den', hint: T('Tem a forma do artigo; o homem é objeto de {kenne}.'), explanation: T('Masculino por causa de {Mann}, acusativo porque {ich} é o sujeito.') },
    { kind: 'choose', prompt: T('«O homem que mora aqui» é:'), options: [T('der Mann, der wohnt hier'), T('der Mann, der hier wohnt'), T('der Mann, den hier wohnt')], answer: 1, explanation: T('O relativo é sujeito, por isso {der}, e o verbo vai para o fim.') },
    { kind: 'match', prompt: T('Ligue o tipo de frase à posição do verbo conjugado.'), pairs: [{ a: 'Heute kommt er.', b: T('segundo lugar') }, { a: 'Kommt er heute?', b: T('primeiro lugar') }, { a: '…, dass er heute kommt', b: T('último lugar') }], answer: [0, 1, 2], explanation: T('O mesmo verbo {kommt} ocupa três lugares, conforme o tipo de oração.') },
  ],
};
