import { C, T, V } from '../shared.mts';

export default {
  id: 13,
  title: T('Verbs in -μι'),
  subtitle: T('δίδωμι, τίθημι, ἵστημι'),
  section: T('The verb'),
  bibleRef: ['JHN.14.27', 'JHN.3.16', 'JHN.10.11', 'LUK.24.36'],
  body: C(`A small, very common group ends in {-μι}: {δίδωμι} "give", {τίθημι} "put", {ἵστημι} "make stand".

## The present

The first syllable is repeated with {ι}: {δί-δω-μι}, {τί-θη-μι}. In the singular the endings are {-μι}, {-ς}, {-σι(ν)}: {δίδωμι}, {δίδως}, {δίδωσιν}. In the plural the vowel is short: {δίδομεν}, {δίδοτε}, {διδόασιν}.

## The aorist with {κ}

Instead of {σ}, two of them have {κ} in the singular and, in the New Testament, usually in the plural too: {ἔδωκα} "I gave", {ἔδωκεν} "he gave", {ἔθηκα} "I put", {ἔθηκεν} "he put". The repeated syllable is gone, because it belongs to the present.

## The two aorists of {ἵστημι}

{ἔστησα} is "I made stand", with an object. {ἔστην} is "I stood", without an object: {ἔστη ἐν μέσῳ} "he stood in the middle".

## Compounds

With a preposition in front they give very common verbs: {ἀφίημι} "leave, forgive", {παραδίδωμι} "hand over", {ἀνίστημι} "raise".`),
  vocab: [
    V('δίδωμι', 'δίδωμι', 'to give'),
    V('τίθημι', 'τίθημι', 'to put'),
    V('ἵστημι', 'ἵστημι', 'to make stand, to stand'),
    V('ἀφίημι', 'ἀφίημι', 'to leave, to forgive'),
    V('παραδίδωμι', 'παραδίδωμι', 'to hand over'),
    V('ἀνίστημι', 'ἀνίστημι', 'to raise, to rise'),
    V('εἰρήνη', 'εἰρήνη', 'peace'),
    V('ψυχή', 'ψυχή', 'life, soul'),
    V('πρόβατον', 'πρόβατον', 'sheep'),
    V('ὑπέρ', 'ὑπέρ', 'for, on behalf of (with genitive)'),
  ],
  rules: [
    { n: '1', text: T('Present singular: {-μι}, {-ς}, {-σι(ν)}, with the first syllable repeated.') },
    { n: '2', text: T('Aorist with {κ}: {ἔδωκα}, {ἔθηκα}.') },
    { n: '3', text: T('{ἔστησα}: I made stand. {ἔστην}: I stood.') },
  ],
  notes: [
    { label: T('Two imperatives to keep'), text: T('{δός} "give!" comes from {δίδωμι}, and {ἄφες} "leave! forgive!" comes from {ἀφίημι}. Both are aorists and stand in the Lord\'s Prayer.') },
  ],
  examples: [
    { text: 'εἰρήνην τὴν ἐμὴν δίδωμι ὑμῖν', translit: 'eirēnēn tēn emēn didōmi hymin', gloss: T('My peace I give to you.') },
    { text: 'τὸν υἱὸν τὸν μονογενῆ ἔδωκεν', translit: 'ton hyion ton monogenē edōken', gloss: T('He gave the only Son.') },
    { text: 'ὁ ποιμὴν ὁ καλὸς τὴν ψυχὴν αὐτοῦ τίθησιν ὑπὲρ τῶν προβάτων', translit: 'ho poimēn ho kalos tēn psychēn autou tithēsin hyper tōn probatōn', gloss: T('The good shepherd lays down his life for the sheep.') },
    { text: 'αὐτὸς ἔστη ἐν μέσῳ αὐτῶν', translit: 'autos estē en mesō autōn', gloss: T('He himself stood among them.') },
  ],
  tables: [
    { caption: T('The present in -μι'), head: [T('Person'), 'δίδωμι', 'τίθημι', 'ἵστημι'], rows: [[T('I'), 'δίδωμι', 'τίθημι', 'ἵστημι'], [T('you (one)'), 'δίδως', 'τίθης', 'ἵστης'], [T('he, she, it'), 'δίδωσι(ν)', 'τίθησι(ν)', 'ἵστησι(ν)'], [T('we'), 'δίδομεν', 'τίθεμεν', 'ἵσταμεν'], [T('you (several)'), 'δίδοτε', 'τίθετε', 'ἵστατε'], [T('they'), 'διδόασι(ν)', 'τιθέασι(ν)', 'ἱστᾶσι(ν)']] },
  ],
  exercise: { kind: 'choose', prompt: T('{δίδωσιν} means:'), options: [T('they give'), T('he gives'), T('he gave')], answer: 1, explanation: T('{-σιν} here is the "he" ending. "They give" is {διδόασιν}, and "he gave" is {ἔδωκεν}.') },
  exercises: [
    { kind: 'fill', prompt: T('Put {δίδωμι} in the aorist, "I": ___'), answer: 'ἔδωκα', hint: T('Augment, no repeated syllable, and {κ} instead of {σ}.'), explanation: T('{ἔ} + {δω} + {κα}: "I gave".') },
    { kind: 'choose', prompt: T('Which form means "I stood", without an object?'), options: [T('ἔστησα'), T('ἔστην'), T('ἵστημι')], answer: 1, explanation: T('{ἔστησα} needs an object: "I made someone stand". {ἵστημι} is present.') },
    { kind: 'match', prompt: T('Match the verb with its meaning.'), pairs: [{ a: 'ἀφίημι', b: T('to forgive') }, { a: 'παραδίδωμι', b: T('to hand over') }, { a: 'τίθημι', b: T('to put') }, { a: 'ἀνίστημι', b: T('to raise') }], answer: [0, 1, 2, 3], explanation: T('The preposition in front changes the meaning: {παρα-} with "give" makes "hand over", {ἀν-} with "make stand" makes "raise".') },
  ],
};
