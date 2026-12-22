import { C, T, V } from '../shared.mts';

export default {
  id: 22,
  title: T('The adverb: how it is formed'),
  subtitle: T('lentamente, bene, male'),
  section: T('The adverb'),
  bibleRef: ['JHN.8.31', 'JHN.21.15', '1CO.13.12'],
  body: C(`The adverb tells how, when or how much. It does not change for gender or number.

## -mente

It is added to the feminine of the adjective: {lento} → {lentamente} "slowly", {vero} → {veramente} "truly". An adjective in {-e} takes {-mente} directly: {dolce} → {dolcemente}. If it ends in {-le} or {-re} after a vowel, the {e} drops: {facile} → {facilmente}, {regolare} → {regolarmente}.

## Those with their own form

{buono} "good" → {bene} "well". {cattivo} "bad" → {male} "badly". {migliore} "better" (adjective) → {meglio} "better" (adverb). {peggiore} "worse" → {peggio}.

## bene or buono

{buono} describes a noun: {un buon pastore}. {bene} describes a verb: {canta bene}. {buono} shortens like the article {un}: {buon giorno}.

## Comparing

{più lentamente di} "more slowly than", {meno} "less", {così … come} "as … as".`),
  vocab: [
    V('bene', 'bene', 'well'),
    V('male', 'male', 'badly'),
    V('meglio', 'meglio', 'better (adverb)'),
    V('peggio', 'peggio', 'worse (adverb)'),
    V('veramente', 'veramente', 'truly'),
    V('lentamente', 'lentamente', 'slowly'),
    V('facilmente', 'facilmente', 'easily'),
    V('più', 'più', 'more'),
    V('meno', 'meno', 'less'),
    V('buono', 'buono', 'good'),
  ],
  rules: [
    { n: '1', text: T('Feminine of the adjective + {-mente}.') },
    { n: '2', text: T('{-le} and {-re} lose the {e}: {facilmente}.') },
    { n: '3', text: T('{buono} with a noun, {bene} with a verb.') },
  ],
  notes: [
    { label: T('Adjective as adverb'), text: T('Some adjectives serve as adverbs unchanged: {parlare piano} "speak softly", {parlare forte} "speak loudly".') },
  ],
  examples: [
    { text: 'siete veramente miei discepoli', gloss: T('You are truly my disciples.') },
    { text: 'ma allora conoscerò pienamente', gloss: T('But then I will know fully.') },
    { text: 'Maria canta bene, ma Anna canta meglio.', gloss: T('Maria sings well, but Anna sings better.') },
  ],
  tables: [
    { caption: T('Adjective and adverb'), head: [T('Adjective'), T('Adverb'), T('Meaning')], rows: [['buono', 'bene', T('well')], ['cattivo', 'male', T('badly')], ['migliore', 'meglio', T('better')], ['vero', 'veramente', T('truly')], ['facile', 'facilmente', T('easily')]] },
  ],
  exercise: { kind: 'choose', prompt: T('"He speaks well" is:'), options: [T('Parla buono'), T('Parla bene'), T('Parla buona')], answer: 1, explanation: T('The verb is described by the adverb {bene}.') },
  exercises: [
    { kind: 'fill', prompt: T('Form the adverb of {vero}: ___'), answer: 'veramente', hint: T('Start from the feminine.'), explanation: T('{vero} → {vera} → {veramente}.') },
    { kind: 'choose', prompt: T('The adverb of {facile} is:'), options: [T('facilemente'), T('facilmente'), T('facilamente')], answer: 1, explanation: T('The ending {-le} after a vowel loses its {e}.') },
    { kind: 'match', prompt: T('Match the adjective with the adverb.'), pairs: [{ a: 'buono', b: 'bene' }, { a: 'cattivo', b: 'male' }, { a: 'migliore', b: 'meglio' }, { a: 'peggiore', b: 'peggio' }], answer: [0, 1, 2, 3], explanation: T('All four are irregular and very common.') },
  ],
};
