import { C, T, V } from '../shared.mts';

export default {
  id: 36,
  title: T('Reading: Psalm 23'),
  subtitle: T('L’Éternel est mon berger'),
  section: T('Readings'),
  bibleRef: ['PSA.23.1-6'],
  body: C(`The psalm is almost all in the present. What changes is the person: first it speaks about God, then it speaks to him.

## Speaking about him (v. 1-3)

{L’Éternel est mon berger: je ne manquerai de rien}. {manquer de} is "to lack", in the future; {rien} closes the negative opened by {ne}.

{Il me fait reposer}: {faire} + infinitive is "to make someone do". {Il me dirige}, {Il restaure}, {Il me conduit}: all in the third person. {paisibles} agrees with {eaux}, in the plural.

## Speaking to him (v. 4-5)

In the middle of verse 4, {il} becomes {tu}: {car tu es avec moi}. {je ne crains aucun mal}: {aucun} also does without {pas}. {Ta houlette et ton bâton me rassurent}: two subjects, plural verb. {ta} and {ton} follow the gender of each noun.

{Tu oins d’huile ma tête}: {oindre} "to anoint" is today a rare word, from religious language.

## Looking ahead (v. 6)

The future returns: {m’accompagneront}, plural because of {le bonheur et la grâce}, and {j’habiterai}. The last piece, {Jusqu’à la fin de mes jours}, closes the psalm with the length of a life.`),
  vocab: [
    V('manquer', 'manquer', 'to lack'),
    V('reposer', 'reposer', 'to rest'),
    V('pâturage', 'pâturage', 'pasture'),
    V('conduire', 'conduire', 'to lead'),
    V('ombre', 'ombre', 'shadow'),
    V('houlette', 'houlette', 'shepherd\'s crook'),
    V('rassurer', 'rassurer', 'to reassure'),
    V('huile', 'huile', 'oil'),
    V('coupe', 'coupe', 'cup'),
    V('déborder', 'déborder', 'to overflow'),
    V('accompagner', 'accompagner', 'to accompany'),
    V('bonheur', 'bonheur', 'happiness, good'),
  ],
  rules: [
    { n: '1', text: T('{ne} … {rien} and {ne} … {aucun}: a complete negative, without {pas}.') },
    { n: '2', text: T('{faire} + infinitive: to make someone else act.') },
    { n: '3', text: T('Two subjects joined by {et}: plural verb.') },
  ],
  notes: [
    { label: T('L’Éternel'), text: T('Where many Bibles say "the Lord", the Segond uses {l’Éternel} for the name of God in the Old Testament. It is the adjective {éternel} used as a noun, with an article and a capital.') },
  ],
  examples: [
    { text: 'je ne manquerai de rien', gloss: T('I will lack nothing.') },
    { text: 'Il me fait reposer dans de verts pâturages', gloss: T('He makes me rest in green pastures.') },
    { text: 'Je ne crains aucun mal, car tu es avec moi', gloss: T('I fear no evil, for you are with me.') },
    { text: 'Tu oins d’huile ma tête, Et ma coupe déborde', gloss: T('You anoint my head with oil, and my cup overflows.') },
  ],
  tables: [
    { caption: T('The persons in the psalm'), head: [T('Verses'), T('God is'), T('Verbs')], rows: [['1-3', 'il', 'est, fait, dirige, restaure, conduit'], ['4-5', 'tu', 'es, dresses, oins']] },
  ],
  exercise: { kind: 'choose', prompt: T('Where does the psalm begin to speak to God?'), options: [T('in verse 4'), T('in verse 2'), T('in verse 6')], answer: 0, explanation: T('{car tu es avec moi}: there the first {tu} appears.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in: "je ne manquerai de ___" ("I will lack nothing").'), answer: 'rien', hint: T('The opposite of {quelque chose}.'), explanation: T('{ne} … {rien} makes the negative without {pas}.') },
    { kind: 'choose', prompt: T('Why is {rassurent} plural?'), options: [T('it has two subjects, {houlette} and {bâton}'), T('{me} is plural'), T('{houlette} is plural')], answer: 0, explanation: T('{ta houlette et ton bâton} are two singular things; together they take a plural verb.') },
    { kind: 'match', prompt: T('Match the verb with what completes it in the psalm.'), pairs: [{ a: 'Il restaure', b: 'mon âme' }, { a: 'Tu dresses', b: 'une table' }, { a: 'J’habiterai', b: 'dans la maison de l’Éternel' }, { a: 'Je ne crains', b: 'aucun mal' }], answer: [0, 1, 2, 3], explanation: T('The first verb is a {il} form, the second a {tu} form, and the last two are {je} forms.') },
  ],
};
