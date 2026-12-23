import { C, T, V } from '../shared.mts';

export default {
  id: 13,
  title: T('The fourth and fifth declensions'),
  subtitle: T('fructus, manus, cornu; dies, fides'),
  section: T('Declensions and the verb sum'),
  bibleRef: ['LUK.23.46', 'PSA.117.24', '1CO.13.13'],
  body: C(`These two declensions have few nouns, but very common ones.

## The fourth: fructus

Nominative and genitive are both written {fructus} "fruit". Nearly all cases have {u}: {fructum}, {fructui}, {fructuum}. Most are masculine: {spiritus} "spirit", {vultus} "face". {manus} "hand" is feminine: {manus mea}.

## Neuters of the fourth

They are rare: {cornu} "horn", {genu} "knee". The plural ends in {-ua}: {cornua}.

## The fifth: dies

{dies} "day", genitive {diei}. The {e} appears in every case. {res} "thing", {fides} "faith" and {spes} "hope" are feminine.

## The gender of dies

{dies} is usually masculine. In the singular it can also be feminine, above all for an appointed day: {in illa die} "on that day".

## Domus

{domus} "house" is feminine and mixes the fourth and the second: accusative {domum}, ablative {domo}, genitive {domus}.`),
  vocab: [
    V('fructus', 'fructus', 'fruit (m., gen. fructus)'),
    V('manus', 'manus', 'hand (f., gen. manus)'),
    V('spiritus', 'spiritus', 'spirit, breath (m., gen. spiritus)'),
    V('cornu', 'cornu', 'horn (n., gen. cornus)'),
    V('domus', 'domus', 'house (f., gen. domus)'),
    V('dies', 'dies', 'day (m. or f., gen. diei)'),
    V('res', 'res', 'thing (f., gen. rei)'),
    V('fides', 'fides', 'faith (f., gen. fidei)'),
    V('spes', 'spes', 'hope (f., gen. spei)'),
    V('caritas', 'caritas', 'love, charity (f., gen. caritatis)'),
  ],
  rules: [
    { n: '1', text: T('Fourth: genitive {-us}, accusative {-um}, ablative {-u}.') },
    { n: '2', text: T('Fifth: genitive {-ei}, accusative {-em}, ablative {-e}.') },
    { n: '3', text: T('{manus} and {domus} are feminine, in spite of the ending {-us}.') },
  ],
  notes: [
    { label: T('One -us, three declensions'), text: T('{servus} is second, {fructus} fourth and {corpus} third. The genitive separates them: {servi}, {fructus}, {corporis}.') },
  ],
  examples: [
    { text: 'Pater, in manus tuas commendo spiritum meum.', gloss: T('Father, into your hands I commit my spirit.') },
    { text: 'Hæc est dies quam fecit Dominus', gloss: T('This is the day that the Lord has made.') },
    { text: 'Nunc autem manent fides, spes, caritas', gloss: T('But now faith, hope and love remain.') },
  ],
  tables: [
    { caption: T('Fourth and fifth declensions'), head: [T('Case'), 'Sing.', 'Plur.', 'Sing. n.', 'Plur. n.', 'Sing.', 'Plur.'], rows: [[T('Nominative'), 'fructus', 'fructus', 'cornu', 'cornua', 'dies', 'dies'], [T('Genitive'), 'fructus', 'fructuum', 'cornus', 'cornuum', 'diei', 'dierum'], [T('Dative'), 'fructui', 'fructibus', 'cornu', 'cornibus', 'diei', 'diebus'], [T('Accusative'), 'fructum', 'fructus', 'cornu', 'cornua', 'diem', 'dies'], [T('Ablative'), 'fructu', 'fructibus', 'cornu', 'cornibus', 'die', 'diebus']] },
  ],
  exercise: { kind: 'choose', prompt: T('"My hand" is:'), options: [T('manus meus'), T('manus mea'), T('manus meum')], answer: 1, explanation: T('{manus} is feminine, and the adjective agrees with the gender, not the sound.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in: "Servus in ___ est" ("the servant is in the house"; use {domus}).'), answer: 'domo', hint: T('This case follows the second declension.'), explanation: T('{in} for place takes the ablative, and that of {domus} is {domo}.') },
    { kind: 'choose', prompt: T('What is the genitive singular of {fides}?'), options: [T('fidem'), T('fidei'), T('fidis')], answer: 1, explanation: T('{fides} belongs to the fifth declension, which makes its genitive singular in {-ei}.') },
    { kind: 'match', prompt: T('Match the form of {fructus} with its meaning.'), pairs: [{ a: 'fructum', b: T('the fruit (direct object)') }, { a: 'fructui', b: T('to the fruit') }, { a: 'fructuum', b: T('of the fruits') }, { a: 'fructibus', b: T('to the fruits') }], answer: [0, 1, 2, 3], explanation: T('{-um} is accusative singular, and {-uum}, with two {u}s, is genitive plural.') },
  ],
};
