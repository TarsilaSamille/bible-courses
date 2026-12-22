import { C, T, V } from '../shared.mts';

export default {
  id: 27,
  title: T('Gerund and participle'),
  subtitle: T('parlando, avendo detto, detto questo'),
  section: T('Numbers, conjunctions and gerund'),
  bibleRef: ['LUK.15.13', 'MRK.4.36', 'MRK.4.39'],
  body: C(`These forms have no person. They shorten the sentence and are frequent in Bible narrative.

## The gerund

{-are} gives {-ando}: {parlando}. {-ere} and {-ire} give {-endo}: {leggendo}, {dormendo}. Irregular: {facendo}, {dicendo}, {bevendo}. It tells how, when or why: {vivendo dissolutamente}.

## The compound gerund

{avendo detto} "having said", {essendo venuto} "having come": the action that comes first.

## stare + gerund

{sto leggendo} "I am reading": right now. Pronouns can go before, {lo sto leggendo}, or at the end, {sto leggendolo}.

## The absolute participle

The participle alone sums up a finished action: {detto questo} "this said", {congedata la folla} "the crowd dismissed". It agrees with the noun: {folla} is feminine, {congedata}.

## The pronoun at the end

{svegliatosi} "having woken up" = {svegliato} + {si}.`),
  vocab: [
    V('vivendo', 'vivere', 'living'),
    V('dicendo', 'dire', 'saying'),
    V('folla', 'folla', 'crowd'),
    V('congedare', 'congedare', 'to dismiss'),
    V('svegliare', 'svegliare', 'to wake'),
    V('sgridare', 'sgridare', 'to rebuke'),
    V('vento', 'vento', 'wind'),
    V('mare', 'mare', 'sea'),
    V('lontano', 'lontano', 'distant, far'),
  ],
  rules: [
    { n: '1', text: T('{-are} → {-ando}; {-ere}, {-ire} → {-endo}.') },
    { n: '2', text: T('The subject of the gerund is usually that of the main clause.') },
    { n: '3', text: T('The absolute participle agrees with its noun.') },
  ],
  notes: [
    { label: T('The gerund is not a noun'), text: T('"Reading is good" is {leggere è bello}, with the infinitive, not the gerund.') },
  ],
  examples: [
    { text: 'vi sperperò i suoi beni, vivendo dissolutamente', gloss: T('There he squandered his property, living recklessly.') },
    { text: 'I discepoli, congedata la folla, lo presero', gloss: T('The disciples, having dismissed the crowd, took him.') },
    { text: 'Egli, svegliatosi, sgridò il vento', gloss: T('He woke up and rebuked the wind.') },
  ],
  tables: [
    { caption: T('Forms without person'), head: [T('Form'), T('Example'), T('Meaning')], rows: [[T('gerund'), 'dicendo', T('saying')], [T('compound gerund'), 'avendo detto', T('having said')], [T('absolute participle'), 'detto questo', T('this said')]] },
  ],
  exercise: { kind: 'choose', prompt: T('The gerund of {dire} is:'), options: [T('dicendo'), T('direndo'), T('dicando')], answer: 0, explanation: T('{dire} uses the old stem {dic-}, as in {dicevo}.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in: "Sto ___ la Bibbia" (leggere).'), answer: 'leggendo', hint: T('"Reading".'), explanation: T('{stare} + gerund shows what is happening now.') },
    { kind: 'choose', prompt: T('Why does {congedata} end in {-a}?'), options: [T('it agrees with {folla}'), T('it agrees with {discepoli}'), T('it is a present tense')], answer: 0, explanation: T('The absolute participle follows the noun that comes with it.') },
    { kind: 'match', prompt: T('Match the infinitive with the gerund.'), pairs: [{ a: 'fare', b: 'facendo' }, { a: 'bere', b: 'bevendo' }, { a: 'andare', b: 'andando' }, { a: 'venire', b: 'venendo' }], answer: [0, 1, 2, 3], explanation: T('{fare} and {bere} keep the Latin stem.') },
  ],
};
