import { C, T, V } from '../shared.mts';

export default {
  id: 23,
  title: T('The strong verbs'),
  subtitle: T('geben, gab, gegeben'),
  section: T('Verbs'),
  bibleRef: ['GEN.1.1', 'JHN.1.14', 'JHN.3.16'],
  body: C(`Every German verb has three base forms: the infinitive, the past and the participle. The rest is built from them.

## Weak verbs: regular

Add {-te} in the past and {ge- … -t} in the participle: {sagen}, {sagte}, {gesagt} "say, said, said".

## Strong verbs: the vowel changes

The past has no ending with {ich} and {er}, and the participle ends in {-en}: {geben}, {gab}, {gegeben} "give, gave, given". English does the same with many of the same verbs.

## Families

Many strong verbs change as a group. {i}, {a}, {u}: {finden}, {fand}, {gefunden}; {trinken}, {trank}, {getrunken}, like "drink, drank, drunk". {ei}, {ie}, {ie}: {bleiben} "to stay", {blieb}, {geblieben}; {schreiben} "to write", {schrieb}, {geschrieben}. {e}, {a}, {o}: {sprechen}, {sprach}, {gesprochen}.

## Mixed

Some change the vowel and also take {-te}: {bringen} "to bring", {brachte}, {gebracht}; {kennen}, {kannte}, {gekannt}; {wissen}, {wusste}, {gewusst}.

Learn the three forms aloud, as a single phrase.`),
  vocab: [
    V('bleiben', 'bleiben', 'to stay, remain'),
    V('schreiben', 'schreiben', 'to write'),
    V('bringen', 'bringen', 'to bring'),
    V('denken', 'denken', 'to think'),
    V('nehmen', 'nehmen', 'to take'),
    V('rufen', 'rufen', 'to call'),
    V('werfen', 'werfen', 'to throw'),
    V('die Herrlichkeit', 'Herrlichkeit', 'glory'),
    V('eingeboren', 'eingeboren', 'only begotten'),
  ],
  rules: [
    { n: '1', text: T('Weak: {-te} and {ge- … -t}: {sagte}, {gesagt}.') },
    { n: '2', text: T('Strong: the vowel changes in the past, and the participle ends in {-en}: {gab}, {gegeben}.') },
    { n: '3', text: T('Mixed: new vowel and {-te}: {brachte}, {gebracht}.') },
  ],
  notes: [
    { label: T('Two verbs schaffen'), text: T('{schaffen}, {schuf}, {geschaffen} is "to create". The same infinitive with weak forms, {schaffte}, {geschafft}, is "to manage". The past forms tell them apart.') },
  ],
  examples: [
    { text: 'Am Anfang schuf Gott Himmel und Erde.', gloss: T('In the beginning God created heaven and earth.') },
    { text: 'und wir sahen seine Herrlichkeit', gloss: T('And we saw his glory.') },
    { text: 'daß er seinen eingeborenen Sohn gab', gloss: T('That he gave his only begotten Son.') },
    { text: 'Er schrieb ein Buch.', gloss: T('He wrote a book.') },
  ],
  tables: [
    { caption: T('The three forms'), head: [T('Infinitive'), T('Past'), T('Participle'), T('Meaning')], rows: [['geben', 'gab', 'gegeben', T('give')], ['sehen', 'sah', 'gesehen', T('see')], ['nehmen', 'nahm', 'genommen', T('take')], ['sprechen', 'sprach', 'gesprochen', T('speak')], ['finden', 'fand', 'gefunden', T('find')], ['bleiben', 'blieb', 'geblieben', T('stay')], ['kommen', 'kam', 'gekommen', T('come')], ['gehen', 'ging', 'gegangen', T('go')], ['stehen', 'stand', 'gestanden', T('stand')], ['tun', 'tat', 'getan', T('do')], ['bringen', 'brachte', 'gebracht', T('bring')], ['denken', 'dachte', 'gedacht', T('think')]] },
  ],
  exercise: { kind: 'choose', prompt: T('What is the past of {geben} with {er}?'), options: [T('er gebte'), T('er gabt'), T('er gab')], answer: 2, explanation: T('{geben} is strong: it changes the vowel and has no ending with {er}.') },
  exercises: [
    { kind: 'fill', prompt: T('Write the participle of {finden}: {finden}, {fand}, ___.'), answer: 'gefunden', hint: T('It follows the family of {trinken}, {trank}, {getrunken}.'), explanation: T('In the family {i}, {a}, {u} the participle has {u} and ends in {-en}.') },
    { kind: 'choose', prompt: T('Which of these verbs is weak?'), options: [T('sprechen'), T('bleiben'), T('sagen')], answer: 2, explanation: T('{sagte}, {gesagt} do not change the vowel. The others give {sprach} and {blieb}.') },
    { kind: 'match', prompt: T('Match the infinitive with the past.'), pairs: [{ a: 'trinken', b: 'trank' }, { a: 'kommen', b: 'kam' }, { a: 'gehen', b: 'ging' }, { a: 'bringen', b: 'brachte' }], answer: [0, 1, 2, 3], explanation: T('{brachte} has a new vowel and also {-te}: it is a mixed verb.') },
  ],
};
