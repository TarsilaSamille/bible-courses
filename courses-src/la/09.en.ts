import { C, T, V } from '../shared.mts';

export default {
  id: 9,
  title: T('Personal and reflexive pronouns'),
  subtitle: T('ego, tu, nos, vos; is, ea, id; se'),
  section: T('Pronouns and linked clauses'),
  bibleRef: ['JHN.10.30', 'PSA.22.4', 'JHN.1.11'],
  body: C(`Since the verb already shows the person, the subject pronoun appears for emphasis or contrast: {venio} "I come", {ego venio} "I am the one who comes".

## I and you

{ego} "I" and {tu} "you" have their own form for each case: {me} "me", {mihi} "to me", {te} "you", {tibi} "to you". {nos} and {vos} serve as subject and object; {nobis} and {vobis} are "to us" and "to you" for several people.

## He, she, it

{is}, {ea}, {id} have three genders. {eum} is "him", {eam} is "her". The genitive {ejus} "his, her, its" and the dative {ei} "to him, to her" serve all three genders in the singular.

## With cum

The preposition {cum} is attached behind these pronouns: {mecum} "with me", {tecum} "with you", {nobiscum}, {vobiscum}.

## The reflexive se

{se} points back to the subject: {Petrus se videt} "Peter sees himself". In {Petrus eum videt}, he sees someone else. The same holds for {suus} and {ejus}: {filium suum videt} is "he sees his own son", and {filium ejus videt} is "he sees the other man's son".`),
  vocab: [
    V('ego', 'ego', 'I'),
    V('tu', 'tu', 'you (one person)'),
    V('nos', 'nos', 'we, us'),
    V('vos', 'vos', 'you (several)'),
    V('is', 'is', 'he, that one'),
    V('mihi', 'ego', 'to me'),
    V('tibi', 'tu', 'to you'),
    V('ejus', 'is', 'his, her, its'),
    V('suus', 'suus', 'his own, her own, their own'),
    V('mecum', 'ego', 'with me'),
    V('tecum', 'tu', 'with you'),
  ],
  rules: [
    { n: '1', text: T('{cum} attaches to the pronoun: {mecum}, {tecum}, {nobiscum}.') },
    { n: '2', text: T('{se} points back to the subject; {eum} and {eam} are someone else.') },
    { n: '3', text: T('{suus} belongs to the subject; {ejus} to someone else.') },
  ],
  notes: [
    { label: T('Se in singular and plural'), text: T('{se} and {sibi} serve for "himself", "herself" and "themselves": {Judæi se vident} can be "the Jews see themselves". There is no nominative, because the reflexive is not a subject.') },
  ],
  examples: [
    { text: 'Ego et Pater unum sumus.', gloss: T('I and the Father are one.') },
    { text: 'quoniam tu mecum es', gloss: T('For you are with me.') },
    { text: 'et sui eum non receperunt', gloss: T('And his own did not receive him.') },
  ],
  tables: [
    { caption: T('Personal pronouns'), head: [T('Case'), T('I'), T('you (one)'), T('we'), T('you (several)'), T('reflexive')], rows: [[T('Nominative'), 'ego', 'tu', 'nos', 'vos', T('(none)')], [T('Genitive'), 'mei', 'tui', 'nostri, nostrum', 'vestri, vestrum', 'sui'], [T('Dative'), 'mihi', 'tibi', 'nobis', 'vobis', 'sibi'], [T('Accusative'), 'me', 'te', 'nos', 'vos', 'se'], [T('Ablative'), 'me', 'te', 'nobis', 'vobis', 'se']] },
    { caption: T('The pronoun is, ea, id'), head: [T('Case'), 'm.', 'f.', 'n.', 'm. pl.', 'f. pl.', 'n. pl.'], rows: [[T('Nominative'), 'is', 'ea', 'id', 'ei, ii', 'eæ', 'ea'], [T('Genitive'), 'ejus', 'ejus', 'ejus', 'eorum', 'earum', 'eorum'], [T('Dative'), 'ei', 'ei', 'ei', 'eis, iis', 'eis, iis', 'eis, iis'], [T('Accusative'), 'eum', 'eam', 'id', 'eos', 'eas', 'ea'], [T('Ablative'), 'eo', 'ea', 'eo', 'eis, iis', 'eis, iis', 'eis, iis']] },
  ],
  exercise: { kind: 'choose', prompt: T('{Petrus filium suum amat}. Whose son is it?'), options: [T('Peter\'s'), T('another man\'s'), T('the speaker\'s')], answer: 0, explanation: T('{suus} points back to the subject. For another man\'s son it would be {filium ejus}.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in: "Dominus ___ est" ("the Lord is with you", to one person).'), answer: 'tecum', hint: T('Preposition and pronoun form a single word.'), explanation: T('The ablative of {tu} is {te}, and {cum} attaches behind it.') },
    { kind: 'choose', prompt: T('{Maria eam videt} is:'), options: [T('Mary sees another woman'), T('Mary sees herself'), T('Mary sees a man')], answer: 0, explanation: T('{eam} is feminine and does not point back to the subject. "Herself" would be {se}.') },
    { kind: 'match', prompt: T('Match the dative with its meaning.'), pairs: [{ a: 'mihi', b: T('to me') }, { a: 'nobis', b: T('to us') }, { a: 'vobis', b: T('to you (several)') }, { a: 'ei', b: T('to him') }], answer: [0, 1, 2, 3], explanation: T('The dative shows to whom something is given or said.') },
  ],
};
