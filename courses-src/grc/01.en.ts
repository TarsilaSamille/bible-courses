import { C, T, V } from '../shared.mts';

export default {
  id: 1,
  title: T('The alphabet and the marks'),
  subtitle: T('α β γ δ ε … ω'),
  section: T('Nouns and the article'),
  bibleRef: ['JHN.1.1', 'MAT.1.1', 'REV.22.13'],
  body: C(`New Testament Greek has 24 letters. You already know several: {α}, {ε}, {ι}, {κ}, {ο}, {τ}.

## Letters that mislead

{ρ} is r, not p. {ν} is n, not v. {η} is a long "e", and {ω} is a long "o". The letter s has two shapes: {σ} at the start and in the middle, {ς} at the end of a word. Both appear in {σοφός} (sophos) "wise".

## The sounds

There is more than one way to pronounce Greek. This is the classroom way: {θ} sounds like "th" in "think", {φ} like f, {χ} like "ch" in Scottish "loch", and {γ} like "g" in "go". Before another {γ}, before {κ} or {χ}, {γ} sounds like n: {ἄγγελος} (angelos) "angel, messenger".

## The breathings

A word that begins with a vowel carries a mark. The smooth breathing has no sound: {ἀρχή} (archē) "beginning". The rough breathing is an h: {ἁμαρτία} (hamartia) "sin". On a diphthong the mark sits on the second vowel: {εὐαγγέλιον} (euangelion) "gospel".

## Accents and punctuation

The acute {ά}, the grave {ὰ} and the circumflex {ᾶ} show the stressed syllable. The Greek semicolon is our question mark, and the raised dot works like a colon or a semicolon.`),
  vocab: [
    V('λόγος', 'λόγος', 'word'),
    V('θεός', 'θεός', 'God'),
    V('ἀρχή', 'ἀρχή', 'beginning'),
    V('ἄγγελος', 'ἄγγελος', 'angel, messenger'),
    V('ἁμαρτία', 'ἁμαρτία', 'sin'),
    V('εὐαγγέλιον', 'εὐαγγέλιον', 'gospel, good news'),
    V('σοφός', 'σοφός', 'wise'),
    V('βίβλος', 'βίβλος', 'book'),
    V('καί', 'καί', 'and'),
  ],
  rules: [
    { n: '1', text: T('{ς} stands at the end of a word; elsewhere use {σ}.') },
    { n: '2', text: T('Rough breathing {ἁ}: an h. Smooth breathing {ἀ}: no sound.') },
    { n: '3', text: T('{γγ} is read "ng", as in {ἄγγελος}.') },
  ],
  notes: [
    { label: T('The iota under the letter'), text: T('In {ᾳ}, {ῃ} and {ῳ} there is a small iota under the vowel. It is not pronounced in this classroom reading, so the romanization leaves it out: {ἀρχῇ} (archē). But it tells forms apart, so look for it.') },
  ],
  examples: [
    { text: 'Ἐν ἀρχῇ ἦν ὁ λόγος', translit: 'en archē ēn ho logos', gloss: T('In the beginning was the Word.') },
    { text: 'Βίβλος γενέσεως Ἰησοῦ Χριστοῦ', translit: 'biblos geneseōs Iēsou Christou', gloss: T('Book of the origin of Jesus Christ') },
    { text: 'ἡ ἀρχὴ καὶ τὸ τέλος', translit: 'hē archē kai to telos', gloss: T('the beginning and the end') },
  ],
  tables: [
    { caption: T('The 24 letters'), head: [T('Letter'), T('Name'), T('Romanization')], rows: [['Α α', T('alpha'), 'a'], ['Β β', 'beta', 'b'], ['Γ γ', T('gamma'), 'g'], ['Δ δ', 'delta', 'd'], ['Ε ε', T('epsilon'), 'e'], ['Ζ ζ', 'zeta', 'z'], ['Η η', 'eta', 'ē'], ['Θ θ', T('theta'), 'th'], ['Ι ι', 'iota', 'i'], ['Κ κ', T('kappa'), 'k'], ['Λ λ', 'lambda', 'l'], ['Μ μ', T('mu'), 'm'], ['Ν ν', T('nu'), 'n'], ['Ξ ξ', T('xi'), 'x'], ['Ο ο', T('omicron'), 'o'], ['Π π', 'pi', 'p'], ['Ρ ρ', T('rho'), 'r, rh'], ['Σ σ ς', 'sigma', 's'], ['Τ τ', 'tau', 't'], ['Υ υ', T('upsilon'), 'y, u'], ['Φ φ', T('phi'), 'ph'], ['Χ χ', T('chi'), 'ch'], ['Ψ ψ', 'psi', 'ps'], ['Ω ω', T('omega'), 'ō']] },
    { caption: T('Common diphthongs'), head: [T('Diphthong'), T('Romanization'), T('Approximate sound')], rows: [['αι', 'ai', T('"ai" in "aisle"')], ['ει', 'ei', T('"ei" in "eight"')], ['οι', 'oi', T('"oi" in "oil"')], ['αυ', 'au', T('"ow" in "cow"')], ['ευ', 'eu', T('"e" + "oo", run together')], ['ου', 'ou', T('"oo" in "food"')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Which of these words begins with an h sound?'), options: [T('ἀρχή'), T('ἁμαρτία'), T('ἄγγελος')], answer: 1, explanation: T('{ἁμαρτία} has the rough breathing on the alpha; the other two have the smooth one, which is silent.') },
  exercises: [
    { kind: 'fill', prompt: T('Write the word {λόγος} in Latin letters: ___'), answer: 'logos', hint: T('Five letters, one for each Greek letter.'), explanation: T('{λ} l, {ό} o, {γ} g, {ο} o, {ς} s: {λόγος} "word".') },
    { kind: 'choose', prompt: T('What does the mark {;} show at the end of a Greek sentence?'), options: [T('a command'), T('a question'), T('a list that goes on')], answer: 1, explanation: T('The Greek semicolon corresponds to our question mark.') },
    { kind: 'match', prompt: T('Match the letter with its romanization.'), pairs: [{ a: 'θ', b: 'th' }, { a: 'φ', b: 'ph' }, { a: 'χ', b: 'ch' }, { a: 'ψ', b: 'ps' }], answer: [0, 1, 2, 3], explanation: T('Each is a single letter in Greek but takes two in Latin letters.') },
  ],
};
