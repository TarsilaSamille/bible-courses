import { C, T, V } from '../shared.mts';

export default {
  id: 18,
  title: T('The adverb: how it is formed'),
  subtitle: T('mansamente, fielmente, bem, depressa'),
  section: T('Adjective and adverb'),
  bibleRef: ['PSA.23.2', 'LUK.15.22', '1CO.13.12', 'MAT.8.8'],
  body: C(`The adverb says how, when, where or how much. It does not change for gender or number.

## Adjective + -mente

Put the adjective in the feminine and add {-mente}, the English "-ly": {manso}, {mansa}, {mansamente} "gently". If the adjective has a single form, add it directly: {fiel}, {fielmente} "faithfully"; {alegre}, {alegremente} "joyfully".

## The accent disappears

{fácil}, {facilmente} "easily"; {único}, {unicamente} "only"; {público}, {publicamente} "publicly". The stress moves to {-men-}, and the written accent drops. The tilde stays: {cristão}, {cristãmente} "in a Christian way".

## Two in a row

Only the last one takes {-mente}: {clara e simplesmente} "clearly and simply".

## The short ones

Many adverbs have no {-mente}: {bem} "well", {mal} "badly", {hoje} "today", {ontem} "yesterday", {aqui} "here", {ali} "there", {logo} "soon", {cedo} "early", {tarde} "late", {sempre} "always", {depressa} "quickly". There are also groups of words: {de repente} "suddenly", {às vezes} "sometimes", {face a face} "face to face", {em verdade} "truly".

## muito

Before a noun, {muito} agrees: {muitas casas} "many houses". Before an adjective or with a verb it is an adverb and does not change: {casas muito altas} "very tall houses", {elas choraram muito} "they wept a lot".`),
  vocab: [
    V('mansamente', 'mansamente', 'gently'),
    V('fielmente', 'fielmente', 'faithfully'),
    V('depressa', 'depressa', 'quickly'),
    V('somente', 'somente', 'only'),
    V('bem', 'bem', 'well'),
    V('logo', 'logo', 'soon'),
    V('cedo', 'cedo', 'early'),
    V('tarde', 'tarde', 'late'),
    V('agora', 'agora', 'now'),
    V('então', 'então', 'then'),
  ],
  rules: [
    { n: '1', text: T('Feminine of the adjective + {-mente}.') },
    { n: '2', text: T('The written accent drops: {fácil}, {facilmente}.') },
    { n: '3', text: T('{muito} before an adjective does not change.') },
  ],
  notes: [
    { label: T('Mal and mau'), text: T('{mal} is the opposite of {bem}: {falou mal} "he spoke badly". {mau} is the opposite of {bom}: {um homem mau} "a bad man". In Brazil they usually sound the same; swap in {bem} or {bom} to decide.') },
  ],
  examples: [
    { text: 'guia-me mansamente a águas tranquilas', gloss: T('He gently leads me to still waters.') },
    { text: 'Trazei depressa a melhor roupa', gloss: T('Quickly bring the best robe.') },
    { text: 'mas, então, veremos face a face', gloss: T('But then we shall see face to face.') },
    { text: 'dize somente uma palavra', gloss: T('Just say one word.') },
  ],
  tables: [
    { caption: T('From adjective to adverb'), head: [T('Adjective'), T('Feminine'), T('Adverb')], rows: [['claro', 'clara', 'claramente'], ['santo', 'santa', 'santamente'], ['justo', 'justa', 'justamente'], ['fácil', 'fácil', 'facilmente'], ['feliz', 'feliz', 'felizmente'], ['suave', 'suave', 'suavemente']] },
  ],
  exercise: { kind: 'choose', prompt: T('What is the adverb of {único}?'), options: [T('unicamente'), T('únicamente'), T('unicomente')], answer: 0, explanation: T('The feminine {única} is used, and the accent drops.') },
  exercises: [
    { kind: 'fill', prompt: T('Form the adverb of {justo}: "Ele julga ___" ("he judges justly").'), answer: 'justamente', hint: T('Go through the feminine first.'), explanation: T('{justa} + {-mente} gives {justamente}.') },
    { kind: 'choose', prompt: T('Which sentence is right?'), options: [T('As águas são muito tranquilas.'), T('As águas são muitas tranquilas.'), T('As águas são muita tranquilas.')], answer: 0, explanation: T('Before an adjective, {muito} is an adverb and does not change.') },
    { kind: 'match', prompt: T('Match the adverb with its opposite.'), pairs: [{ a: 'bem', b: 'mal' }, { a: 'cedo', b: 'tarde' }, { a: 'sempre', b: 'nunca' }, { a: 'aqui', b: 'ali' }], answer: [0, 1, 2, 3], explanation: T('They are short adverbs, without {-mente}.') },
  ],
};
