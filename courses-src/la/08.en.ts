import { C, T, V } from '../shared.mts';

export default {
  id: 8,
  title: T('The third declension'),
  subtitle: T('rex, regis; nomen, nominis'),
  section: T('Declensions and the verb sum'),
  bibleRef: ['JHN.19.19', 'GEN.1.4', 'MAT.28.19'],
  body: C(`The third declension gathers nouns of all three genders, and the nominative has no fixed ending: {rex} "king", {homo} "man, human being", {nomen} "name".

## The genitive shows the stem

The genitive ends in {-is}. Take that off and you have the stem: {rex, regis}, stem {reg-}; {homo, hominis}, stem {homin-}. The other cases grow from it: {regem}, {hominem}. So learn each noun with its genitive and gender.

## Masculine and feminine

Accusative in {-em}, dative in {-i}, ablative in {-e}. In the plural, {-es} serves both nominative and accusative: {reges}.

## Neuter

Like every neuter, they have the same nominative and accusative: {nomen}. In the plural they end in {-a}: {nomina}.

## The group with -i-

Some nouns have a genitive plural in {-ium}: {mons, montis} "mountain", {montium}; {nox, noctis} "night", {noctium}. Neuters like {mare, maris} "sea" have the ablative in {-i} and the plural in {-ia}: {mari}, {maria}.`),
  vocab: [
    V('rex', 'rex', 'king (m., gen. regis)'),
    V('homo', 'homo', 'man, human being (m., gen. hominis)'),
    V('pater', 'pater', 'father (m., gen. patris)'),
    V('mater', 'mater', 'mother (f., gen. matris)'),
    V('frater', 'frater', 'brother (m., gen. fratris)'),
    V('caro', 'caro', 'flesh (f., gen. carnis)'),
    V('veritas', 'veritas', 'truth (f., gen. veritatis)'),
    V('civitas', 'civitas', 'city (f., gen. civitatis)'),
    V('nomen', 'nomen', 'name (n., gen. nominis)'),
    V('mons', 'mons', 'mountain (m., gen. montis)'),
    V('nox', 'nox', 'night (f., gen. noctis)'),
    V('mare', 'mare', 'sea (n., gen. maris)'),
  ],
  rules: [
    { n: '1', text: T('Genitive minus {-is}: the stem of the noun.') },
    { n: '2', text: T('Masculine and feminine: {-em}, {-i}, {-e}; plural {-es}.') },
    { n: '3', text: T('Neuter: nominative and accusative alike, plural in {-a}.') },
  ],
  notes: [
    { label: T('Do not mix up the endings'), text: T('{-is} is genitive singular in the third ({regis} "of the king"), but dative and ablative plural in the first and second ({servis} "to the servants"). Knowing the noun\'s declension avoids the mistake.') },
  ],
  examples: [
    { text: 'Jesus Nazarenus, Rex Judæorum', gloss: T('Jesus the Nazarene, King of the Jews.') },
    { text: 'Et vidit Deus lucem', gloss: T('And God saw the light.') },
    { text: 'in nomine Patris, et Filii', gloss: T('In the name of the Father and of the Son.') },
  ],
  tables: [
    { caption: T('The third declension'), head: [T('Case'), 'Sing. m., f.', 'Plur. m., f.', 'Sing. n.', 'Plur. n.'], rows: [[T('Nominative'), 'rex', 'reges', 'nomen', 'nomina'], [T('Genitive'), 'regis', 'regum', 'nominis', 'nominum'], [T('Dative'), 'regi', 'regibus', 'nomini', 'nominibus'], [T('Accusative'), 'regem', 'reges', 'nomen', 'nomina'], [T('Ablative'), 'rege', 'regibus', 'nomine', 'nominibus']] },
  ],
  exercise: { kind: 'choose', prompt: T('What is the stem of {homo, hominis}?'), options: [T('hom-'), T('homo-'), T('homin-')], answer: 2, explanation: T('Take {-is} off the genitive. The nominative alone misleads.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in: "in ___ Patris" ("in the name of the Father"; use {nomen}).'), answer: 'nomine', hint: T('Ablative singular, with the stem of the genitive.'), explanation: T('The stem is {nomin-}, and the ablative of this declension ends in {-e}.') },
    { kind: 'choose', prompt: T('{lucem} is:'), options: [T('nominative singular'), T('genitive plural'), T('accusative singular')], answer: 2, explanation: T('{-em} is the accusative singular. The nominative is {lux}, and a genitive plural would end in {-um}.') },
    { kind: 'match', prompt: T('Match the nominative with the genitive.'), pairs: [{ a: 'rex', b: 'regis' }, { a: 'caro', b: 'carnis' }, { a: 'mons', b: 'montis' }, { a: 'veritas', b: 'veritatis' }], answer: [0, 1, 2, 3], explanation: T('The genitive reveals the stem the nominative hides.') },
  ],
};
