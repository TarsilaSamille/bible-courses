import { C, T, V } from '../shared.mts';

export default {
  id: 35,
  title: T('Reading: John 1:1-5 and 14'),
  subtitle: T('Jn 1.1-5, 14'),
  section: T('Readings'),
  bibleRef: ['JHN.1.1-5', 'JHN.1.14'],
  body: C(`The beginning of John has short sentences and few words, which keep coming back. It is a good reading for seeing the imperfect and the passive.

## In the beginning (v. 1-2)

{Au commencement était la Parole}: the verb comes before the subject, so as to begin with the time. {était} is imperfect: it describes what already was, without saying when it began.

{Elle était au commencement avec Dieu}. The pronoun is {elle}, because {parole} is feminine in French.

## Everything was made (v. 3)

{Toutes choses ont été faites par elle}: a passive in the {passé composé}, with the agent {par elle}. {faites} agrees with {choses}, feminine plural. Then {rien … n’a été fait}: with {rien}, the verb takes {n’}, and {fait} stays masculine singular.

## The light (v. 4-5)

{La lumière luit dans les ténèbres}: {luit}, from {luire}, is present: the light goes on shining. {ne l’ont point reçue}: {l’} is {la lumière}, so {reçue} has {-e}.

## The Word made flesh (v. 14)

{la parole a été faite chair, et elle a habité parmi nous}. {pleine de grâce et de vérité} agrees with {elle}. {nous avons contemplé sa gloire}: now witnesses are speaking, as "we".`),
  vocab: [
    V('luire', 'luire', 'to shine'),
    V('ténèbres', 'ténèbres', 'darkness'),
    V('reçu', 'recevoir', 'received'),
    V('chair', 'chair', 'flesh'),
    V('plein', 'plein', 'full'),
    V('contempler', 'contempler', 'to behold'),
    V('fils', 'fils', 'son'),
    V('unique', 'unique', 'only'),
    V('habiter', 'habiter', 'to dwell, to live'),
    V('point', 'point', 'not (with ne)'),
  ],
  rules: [
    { n: '1', text: T('{était} describes; {a été fait} tells an event in the passive.') },
    { n: '2', text: T('The pronoun follows the gender of the French word: {la parole}, {elle}.') },
    { n: '3', text: T('{l’} before {avoir}: the participle agrees with the word it replaces.') },
  ],
  notes: [
    { label: T('Parole and Verbe'), text: T('The Segond translates "the Word" as {la Parole}, feminine. Other French translations say {le Verbe}, masculine, and then the pronoun is {il}. The gender comes from the word chosen.') },
  ],
  examples: [
    { text: 'et la Parole était avec Dieu, et la Parole était Dieu', gloss: T('And the Word was with God, and the Word was God.') },
    { text: 'rien de ce qui a été fait n’a été fait sans elle', gloss: T('Nothing of what was made was made without it.') },
    { text: 'La lumière luit dans les ténèbres, et les ténèbres ne l’ont point reçue', gloss: T('The light shines in the darkness, and the darkness did not receive it.') },
    { text: 'et nous avons contemplé sa gloire', gloss: T('And we have beheld its glory.') },
  ],
  tables: [
    { caption: T('The tenses of the text'), head: [T('Form'), T('Tense'), T('Verse')], rows: [['était', T('imperfect'), '1, 2, 4'], ['ont été faites', T('passé composé, passive'), '3'], ['luit', T('present'), '5'], ['ont reçue', 'passé composé', '5'], ['a habité', 'passé composé', '14']] },
  ],
  exercise: { kind: 'choose', prompt: T('In {ne l’ont point reçue}, why does {reçue} have {-e}?'), options: [T('{les ténèbres} is feminine'), T('the verb is passive'), T('{l’} replaces {la lumière}')], answer: 2, explanation: T('With {avoir}, the participle agrees with the direct object that comes before, not with the subject.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in: "La lumière luit dans les ___" ("in the darkness").'), answer: 'ténèbres', hint: T('It is used in the plural, and is the opposite of {lumière}.'), explanation: T('Where English has a singular, French generally uses {ténèbres} in the plural.') },
    { kind: 'choose', prompt: T('What tense is {était} in verse 1?'), options: [T('present'), T('passé simple'), T('imperfect')], answer: 2, explanation: T('It is from {être}. The {passé simple} would be {fut}, and the present {est}.') },
    { kind: 'match', prompt: T('Match the beginning with the end, as in the text.'), pairs: [{ a: 'Au commencement', b: 'était la Parole' }, { a: 'et la vie', b: 'était la lumière des hommes' }, { a: 'pleine', b: 'de grâce et de vérité' }], answer: [0, 1, 2], explanation: T('In verses 1, 4 and 14, each part is completed in only one of these ways in the text.') },
  ],
};
