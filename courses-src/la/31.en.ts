import { C, T, V } from '../shared.mts';

export default {
  id: 31,
  title: T('Reading: Romans 8'),
  subtitle: T('si Deus pro nobis, quis contra nos?'),
  section: T('Readings from the Vulgate'),
  bibleRef: ['ROM.8.1-2', 'ROM.8.28', 'ROM.8.31', 'ROM.8.35', 'ROM.8.37-39'],
  body: C(`This chapter gathers nearly everything you have studied. We read a few verses.

## Verses 1 and 2

{Nihil … damnationis est iis}: {nihil} with a genitive is "nothing of, no". {iis} is dative, "for those". {Lex} "law" is feminine and the subject of {liberavit}. {a lege} is the same noun in the ablative, and {peccati et mortis} are genitives.

## Verse 28

{diligentibus Deum} is a present participle in the dative plural, with its own object: "for those who love God". {cooperantur} is deponent: all things "work together".

## Verse 31

{Quid ergo dicemus}: {dicemus} is future. The condition that follows has no verb; {est} is understood.

## Verse 35

{Quis ergo nos separabit}: future in {-bit}. {a caritate} is an ablative of separation.

## Verses 37 to 39

{superamus} "we overcome" is present, and {dilexit} "loved" is perfect. In {Certus sum enim quia}, {quia} is "that". After so many {neque}, the verb {poterit} "will be able" is singular, and {separare} completes it.`),
  vocab: [
    V('lex', 'lex', 'law (f., gen. legis)'),
    V('mors', 'mors', 'death (f., gen. mortis)'),
    V('damnatio', 'damnatio', 'condemnation (f., gen. damnationis)'),
    V('cooperor', 'cooperor', 'to work together'),
    V('separo', 'separo', 'to separate (inf. separare)'),
    V('tribulatio', 'tribulatio', 'trouble, distress (f., gen. tribulationis)'),
    V('supero', 'supero', 'to overcome (inf. superare)'),
    V('certus', 'certus', 'certain, sure'),
    V('propter', 'propter', 'because of (+ accusative)'),
    V('creatura', 'creatura', 'creature, creation (f.)'),
  ],
  rules: [
    { n: '1', text: T('{nihil} + genitive: "no, nothing of".') },
    { n: '2', text: T('A participle can have its own object: {diligentibus Deum}.') },
    { n: '3', text: T('Separate, free + {a}, {ab} + ablative.') },
  ],
  notes: [
    { label: T('An in a list of questions'), text: T('In verse 35, each {an} opens a new possibility: {tribulatio? an angustia? an fames?} "trouble? or anguish? or hunger?".') },
  ],
  examples: [
    { text: 'Lex enim spiritus vitæ in Christo Jesu liberavit me a lege peccati et mortis.', gloss: T('For the law of the spirit of life in Christ Jesus has freed me from the law of sin and death.') },
    { text: 'diligentibus Deum omnia cooperantur in bonum', gloss: T('For those who love God, all things work together for good.') },
    { text: 'Quis ergo nos separabit a caritate Christi?', gloss: T('Who then will separate us from the love of Christ?') },
    { text: 'Sed in his omnibus superamus propter eum qui dilexit nos.', gloss: T('But in all these things we overcome because of him who loved us.') },
  ],
  tables: [
    { caption: T('Verbs of Romans 8'), head: [T('Verb'), T('Analysis'), T('Meaning')], rows: [['liberavit', T('perfect'), T('freed')], ['cooperantur', T('present, deponent'), T('work together')], ['dicemus', T('future'), T('we will say')], ['separabit', T('future'), T('will separate')], ['superamus', T('present'), T('we overcome')], ['dilexit', T('perfect'), T('loved')], ['poterit', T('future'), T('will be able')]] },
  ],
  exercise: { kind: 'choose', prompt: T('In {diligentibus Deum}, why is {Deum} accusative?'), options: [T('it is the subject of the sentence'), T('it is the object of the participle'), T('it agrees with {diligentibus}')], answer: 1, explanation: T('The participle is still a verb and can have a direct object. {diligentibus} is dative plural.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in: "liberavit me a ___ peccati" ("he freed me from the law of sin"; use {lex}).'), answer: 'lege', hint: T('Third declension, singular, in the case {a} takes.'), explanation: T('{a} takes the ablative; the stem of {lex, legis} is {leg-}.') },
    { kind: 'choose', prompt: T('{separabit} is:'), options: [T('was separating'), T('will separate'), T('separated')], answer: 1, explanation: T('{-bit} is the future of the first conjugation. The imperfect is {separabat} and the perfect {separavit}.') },
    { kind: 'match', prompt: T('Match the text with its meaning.'), pairs: [{ a: 'pro nobis', b: T('for us') }, { a: 'contra nos', b: T('against us') }, { a: 'propter eum', b: T('because of him') }, { a: 'a caritate', b: T('from the love') }], answer: [0, 1, 2, 3], explanation: T('{pro} and {a} take the ablative; {contra} and {propter} take the accusative.') },
  ],
};
