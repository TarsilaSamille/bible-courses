import { C, T, V } from '../shared.mts';

export default {
  id: 32,
  title: T('Someone, no one, everything, nothing'),
  subtitle: T('quelqu’un, personne, rien, tout'),
  section: T('Indefinites and questions'),
  bibleRef: ['JHN.1.18', 'LUK.1.37', 'JHN.10.9', 'PSA.23.6'],
  body: C(`Indefinites speak of people and things without saying exactly which.

## Someone and no one

{quelqu’un} "someone", {quelque chose} "something", {personne} "no one", {rien} "nothing".

{personne} and {rien} need {ne}, whether before or after the verb, and do not accept {pas}: {personne ne vient} "no one comes", {je ne vois personne} "I see no one", {il ne dit rien} "he says nothing".

The Bible also uses {nul} "no one": {nul ne vient}.

## All

{tout} agrees: {tout le peuple} "all the people", {toute la terre}, {tous les jours} "every day", {toutes les nations}. On its own, {tout} is "everything" and {tous} is "all, everyone".

## Each, several, none

{chaque} "each" is singular: {chaque jour}. {chacun} "each one" goes without a noun. {plusieurs} "several" is plural. {aucun} "no, not any" also needs {ne}: {je ne crains aucun mal}.

## Whoever

{quiconque} is "everyone who": {quiconque demande reçoit}.`),
  vocab: [
    V('quelqu’un', 'quelqu’un', 'someone'),
    V('quelque chose', 'quelque', 'something'),
    V('personne', 'personne', 'no one; person'),
    V('rien', 'rien', 'nothing'),
    V('tout', 'tout', 'all, everything'),
    V('chacun', 'chacun', 'each one'),
    V('aucun', 'aucun', 'no, not any'),
    V('nul', 'nul', 'no one; no'),
    V('quiconque', 'quiconque', 'whoever'),
    V('peuple', 'peuple', 'people'),
    V('recevoir', 'recevoir', 'to receive'),
  ],
  rules: [
    { n: '1', text: T('{personne}, {rien}, {aucun}, {nul} + {ne}, without {pas}.') },
    { n: '2', text: T('{tout}, {toute}, {tous}, {toutes} agree with the noun.') },
    { n: '3', text: T('{chaque} + singular noun; {chacun} without a noun.') },
  ],
  notes: [
    { label: T('The s of tous'), text: T('In {tous les jours}, the {s} of {tous} is silent. When {tous} stands alone, as in {tous sont venus} "all came", the {s} is pronounced.') },
  ],
  examples: [
    { text: 'Personne n’a jamais vu Dieu', gloss: T('No one has ever seen God.') },
    { text: 'Car rien n’est impossible à Dieu', gloss: T('For nothing is impossible for God.') },
    { text: 'Si quelqu’un entre par moi, il sera sauvé', gloss: T('If anyone enters through me, he will be saved.') },
    { text: 'Tous les jours de ma vie', gloss: T('All the days of my life.') },
  ],
  tables: [
    { caption: T('tout and its agreement'), head: [T('Gender'), 'Singular', 'Plural'], rows: [[T('masculine'), 'tout le peuple', 'tous les jours'], [T('feminine'), 'toute la terre', 'toutes les nations']] },
  ],
  exercise: { kind: 'choose', prompt: T('"I see no one" is:'), options: [T('Je ne vois pas personne'), T('Je ne personne vois'), T('Je ne vois personne')], answer: 2, explanation: T('{personne} already closes the negative opened by {ne}; {pas} is one too many.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in: "Il prie ___ les jours" ("he prays every day").'), answer: 'tous', hint: T('Masculine plural of {tout}.'), explanation: T('{jours} is masculine plural, and {tout} agrees with it.') },
    { kind: 'choose', prompt: T('"Each day" is:'), options: [T('chacun jour'), T('chaque jours'), T('chaque jour')], answer: 2, explanation: T('{chaque} goes with a singular noun; {chacun} goes without a noun.') },
    { kind: 'match', prompt: T('Match the opposites.'), pairs: [{ a: 'quelqu’un', b: 'personne' }, { a: 'quelque chose', b: 'rien' }, { a: 'toujours', b: 'jamais' }], answer: [0, 1, 2], explanation: T('The words on the right are negative and need {ne} next to the verb.') },
  ],
};
