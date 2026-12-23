import { C, T, V } from '../shared.mts';

export default {
  id: 20,
  title: T('Verbs in λ, μ, ν, ρ and the aorist passive'),
  subtitle: T('ἔμεινεν, ἀπέστειλεν; ἐβαπτίσθη, ἠγέρθη'),
  section: T('The verb'),
  bibleRef: ['JHN.3.17', 'MRK.1.9', 'MRK.16.6', 'LUK.15.24'],
  body: C(`These are two formations without the {σ} of {ἔλυσα}.

## Stems in {λ}, {μ}, {ν}, {ρ}

These verbs usually lose the {σ} of the aorist and lengthen the vowel: {μένω}, {ἔμεινα} "I remained"; {ἀγγέλλω}, {ἤγγειλα} "I announced"; {ἀποστέλλω}, {ἀπέστειλα} "I sent"; {κρίνω}, {ἔκρινα} "I judged". The endings are the usual ones: {-α}, {-ας}, {-ε(ν)}. In a compound verb the augment goes after the preposition: {ἀπ-έ-στειλα}.

## The aorist passive

In the passive voice the subject undergoes the action. Its sign in the aorist is {-θη-}: {ἐλύθην}, {ἐλύθης}, {ἐλύθη}, {ἐλύθημεν}, {ἐλύθητε}, {ἐλύθησαν}. So {ἐβαπτίσθη} "he was baptized", {ἐσώθη} "he was saved".

## By whom

The one who acts comes with {ὑπό} + genitive: {ἐβαπτίσθη ὑπὸ Ἰωάννου} "he was baptized by John".

## {-θη-} is not always passive

Some verbs have {-θη-} with an active meaning: {ἀπεκρίθη} "he answered", {ἐφοβήθησαν} "they were afraid", {ἐπορεύθη} "he went".`),
  vocab: [
    V('μένω', 'μένω', 'to remain'),
    V('ἀποστέλλω', 'ἀποστέλλω', 'to send'),
    V('ἀγγέλλω', 'ἀγγέλλω', 'to announce'),
    V('ἐγείρω', 'ἐγείρω', 'to raise, to wake'),
    V('ἀποκρίνομαι', 'ἀποκρίνομαι', 'to answer'),
    V('ὑπό', 'ὑπό', 'by (with genitive)'),
    V('νεκρός', 'νεκρός', 'dead'),
    V('ὧδε', 'ὧδε', 'here'),
    V('εὑρέθη', 'εὑρίσκω', 'he was found'),
  ],
  rules: [
    { n: '1', text: T('Stem in {λ}, {μ}, {ν}, {ρ}: aorist in {-α} without {σ}, with a lengthened vowel.') },
    { n: '2', text: T('Aorist passive: augment + stem + {-θη-} + {-ν}, {-ς}, nothing, {-μεν}, {-τε}, {-σαν}.') },
    { n: '3', text: T('Agent of the passive: {ὑπό} + genitive.') },
  ],
  notes: [
    { label: T('Passive without {θ}'), text: T('Some verbs have just {-η-}: {ἐγράφη} "it was written", from {γράφω}. The endings are the same. {ἐχάρησαν} "they rejoiced", from {χαίρω}, has this form with an active meaning.') },
  ],
  examples: [
    { text: 'ἀπέστειλεν ὁ θεὸς τὸν υἱὸν εἰς τὸν κόσμον', translit: 'apesteilen ho theos ton hyion eis ton kosmon', gloss: T('God sent the Son into the world.') },
    { text: 'καὶ ἐβαπτίσθη εἰς τὸν Ἰορδάνην ὑπὸ Ἰωάννου', translit: 'kai ebaptisthē eis ton Iordanēn hypo Iōannou', gloss: T('And he was baptized in the Jordan by John.') },
    { text: 'ἠγέρθη, οὐκ ἔστιν ὧδε', translit: 'ēgerthē, ouk estin hōde', gloss: T('He has been raised, he is not here.') },
    { text: 'ἦν ἀπολωλὼς καὶ εὑρέθη', translit: 'ēn apolōlōs kai heurethē', gloss: T('He was lost and was found.') },
  ],
  tables: [
    { caption: T('The aorist without σ and the passive'), head: [T('Person'), T('μένω, aorist'), T('λύω, aorist passive')], rows: [[T('I'), 'ἔμεινα', 'ἐλύθην'], [T('you (one)'), 'ἔμεινας', 'ἐλύθης'], [T('he, she, it'), 'ἔμεινε(ν)', 'ἐλύθη'], [T('we'), 'ἐμείναμεν', 'ἐλύθημεν'], [T('you (several)'), 'ἐμείνατε', 'ἐλύθητε'], [T('they'), 'ἔμειναν', 'ἐλύθησαν']] },
  ],
  exercise: { kind: 'choose', prompt: T('{ἐβαπτίσθησαν} means:'), options: [T('they baptized'), T('he was baptized'), T('they were baptized')], answer: 2, explanation: T('{-θη-} is passive here, and {-σαν} is "they".') },
  exercises: [
    { kind: 'fill', prompt: T('Put {μένω} in the aorist, "I": ___'), answer: 'ἔμεινα', hint: T('There is no {σ}; the {ε} of the stem becomes {ει}.'), explanation: T('The stem ends in {ν}: the {σ} drops and the vowel lengthens. "I remained".') },
    { kind: 'choose', prompt: T('In Mark 1:9, what does {ὑπὸ Ἰωάννου} show?'), options: [T('who was baptized'), T('where the baptism was'), T('who did the baptizing')], answer: 2, explanation: T('{ὑπό} with the genitive shows the agent of the passive: "by John".') },
    { kind: 'match', prompt: T('Match the present with the aorist.'), pairs: [{ a: 'ἀποστέλλω', b: 'ἀπέστειλα' }, { a: 'ἀγγέλλω', b: 'ἤγγειλα' }, { a: 'κρίνω', b: 'ἔκρινα' }, { a: 'ἀποκρίνομαι', b: 'ἀπεκρίθην' }], answer: [0, 1, 2, 3], explanation: T('The first three are active without {σ}; {ἀπεκρίθην} has {-θη-} and means "I answered".') },
  ],
};
