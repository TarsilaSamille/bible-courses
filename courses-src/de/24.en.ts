import { C, T, V } from '../shared.mts';

export default {
  id: 24,
  title: T('The Perfekt, the past of conversation'),
  subtitle: T('ich habe gesehen, ich bin gekommen'),
  section: T('Verbs'),
  bibleRef: ['JHN.20.25', 'MAT.2.2', 'LUK.15.18'],
  body: C(`To tell what happened, spoken German uses the {Perfekt}: {haben} or {sein} in the present, in second place, and the participle at the end. {Ich habe den Stern gesehen} "I saw the star, I have seen the star".

## haben or sein

Most verbs use {haben}. Verbs with no direct object that express going from one place to another or a change of state use {sein}: {Er ist gekommen} "he came", {Er ist gestorben} "he died", {Das Kind ist eingeschlafen} "the child fell asleep". So do {sein} and {bleiben}: {Ich bin dort gewesen}, {ich bin geblieben}.

## The participle with a prefix

If the verb separates, {-ge-} goes in the middle: {aufstehen}, {aufgestanden}; {ankommen}, {angekommen}. If the prefix is fixed there is no {ge-}: {verstehen}, {verstanden}; {besuchen}, {besucht}. Verbs in {-ieren} have none either: {studieren}, {studiert}.

## The meaning

It looks like "I have seen", but it also covers "I saw", even with a past date: {Ich habe ihn gestern gesehen} "I saw him yesterday".`),
  vocab: [
    V('sterben', 'sterben', 'to die'),
    V('fallen', 'fallen', 'to fall'),
    V('fahren', 'fahren', 'to go, drive'),
    V('laufen', 'laufen', 'to run, walk'),
    V('sündigen', 'sündigen', 'to sin'),
    V('studieren', 'studieren', 'to study'),
    V('das Morgenland', 'Morgenland', 'East, Orient'),
    V('gestorben', 'sterben', 'died'),
    V('gewesen', 'sein', 'been'),
  ],
  rules: [
    { n: '1', text: T('{haben} or {sein} in second place, participle at the end.') },
    { n: '2', text: T('{sein} with change of place or state, and with {sein} and {bleiben}.') },
    { n: '3', text: T('{-ge-} inside separable verbs; no {ge-} with fixed prefixes and {-ieren}.') },
  ],
  notes: [
    { label: T('The helper is conjugated'), text: T('The dictionary gives {haben} or {sein}, and in the sentence they take the person: {ich bin gekommen}, {du bist gekommen}, {wir sind gekommen}. The participle does not change.') },
  ],
  examples: [
    { text: 'Wir haben den HERRN gesehen.', gloss: T('We have seen the Lord.') },
    { text: 'Wir haben seinen Stern gesehen im Morgenland und sind gekommen', gloss: T('We saw his star in the East and have come.') },
    { text: 'Vater, ich habe gesündigt gegen den Himmel und vor dir', gloss: T('Father, I have sinned against heaven and before you.') },
    { text: 'Er ist heute sehr früh aufgestanden.', gloss: T('He got up very early today.') },
  ],
  tables: [
    { caption: T('The participle'), head: [T('Type'), T('Infinitive'), 'Perfekt'], rows: [[T('weak'), 'sagen', 'er hat gesagt'], [T('strong'), 'sehen', 'er hat gesehen'], [T('strong, with sein'), 'kommen', 'er ist gekommen'], [T('separable'), 'aufstehen', 'er ist aufgestanden'], [T('fixed prefix'), 'verstehen', 'er hat verstanden'], [T('in -ieren'), 'studieren', 'er hat studiert']] },
  ],
  exercise: { kind: 'choose', prompt: T('"He came" is:'), options: [T('Er ist gekommen.'), T('Er hat gekommen.'), T('Er ist gekommt.')], answer: 0, explanation: T('{kommen} expresses movement and uses {sein}; it is strong, with a participle in {-en}.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in with {sehen}: "Wir haben den Stern ___" ("We have seen the star").'), answer: 'gesehen', hint: T('Participle of a strong verb.'), explanation: T('{sehen}, {sah}, {gesehen}: the participle closes the sentence.') },
    { kind: 'choose', prompt: T('What is the participle of {verstehen}?'), options: [T('verstanden'), T('geverstanden'), T('vergestanden')], answer: 0, explanation: T('{ver-} is a fixed prefix, and no {ge-} is added with it.') },
    { kind: 'match', prompt: T('Match the infinitive with the participle.'), pairs: [{ a: 'ankommen', b: 'angekommen' }, { a: 'bekommen', b: 'bekommen' }, { a: 'besuchen', b: 'besucht' }, { a: 'aufstehen', b: 'aufgestanden' }], answer: [0, 1, 2, 3], explanation: T('With {an} and {auf}, {-ge-} stands in the middle; with {be-} it does not appear.') },
  ],
};
