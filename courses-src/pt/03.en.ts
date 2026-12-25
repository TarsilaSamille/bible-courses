import { C, T, V } from '../shared.mts';

export default {
  id: 3,
  title: T('The present tense'),
  subtitle: T('amo, recebo, parto; creio, ouço, sei'),
  section: T('The verb: form and tense'),
  bibleRef: ['JHN.21.15', 'MAT.7.8', 'PSA.22.2'],
  body: C(`Portuguese verbs fall into three families, by the ending of the infinitive, the form with no person: {-ar}, {-er}, {-ir}.

## The three families

Take off that ending and add the ending of the person. {amar} "love": {amo}, {amas}, {ama}. {receber} "receive": {recebo}, {recebes}, {recebe}. {partir} "leave; break": {parto}, {partes}, {parte}.

## vós

The {vós} of the Almeida Bible ends in {-ais}, {-eis}, {-is}: {amais}, {recebeis}, {partis}. A Bible reader needs to recognize these forms, even without using them in speech.

## Those that change in "I"

{ouvir} "hear" makes {ouço}, {pedir} "ask" makes {peço}, {seguir} "follow" makes {sigo}, {conhecer} "know" makes {conheço}, {saber} "know a fact" makes {sei}, {poder} "can" makes {posso}. In the other persons, {ouves}, {pedes}, {segues} and {conheces} are regular in writing.

## crer and ver

{crer} "believe": {creio}, {crês}, {crê}, {cremos}, {credes}, {creem}. {ver} "see": {vejo}, {vês}, {vê}, {vemos}, {vedes}, {veem}.

## What it is for

The present says what holds in general: {aquele que pede recebe} "the one who asks receives". For something going on right now, Brazil prefers {estar} + {-ndo}: {estou lendo} "I am reading".`),
  vocab: [
    V('amar', 'amar', 'to love'),
    V('receber', 'receber', 'to receive'),
    V('partir', 'partir', 'to leave; to break'),
    V('ouvir', 'ouvir', 'to hear'),
    V('pedir', 'pedir', 'to ask for'),
    V('seguir', 'seguir', 'to follow'),
    V('conhecer', 'conhecer', 'to know (a person or place)'),
    V('saber', 'saber', 'to know (a fact)'),
    V('crer', 'crer', 'to believe'),
    V('ver', 'ver', 'to see'),
    V('clamar', 'clamar', 'to cry out'),
  ],
  rules: [
    { n: '1', text: T('"I" in {-o} in the three families: {amo}, {recebo}, {parto}.') },
    { n: '2', text: T('Plural "you" with {vós}: {-ais}, {-eis}, {-is}.') },
    { n: '3', text: T('{creem} and {veem} have a double "e" and no accent.') },
  ],
  notes: [
    { label: T('The older spelling'), text: T('Editions printed before the spelling reform have {crêem} and {vêem}, with an accent. It is the same word.') },
  ],
  examples: [
    { text: 'tu sabes que te amo', gloss: T('You know that I love you.') },
    { text: 'aquele que pede recebe', gloss: T('The one who asks receives.') },
    { text: 'eu clamo de dia, e tu não me ouves', gloss: T('I cry out by day, and you do not hear me.') },
  ],
  tables: [
    { caption: T('The regular present'), head: [T('Person'), 'amar', 'receber', 'partir'], rows: [['eu', 'amo', 'recebo', 'parto'], ['tu', 'amas', 'recebes', 'partes'], ['ele, você', 'ama', 'recebe', 'parte'], ['nós', 'amamos', 'recebemos', 'partimos'], ['vós', 'amais', 'recebeis', 'partis'], ['eles, vocês', 'amam', 'recebem', 'partem']] },
  ],
  exercise: { kind: 'choose', prompt: T('Who acts in {credes}?'), options: [T('vós'), T('tu'), T('eles')], answer: 0, explanation: T('{-des} marks {vós} in some short verbs: {credes}, {vedes}, {tendes}.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in: "Eu ___ a tua voz" (ouvir, present: "I hear your voice").'), answer: ['ouço', 'oiço'], hint: T('It has a cedilla.'), explanation: T('{ouvir} changes in "I": {ouço}. The other persons keep the v: {ouves}, {ouve}.') },
    { kind: 'choose', prompt: T('Which is the form of {crer} for "eles", in the present?'), options: [T('eles creem'), T('eles crêm'), T('eles crem')], answer: 0, explanation: T('The form has a double "e" and, in today\'s spelling, no accent.') },
    { kind: 'match', prompt: T('Match each form with its infinitive.'), pairs: [{ a: 'sigo', b: 'seguir' }, { a: 'peço', b: 'pedir' }, { a: 'sei', b: 'saber' }, { a: 'vejo', b: 'ver' }], answer: [0, 1, 2, 3], explanation: T('These verbs change in "I", so that form is worth memorizing.') },
  ],
};
