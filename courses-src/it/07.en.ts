import { C, T, V } from '../shared.mts';

export default {
  id: 7,
  title: T('The congiuntivo and pronouns'),
  subtitle: T('spero che venga; Dio ti ama'),
  section: T('The past and reading'),
  bibleRef: ['JHN.3.16', 'JHN.14.27'],
  body: C(`The {congiuntivo} is the subjunctive: it appears after wish, doubt, opinion and purpose.

## The present

{-are} gives {-i}: {che io parli}. {-ere} and {-ire} give {-a}: {che io creda}, {che io dorma}, {che io finisca}. The three singular persons are identical, so the pronoun is often kept. "We" is {-iamo} and plural "you" is {-iate}.

## The irregular ones

{sia} "be", {abbia} "have", {faccia} "do", {venga} "come", {vada} "go", {possa} "can".

## When to use it

After {spero che} "I hope that", {credo che} "I think that", {voglio che} "I want", {affinché} "so that". Even "I think" calls for it: {credo che sia vero}. But {so che} "I know that" stays in the indicative, because it is certain.

## Object pronouns

{mi}, {ti}, {lo}, {la}, {ci}, {vi}, {li}, {le} come before the conjugated verb: {Dio ti ama} "God loves you", {lo vedo} "I see him".`),
  vocab: [
    V('sperare', 'sperare', 'to hope'),
    V('affinché', 'affinché', 'so that'),
    V('sia', 'essere', 'be (subjunctive)'),
    V('abbia', 'avere', 'have (subjunctive)'),
    V('venga', 'venire', 'come (subjunctive)'),
    V('chiunque', 'chiunque', 'whoever'),
    V('perire', 'perire', 'to perish'),
    V('eterno', 'eterno', 'eternal'),
    V('vedere', 'vedere', 'to see'),
    V('cuore', 'cuore', 'heart'),
  ],
  rules: [
    { n: '1', text: T('Wish, opinion and purpose + {che} = {congiuntivo}.') },
    { n: '2', text: T('Certainty ({so che}) = indicative.') },
    { n: '3', text: T('Object pronoun before the conjugated verb.') },
  ],
  notes: [
    { label: T('Same subject'), text: T('If the one who wants and the one who does it are the same, use the infinitive: {voglio venire} "I want to come". With another person: {voglio che tu venga}.') },
  ],
  examples: [
    { text: 'affinché chiunque crede in lui non perisca, ma abbia vita eterna', gloss: T('So that whoever believes in him may not perish but have eternal life.') },
    { text: 'Il vostro cuore non sia turbato', gloss: T('Do not let your heart be troubled.') },
    { text: 'Spero che tu venga domani.', gloss: T('I hope you will come tomorrow.') },
  ],
  tables: [
    { caption: T('Present congiuntivo'), head: [T('Person'), 'parlare', 'credere', 'finire', 'essere', 'avere'], rows: [['che io, tu, lui', 'parli', 'creda', 'finisca', 'sia', 'abbia'], ['che noi', 'parliamo', 'crediamo', 'finiamo', 'siamo', 'abbiamo'], ['che voi', 'parliate', 'crediate', 'finiate', 'siate', 'abbiate'], ['che loro', 'parlino', 'credano', 'finiscano', 'siano', 'abbiano']] },
  ],
  exercise: { kind: 'choose', prompt: T('Which sentence is right?'), options: [T('Spero che Dio è con te'), T('Spero che Dio sia con te'), T('Spero che Dio essere con te')], answer: 1, explanation: T('{sperare che} calls for the {congiuntivo}. With {so che} it would be {è}.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in: "Dio ___ ama" ("God loves us").'), answer: 'ci', hint: T('"Us".'), explanation: T('{ci} is "us" and comes before the verb.') },
    { kind: 'choose', prompt: T('The {congiuntivo} for "that you finish" is:'), options: [T('che tu finisci'), T('che tu finisca'), T('che tu finito')], answer: 1, explanation: T('All three singular persons share one form: {finisca}. {finisci} is indicative.') },
    { kind: 'match', prompt: T('Match the indicative with the congiuntivo.'), pairs: [{ a: 'è', b: 'sia' }, { a: 'ha', b: 'abbia' }, { a: 'viene', b: 'venga' }, { a: 'fa', b: 'faccia' }], answer: [0, 1, 2, 3], explanation: T('They are "he" forms; those on the right follow {che} with wish or doubt.') },
  ],
};
