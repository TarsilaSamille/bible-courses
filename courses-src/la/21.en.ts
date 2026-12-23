import { C, T, V } from '../shared.mts';

export default {
  id: 21,
  title: T('What the subjunctive is for'),
  subtitle: T('ut videat, ne videat, cum esset, eamus'),
  section: T('Participles, gerund and conditions'),
  bibleRef: ['JHN.10.10', 'MAT.7.1', 'GEN.1.26', '1CO.13.11'],
  body: C(`You have met the subjunctive in wishes and in unreal conditions. It also appears in clauses that depend on another.

## Purpose

{ut} with the subjunctive is "so that, in order to": {venio ut te videam} "I come to see you". The negative is {ne}: {ne videat} "so that he may not see". The Vulgate also says {ut non}.

## Result

After {ita}, {tam} or {sic}, {ut} shows the consequence: {ita clamavit ut omnes audirent} "he shouted so loudly that all heard". Here the negative is {ut non}.

## Cum

{cum} with the subjunctive is "when" or "since": {cum esset servus} "when he was a servant". Do not confuse it with the preposition, which comes with the ablative.

## Invitation

In the first person plural, the subjunctive invites: {eamus} "let us go", {oremus} "let us pray".

## Present or imperfect

If the main verb is present or future, the present is generally used: {venio ut videam}. If it is past, the imperfect: {veni ut viderem} "I came to see". When {veni} means "I have come and am here", the present is also possible: {veni ut habeant}.`),
  vocab: [
    V('ut', 'ut', 'so that; that; as'),
    V('ne', 'ne', 'so that not, lest'),
    V('ita', 'ita', 'so, in such a way'),
    V('tam', 'tam', 'so (to such a degree)'),
    V('oro', 'oro', 'to pray (inf. orare)'),
    V('clamo', 'clamo', 'to shout, to cry out (inf. clamare)'),
    V('imago', 'imago', 'image (f., gen. imaginis)'),
    V('similitudo', 'similitudo', 'likeness (f., gen. similitudinis)'),
    V('parvulus', 'parvulus', 'little child (m.)'),
  ],
  rules: [
    { n: '1', text: T('{ut} + subjunctive: purpose or result.') },
    { n: '2', text: T('{cum} + subjunctive: when, since. {cum} + ablative: with.') },
    { n: '3', text: T('As a rule, main verb present: present subjunctive; past: imperfect.') },
  ],
  notes: [
    { label: T('Ut with the indicative'), text: T('With the indicative, or with no verb, {ut} is "as" or "as soon as": {ut parvulus} "as a child", {ut audivit} "as soon as he heard". The mood of the verb settles the doubt.') },
  ],
  examples: [
    { text: 'Ego veni ut vitam habeant', gloss: T('I came so that they may have life.') },
    { text: 'Nolite judicare, ut non judicemini.', gloss: T('Do not judge, so that you may not be judged.') },
    { text: 'Faciamus hominem ad imaginem et similitudinem nostram', gloss: T('Let us make man in our image and likeness.') },
    { text: 'Cum essem parvulus, loquebar ut parvulus', gloss: T('When I was a child, I spoke as a child.') },
  ],
  tables: [
    { caption: T('Uses of the subjunctive'), head: [T('Use'), T('Latin'), T('Meaning')], rows: [[T('purpose'), 'ut veniat', T('so that he may come')], [T('negative purpose'), 'ne veniat', T('so that he may not come')], [T('result'), 'ita ut veniat', T('so that he comes')], [T('time or cause'), 'cum veniret', T('when he was coming')], [T('invitation'), 'veniamus', T('let us come')]] },
  ],
  exercise: { kind: 'choose', prompt: T('In {loquebar ut parvulus}, {ut} means:'), options: [T('as'), T('so that'), T('when')], answer: 0, explanation: T('With no subjunctive after it, {ut} compares: "as a child".') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in: "Venio ut te ___" ("I come to see you"; use {video}).'), answer: 'videam', hint: T('Present subjunctive, first person singular.'), explanation: T('Purpose calls for {ut} with the subjunctive. Since {venio} is present, the present is used.') },
    { kind: 'choose', prompt: T('{Cum esset in terra} is:'), options: [T('when he was on earth'), T('with him on earth'), T('so that he might be on earth')], answer: 0, explanation: T('{cum} followed by a subjunctive verb is "when". As a preposition it would come with an ablative.') },
    { kind: 'match', prompt: T('Match the Latin with its meaning.'), pairs: [{ a: 'ut videat', b: T('so that he may see') }, { a: 'ne videat', b: T('so that he may not see') }, { a: 'videamus', b: T('let us see') }, { a: 'cum videret', b: T('when he was seeing') }], answer: [0, 1, 2, 3], explanation: T('{ut} states the purpose, {ne} denies it, {-mus} in the subjunctive invites, and {cum} marks the time.') },
  ],
};
