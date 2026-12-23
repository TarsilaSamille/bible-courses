import { C, T, V } from '../shared.mts';

export default {
  id: 37,
  title: T('Reading: the Lord\'s Prayer'),
  subtitle: T('Unser Vater in dem Himmel!'),
  section: T('Readings'),
  bibleRef: ['MAT.6.9-13'],
  body: C(`The prayer has two groups of petitions, and the verb changes from one to the other.

## Three wishes

{Dein Name werde geheiligt}, {Dein Reich komme}, {Dein Wille geschehe}. The forms {werde}, {komme} and {geschehe} are the {Konjunktiv I}, the mood of the solemn wish, as in English "thy kingdom come", which does not say "comes". The fact would be {dein Reich kommt}. {werde geheiligt} is also passive: {werden} plus the participle of {heiligen} "to hallow".

## Four direct requests

{gib}, {vergib}, {führe}, {erlöse} are imperatives with {du}. {gib} and {vergib} change the {e} to {i}.

## uns, now dative, now accusative

In {gib uns} and {vergib uns}, {uns} is "to us", dative; the direct object is {Brot} and {Schuld}. In {führe uns} and {erlöse uns}, {uns} is the direct object.

## Details

{unser täglich Brot} has no ending on the adjective; today, {unser tägliches Brot}. {unseren Schuldigern} is dative plural, because {vergeben} puts the person in the dative. {in Versuchung} answers {wohin?}, accusative.`),
  vocab: [
    V('heiligen', 'heiligen', 'to hallow'),
    V('geschehen', 'geschehen', 'to happen, be done'),
    V('täglich', 'täglich', 'daily'),
    V('die Schuld', 'Schuld', 'guilt, debt'),
    V('der Schuldiger', 'Schuldiger', 'debtor (old)'),
    V('die Versuchung', 'Versuchung', 'temptation'),
    V('das Übel', 'Übel', 'evil'),
    V('die Kraft', 'Kraft', 'power, strength'),
    V('die Ewigkeit', 'Ewigkeit', 'eternity'),
  ],
  rules: [
    { n: '1', text: T('{Konjunktiv I} expresses a solemn wish: {komme}, {werde}, {geschehe}.') },
    { n: '2', text: T('{geben} and {vergeben}: person in the dative, thing in the accusative.') },
    { n: '3', text: T('{führen} and {erlösen}: person in the accusative.') },
  ],
  notes: [
    { label: T('Vater unser'), text: T('In German the prayer is called {das Vaterunser}. The name keeps the old order {Vater unser}, with the possessive after the noun; the 1912 text in Matthew begins with {Unser Vater}.') },
  ],
  examples: [
    { text: 'Unser Vater in dem Himmel! Dein Name werde geheiligt.', gloss: T('Our Father in heaven! Hallowed be your name.') },
    { text: 'Dein Wille geschehe auf Erden wie im Himmel.', gloss: T('Your will be done on earth as in heaven.') },
    { text: 'Und vergib uns unsere Schuld, wie wir unseren Schuldigern vergeben.', gloss: T('And forgive us our debt, as we forgive our debtors.') },
    { text: 'Und führe uns nicht in Versuchung, sondern erlöse uns von dem Übel.', gloss: T('And lead us not into temptation, but deliver us from evil.') },
  ],
  tables: [
    { caption: T('The verbs of the prayer'), head: [T('Form'), T('Infinitive'), T('Mood')], rows: [['werde (geheiligt)', 'werden', 'Konjunktiv I'], ['komme', 'kommen', 'Konjunktiv I'], ['geschehe', 'geschehen', 'Konjunktiv I'], ['gib', 'geben', T('imperative')], ['vergib', 'vergeben', T('imperative')], ['führe', 'führen', T('imperative')], ['erlöse', 'erlösen', T('imperative')]] },
  ],
  exercise: { kind: 'choose', prompt: T('{Dein Reich komme} expresses:'), options: [T('a present fact'), T('a wish'), T('a past event')], answer: 1, explanation: T('{komme} is {Konjunktiv I}; the fact would be {kommt}.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in with {vergeben}: "Und ___ uns unsere Schuld" ("And forgive us our debt").'), answer: 'vergib', hint: T('Imperative with {du}; the vowel changes.'), explanation: T('It follows {geben}, {gib}: the {e} becomes {i}.') },
    { kind: 'choose', prompt: T('In {erlöse uns}, which case is {uns}?'), options: [T('dative'), T('accusative'), T('genitive')], answer: 1, explanation: T('{uns} is the direct object of {erlösen}. The form is the same as the dative; the verb decides.') },
    { kind: 'match', prompt: T('Match the request with the word that completes it in the prayer.'), pairs: [{ a: 'gib uns heute', b: 'Brot' }, { a: 'vergib uns', b: 'Schuld' }, { a: 'führe uns nicht in', b: 'Versuchung' }, { a: 'erlöse uns von dem', b: 'Übel' }], answer: [0, 1, 2, 3], explanation: T('{Brot} and {Schuld} are direct objects; the other two nouns come after a preposition.') },
  ],
};
