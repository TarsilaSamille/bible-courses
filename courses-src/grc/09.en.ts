import { C, T, V } from '../shared.mts';

export default {
  id: 9,
  title: T('The subjunctive and the optative'),
  subtitle: T('ἵνα πιστεύητε; μὴ γένοιτο'),
  section: T('The verb'),
  bibleRef: ['JHN 20:31', 'JHN 3:17', '1JN 4:7', 'ROM 6:2', 'LUK 1:38', 'JHN 8:12'],
  body: C(`The subjunctive speaks of what is wanted, expected or possible, as in "so that you may believe".

## The form

The vowel of the ending is long: {λύομεν} "we loose", {λύωμεν} (lyōmen) "let us loose"; {λύετε}, {λύητε} (lyēte). In the aorist there is {σ} but no augment: {λύσω}, {λύσῃς}, {λύσῃ} (lysō, lysēs, lysē).

## Present or aorist

Here the difference is not one of time. The present sees the action in progress; the aorist sees it as a whole.

## After {ἵνα}

{ἵνα} (hina) "so that" usually takes the subjunctive: {ἵνα πιστεύητε} (hina pisteuēte) "so that you may believe".

## Let us!

In the "we" form it invites: {ἀγαπῶμεν ἀλλήλους} (agapōmen allēlous) "let us love one another".

## The negative

With the subjunctive it is {μή} (mē), not {οὐ}.

## The optative

It expresses a wish and is rare in the New Testament. The most common form is {γένοιτο} (genoito) "may it happen", from {γίνομαι} (ginomai). Paul uses it to reject an idea: {μὴ γένοιτο} (mē genoito) "by no means!".`),
  vocab: [
    V('ἵνα', 'ἵνα', 'so that, in order that'),
    V('μή', 'μή', 'not'),
    V('ἐάν', 'ἐάν', 'if'),
    V('ἀλλήλων', 'ἀλλήλων', 'one another'),
    V('γίνομαι', 'γίνομαι', 'to become, to happen'),
    V('κρίνω', 'κρίνω', 'to judge'),
    V('σώζω', 'σώζω', 'to save'),
    V('ῥῆμα', 'ῥῆμα', 'word, saying'),
    V('κατά', 'κατά', 'according to'),
  ],
  rules: [
    { n: '1', text: T('Subjunctive: long vowel in the ending, {ω} or {η}.') },
    { n: '2', text: T('The aorist subjunctive has no augment.') },
    { n: '3', text: T('The indicative is usually negated with {οὐ}; the subjunctive, with {μή}.') },
  ],
  notes: [
    { label: T('The strong negative'), text: T('{οὐ μή} (ou mē) with the aorist subjunctive strongly denies something future: {οὐ μὴ περιπατήσῃ ἐν τῇ σκοτίᾳ} (ou mē peripatēsē en tē skotia), John 8:12, "will certainly not walk in the darkness".') },
  ],
  examples: [
    { text: 'ταῦτα δὲ γέγραπται ἵνα πιστεύητε', translit: 'tauta de gegraptai hina pisteuēte', gloss: T('But these things are written so that you may believe.') },
    { text: 'ἵνα σωθῇ ὁ κόσμος δι’ αὐτοῦ', translit: 'hina sōthē ho kosmos di’ autou', gloss: T('so that the world may be saved through him') },
    { text: 'Ἀγαπητοί, ἀγαπῶμεν ἀλλήλους', translit: 'agapētoi, agapōmen allēlous', gloss: T('Beloved, let us love one another.') },
    { text: 'γένοιτό μοι κατὰ τὸ ῥῆμά σου', translit: 'genoito moi kata to rhēma sou', gloss: T('May it happen to me according to your word.') },
  ],
  tables: [
    { caption: T('The subjunctive'), head: [T('Person'), T('Present'), T('Aorist'), 'εἰμί'], rows: [[T('I'), 'λύω', 'λύσω', 'ὦ'], [T('you (one)'), 'λύῃς', 'λύσῃς', 'ᾖς'], [T('he, she, it'), 'λύῃ', 'λύσῃ', 'ᾖ'], [T('we'), 'λύωμεν', 'λύσωμεν', 'ὦμεν'], [T('you (several)'), 'λύητε', 'λύσητε', 'ἦτε'], [T('they'), 'λύωσι(ν)', 'λύσωσι(ν)', 'ὦσι(ν)']] },
  ],
  exercise: { kind: 'choose', prompt: T('In {ἵνα πιστεύητε}, what shows the subjunctive?'), options: [T('the long vowel {η}'), T('an augment'), T('a {σ}')], answer: 0, explanation: T('The indicative is {πιστεύετε}, with {ε}; the subjunctive has {η}.') },
  exercises: [
    { kind: 'fill', prompt: T('Put {λύω} in the present subjunctive, "we": "ἵνα ___" ("so that we may loose").'), answer: 'λύωμεν', hint: T('Lengthen the vowel of {λύομεν}.'), explanation: T('The {ο} of the indicative becomes {ω} in the subjunctive.') },
    { kind: 'choose', prompt: T('{μὴ γένοιτο} in Romans 6:2 serves to:'), options: [T('reject an idea'), T('give someone an order'), T('report a past event')], answer: 0, explanation: T('It is an optative, the mood of wishing: "may it not happen!".') },
    { kind: 'match', prompt: T('Match the indicative with the subjunctive of the same person.'), pairs: [{ a: 'λύεις', b: 'λύῃς' }, { a: 'λύει', b: 'λύῃ' }, { a: 'λύετε', b: 'λύητε' }, { a: 'λύουσιν', b: 'λύωσιν' }], answer: [0, 1, 2, 3], explanation: T('{ει} becomes {ῃ}, {ε} becomes {η} and {ου} becomes {ω}.') },
  ],
};
