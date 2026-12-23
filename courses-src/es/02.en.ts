import { C, T, V } from '../shared.mts';

export default {
  id: 2,
  title: T('Stress and the written accent'),
  subtitle: T('camino, verdad, corazón, lámpara'),
  section: T('Sounds and accents'),
  bibleRef: ['PSA.119.105', 'JHN.14.6'],
  body: C(`Every word has one syllable that is stronger. Two rules tell you which, and the written accent marks the words that break them.

## Rule 1

A word ending in a vowel, {n} or {s} is stressed on the next-to-last syllable: {camino} "way", {joven} "young", {lunes} "Monday".

## Rule 2

A word ending in any other consonant is stressed on the last one: {verdad} "truth", {amor} "love", {cantar} "to sing".

## Rule breakers take an accent

{corazón} ends in {n}, but the last syllable is strong. {árbol} "tree" ends in {l}, but the next-to-last is strong. When the stress falls three syllables from the end, there is an accent in every case: {lámpara} "lamp", {espíritu} "spirit".

## One accent only

Spanish has a single stress mark, which rises to the right. Its Spanish name is {tilde}, a word English keeps for the wave over {ñ}.

## Separated vowels

A strong {i} or {u} next to {a}, {e}, {o} takes an accent: {día} "day", {María}. The accent shows that there are two syllables.

## Twin words

Sometimes the accent only separates meanings: {tú} "you" and {tu} "your", {él} "he" and {el} "the", {sí} "yes" and {si} "if".`),
  vocab: [
    V('camino', 'camino', 'way, road'),
    V('verdad', 'verdad', 'truth'),
    V('árbol', 'árbol', 'tree'),
    V('lámpara', 'lámpara', 'lamp'),
    V('espíritu', 'espíritu', 'spirit'),
    V('día', 'día', 'day'),
    V('amor', 'amor', 'love'),
    V('joven', 'joven', 'young'),
    V('ángel', 'ángel', 'angel'),
    V('cantar', 'cantar', 'to sing'),
  ],
  rules: [
    { n: '1', text: T('Ending in a vowel, {n} or {s}: stress on the next-to-last. Any other consonant: stress on the last.') },
    { n: '2', text: T('Words that break the rule take an accent: {corazón}, {árbol}.') },
    { n: '3', text: T('Stress three syllables from the end: there is an accent, as in {lámpara}.') },
  ],
  notes: [
    { label: T('Opening marks'), text: T('Questions and exclamations also have a mark at the start, upside down: {¿Crees esto?} "Do you believe this?". It is not an accent, it only announces the tone.') },
  ],
  examples: [
    { text: 'Lámpara es a mis pies tu palabra', gloss: T('Your word is a lamp to my feet.') },
    { text: 'Yo soy el camino, y la verdad, y la vida', gloss: T('I am the way, and the truth, and the life.') },
    { text: 'María es joven.', gloss: T('Mary is young.') },
  ],
  tables: [
    { caption: T('Where the stress falls'), head: [T('Strong syllable'), T('No accent'), T('With accent')], rows: [[T('last'), 'verdad, cantar', 'corazón'], [T('next-to-last'), 'camino, joven', 'árbol, ángel'], [T('third from the end'), T('none'), 'lámpara, espíritu']] },
  ],
  exercise: { kind: 'choose', prompt: T('Which word is stressed on the last syllable?'), options: [T('camino'), T('ángel'), T('verdad')], answer: 2, explanation: T('{verdad} ends in {d} and has no accent, so the stress stays at the end.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in: "___ eres mi Dios" (pronoun, second person singular).'), answer: 'tú', hint: T('It is the person spoken to, not possession.'), explanation: T('With an accent, {tú} is the pronoun. Without it, {tu} shows possession: {tu palabra}.') },
    { kind: 'choose', prompt: T('Why does {árbol} have an accent?'), options: [T('It ends in a vowel'), T('The last syllable is strong'), T('It ends in {l} and the next-to-last is strong')], answer: 2, explanation: T('Since it ends in {l}, the rule would ask for stress on the last syllable. The accent warns that it comes earlier.') },
    { kind: 'match', prompt: T('Match the word with the reason for its accent.'), pairs: [{ a: 'corazón', b: T('last syllable strong, ends in n') }, { a: 'ángel', b: T('next-to-last strong, ends in l') }, { a: 'lámpara', b: T('third from the end strong') }, { a: 'día', b: T('two vowels that separate') }], answer: [0, 1, 2, 3], explanation: T('The first three break the rule or have the stress far from the end. {día} separates {i} from {a}.') },
  ],
};
