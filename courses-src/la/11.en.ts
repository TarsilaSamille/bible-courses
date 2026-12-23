import { C, T, V } from '../shared.mts';

export default {
  id: 11,
  title: T('Deponent verbs and the present subjunctive'),
  subtitle: T('loquor, sequor, morior; fiat, sit'),
  section: T('Verb tenses and moods'),
  bibleRef: ['JHN.7.46', 'GEN.1.3', 'PSA.137.1'],
  body: C(`Some verbs have a passive form and an active meaning. They are the deponents: {loquor} is not "I am spoken" but "I speak".

## The endings

They are those of the passive voice: {-r}, {-ris}, {-tur}, {-mur}, {-mini}, {-ntur}. So: {loquor}, {loqueris}, {loquitur}, {loquimur}, {loquimini}, {loquuntur}.

## The perfect

It is made with a participle and {sum}: {locutus sum} "I spoke". The participle agrees with the subject: {Petrus locutus est}, {Maria locuta est}.

## The most common

{sequor} "I follow", {morior} "I die", {nascor} "I am born", {miror} "I wonder at", {confiteor} "I confess, I praise". There are deponents in all four conjugations.

## The present subjunctive

The subjunctive expresses a wish, a command or a purpose. In the present the vowel changes: {amat} "he loves", {amet} "may he love"; in the other conjugations {a} comes in: {habeat} "may he have", {mittat} "may he send", {audiat} "may he hear". The verb {sum} has {sit} "may he be". From {fio} "become, be made" comes {fiat} "let there be, let it be done".`),
  vocab: [
    V('loquor', 'loquor', 'to speak (inf. loqui)'),
    V('sequor', 'sequor', 'to follow (inf. sequi)'),
    V('morior', 'morior', 'to die (inf. mori)'),
    V('nascor', 'nascor', 'to be born (inf. nasci)'),
    V('miror', 'miror', 'to wonder at (inf. mirari)'),
    V('confiteor', 'confiteor', 'to confess, to praise (inf. confiteri)'),
    V('fio', 'fio', 'to become, to be made (inf. fieri)'),
    V('numquam', 'numquam', 'never'),
    V('sic', 'sic', 'thus, so'),
    V('cor', 'cor', 'heart (n., gen. cordis)'),
  ],
  rules: [
    { n: '1', text: T('Deponent: passive form, active meaning.') },
    { n: '2', text: T('Deponent perfect: participle + {sum}, with agreement.') },
    { n: '3', text: T('Present subjunctive: {e} in the 1st conjugation, {a} in the others.') },
  ],
  notes: [
    { label: T('Two identical forms'), text: T('{mittam} and {audiam} can be future ("I will send") or subjunctive ("may I send"). This happens only with "I"; in the other persons the future has {e}: {mittet}, against {mittat}.') },
  ],
  examples: [
    { text: 'Numquam sic locutus est homo', gloss: T('Never has a man spoken like this.') },
    { text: 'Fiat lux. Et facta est lux.', gloss: T('Let there be light. And there was light.') },
    { text: 'Confitebor tibi, Domine, in toto corde meo', gloss: T('I will praise you, Lord, with all my heart.') },
  ],
  tables: [
    { caption: T('Common deponents'), head: [T('Present'), T('Infinitive'), T('Perfect'), T('Meaning')], rows: [['loquor', 'loqui', 'locutus sum', T('speak')], ['sequor', 'sequi', 'secutus sum', T('follow')], ['morior', 'mori', 'mortuus sum', T('die')], ['nascor', 'nasci', 'natus sum', T('be born')], ['miror', 'mirari', 'miratus sum', T('wonder at')], ['confiteor', 'confiteri', 'confessus sum', T('confess')]] },
    { caption: T('The present subjunctive'), head: [T('Person'), 'amo', 'habeo', 'mitto', 'audio', 'sum'], rows: [[T('I'), 'amem', 'habeam', 'mittam', 'audiam', 'sim'], [T('you (one)'), 'ames', 'habeas', 'mittas', 'audias', 'sis'], [T('he, she, it'), 'amet', 'habeat', 'mittat', 'audiat', 'sit'], [T('we'), 'amemus', 'habeamus', 'mittamus', 'audiamus', 'simus'], [T('you (several)'), 'ametis', 'habeatis', 'mittatis', 'audiatis', 'sitis'], [T('they'), 'ament', 'habeant', 'mittant', 'audiant', 'sint']] },
  ],
  exercise: { kind: 'choose', prompt: T('{loquitur} is:'), options: [T('he is spoken'), T('he spoke'), T('he speaks')], answer: 2, explanation: T('{loquor} is deponent: the ending {-tur} is passive, but the meaning is active.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in: "Maria ___ est" ("Mary spoke"; use {loquor}).'), answer: 'locuta', hint: T('Participle in the feminine, because the subject is a woman.'), explanation: T('The participle of a deponent agrees with the subject.') },
    { kind: 'choose', prompt: T('{Pax sit in terra} is:'), options: [T('there is peace on earth'), T('there was peace on earth'), T('may there be peace on earth')], answer: 2, explanation: T('{sit} is the subjunctive of {sum} and expresses a wish. "There is" would be {est}.') },
    { kind: 'match', prompt: T('Match the deponent with its meaning.'), pairs: [{ a: 'sequor', b: T('I follow') }, { a: 'morior', b: T('I die') }, { a: 'nascor', b: T('I am born') }, { a: 'confiteor', b: T('I confess') }], answer: [0, 1, 2, 3], explanation: T('All end in {-r}, and the meaning is active.') },
  ],
};
