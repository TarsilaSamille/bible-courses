import { C, T, V } from '../shared.mts';

export default {
  id: 6,
  title: T('The plural of nouns'),
  subtitle: T('libros, verdades, luces, corazones'),
  section: T('The noun'),
  bibleRef: ['ROM.8.38', 'JHN.1.5'],
  body: C(`The Spanish plural ends in {-s}. The question is whether an {e} comes before it.

## After a vowel: -s

{libro}, {libros}; {casa}, {casas}; {hombre}, {hombres}.

## After a consonant: -es

{verdad}, {verdades}; {flor}, {flores} "flowers"; {rey}, {reyes}. The ending {-ción} makes {-ciones}: {oración}, {oraciones} "prayers". In the same way {animal} makes {animales}.

## z becomes c

{luz}, {luces}; {voz}, {voces} "voices"; {vez}, {veces} "times".

## The ones that do not change

Words ending in {-s} without stress on the last syllable stay the same: {el lunes}, {los lunes}; {la crisis}, {las crisis}.

## The accent follows the rule

The strong syllable stays the same, and the written accent goes or comes: {corazón}, {corazones}; {joven}, {jóvenes}.

## Men and women together

The masculine plural covers a mixed group: {los hijos} can be "sons and daughters", and {los padres}, "the parents".`),
  vocab: [
    V('flor', 'flor', 'flower'),
    V('voz', 'voz', 'voice'),
    V('vez', 'vez', 'time, occasion'),
    V('lunes', 'lunes', 'Monday'),
    V('animal', 'animal', 'animal'),
    V('padres', 'padre', 'parents'),
    V('tinieblas', 'tiniebla', 'darkness'),
    V('muerte', 'muerte', 'death'),
    V('crisis', 'crisis', 'crisis'),
    V('hermano', 'hermano', 'brother'),
  ],
  rules: [
    { n: '1', text: T('Vowel + {-s}; consonant + {-es}.') },
    { n: '2', text: T('{-z} makes {-ces}: {luz}, {luces}.') },
    { n: '3', text: T('{corazón} loses the accent in {corazones}; {joven} gains one in {jóvenes}.') },
  ],
  notes: [
    { label: T('The word padre'), text: T('{el padre} is "the father"; it is also used for a priest. {los padres} is usually "the parents", father and mother.') },
  ],
  examples: [
    { text: 'que ni la muerte, ni la vida, ni ángeles', gloss: T('that neither death, nor life, nor angels') },
    { text: 'y las tinieblas no prevalecieron contra ella', gloss: T('And the darkness did not prevail against it.') },
    { text: 'Los corazones de los jóvenes cantan.', gloss: T('The hearts of the young people sing.') },
  ],
  tables: [
    { caption: T('How to make the plural'), head: [T('Ending'), 'Singular', 'Plural'], rows: [[T('vowel'), 'casa', 'casas'], [T('consonant'), 'flor', 'flores'], ['-z', 'voz', 'voces'], ['-ción', 'oración', 'oraciones'], [T('unstressed -s'), 'el lunes', 'los lunes']] },
  ],
  exercise: { kind: 'choose', prompt: T('What is the plural of {voz}?'), options: [T('voces'), T('vozes'), T('vozs')], answer: 0, explanation: T('Before {e}, {z} is written {c}.') },
  exercises: [
    { kind: 'fill', prompt: T('Put in the plural: "el corazón, los ___".'), answer: 'corazones', hint: T('A consonant at the end, and mind the accent.'), explanation: T('Add {-es}. The stress falls on the next-to-last syllable, so the word in {-s} no longer needs an accent.') },
    { kind: 'choose', prompt: T('Which noun stays the same in the plural?'), options: [T('lunes'), T('rey'), T('flor')], answer: 0, explanation: T('{lunes} ends in {-s} without stress on the last syllable: {los lunes}. {rey} makes {reyes}.') },
    { kind: 'match', prompt: T('Match the singular with the plural.'), pairs: [{ a: 'la luz', b: 'las luces' }, { a: 'la ley', b: 'las leyes' }, { a: 'la oración', b: 'las oraciones' }, { a: 'el hermano', b: 'los hermanos' }], answer: [0, 1, 2, 3], explanation: T('A vowel takes {-s}, a consonant takes {-es}, and {z} becomes {c}.') },
  ],
};
