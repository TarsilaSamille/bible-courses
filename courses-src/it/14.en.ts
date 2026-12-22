import { C, T, V } from '../shared.mts';

export default {
  id: 14,
  title: T('The passive voice'),
  subtitle: T('è scritto, fu fatto, si vende'),
  section: T('Pronouns and the passive'),
  bibleRef: ['JHN.1.3', 'JHN.1.10', 'MAT.5.4'],
  body: C(`In the passive, the subject receives the action. It is made with {essere} + participle: {il libro è scritto da Luca} "the book is written by Luke".

## The tense is in essere

{è scritto} "is written", {fu scritto} "was written", {sarà scritto} "will be written", {è stato scritto} "has been written". The auxiliary is never {avere}, not even in the compound past.

## The participle agrees

{la lettera è scritta}, {i libri sono scritti}, {le parole furono scritte}.

## da, the doer

"By" is {da}, which joins the article: {dal padre} "by the father". For the person through whom something is done, use {per mezzo di}.

## venire and si

{venire} instead of {essere} shows the action happening: {la porta viene aperta} "the door is being opened". And {si} makes a passive with no doer: {si vende una casa} "a house is for sale", {si vendono case} "houses are for sale". The verb agrees with the thing.`),
  vocab: [
    V('scrivere', 'scrivere', 'to write'),
    V('lettera', 'lettera', 'letter'),
    V('vendere', 'vendere', 'to sell'),
    V('aperto', 'aprire', 'opened, open'),
    V('porta', 'porta', 'door'),
    V('da', 'da', 'by, from'),
    V('consolare', 'consolare', 'to comfort'),
    V('chiamare', 'chiamare', 'to call'),
    V('afflitto', 'afflitto', 'afflicted'),
  ],
  rules: [
    { n: '1', text: T('Passive = {essere} in the right tense + agreeing participle.') },
    { n: '2', text: T('The doer comes with {da}.') },
    { n: '3', text: T('{si} + verb: singular with one thing, plural with several.') },
  ],
  notes: [
    { label: T('Two senses of è aperta'), text: T('{la porta è aperta} can be "is open" or "is opened". With {viene aperta} only the action is left.') },
  ],
  examples: [
    { text: 'e il mondo fu fatto per mezzo di lui', gloss: T('And the world was made through him.') },
    { text: 'perché saranno consolati', gloss: T('For they will be comforted.') },
    { text: 'Qui si vendono libri.', gloss: T('Books are sold here.') },
  ],
  tables: [
    { caption: T('The passive in each tense'), head: [T('Tense'), T('"The letter… written"')], rows: [[T('present'), 'è scritta'], ['imperfetto', 'era scritta'], ['passato prossimo', 'è stata scritta'], ['passato remoto', 'fu scritta'], [T('future'), 'sarà scritta']] },
  ],
  exercise: { kind: 'choose', prompt: T('"The words were written" is:'), options: [T('Le parole furono scritto'), T('Le parole fu scritte'), T('Le parole furono scritte')], answer: 2, explanation: T('{parole} is feminine plural: plural verb and participle in {-e}.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in: "Il libro è scritto ___ Luca".'), answer: 'da', hint: T('The one who did it.'), explanation: T('The doer in the passive comes with {da}.') },
    { kind: 'choose', prompt: T('The auxiliary in {è stato scritto} is:'), options: [T('avere'), T('venire'), T('essere')], answer: 2, explanation: T('Both {è} and {stato} come from {essere}.') },
    { kind: 'match', prompt: T('Match the active with the passive.'), pairs: [{ a: 'scrive', b: 'è scritto' }, { a: 'scriverà', b: 'sarà scritto' }, { a: 'scriveva', b: 'era scritto' }, { a: 'ha scritto', b: 'è stato scritto' }], answer: [0, 1, 2, 3], explanation: T('The tense of the active verb moves to {essere}.') },
  ],
};
