import { C, T, V } from '../shared.mts';

export default {
  id: 29,
  title: T('The imperative'),
  subtitle: T('Komm! Kommt! Kommen Sie!'),
  section: T('Verbs'),
  bibleRef: ['LUK.1.30', 'PHP.4.4', 'MAT.11.28', 'JHN.4.7'],
  body: C(`A command changes according to the person addressed.

## To one person, with du

Use the root, without {-st} and without a pronoun: {Komm!} "come!", {Geh!} "go!". Verbs that change {e} to {i} or {ie} keep the change: {Gib!} "give!", {Sprich!} "speak!", {Lies!} "read!". Those that change {a} to {ä} do not keep it: {Schlaf!} "sleep!". A root in {-t} or {-d} takes {-e}: {Arbeite!}. Many other verbs allow it too, above all in the Bible: {Führe!} "lead!".

## To several, with ihr

It is the present form without the pronoun: {Kommt!} "come!", {Gebt!} "give!".

## To someone addressed politely

Infinitive plus {Sie}: {Kommen Sie!} "come!".

## To ourselves

{Gehen wir!} "let's go!" or {Lasst uns gehen!}.

## sein

{Sei still!} "be quiet!", {Seid still!}, {Seien Sie still!}.

## Forbidding

Just add {nicht}: {Fürchte dich nicht!} "do not be afraid!". No helper like English "do" is needed. Separable verbs release the particle: {Steh auf!} "get up!".`),
  vocab: [
    V('sich fürchten', 'fürchten', 'to be afraid'),
    V('sich freuen', 'freuen', 'to rejoice'),
    V('still', 'still', 'still, quiet'),
    V('lassen', 'lassen', 'to let'),
    V('her', 'her', 'here, this way'),
    V('mühselig', 'mühselig', 'weary'),
    V('beladen', 'beladen', 'burdened'),
    V('allewege', 'allewege', 'always (old)'),
    V('fröhlich', 'fröhlich', 'cheerful'),
  ],
  rules: [
    { n: '1', text: T('{du}: root without {-st}, with {e} to {i}: {Gib!}') },
    { n: '2', text: T('{ihr}: present form without the pronoun: {Gebt!}') },
    { n: '3', text: T('{Sie}: infinitive + {Sie}: {Geben Sie!}') },
  ],
  notes: [
    { label: T('Kommet, freuet'), text: T('The 1912 Bible keeps an {e} in the plural: {Kommet}, {Freuet euch}. Today people say {Kommt}, {Freut euch}. The pronoun {euch} stays because the verb is {sich freuen}.') },
  ],
  examples: [
    { text: 'Fürchte dich nicht, Maria!', gloss: T('Do not be afraid, Mary!') },
    { text: 'Freuet euch in dem HERRN allewege!', gloss: T('Rejoice in the Lord always!') },
    { text: 'Kommet her zu mir alle, die ihr mühselig und beladen seid', gloss: T('Come to me, all you who are weary and burdened.') },
    { text: 'Gib mir zu trinken!', gloss: T('Give me something to drink!') },
  ],
  tables: [
    { caption: T('The imperative'), head: [T('Verb'), 'du', 'ihr', 'Sie'], rows: [['kommen', 'Komm!', 'Kommt!', 'Kommen Sie!'], ['geben', 'Gib!', 'Gebt!', 'Geben Sie!'], ['schlafen', 'Schlaf!', 'Schlaft!', 'Schlafen Sie!'], ['arbeiten', 'Arbeite!', 'Arbeitet!', 'Arbeiten Sie!'], ['sein', 'Sei!', 'Seid!', 'Seien Sie!'], ['aufstehen', 'Steh auf!', 'Steht auf!', 'Stehen Sie auf!']] },
  ],
  exercise: { kind: 'choose', prompt: T('Which sentence is said to a single friend?'), options: [T('Gebt mir Brot!'), T('Geben Sie mir Brot!'), T('Gib mir Brot!')], answer: 2, explanation: T('{Gib} is the {du} form; {Gebt} speaks to several; {Geben Sie} is polite.') },
  exercises: [
    { kind: 'fill', prompt: T('Say to several children, with {sein}: "___ fröhlich!" ("Be cheerful!").'), answer: 'Seid', hint: T('It is the same as the present form with {ihr}.'), explanation: T('With {ihr} the imperative is the present without the pronoun.') },
    { kind: 'choose', prompt: T('"Fürchte dich nicht!" is addressed to:'), options: [T('several people, with {ihr}'), T('someone addressed as {Sie}'), T('one person, with {du}')], answer: 2, explanation: T('The pronoun {dich} belongs to {du}. To several it would be {Fürchtet euch nicht!}') },
    { kind: 'match', prompt: T('Match the command with who hears it.'), pairs: [{ a: 'Geh!', b: T('one friend') }, { a: 'Geht!', b: T('several friends') }, { a: 'Gehen Sie!', b: T('polite address') }, { a: 'Gehen wir!', b: T('all of us, me included') }], answer: [0, 1, 2, 3], explanation: T('Only the forms with {Sie} and {wir} carry a pronoun.') },
  ],
};
