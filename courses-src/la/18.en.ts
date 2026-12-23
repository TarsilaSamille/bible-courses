import { C, T, V } from '../shared.mts';

export default {
  id: 18,
  title: T('Participles and the ablative absolute'),
  subtitle: T('amans, amatus; clauso ostio'),
  section: T('Participles, gerund and conditions'),
  bibleRef: ['JHN.19.30', 'MAT.6.6', 'MAT.17.5'],
  body: C(`A participle is a verb in the shape of an adjective. It has tense and voice, like a verb, and agrees with a noun, like an adjective.

## Three participles

The present is active: {amans, amantis} "loving, who loves". The perfect is passive: {amatus} "loved". The future is active: {amaturus} "about to love".

## In deponents

Their perfect participle has an active meaning: {locutus} "having spoken", {secutus} "having followed".

## The participle in the sentence

{Petrus videns dixit} is "Peter, seeing, said". The participle agrees with {Petrus}, the subject.

## The ablative absolute

Sometimes the participle goes with a noun that stands outside the rest of the sentence. Then noun and participle both go in the ablative: {clauso ostio} "with the door shut", "after shutting the door". With the present participle, the action is simultaneous: {Petro loquente} "while Peter was speaking".

## How to translate

Try "after", "while" or "with". Who shut the door is not said; the context tells.`),
  vocab: [
    V('amans', 'amo', 'loving, who loves'),
    V('videns', 'video', 'seeing'),
    V('dicens', 'dico', 'saying'),
    V('locutus', 'loquor', 'having spoken'),
    V('clausus', 'claudo', 'shut'),
    V('ostium', 'ostium', 'door, entrance (n.)'),
    V('caput', 'caput', 'head (n., gen. capitis)'),
    V('inclino', 'inclino', 'to bow, to bend'),
    V('trado', 'trado', 'to hand over (inf. tradere)'),
    V('adhuc', 'adhuc', 'still'),
  ],
  rules: [
    { n: '1', text: T('Present participle: active. Perfect: passive, except in deponents.') },
    { n: '2', text: T('Ablative absolute: noun + participle, both in the ablative.') },
    { n: '3', text: T('With the perfect, the action is earlier; with the present, simultaneous.') },
  ],
  notes: [
    { label: T('How amans is declined'), text: T('{amans} follows the third declension: {amantem}, {amanti}, {amantes}. In the ablative absolute the singular ends in {-e}: {loquente}.') },
  ],
  examples: [
    { text: 'Et inclinato capite tradidit spiritum.', gloss: T('And with his head bowed, he gave up the spirit.') },
    { text: 'et clauso ostio, ora Patrem tuum', gloss: T('And with the door shut, pray to your Father.') },
    { text: 'Adhuc eo loquente, ecce nubes lucida obumbravit eos.', gloss: T('While he was still speaking, behold, a bright cloud covered them.') },
  ],
  tables: [
    { caption: T('The participles'), head: [T('Verb'), T('Present active'), T('Perfect'), T('Future active')], rows: [['amo', 'amans, amantis', 'amatus', 'amaturus'], ['habeo', 'habens, habentis', 'habitus', 'habiturus'], ['mitto', 'mittens, mittentis', 'missus', 'missurus'], ['audio', 'audiens, audientis', 'auditus', 'auditurus'], ['loquor', 'loquens, loquentis', 'locutus', 'locuturus']] },
  ],
  exercise: { kind: 'choose', prompt: T('{Verbo audito, servus venit}. What happened first?'), options: [T('the word was heard'), T('the servant came'), T('both together')], answer: 0, explanation: T('{audito} is a perfect participle, and the perfect shows an earlier action.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in: "Petro ___" ("while Peter was speaking"; use {loquor}).'), answer: 'loquente', hint: T('Present participle, in the same case as {Petro}.'), explanation: T('Simultaneous action calls for the present participle, which ends in {-e} in the ablative absolute.') },
    { kind: 'choose', prompt: T('Which of these groups can be an ablative absolute?'), options: [T('clauso ostio'), T('clausum ostium'), T('clausa ostia')], answer: 0, explanation: T('Only {clauso ostio} has noun and participle in the ablative. The others are nominative or accusative.') },
    { kind: 'match', prompt: T('Match the participle with its meaning.'), pairs: [{ a: 'amans', b: T('who loves') }, { a: 'amatus', b: T('loved') }, { a: 'amaturus', b: T('about to love') }, { a: 'locutus', b: T('having spoken') }], answer: [0, 1, 2, 3], explanation: T('{locutus} is from a deponent, so it is active; {amatus} is passive.') },
  ],
};
