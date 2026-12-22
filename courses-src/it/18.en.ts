import { C, T, V } from '../shared.mts';

export default {
  id: 18,
  title: T('Irregular plurals'),
  subtitle: T('uomini, uova, città, amici'),
  section: T('Sentence and noun'),
  bibleRef: ['JHN.1.4', 'REV.21.4', 'MAT.28.20'],
  body: C(`Some plurals do not follow the final vowel. They are few and very common.

## Those that do not change

Nouns with a final accent, nouns of one syllable and foreign words: {la città}, {le città} "cities"; {il re}, {i re}; {il bar}, {i bar}.

## Masculine in the singular, feminine in the plural

{l’uovo}, {le uova} "eggs"; {il braccio}, {le braccia} "arms"; {il dito}, {le dita} "fingers"; {il ginocchio}, {le ginocchia} "knees"; {il paio}, {le paia} "pairs". The plural is in {-a} and takes a feminine article.

## The one-offs

{l’uomo}, {gli uomini} "men"; {il dio}, {gli dèi} "gods"; {il bue}, {i buoi} "oxen".

## c and g

{-ca} and {-ga} gain an h to keep the sound: {amica}, {amiche}. {-co} varies: {amico}, {amici}, but {fuoco}, {fuochi} "fires". {-io} usually becomes a single i: {figlio}, {figli}; {occhio}, {occhi} "eyes".`),
  vocab: [
    V('uomo', 'uomo', 'man'),
    V('città', 'città', 'city'),
    V('uovo', 'uovo', 'egg'),
    V('braccio', 'braccio', 'arm'),
    V('dito', 'dito', 'finger'),
    V('ginocchio', 'ginocchio', 'knee'),
    V('occhio', 'occhio', 'eye'),
    V('fuoco', 'fuoco', 'fire'),
    V('amica', 'amica', 'friend (female)'),
    V('bue', 'bue', 'ox'),
  ],
  rules: [
    { n: '1', text: T('Final accent: same plural.') },
    { n: '2', text: T('{-ca}, {-ga} → {-che}, {-ghe}.') },
    { n: '3', text: T('{le uova}, {le braccia}, {le dita}: feminine only in the plural.') },
  ],
  notes: [
    { label: T('I bracci'), text: T('Sometimes there are two plurals: {le braccia} of the body, {i bracci} of a cross or a river.') },
  ],
  examples: [
    { text: 'e la vita era la luce degli uomini', gloss: T('And the life was the light of men.') },
    { text: 'ogni lacrima dai loro occhi', gloss: T('every tear from their eyes') },
    { text: 'Le città sono grandi.', gloss: T('The cities are big.') },
  ],
  tables: [
    { caption: T('Plurals to memorize'), head: ['Singular', 'Plural', T('Meaning')], rows: [['l’uomo', 'gli uomini', T('men')], ['l’uovo', 'le uova', T('eggs')], ['il dito', 'le dita', T('fingers')], ['il ginocchio', 'le ginocchia', T('knees')], ['la città', 'le città', T('cities')]] },
  ],
  exercise: { kind: 'choose', prompt: T('What is the plural of {l’uovo}?'), options: [T('le uova'), T('gli uovi'), T('le uove')], answer: 0, explanation: T('It changes gender and ends in {-a}.') },
  exercises: [
    { kind: 'fill', prompt: T('Plural of {l’uomo}: "gli ___".'), answer: 'uomini', hint: T('It gains a syllable.'), explanation: T('{uomo}, {uomini} is a one-off plural inherited from Latin.') },
    { kind: 'choose', prompt: T('Why does {amiche} have an h?'), options: [T('to keep the hard c sound'), T('because it is masculine'), T('to mark the plural')], answer: 0, explanation: T('Without the h, {ce} would sound like "che" in "check".') },
    { kind: 'match', prompt: T('Match the singular with the plural.'), pairs: [{ a: 'il re', b: 'i re' }, { a: 'il fuoco', b: 'i fuochi' }, { a: 'l’amico', b: 'gli amici' }, { a: 'il braccio', b: 'le braccia' }], answer: [0, 1, 2, 3], explanation: T('{re} does not change; {fuoco} keeps the sound; {amico} does not.') },
  ],
};
