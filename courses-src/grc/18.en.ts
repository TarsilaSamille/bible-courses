import { C, T, V } from '../shared.mts';

export default {
  id: 18,
  title: T('The future and the middle voice'),
  subtitle: T('λύσω, λύσομαι; ἔσται, ὄψονται'),
  section: T('The verb'),
  bibleRef: ['JHN.8.32', 'MAT.1.21', 'MAT.6.21', 'MAT.5.8'],
  body: C(`The future active is easy to form: a {σ} between the stem and the endings of the present.

## Future active

{λύω}, {λύσω} "I will loose", {λύσεις}, {λύσει}. Consonants merge with {σ} as in the aorist, but there is no augment: {γράψω}, {διώξω}, {βαπτίσω}. Contract verbs lengthen the vowel: {ἀγαπήσω}, {ποιήσω}.

## What the middle voice is

In the active voice the subject acts. In the middle the subject acts and is involved in it: acting on oneself, for oneself or in one's own interest. The endings are {-ομαι}, {-ῃ}, {-εται}, {-όμεθα}, {-εσθε}, {-ονται}. The future middle is {λύσομαι}.

## Active in the present, middle in the future

Several common verbs have an active present and a future with middle endings, translated as active: {γινώσκω}, {γνώσομαι} "I will know"; {λαμβάνω}, {λήμψομαι} "I will receive"; {ὁράω}, {ὄψομαι} "I will see". {εἰμί} does the same: {ἔσομαι}.

## A future that commands

As with English "you shall", the future can be an order: {καλέσεις τὸ ὄνομα αὐτοῦ Ἰησοῦν} "you shall call his name Jesus".`),
  vocab: [
    V('ἐλευθερόω', 'ἐλευθερόω', 'to set free'),
    V('λαμβάνω', 'λαμβάνω', 'to take, to receive'),
    V('λαός', 'λαός', 'people'),
    V('θησαυρός', 'θησαυρός', 'treasure'),
    V('ἐκεῖ', 'ἐκεῖ', 'there'),
    V('ὅπου', 'ὅπου', 'where'),
    V('ὄψομαι', 'ὁράω', 'I will see'),
    V('γνώσομαι', 'γινώσκω', 'I will know'),
    V('ἀπό', 'ἀπό', 'from (with genitive)'),
  ],
  rules: [
    { n: '1', text: T('Future active: stem + {σ} + present endings, no augment.') },
    { n: '2', text: T('Future middle: stem + {σ} + {-ομαι}, {-ῃ}, {-εται}…') },
    { n: '3', text: T('If the future is only middle, translate it as active: {ὄψονται} "they will see".') },
  ],
  notes: [
    { label: T('Verbs in {λ}, {μ}, {ν}, {ρ}'), text: T('If the stem ends in {λ}, {μ}, {ν} or {ρ}, the future usually shows no {σ} and is conjugated like {ποιῶ}: {μένω} "I remain", {μενῶ} "I will remain". The accent tells the two apart.') },
  ],
  examples: [
    { text: 'καὶ ἡ ἀλήθεια ἐλευθερώσει ὑμᾶς', translit: 'kai hē alētheia eleutherōsei hymas', gloss: T('And the truth will set you free.') },
    { text: 'αὐτὸς γὰρ σώσει τὸν λαὸν αὐτοῦ', translit: 'autos gar sōsei ton laon autou', gloss: T('For he will save his people.') },
    { text: 'ἐκεῖ ἔσται καὶ ἡ καρδία σου', translit: 'ekei estai kai hē kardia sou', gloss: T('There your heart will be also.') },
    { text: 'αὐτοὶ τὸν θεὸν ὄψονται', translit: 'autoi ton theon opsontai', gloss: T('They will see God.') },
  ],
  tables: [
    { caption: T('The future'), head: [T('Person'), T('Active'), T('Middle'), 'ὁράω'], rows: [[T('I'), 'λύσω', 'λύσομαι', 'ὄψομαι'], [T('you (one)'), 'λύσεις', 'λύσῃ', 'ὄψῃ'], [T('he, she, it'), 'λύσει', 'λύσεται', 'ὄψεται'], [T('we'), 'λύσομεν', 'λυσόμεθα', 'ὀψόμεθα'], [T('you (several)'), 'λύσετε', 'λύσεσθε', 'ὄψεσθε'], [T('they'), 'λύσουσι(ν)', 'λύσονται', 'ὄψονται']] },
  ],
  exercise: { kind: 'choose', prompt: T('{ὄψονται}, from {ὁράω}, is:'), options: [T('future middle, "they will see"'), T('future active, "they will see"'), T('present middle, "they see themselves"')], answer: 0, explanation: T('The ending {-ονται} is middle, though the translation is active. The present of {ὁράω} has another stem.') },
  exercises: [
    { kind: 'fill', prompt: T('Put {γράφω} in the future active, "I": ___'), answer: 'γράψω', hint: T('{φ} + {σ} are written with a single letter.'), explanation: T('{φσ} gives {ψ}, and there is no augment: "I will write".') },
    { kind: 'choose', prompt: T('Which form means "he will set free"?'), options: [T('ἐλευθερώσει'), T('ἐλευθεροῖ'), T('ἠλευθέρωσεν')], answer: 0, explanation: T('The future has {σ} and no augment. The others are present and aorist.') },
    { kind: 'match', prompt: T('Match the present with the future.'), pairs: [{ a: 'λαμβάνω', b: 'λήμψομαι' }, { a: 'γινώσκω', b: 'γνώσομαι' }, { a: 'ὁράω', b: 'ὄψομαι' }, { a: 'εἰμί', b: 'ἔσομαι' }], answer: [0, 1, 2, 3], explanation: T('All four have a future with middle endings and an active translation.') },
  ],
};
