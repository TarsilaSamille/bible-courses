import { C, T, V } from '../shared.mts';

export default {
  id: 22,
  title: T('The adjective and its degrees'),
  subtitle: T('mais forte, tão forte quanto, o melhor, muito bom'),
  section: T('Adjective and adverb'),
  bibleRef: ['MRK.1.7', 'MAT.12.6', '1CO.13.13', 'GEN.1.31'],
  body: C(`The adjective says what something is like and agrees with the noun: {roupa nova} "new clothing", {céus novos} "new heavens". It usually follows the noun; before it, it sounds more solemn: {verdes pastos} "green pastures".

## Comparing

More: {mais forte do que eu} "stronger than I". Less: {menos forte do que ele} "less strong than he". Equal: {tão forte quanto ele} or {tão forte como ele} "as strong as he". In {do que} "than", {do} may be left out: {mais forte que eu}.

## The four irregular ones

{bom} makes {melhor} "better"; {mau} and {ruim} make {pior} "worse"; {grande} makes {maior} "bigger, greater"; {pequeno} makes {menor} "smaller". They are the same for masculine and feminine: {o maior templo}, {a maior casa}. The standard avoids {mais bom} and {mais grande} in a simple comparison.

## First in a group

With the article: {o filho mais novo} "the youngest son", {o maior destes} "the greatest of these", {a melhor roupa} "the best clothing". The group comes with {de}.

## Very high degree

{muito bom} "very good", or the ending {-íssimo}: {alto}, {altíssimo} "very high"; {santo}, {santíssimo} "most holy". {o Altíssimo} "the Most High" is a title of God. {ótimo} is "very good", and {péssimo} is "very bad".`),
  vocab: [
    V('forte', 'forte', 'strong'),
    V('grande', 'grande', 'big, great'),
    V('pequeno', 'pequeno', 'small'),
    V('melhor', 'melhor', 'better, best'),
    V('pior', 'pior', 'worse, worst'),
    V('maior', 'maior', 'bigger, greater'),
    V('menor', 'menor', 'smaller, lesser'),
    V('novo', 'novo', 'new, young'),
    V('templo', 'templo', 'temple'),
    V('roupa', 'roupa', 'clothing'),
  ],
  rules: [
    { n: '1', text: T('{mais} or {menos} + adjective + {do que}.') },
    { n: '2', text: T('{tão} + adjective + {quanto} or {como}.') },
    { n: '3', text: T('Article + {mais} + adjective + {de}: first in the group.') },
  ],
  notes: [
    { label: T('Place changes meaning'), text: T('{um homem pobre} has no money; {um pobre homem} stirs pity. {um grande homem} is a great man; {um homem grande} is a large one.') },
  ],
  examples: [
    { text: 'aquele que é mais forte do que eu', gloss: T('The one who is stronger than I.') },
    { text: 'está aqui quem é maior do que o templo', gloss: T('One greater than the temple is here.') },
    { text: 'mas o maior destes é o amor', gloss: T('But the greatest of these is love.') },
    { text: 'eis que era muito bom', gloss: T('Behold, it was very good.') },
  ],
  tables: [
    { caption: T('The irregular ones'), head: [T('Adjective'), T('Comparison'), T('In the group'), T('Very high degree')], rows: [['bom', 'melhor', 'o melhor', 'ótimo'], ['mau, ruim', 'pior', 'o pior', 'péssimo'], ['grande', 'maior', 'o maior', 'enorme'], ['pequeno', 'menor', 'o menor', 'mínimo']] },
  ],
  exercise: { kind: 'choose', prompt: T('Which sentence follows the standard?'), options: [T('Esta casa é mais maior do que aquela.'), T('Esta casa é maior do que aquela.'), T('Esta casa é maiora do que aquela.')], answer: 1, explanation: T('{maior} already contains "more" and does not change in the feminine.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in with the comparison of {bom}: "O vinho novo é ___ do que o velho".'), answer: 'melhor', hint: T('It is irregular, without {mais}.'), explanation: T('{bom} makes {melhor}, the same in both genders.') },
    { kind: 'choose', prompt: T('{o filho mais novo} means that:'), options: [T('the sons are the same age'), T('no other son of the house is younger'), T('the son is very old')], answer: 1, explanation: T('The article with {mais} puts someone first in the group.') },
    { kind: 'match', prompt: T('Match the phrase with the degree.'), pairs: [{ a: 'tão santo quanto ele', b: T('equal') }, { a: 'menos santo do que ele', b: T('less') }, { a: 'o mais santo de todos', b: T('first in the group') }, { a: 'santíssimo', b: T('very high degree, no comparison') }], answer: [0, 1, 2, 3], explanation: T('The words around the adjective show the degree.') },
  ],
};
