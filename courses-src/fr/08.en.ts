import { C, T, V } from '../shared.mts';

export default {
  id: 8,
  title: T('The adjective'),
  subtitle: T('bon, bonne; un nouveau ciel, une nouvelle terre'),
  section: T('Adjectives and adverbs'),
  bibleRef: ['JHN.10.11', 'REV.21.1', 'LUK.2.10', 'MAT.11.30'],
  body: C(`In French the adjective agrees with the noun in gender and number. The feminine usually adds {-e}, and the plural {-s}: {grand}, {grande}, {grands}, {grandes}.

## Feminines that change more

If the masculine already ends in {-e}, nothing changes: {juste} "just, righteous".

{-eux} gives {-euse}: {heureux}, {heureuse} "happy". {-f} gives {-ve}: {vif}, {vive} "alive, lively". {-el} and {bon} double the consonant: {éternel}, {éternelle}; {bon}, {bonne}.

Others are learned one by one: {blanc}, {blanche} "white"; {doux}, {douce} "gentle, soft"; {beau}, {belle} "beautiful"; {nouveau}, {nouvelle} "new"; {vieux}, {vieille} "old".

## The place

Most come after the noun, unlike English: {la vie éternelle}. Some short and very common ones come before: {bon}, {grand}, {petit} "small", {beau}, {jeune} "young", {vieux}, {nouveau}, {mauvais} "bad".

## Before a vowel

{beau}, {nouveau} and {vieux} have another masculine form before a vowel or silent {h}: {un bel arbre}, {un nouvel homme}, {un vieil ami}.`),
  vocab: [
    V('grand', 'grand', 'big, great'),
    V('petit', 'petit', 'small'),
    V('juste', 'juste', 'just, righteous'),
    V('heureux', 'heureux', 'happy, blessed'),
    V('vif', 'vif', 'alive, lively'),
    V('éternel', 'éternel', 'eternal'),
    V('blanc', 'blanc', 'white'),
    V('doux', 'doux', 'gentle, soft'),
    V('nouveau', 'nouveau', 'new'),
    V('vieux', 'vieux', 'old'),
    V('joug', 'joug', 'yoke'),
  ],
  rules: [
    { n: '1', text: T('Feminine: + {-e}. Plural: + {-s}, unless there is already {-s} or {-x}; {-eau} adds {-x}: {beaux}.') },
    { n: '2', text: T('{-eux} gives {-euse}; {-f} gives {-ve}; {-el} gives {-elle}.') },
    { n: '3', text: T('After the noun, as a rule; before it, short common ones like {bon} and {grand}.') },
  ],
  notes: [
    { label: T('nouvelle, the noun'), text: T('{une nouvelle} is also a noun: "a piece of news". The angel in Luke 2 announces {une bonne nouvelle} "good news".') },
  ],
  examples: [
    { text: 'Je suis le bon berger', gloss: T('I am the good shepherd.') },
    { text: 'je vis un nouveau ciel et une nouvelle terre', gloss: T('I saw a new heaven and a new earth.') },
    { text: 'mon joug est doux', gloss: T('My yoke is gentle.') },
  ],
  tables: [
    { caption: T('Forms of the adjective'), head: [T('Masculine'), T('Feminine'), T('Masc. plural'), T('Fem. plural')], rows: [['grand', 'grande', 'grands', 'grandes'], ['juste', 'juste', 'justes', 'justes'], ['heureux', 'heureuse', 'heureux', 'heureuses'], ['vif', 'vive', 'vifs', 'vives'], ['éternel', 'éternelle', 'éternels', 'éternelles'], ['beau, bel', 'belle', 'beaux', 'belles'], ['nouveau, nouvel', 'nouvelle', 'nouveaux', 'nouvelles'], ['vieux, vieil', 'vieille', 'vieux', 'vieilles']] },
  ],
  exercise: { kind: 'choose', prompt: T('The feminine of {blanc} is:'), options: [T('blance'), T('blancque'), T('blanche')], answer: 2, explanation: T('{blanc} is irregular: {blanche}.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in: "une ___ nouvelle" ("a piece of good news").'), answer: 'bonne', hint: T('Feminine of {bon}.'), explanation: T('{nouvelle} is feminine, and {bon} doubles the {n} in the feminine.') },
    { kind: 'choose', prompt: T('Which is right?'), options: [T('un nouveau homme'), T('une nouvelle homme'), T('un nouvel homme')], answer: 2, explanation: T('{homme} is masculine and starts with a silent {h}, so {nouveau} becomes {nouvel}.') },
    { kind: 'match', prompt: T('Match the masculine with the feminine.'), pairs: [{ a: 'heureux', b: 'heureuse' }, { a: 'vif', b: 'vive' }, { a: 'doux', b: 'douce' }, { a: 'vieux', b: 'vieille' }], answer: [0, 1, 2, 3], explanation: T('Only the first two follow an ending rule; {doux} and {vieux} are irregular.') },
  ],
};
