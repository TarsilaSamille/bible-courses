import { C, T, V } from '../shared.mts';

export default {
  id: 31,
  title: T('Reading: the letter of James'),
  subtitle: T('hendaklah, janganlah, iman dan perbuatan'),
  section: T('Readings'),
  bibleRef: ['JAS.1.2-3', 'JAS.1.19', 'JAS.1.22', 'JAS.2.17'],
  body: C(`James gives advice, so he brings together every way of giving orders.

## Invitation with -lah

{anggaplah sebagai suatu kebahagiaan} "consider it a joy". {anggap} is "consider", without {meN-} because it is a command. {berbagai-bagai} "of various kinds" is a repeated form.

## hendaklah

In 1:19, {hendaklah} is "let it be, should": everyone should be {cepat untuk mendengar} "quick to hear" and {lambat untuk berkata-kata} "slow to speak". {untuk} links the adjective to the verb.

## Doing, not just hearing

In 1:22 the advice is {hendaklah kamu menjadi pelaku firman} "be doers of the word". {pelaku} is "doer", from {laku}, with {pe-}. The contrast comes with {hanya} "only".

## Faith and works

{iman} is "faith" and {perbuatan} is "deed", from {buat} "do", with {per-…-an}. The course ends where James insists: knowing the rule is good, using it is better. Open a chapter in the Terjemahan Baru and read.`),
  vocab: [
    V('anggaplah', 'anggap', 'consider!'),
    V('kebahagiaan', 'bahagia', 'happiness, joy'),
    V('pencobaan', 'coba', 'trial, temptation'),
    V('ketekunan', 'tekun', 'perseverance'),
    V('lambat', 'lambat', 'slow'),
    V('pelaku', 'laku', 'doer'),
    V('perbuatan', 'buat', 'deed, work'),
    V('ujian', 'uji', 'test'),
    V('menghasilkan', 'hasil', 'to produce'),
  ],
  rules: [
    { n: '1', text: T('Command with an object: root + {-lah}, no {meN-}.') },
    { n: '2', text: T('{hendaklah} advises; {janganlah} forbids.') },
    { n: '3', text: T('Adjective + {untuk} + verb: "quick to hear".') },
  ],
  notes: [
    { label: T('Keep reading'), text: T('Choose texts with short sentences, such as John, 1 John and the Psalms. Look up the root of each new word in the dictionary.') },
  ],
  examples: [
    { text: 'ujian terhadap imanmu itu menghasilkan ketekunan', gloss: T('The testing of your faith produces perseverance.') },
    { text: 'anggaplah sebagai suatu kebahagiaan', gloss: T('Consider it a joy.') },
    { text: 'Hendaklah kita saling mengasihi.', gloss: T('Let us love one another.') },
  ],
  tables: [
    { caption: T('Ways of commanding in James'), head: [T('Form'), T('Force'), T('Example')], rows: [['-lah', T('command or invitation'), 'anggaplah'], ['hendaklah', T('advice'), 'hendaklah cepat untuk mendengar'], ['janganlah', T('prohibition'), 'janganlah bersumpah']] },
  ],
  exercise: { kind: 'choose', prompt: T('Why {anggaplah} and not the form with {meN-}?'), options: [T('because it is past'), T('because it is a command with an object'), T('because it is a noun')], answer: 1, explanation: T('In a command with an object, the verb loses {meN-}.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in the -lah form from James 1:19: "setiap orang ___ cepat untuk mendengar" ("everyone should be quick to hear").'), answer: 'hendaklah', hint: T('"Let it be, should".'), explanation: T('{hendaklah} gives serious advice without the bluntness of a command.') },
    { kind: 'choose', prompt: T('{perbuatan} is:'), options: [T('the doer'), T('deed, what is done'), T('faith')], answer: 1, explanation: T('{per-…-an} gives the action or result. The doer is {pelaku}.') },
    { kind: 'match', prompt: T('Match the noun with its root.'), pairs: [{ a: 'pencobaan', b: 'coba' }, { a: 'ketekunan', b: 'tekun' }, { a: 'perbuatan', b: 'buat' }, { a: 'kebahagiaan', b: 'bahagia' }], answer: [0, 1, 2, 3], explanation: T('Recognizing the pattern is the shortest way to the dictionary.') },
  ],
};
