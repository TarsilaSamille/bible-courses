import { C, T, V } from '../shared.mts';

export default {
  id: 5,
  title: T('Nouns for people and "of"'),
  subtitle: T('le roi, la reine; le Fils de Dieu'),
  section: T('The noun'),
  bibleRef: ['LUK.1.38', 'JHN.4.18', 'JHN.20.17'],
  body: C(`When a noun is about people, its gender nearly always follows the sex of the person.

## Different pairs

{le père} and {la mère} "mother", {le frère} and {la sœur}, {le fils} and {la fille} "daughter", {le roi} and {la reine} "queen". {femme} is "woman" and also "wife"; {mari} is "husband".

## Pairs with the same root

Often you only add {-e}: {ami}, {amie}. Others change the ending:

{-er} gives {-ère}: {berger}, {bergère} "shepherdess". {-eur} often gives {-euse}: {danseur}, {danseuse}. {-teur} often gives {-trice}: {créateur}, {créatrice}. {serviteur} "servant" has a partner of its own, {servante}.

## One form only

In {disciple} "disciple" and {enfant}, the article decides: {le disciple}, {la disciple}.

## Whose it is

To say who something belongs to, use {de}: {le Fils de Dieu} "the Son of God", {la maison du roi} "the king's house". There is nothing like the English 's. Remember: {de} + {le} gives {du}.`),
  vocab: [
    V('mère', 'mère', 'mother'),
    V('fille', 'fille', 'daughter, girl'),
    V('reine', 'reine', 'queen'),
    V('mari', 'mari', 'husband'),
    V('berger', 'berger', 'shepherd'),
    V('serviteur', 'serviteur', 'servant'),
    V('servante', 'servante', 'servant (woman)'),
    V('disciple', 'disciple', 'disciple'),
    V('maison', 'maison', 'house'),
    V('Dieu', 'Dieu', 'God'),
    V('Seigneur', 'seigneur', 'Lord'),
  ],
  rules: [
    { n: '1', text: T('Most common feminine: masculine + {-e}.') },
    { n: '2', text: T('{-er} gives {-ère}; {-eur} often gives {-euse}; {-teur} often gives {-trice}.') },
    { n: '3', text: T('Possession: thing + {de} + owner.') },
  ],
  notes: [
    { label: T('The sound of femme'), text: T('{femme} is read "fam": the first {e} sounds like "a". {fille} is read "feey", with no {l} sound.') },
  ],
  examples: [
    { text: 'Je suis la servante du Seigneur', gloss: T('I am the servant of the Lord.') },
    { text: 'je monte vers mon Père et votre Père', gloss: T('I am going up to my Father and your Father.') },
    { text: 'La reine est la mère du roi.', gloss: T('The queen is the king\'s mother.') },
  ],
  tables: [
    { caption: T('Pairs of people'), head: [T('Masculine'), T('Feminine'), T('Meaning')], rows: [['ami', 'amie', T('friend')], ['berger', 'bergère', T('shepherd, shepherdess')], ['danseur', 'danseuse', T('dancer')], ['créateur', 'créatrice', T('creator')], ['serviteur', 'servante', T('servant')]] },
  ],
  exercise: { kind: 'choose', prompt: T('The feminine of {berger} is:'), options: [T('bergeuse'), T('bergertrice'), T('bergère')], answer: 2, explanation: T('Nouns in {-er} make the feminine in {-ère}.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in: "le roi et la ___" ("the king and the queen").'), answer: 'reine', hint: T('The pair has a form of its own.'), explanation: T('{roi} and {reine} are not formed from each other by the {-e} rule.') },
    { kind: 'choose', prompt: T('"The king\'s house" is:'), options: [T('la maison de le roi'), T('la maison de la roi'), T('la maison du roi')], answer: 2, explanation: T('{roi} is masculine, and {de} + {le} gives {du}.') },
    { kind: 'match', prompt: T('Match the masculine with the feminine.'), pairs: [{ a: 'père', b: 'mère' }, { a: 'frère', b: 'sœur' }, { a: 'fils', b: 'fille' }, { a: 'serviteur', b: 'servante' }], answer: [0, 1, 2, 3], explanation: T('They are pairs from the family and the household, and each is learned together.') },
  ],
};
