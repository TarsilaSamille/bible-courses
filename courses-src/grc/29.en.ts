import { C, T, V } from '../shared.mts';

export default {
  id: 29,
  title: T('Reading: 1 John 1:1-4'),
  subtitle: T('Ὃ ἦν ἀπ’ ἀρχῆς'),
  section: T('Readings'),
  bibleRef: ['1JN.1.1-4'],
  body: C(`The letter opens with a long sentence that reaches its main verb only in verse 3.

## Verse 1

{ὅ} "what" appears four times. It is neuter, although the theme is {ὁ λόγος τῆς ζωῆς}. The first is the subject of {ἦν}; the others are objects. {ἀκηκόαμεν} and {ἑωράκαμεν} are perfects, "we have heard, we have seen". {ἐθεασάμεθα} "we looked at" and {ἐψηλάφησαν} "touched" are aorists. The subject of {ἐψηλάφησαν} is {αἱ χεῖρες ἡμῶν} "our hands".

## Verse 2

This is a parenthesis. {ἐφανερώθη} "was revealed" is an aorist passive and stands at the start and at the end. Between them are three "we" verbs: a perfect, {ἑωράκαμεν}, and two presents, {μαρτυροῦμεν} and {ἀπαγγέλλομεν}.

## Verse 3

Here the main verb arrives, {ἀπαγγέλλομεν} "we announce", with its purpose: {ἵνα… κοινωνίαν ἔχητε} "so that you may have fellowship", present subjunctive.

## Verse 4

{ᾖ πεπληρωμένη} joins the subjunctive of {εἰμί} and the perfect passive participle: "may be complete".`),
  vocab: [
    V('θεάομαι', 'θεάομαι', 'to look at, to behold'),
    V('ψηλαφάω', 'ψηλαφάω', 'to touch, to feel'),
    V('χείρ', 'χείρ', 'hand'),
    V('ὀφθαλμός', 'ὀφθαλμός', 'eye'),
    V('μαρτυρέω', 'μαρτυρέω', 'to bear witness'),
    V('ἀπαγγέλλω', 'ἀπαγγέλλω', 'to announce'),
    V('κοινωνία', 'κοινωνία', 'fellowship'),
    V('χαρά', 'χαρά', 'joy'),
    V('ὅστις', 'ὅστις', 'who, which'),
    V('περί', 'περί', 'about (with genitive)'),
  ],
  rules: [
    { n: '1', text: T('Find the main verb first; the clauses with {ὅ} depend on it.') },
    { n: '2', text: T('{ἵνα} + subjunctive gives the purpose of the announcing and the writing.') },
    { n: '3', text: T('{εἰμί} + perfect participle makes a perfect in two words.') },
  ],
  notes: [
    { label: T('Why the neuter?'), text: T('The text does not explain why {ὅ} is neuter. Many take it to cover everything announced: the person, the words and the events. That is interpretation; the grammar shows only the neuter form.') },
  ],
  examples: [
    { text: 'Ὃ ἦν ἀπ’ ἀρχῆς, ὃ ἀκηκόαμεν, ὃ ἑωράκαμεν τοῖς ὀφθαλμοῖς ἡμῶν', translit: 'ho ēn ap’ archēs, ho akēkoamen, ho heōrakamen tois ophthalmois hēmōn', gloss: T('What was from the beginning, what we have heard, what we have seen with our eyes') },
    { text: 'καὶ ἡ ζωὴ ἐφανερώθη', translit: 'kai hē zōē ephanerōthē', gloss: T('And the life was revealed.') },
    { text: 'ἵνα καὶ ὑμεῖς κοινωνίαν ἔχητε μεθ’ ἡμῶν', translit: 'hina kai hymeis koinōnian echēte meth’ hēmōn', gloss: T('so that you too may have fellowship with us') },
    { text: 'ἵνα ἡ χαρὰ ἡμῶν ᾖ πεπληρωμένη', translit: 'hina hē chara hēmōn ē peplērōmenē', gloss: T('so that our joy may be complete') },
  ],
  tables: [
    { caption: T('The verbs in the text'), head: [T('Form'), T('Verb'), T('Parsing'), T('Meaning')], rows: [['ἀκηκόαμεν', 'ἀκούω', T('perfect, "we"'), T('we have heard')], ['ἑωράκαμεν', 'ὁράω', T('perfect, "we"'), T('we have seen')], ['ἐθεασάμεθα', 'θεάομαι', T('aorist middle, "we"'), T('we looked at')], ['ἐψηλάφησαν', 'ψηλαφάω', T('aorist active, "they"'), T('they touched')], ['ἐφανερώθη', 'φανερόω', T('aorist passive, "he, she, it"'), T('it was revealed')], ['ἀπαγγέλλομεν', 'ἀπαγγέλλω', T('present active, "we"'), T('we announce')]] },
  ],
  exercise: { kind: 'choose', prompt: T('What is the subject of {ἐψηλάφησαν}?'), options: [T('τοῖς ὀφθαλμοῖς ἡμῶν'), T('τοῦ λόγου τῆς ζωῆς'), T('αἱ χεῖρες ἡμῶν')], answer: 2, explanation: T('{αἱ χεῖρες} is nominative plural, and the verb is in the "they" form. The others are dative and genitive.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete verse 3 with {ἔχω} in the present subjunctive, "you (several)": "ἵνα καὶ ὑμεῖς κοινωνίαν ___".'), answer: 'ἔχητε', hint: T('The indicative is {ἔχετε}; lengthen the vowel.'), explanation: T('After {ἵνα} comes the subjunctive, with {η}.') },
    { kind: 'choose', prompt: T('{ἐφανερώθη} is:'), options: [T('perfect active'), T('future passive'), T('aorist passive')], answer: 2, explanation: T('Augment {ἐ-} and {-θη} at the end: "was revealed". The perfect active is {πεφανέρωκα}.') },
    { kind: 'match', prompt: T('Match the form with its tense and mood.'), pairs: [{ a: 'ἀκηκόαμεν', b: T('perfect') }, { a: 'ἐψηλάφησαν', b: T('aorist') }, { a: 'μαρτυροῦμεν', b: T('present') }, { a: 'ἦν', b: T('imperfect') }], answer: [0, 1, 2, 3], explanation: T('Reduplication shows the perfect, the augment with {σ} the aorist, and the contraction {ου} the present.') },
  ],
};
