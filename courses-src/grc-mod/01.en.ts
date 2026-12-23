import { C, T, V } from '../shared.mts';

export default {
  id: 1,
  title: T('Letters and sounds'),
  subtitle: T('λόγος, φως, Θεός'),
  section: T('Noun and article'),
  bibleRef: ['REV.1.8'],
  body: C(`Today's Greek uses the same 24 letters as the New Testament, but with the modern pronunciation. Next to each new word you will see it in Latin letters, with an accent on the strong syllable: {λόγος} (lóghos) "word".

## New consonants

{θ} is "th" as in "think": {Θεός} (theós) "God". {δ} is "dh", the sound in "this": {δρόμος} (dhrómos) "road". {χ} is "kh", as in Scottish "loch": {χέρι} (khéri) "hand". {β} sounds like v: {βιβλίο} (vivlío) "book".

{γ} is "gh", a soft g made without closing the throat. Before an e or i sound it becomes "y", as in "yes": {γη} (yi) "earth".

## One sound, several spellings

{ι}, {η}, {υ}, {ει} and {οι} all sound like the i in "machine". {ε} and {αι} sound like e in "met". {ο} and {ω} sound like o in "or". {ου} sounds like u in "rule": {ουρανός} (uranós) "sky, heaven".

## av, ev

{αυ} and {ευ} sound "av, ev", or "af, ef" before a voiceless sound such as k, p, t, s, th, kh: {αυτός} (aftós) "he".

## The accent

The mark {´} shows the strong syllable. A one-syllable word usually goes without it: {φως} (fos) "light".`),
  vocab: [
    V('λόγος', 'λόγος', 'word (lóghos)'),
    V('φως', 'φως', 'light (fos)'),
    V('Θεός', 'θεός', 'God (theós)'),
    V('δρόμος', 'δρόμος', 'road, street (dhrómos)'),
    V('χέρι', 'χέρι', 'hand (khéri)'),
    V('βιβλίο', 'βιβλίο', 'book (vivlío)'),
    V('γη', 'γη', 'earth (yi)'),
    V('ουρανός', 'ουρανός', 'sky, heaven (uranós)'),
    V('και', 'και', 'and (ke)'),
    V('ευχαριστώ', 'ευχαριστώ', 'thank you; I thank (efkharistó)'),
  ],
  rules: [
    { n: '1', text: T('{ι}, {η}, {υ}, {ει}, {οι} have the same sound: i.') },
    { n: '2', text: T('The letter s is {σ} at the start and in the middle, {ς} at the end of a word: {σοφός} (sofós) "wise".') },
    { n: '3', text: T('A word of two or more syllables carries a written accent on the strong syllable.') },
  ],
  notes: [
    { label: T('Letters that join'), text: T('At the start of a word, {μπ} sounds like b and {ντ} like d: {μπορώ} (boró) "I can", {ντύνω} (díno) "I dress". Inside a word they usually sound mb and nd: {πέντε} (pénde) "five". {γγ} and {γκ} sound like a hard g, often with an n before it: {άγγελος} (ángelos) "angel". Before {μ}, {σ} sounds like z: {κόσμος} (kózmos) "world".') },
  ],
  examples: [
    { text: 'ἐγώ εἰμι τὸ ἄλφα', translit: 'eghó imi to álfa', gloss: T('Ancient Greek: I am the Alpha.') },
    { text: 'ο ουρανός και η γη', translit: 'o uranós ke i yi', gloss: T('the heaven and the earth') },
    { text: 'το φως και ο δρόμος', translit: 'to fos ke o dhrómos', gloss: T('the light and the road') },
  ],
  tables: [
    { caption: T('The 24 letters'), head: [T('Letter'), T('Name'), T('Reading'), T('Example')], rows: [['Α α', 'álfa', 'a', 'αγάπη (aghápi)'], ['Β β', 'víta', 'v', 'βιβλίο (vivlío)'], ['Γ γ', 'gháma', 'gh, y', 'γη (yi)'], ['Δ δ', 'dhélta', 'dh', 'δρόμος (dhrómos)'], ['Ε ε', 'épsilon', 'e', 'εγώ (eghó)'], ['Ζ ζ', 'zíta', 'z', 'ζωή (zoí)'], ['Η η', 'íta', 'i', 'ημέρα (iméra)'], ['Θ θ', 'thíta', 'th', 'Θεός (theós)'], ['Ι ι', 'yóta', 'i', 'Ιησούς (iisús)'], ['Κ κ', 'kápa', 'k', 'και (ke)'], ['Λ λ', 'lámdha', 'l', 'λόγος (lóghos)'], ['Μ μ', 'mi', 'm', 'μητέρα (mitéra)'], ['Ν ν', 'ni', 'n', 'νερό (neró)'], ['Ξ ξ', 'ksi', 'ks', 'ξένος (ksénos)'], ['Ο ο', 'ómikron', 'o', 'όνομα (ónoma)'], ['Π π', 'pi', 'p', 'πατέρας (patéras)'], ['Ρ ρ', 'ro', 'r', 'ρήμα (ríma)'], ['Σ σ, ς', 'síghma', 's', 'σοφός (sofós)'], ['Τ τ', 'taf', 't', 'τόπος (tópos)'], ['Υ υ', 'ípsilon', 'i', 'ύπνος (ípnos)'], ['Φ φ', 'fi', 'f', 'φως (fos)'], ['Χ χ', 'khi', 'kh', 'χέρι (khéri)'], ['Ψ ψ', 'psi', 'ps', 'ψωμί (psomí)'], ['Ω ω', 'omégha', 'o', 'ώρα (óra)']] },
  ],
  exercise: { kind: 'choose', prompt: T('What sound do {η}, {υ} and {ει} have?'), options: [T('e'), T('i'), T('u')], answer: 1, explanation: T('In today\'s Greek the three spellings sound i, like {ι}.') },
  exercises: [
    { kind: 'fill', prompt: T('Write in Greek letters the word for "word", read lóghos: ___'), answer: 'λόγος', hint: T('Two identical o\'s and the s used at the end of a word.'), explanation: T('"gh" is {γ}, final s is {ς}, and the accent stands on the first syllable.') },
    { kind: 'choose', prompt: T('How is {ουρανός} read?'), options: [T('ouranós'), T('uranós'), T('iranós')], answer: 1, explanation: T('{ου} is a single sound, u.') },
    { kind: 'match', prompt: T('Match the word with its reading.'), pairs: [{ a: 'φως', b: 'fos' }, { a: 'γη', b: 'yi' }, { a: 'και', b: 'ke' }, { a: 'χέρι', b: 'khéri' }], answer: [0, 1, 2, 3], explanation: T('{αι} sounds e, {η} sounds i, and {γ} before an i sound becomes y.') },
  ],
};
