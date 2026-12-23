import { C, T, V } from '../shared.mts';

export default {
  id: 17,
  title: T('The Bible\'s past: passé simple'),
  subtitle: T('il dit, il fut, il vint, ils virent'),
  section: T('Verbs'),
  bibleRef: ['GEN.1.3', 'JHN.11.35', 'JHN.1.6', 'LUK.15.20'],
  body: C(`In the Segond Bible, narrative uses a one-word past. Today it lives almost only in writing. It is enough to recognize it.

## Verbs in -er

{il parla} "he spoke", {ils parlèrent} "they spoke". With "I", {je parlai}. The most frequent endings are {-a} and {-èrent}.

## The others

Many have {-it} and {-irent}: {il finit}, {ils finirent}; {il fit} "he did", {il vit} "he saw", {il prit} "he took". Others have {-ut} and {-urent}: {il fut} "he was", {il eut} "he had", {il put} "he could". {venir} makes {il vint}, {ils vinrent}.

## The same meaning as in conversation

{Jésus pleura} would be {Jésus a pleuré} in speech: "Jesus wept". Both tell a finished event.

## Forms with two readings

{il dit} is the same in the present and in the {passé simple}: the context decides. So is {il finit}. {il vit} can be "he saw", from {voir}, or "he lives", from {vivre}.`),
  vocab: [
    V('pleurer', 'pleurer', 'to weep'),
    V('créer', 'créer', 'to create'),
    V('vivre', 'vivre', 'to live'),
    V('prendre', 'prendre', 'to take'),
    V('courir', 'courir', 'to run'),
    V('répondre', 'répondre', 'to answer'),
    V('se lever', 'lever', 'to get up'),
    V('compassion', 'compassion', 'compassion'),
    V('ému', 'ému', 'moved'),
    V('envoyer', 'envoyer', 'to send'),
  ],
  rules: [
    { n: '1', text: T('{-er}: {-a} for "he", {-èrent} for "they".') },
    { n: '2', text: T('Other verbs: {-it}, {-irent} or {-ut}, {-urent}.') },
    { n: '3', text: T('In speech, {passé composé}; in written narrative, {passé simple}.') },
  ],
  notes: [
    { label: T('Two ways on the same page'), text: T('In the Segond, the narrator says {il se leva} "he got up", but the characters, when they speak, say {j’ai péché} "I have sinned".') },
  ],
  examples: [
    { text: 'Dieu dit: Que la lumière soit! Et la lumière fut.', gloss: T('God said: Let there be light! And there was light.') },
    { text: 'Jésus pleura.', gloss: T('Jesus wept.') },
    { text: 'Il y eut un homme envoyé de Dieu', gloss: T('There was a man sent from God.') },
    { text: 'son père le vit et fut ému de compassion', gloss: T('His father saw him and was moved with compassion.') },
  ],
  tables: [
    { caption: T('Passé simple'), head: [T('Verb'), 'il, elle', 'ils, elles', T('Meaning, "he"')], rows: [['parler', 'parla', 'parlèrent', T('spoke')], ['être', 'fut', 'furent', T('was')], ['avoir', 'eut', 'eurent', T('had')], ['faire', 'fit', 'firent', T('did')], ['voir', 'vit', 'virent', T('saw')], ['dire', 'dit', 'dirent', T('said')], ['venir', 'vint', 'vinrent', T('came')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Which verb does {fut} come from?'), options: [T('faire'), T('avoir'), T('être')], answer: 2, explanation: T('{il fut} is "he was". From {faire} it is {fit}, from {avoir} it is {eut}.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in with the {passé simple}: "Dieu ___ les cieux et la terre" (créer).'), answer: 'créa', hint: T('"He", verb in -er.'), explanation: T('In {-er} verbs, "he" ends in {-a}.') },
    { kind: 'choose', prompt: T('In conversation, {Jésus pleura} would be:'), options: [T('Jésus pleurait'), T('Jésus va pleurer'), T('Jésus a pleuré')], answer: 2, explanation: T('In speech, a finished event is told with the {passé composé}.') },
    { kind: 'match', prompt: T('Match the form with the infinitive.'), pairs: [{ a: 'vint', b: 'venir' }, { a: 'virent', b: 'voir' }, { a: 'fit', b: 'faire' }, { a: 'eut', b: 'avoir' }], answer: [0, 1, 2, 3], explanation: T('They are among the narrative forms you meet most in the Gospels, along with {dit} and {fut}.') },
  ],
};
