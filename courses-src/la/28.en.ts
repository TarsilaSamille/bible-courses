import { C, T, V } from '../shared.mts';

export default {
  id: 28,
  title: T('The whole subjunctive'),
  subtitle: T('amem, amarem, amaverim, amavissem'),
  section: T('Verb tenses and moods'),
  bibleRef: ['JHN.13.12', 'JHN.17.3', 'PSA.21.25', 'JHN.11.32'],
  body: C(`The subjunctive has four tenses. You already know three. The perfect is missing, and with it the picture is complete.

## The two from the present stem

The present changes the vowel: {amem}, {habeam}, {mittam}, {audiam}. The imperfect is the infinitive with the personal ending: {amarem}, {haberem}, {mitterem}, {audirem}.

## The two from the perfect stem

The perfect adds {-erim}: {amaverim}, {fecerim}. The pluperfect adds {-issem}: {amavissem}, {fecissem}.

## In the passive

Present and imperfect use the passive endings: {amer}, {ametur}; {amarer}, {amaretur}. The other two use the participle: {amatus sim}, {amatus essem}.

## Perfect and future perfect

They look very much alike: {fecerit} can be either. Only "I" separates them: {fecerim} is subjunctive, {fecero} is future perfect. {si} and the promise of something to come point to the future.

## When the perfect appears

In dependent questions, {scio quid feceris} "I know what you did", and in prohibitions with {ne}, {ne discesseris} "do not go away".`),
  vocab: [
    V('fecerim', 'facio', 'that I did, have done'),
    V('venisset', 'venio', 'had come'),
    V('cognosco', 'cognosco', 'to know, to get to know (perf. cognovi)'),
    V('solus', 'solus', 'only, alone'),
    V('exaudio', 'exaudio', 'to hear, to grant'),
    V('clamarem', 'clamo', 'I was crying out'),
    V('lavo', 'lavo', 'to wash (perf. lavi)'),
    V('pes', 'pes', 'foot (m., gen. pedis)'),
    V('surgo', 'surgo', 'to get up (perf. surrexi)'),
  ],
  rules: [
    { n: '1', text: T('Imperfect: present infinitive + {-m}, {-s}, {-t}.') },
    { n: '2', text: T('Perfect: perfect stem + {-erim}.') },
    { n: '3', text: T('Pluperfect: perfect stem + {-issem}.') },
  ],
  notes: [
    { label: T('Cum and the two pasts'), text: T('{cum clamarem} is "when I was crying out", at the same time. {cum venisset} is "when he had come", before. The tense of the subjunctive shows the order of events.') },
  ],
  examples: [
    { text: 'Scitis quid fecerim vobis?', gloss: T('Do you know what I have done for you?') },
    { text: 'ut cognoscant te, solum Deum verum', gloss: T('That they may know you, the only true God.') },
    { text: 'et cum clamarem ad eum, exaudivit me', gloss: T('And when I cried out to him, he heard me.') },
    { text: 'Maria ergo, cum venisset ubi erat Jesus', gloss: T('So when Mary had come to where Jesus was.') },
  ],
  tables: [
    { caption: T('The active subjunctive, "he"'), head: [T('Tense'), 'amo', 'habeo', 'mitto', 'audio', 'sum'], rows: [[T('Present'), 'amet', 'habeat', 'mittat', 'audiat', 'sit'], [T('Imperfect'), 'amaret', 'haberet', 'mitteret', 'audiret', 'esset'], [T('Perfect'), 'amaverit', 'habuerit', 'miserit', 'audiverit', 'fuerit'], [T('Pluperfect'), 'amavisset', 'habuisset', 'misisset', 'audivisset', 'fuisset']] },
    { caption: T('The passive subjunctive of amo'), head: [T('Person'), T('Present'), T('Imperfect'), T('Perfect'), T('Pluperfect')], rows: [[T('I'), 'amer', 'amarer', 'amatus sim', 'amatus essem'], [T('you (one)'), 'ameris', 'amareris', 'amatus sis', 'amatus esses'], [T('he'), 'ametur', 'amaretur', 'amatus sit', 'amatus esset'], [T('we'), 'amemur', 'amaremur', 'amati simus', 'amati essemus'], [T('you (several)'), 'amemini', 'amaremini', 'amati sitis', 'amati essetis'], [T('they'), 'amentur', 'amarentur', 'amati sint', 'amati essent']] },
  ],
  exercise: { kind: 'choose', prompt: T('Which of these forms is the perfect subjunctive?'), options: [T('fecero'), T('fecerim'), T('feceram')], answer: 1, explanation: T('{fecero} is future perfect and {feceram} is pluperfect indicative. The mark of the subjunctive here is {-erim}.') },
  exercises: [
    { kind: 'fill', prompt: T('Write the imperfect subjunctive of {mitto}, "I": ___'), answer: 'mitterem', hint: T('Start from the present infinitive.'), explanation: T('The infinitive is {mittere}, and "I" adds {-m}.') },
    { kind: 'choose', prompt: T('{venisset} is:'), options: [T('imperfect subjunctive'), T('pluperfect subjunctive'), T('perfect subjunctive')], answer: 1, explanation: T('{-isse-} on the perfect stem marks this tense. The imperfect would be {veniret}.') },
    { kind: 'match', prompt: T('Match the form with the subjunctive tense.'), pairs: [{ a: 'amem', b: T('present') }, { a: 'amarem', b: T('imperfect') }, { a: 'amaverim', b: T('perfect') }, { a: 'amavissem', b: T('pluperfect') }], answer: [0, 1, 2, 3], explanation: T('The first two start from the present, and the last two from the stem {amav-}.') },
  ],
};
