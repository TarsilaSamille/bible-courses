import { C, T, V } from '../shared.mts';

export default {
  id: 6,
  title: T('The present and the verb "to be"'),
  subtitle: T('λέγω, λέγεις, λέγει'),
  section: T('The verb'),
  bibleRef: ['JHN.9.38', 'JHN.6.47', 'MAT.5.14', 'JHN.10.27', 'JHN.16.31'],
  body: C(`The Greek verb changes its ending with the person. The dictionary lists it in the "I" form of the present: {λέγω} (legō) "I say".

## The endings

{λέγω}, {λέγεις}, {λέγει}, {λέγομεν}, {λέγετε}, {λέγουσι} (legō, legeis, legei, legomen, legete, legousi). Take off {-ω} and add the endings: {πιστεύω} (pisteuō) "I believe", {πιστεύομεν} "we believe". The "they" ending may gain a {ν}: {λέγουσιν}.

## The pronoun is optional

The ending already tells the person. {ἐγώ} (egō) "I" and {σύ} (sy) "you" appear for emphasis.

## What the present says

It shows the action in progress, repeated or general. {ἀκούω} (akouō) can be "I hear" or "I am hearing". The context chooses.

## The verb "to be"

It is irregular: {εἰμί}, {εἶ}, {ἐστίν}, {ἐσμέν}, {ἐστέ}, {εἰσίν} (eimi, ei, estin, esmen, este, eisin).

## Saying no

Put {οὐ} (ou) before the verb. Before a vowel with smooth breathing it is {οὐκ}; with rough breathing, {οὐχ}: {οὐκ ἀκούω} "I do not hear".`),
  vocab: [
    V('λέγω', 'λέγω', 'to say'),
    V('πιστεύω', 'πιστεύω', 'to believe'),
    V('ἀκούω', 'ἀκούω', 'to hear'),
    V('ἔχω', 'ἔχω', 'to have'),
    V('γινώσκω', 'γινώσκω', 'to know'),
    V('γράφω', 'γράφω', 'to write'),
    V('βλέπω', 'βλέπω', 'to see, to look'),
    V('εἰμί', 'εἰμί', 'to be'),
    V('οὐ', 'οὐ', 'not'),
    V('ἀμήν', 'ἀμήν', 'amen, truly'),
    V('σύ', 'σύ', 'you'),
  ],
  rules: [
    { n: '1', text: T('Present: {-ω}, {-εις}, {-ει}, {-ομεν}, {-ετε}, {-ουσι(ν)}.') },
    { n: '2', text: T('{οὐ} before a consonant, {οὐκ} before a smooth breathing, {οὐχ} before a rough one.') },
    { n: '3', text: T('A question can have the same words as a statement; the mark {;} tells them apart.') },
  ],
  notes: [
    { label: T('Hearing with the genitive'), text: T('{ἀκούω} can take the person or thing heard in the genitive: {τῆς φωνῆς μου ἀκούουσιν} (tēs phōnēs mou akouousin), "they hear my voice". The "of" is not translated.') },
  ],
  examples: [
    { text: 'πιστεύω, κύριε', translit: 'pisteuō, kyrie', gloss: T('I believe, Lord.') },
    { text: 'Ὑμεῖς ἐστε τὸ φῶς τοῦ κόσμου', translit: 'hymeis este to phōs tou kosmou', gloss: T('You are the light of the world.') },
    { text: 'ἄρτι πιστεύετε;', translit: 'arti pisteuete?', gloss: T('Do you believe now?') },
    { text: 'ἀμὴν ἀμὴν λέγω ὑμῖν', translit: 'amēn amēn legō hymin', gloss: T('Truly, truly, I say to you.') },
  ],
  tables: [
    { caption: T('The present'), head: [T('Person'), 'λέγω', 'πιστεύω', 'εἰμί'], rows: [[T('I'), 'λέγω', 'πιστεύω', 'εἰμί'], [T('you (one)'), 'λέγεις', 'πιστεύεις', 'εἶ'], [T('he, she, it'), 'λέγει', 'πιστεύει', 'ἐστί(ν)'], [T('we'), 'λέγομεν', 'πιστεύομεν', 'ἐσμέν'], [T('you (several)'), 'λέγετε', 'πιστεύετε', 'ἐστέ'], [T('they'), 'λέγουσι(ν)', 'πιστεύουσι(ν)', 'εἰσί(ν)']] },
  ],
  exercise: { kind: 'choose', prompt: T('{ἀκούουσιν} means:'), options: [T('they hear'), T('you (several) hear'), T('we hear')], answer: 0, explanation: T('{-ουσιν} is the "they" ending.') },
  exercises: [
    { kind: 'fill', prompt: T('Put {λέγω} in the "we" form, present: "ἡμεῖς ___".'), answer: 'λέγομεν', hint: T('The ending has four letters, the last one {ν}.'), explanation: T('"We" in the present ends in {-ομεν}.') },
    { kind: 'choose', prompt: T('Which is right for "I do not have"? {ἔχω} begins with a smooth breathing.'), options: [T('οὐκ ἔχω'), T('οὐχ ἔχω'), T('οὐ ἔχω')], answer: 0, explanation: T('Before a vowel with smooth breathing, the negative is {οὐκ}.') },
    { kind: 'match', prompt: T('Match the form of {εἰμί} with the person.'), pairs: [{ a: 'εἶ', b: T('you (one)') }, { a: 'ἐστίν', b: T('he, she, it') }, { a: 'ἐσμέν', b: T('we') }, { a: 'ἐστέ', b: T('you (several)') }], answer: [0, 1, 2, 3], explanation: T('In {ἐσμέν} and {ἐστέ} you can still see the endings {-μεν} and {-τε}.') },
  ],
};
