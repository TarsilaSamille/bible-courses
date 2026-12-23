import { C, T, V } from '../shared.mts';

export default {
  id: 14,
  title: T('Adjective endings'),
  subtitle: T('der gute Hirte, ein neues Herz'),
  section: T('Adjectives and adverbs'),
  bibleRef: ['REV.21.1', 'LUK.1.35', 'JHN.15.1'],
  body: C(`After {sein} the adjective does not change: {Der Mann ist gut}, {die Frau ist gut}, {die Kinder sind gut}. Before the noun it takes an ending.

## The idea

Somebody has to show gender and case. If the article already does, the adjective rests with {-e} or {-en}. If the article does not, the adjective does the job.

## After der, die, das

In the singular subject, {-e}: {der gute Hirte} "the good shepherd", {die neue Erde} "the new earth", {das neue Herz} "the new heart". Feminine and neuter stay the same in the direct object. Everywhere else, {-en}: {den guten Hirten}, {die guten Hirten}.

## After ein, mein, kein

{ein} does not show whether the noun is masculine or neuter. So the adjective shows it: {ein guter Hirte}, {ein neues Herz}. The rest is the same: {eine neue Erde}, {einen neuen Himmel}.

## Without an article

The adjective takes the ending of the missing article: {das} gives {-es} in {lebendiges Wasser} "living water", {der} gives {-er} in {guter Wein} "good wine".`),
  vocab: [
    V('heilig', 'heilig', 'holy'),
    V('lebendig', 'lebendig', 'living'),
    V('recht', 'recht', 'right, true'),
    V('alt', 'alt', 'old'),
    V('jung', 'jung', 'young'),
    V('klein', 'klein', 'small'),
    V('der Geist', 'Geist', 'spirit'),
    V('wahr', 'wahr', 'true'),
    V('erste', 'erste', 'first'),
    V('rein', 'rein', 'pure, clean'),
  ],
  rules: [
    { n: '1', text: T('After {sein} the adjective has no ending.') },
    { n: '2', text: T('After the definite article: {-e} in the singular subject and in the feminine and neuter direct object; {-en} everywhere else.') },
    { n: '3', text: T('After {ein}, in the subject: {-er} masculine, {-es} neuter, {-e} feminine.') },
  ],
  notes: [
    { label: T('Plural'), text: T('With the definite article or a possessive the plural takes {-en}: {die guten Werke}, {meine guten Werke}. Without an article it takes {-e}: {gute Werke} "good works".') },
  ],
  examples: [
    { text: 'Und ich sah einen neuen Himmel und eine neue Erde', gloss: T('And I saw a new heaven and a new earth.') },
    { text: 'Der heilige Geist wird über dich kommen', gloss: T('The Holy Spirit will come upon you.') },
    { text: 'Ich bin der rechte Weinstock', gloss: T('I am the true vine.') },
    { text: 'Ein kleines Kind schläft.', gloss: T('A small child is sleeping.') },
  ],
  tables: [
    { caption: T('After der and after ein'), head: [T('Role'), 'Masc.', 'Fem.', T('Neuter'), 'Plural'], rows: [[T('subject, with der'), 'der neue', 'die neue', 'das neue', 'die neuen'], [T('subject, with ein'), 'ein neuer', 'eine neue', 'ein neues', 'keine neuen'], [T('direct object, with der'), 'den neuen', 'die neue', 'das neue', 'die neuen'], [T('direct object, with ein'), 'einen neuen', 'eine neue', 'ein neues', 'keine neuen'], [T('dative, with der'), 'dem neuen', 'der neuen', 'dem neuen', 'den neuen'], [T('dative, with ein'), 'einem neuen', 'einer neuen', 'einem neuen', 'keinen neuen']] },
    { caption: T('Without an article'), head: [T('Role'), 'Masc.', 'Fem.', T('Neuter'), 'Plural'], rows: [[T('subject'), 'guter Wein', 'reine Liebe', 'reines Wasser', 'gute Werke'], [T('direct object'), 'guten Wein', 'reine Liebe', 'reines Wasser', 'gute Werke'], [T('dative'), 'gutem Wein', 'reiner Liebe', 'reinem Wasser', 'guten Werken']] },
  ],
  exercise: { kind: 'choose', prompt: T('"The good shepherd", as subject, is:'), options: [T('der guter Hirte'), T('der guten Hirte'), T('der gute Hirte')], answer: 2, explanation: T('{der} already shows the masculine, so the adjective stays with {-e}.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in with {neu}: "Ich sehe einen ___ Himmel" ("I see a new heaven").'), answer: 'neuen', hint: T('Masculine direct object.'), explanation: T('In the masculine direct object the adjective ends in {-en}.') },
    { kind: 'choose', prompt: T('"A small child" is:'), options: [T('ein kleine Kind'), T('ein kleiner Kind'), T('ein kleines Kind')], answer: 2, explanation: T('{ein} does not show that {Kind} is neuter; the {-es} of the adjective does.') },
    { kind: 'match', prompt: T('Match the beginning with the noun that fits.'), pairs: [{ a: 'ein neuer', b: 'Tag' }, { a: 'eine neue', b: 'Erde' }, { a: 'ein neues', b: 'Herz' }, { a: 'die neuen', b: 'Kinder' }], answer: [0, 1, 2, 3], explanation: T('{-er} is masculine, {-e} feminine, {-es} neuter, and {die} with {-en} is plural.') },
  ],
};
