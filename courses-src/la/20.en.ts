import { C, T, V } from '../shared.mts';

export default {
  id: 20,
  title: T('Sentences with si'),
  subtitle: T('si, nisi; si fuisses hic'),
  section: T('Participles, gerund and conditions'),
  bibleRef: ['ROM.8.31', 'JHN.14.23', 'JHN.14.28', 'JHN.11.21'],
  body: C(`A condition begins with {si} "if" or {nisi} "if not, unless". The mood of the verb tells whether it is real or imagined.

## Real condition

It uses the indicative: {Si credis, salvus es} "if you believe, you are saved". For the future, Latin marks the order carefully: {Si credideris, videbis} is "if you believe, you will see". {credideris} is future perfect, "if you will have believed".

## Unreal in the present

The condition is not met now. Both parts use the imperfect subjunctive: {Si venires, gauderem} "if you were coming, I would be glad". This form is the infinitive with the personal ending: {venire}, {venirem}; {esse}, {essem}.

## Unreal in the past

The pluperfect subjunctive is used: {Si venisses, te vidissem} "if you had come, I would have seen you". It is the perfect infinitive with the ending: {venisse}, {venissem}; {fuisse}, {fuissem}.

## Si quis

After {si}, "someone, anyone" is usually {quis}: {si quis venit} "if anyone comes".`),
  vocab: [
    V('si', 'si', 'if'),
    V('nisi', 'nisi', 'if not, unless'),
    V('quis', 'quis', 'anyone (after si); who?'),
    V('gaudeo', 'gaudeo', 'to be glad, to rejoice (inf. gaudere)'),
    V('servo', 'servo', 'to keep (inf. servare)'),
    V('sermo', 'sermo', 'word, speech (m., gen. sermonis)'),
    V('contra', 'contra', 'against (+ accusative)'),
    V('pro', 'pro', 'for, on behalf of (+ ablative)'),
    V('salvus', 'salvus', 'safe, saved'),
    V('fuisses', 'sum', 'you had been'),
  ],
  rules: [
    { n: '1', text: T('Real: indicative.') },
    { n: '2', text: T('Unreal now: imperfect subjunctive, infinitive + ending.') },
    { n: '3', text: T('Unreal in the past: pluperfect subjunctive, perfect infinitive + ending.') },
  ],
  notes: [
    { label: T('The same form in both halves'), text: T('English says "if you came, I would be glad", with "would" in only one half. Latin repeats the subjunctive: {venires}, {gauderem}.') },
  ],
  examples: [
    { text: 'si Deus pro nobis, quis contra nos?', gloss: T('If God is for us, who is against us?') },
    { text: 'Si quis diligit me, sermonem meum servabit', gloss: T('If anyone loves me, he will keep my word.') },
    { text: 'Si diligeretis me, gauderetis', gloss: T('If you loved me, you would be glad.') },
    { text: 'Domine, si fuisses hic, frater meus non fuisset mortuus', gloss: T('Lord, if you had been here, my brother would not have died.') },
  ],
  tables: [
    { caption: T('The subjunctives of unreality'), head: [T('Person'), T('Imperfect of amo'), T('Imperfect of sum'), T('Pluperfect of amo'), T('Pluperfect of sum')], rows: [[T('I'), 'amarem', 'essem', 'amavissem', 'fuissem'], [T('you (one)'), 'amares', 'esses', 'amavisses', 'fuisses'], [T('he, she, it'), 'amaret', 'esset', 'amavisset', 'fuisset'], [T('we'), 'amaremus', 'essemus', 'amavissemus', 'fuissemus'], [T('you (several)'), 'amaretis', 'essetis', 'amavissetis', 'fuissetis'], [T('they'), 'amarent', 'essent', 'amavissent', 'fuissent']] },
  ],
  exercise: { kind: 'choose', prompt: T('{Si venisses, vidisses} is:'), options: [T('if you come, you see'), T('if you come, you will see'), T('if you had come, you would have seen')], answer: 2, explanation: T('{-isse-} with the personal ending is the pluperfect subjunctive, unreal in the past.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in: "Si hic ___, gauderem" ("if you were here, I would be glad"; use {sum}, one person).'), answer: 'esses', hint: T('Imperfect subjunctive, second person singular.'), explanation: T('The imperfect subjunctive is the infinitive of {sum} plus the ending {-s}.') },
    { kind: 'choose', prompt: T('In {Si diligeretis me, gauderetis}, the condition is:'), options: [T('real in the present'), T('unreal in the past'), T('unreal in the present')], answer: 2, explanation: T('Both forms are the imperfect subjunctive: infinitive plus {-tis}.') },
    { kind: 'match', prompt: T('Match the Latin with its meaning.'), pairs: [{ a: 'si venis', b: T('if you are coming now') }, { a: 'si veneris', b: T('if you come tomorrow') }, { a: 'si venires', b: T('if you were coming') }, { a: 'si venisses', b: T('if you had come') }], answer: [0, 1, 2, 3], explanation: T('Indicative for what is real, with the future perfect for what is to come; subjunctive for what is unreal.') },
  ],
};
