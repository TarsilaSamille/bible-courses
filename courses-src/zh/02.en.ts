import { C, T, V } from '../shared.mts';

export default {
  id: 2,
  title: T('Pinyin: letters and sounds'),
  subtitle: T('qī · chī · xī · nǚ'),
  section: T('Writing and sounds'),
  bibleRef: ['JHN.20.19', 'JHN.14.6'],
  body: C(`Pinyin writes the sound of Mandarin with Latin letters. The letters are familiar, but several have another value.

## The puff of air

{p}, {t} and {k} have a puff of air, as in "pie", "tie" and "kite". {b}, {d} and {g} have none, like the consonants after s in "spy", "sty" and "sky". {爸} (bà) "father" has no puff; {怕} (pà) "to fear" has one.

## Tongue forward

In {j}, {q} and {x} the tongue tip stays low, behind the teeth, and the middle of the tongue rises. {q} is close to the "ch" of "cheese", with a puff: {七} (qī) "seven". {j} is the same without the puff. {x} is close to a light "sh" in "she": {西} (xī) "west".

## Tongue back

In {zh}, {ch}, {sh} and {r} the tongue tip lifts toward the back: {吃} (chī) "to eat", {诗} (shī) "poem, psalm". After these, and after {z}, {c} and {s}, the {i} does not sound like "ee": it only prolongs the consonant.

## The ü

Say "ee" with your lips rounded as for "oo". That is the sound in {女} (nǚ). Right after {j}, {q}, {x} and {y} the two dots disappear, but the sound stays: {去} (qù) "to go" is said with {ü}.`),
  vocab: [
    V('爸', '爸', 'father, dad (bà)'),
    V('怕', '怕', 'to fear (pà)'),
    V('大', '大', 'big (dà)'),
    V('他', '他', 'he (tā)'),
    V('七', '七', 'seven (qī)'),
    V('西', '西', 'west (xī)'),
    V('吃', '吃', 'to eat (chī)'),
    V('诗', '诗', 'poem, psalm (shī)'),
    V('去', '去', 'to go (qù)'),
    V('平安', '平安', 'peace (píng\'ān)'),
  ],
  rules: [
    { n: '1', text: T('{b}, {d}, {g}, {j}, {zh}, {z}: no puff. {p}, {t}, {k}, {q}, {ch}, {c}: with a puff.') },
    { n: '2', text: T('{c} sounds like "ts" with a puff, never "k".') },
    { n: '3', text: T('The letter {u} right after {j}, {q}, {x} or {y} is read {ü}.') },
  ],
  notes: [
    { label: T('The apostrophe'), text: T('In {平安} (píng\'ān) the apostrophe separates the two syllables: píng + ān. It appears when the second syllable begins with {a}, {e} or {o}.') },
  ],
  examples: [
    { text: '愿你们平安！', translit: 'Yuàn nǐmen píng\'ān!', gloss: T('May you have peace!') },
    { text: '我就是道路、真理、生命', translit: 'Wǒ jiù shì dàolù, zhēnlǐ, shēngmìng', gloss: T('I am the way, the truth, the life.') },
    { text: '他去。', translit: 'Tā qù.', gloss: T('He goes.') },
  ],
  tables: [
    { caption: T('Pairs that get confused'), head: [T('Letter'), T('Example'), 'Pinyin', T('How it is made')], rows: [['b', '爸', 'bà', T('no puff')], ['p', '怕', 'pà', T('with a puff')], ['x', '西', 'xī', T('tongue forward')], ['sh', '诗', 'shī', T('tongue back')], ['q', '七', 'qī', T('forward, with a puff')], ['ch', '吃', 'chī', T('back, with a puff')]] },
  ],
  exercise: { kind: 'choose', prompt: T('What sets {p} apart from {b} in pinyin?'), options: [T('the position of the tongue'), T('the tone of the syllable'), T('the puff of air')], answer: 2, explanation: T('Both are made with the lips; {p} releases air afterwards, {b} does not.') },
  exercises: [
    { kind: 'fill', prompt: T('Write the Chinese character read qù, meaning "to go": ___'), answer: '去', hint: T('It is the verb of the sentence "He goes" in the examples.'), explanation: T('In {去} (qù), the u is read {ü}, because it comes after {q}.') },
    { kind: 'choose', prompt: T('In which of these words does the tongue tip lift toward the back?'), options: [T('七 (qī)'), T('西 (xī)'), T('吃 (chī)')], answer: 2, explanation: T('{zh}, {ch}, {sh} and {r} are the tongue-back sounds; {q} and {x} are tongue-forward.') },
    { kind: 'match', prompt: T('Match the character with its pinyin.'), pairs: [{ a: '爸', b: 'bà' }, { a: '怕', b: 'pà' }, { a: '西', b: 'xī' }, { a: '诗', b: 'shī' }], answer: [0, 1, 2, 3], explanation: T('Two close pairs: with and without a puff, and tongue forward and back.') },
  ],
};
