import { C, T, V } from '../shared.mts';

export default {
  id: 24,
  title: T('Verbs and their prepositions'),
  subtitle: T('croire en, penser à, parler de'),
  section: T('Prepositions'),
  bibleRef: ['JHN.14.1', 'MRK.4.41', 'LUK.10.39', 'LUK.15.14'],
  body: C(`Each verb chooses its preposition, and it is often not the English one. Learn the verb together with it.

## With à

{penser à} "think about", {répondre à} "answer", {obéir à} "obey", {parler à} "speak to".

## With de

{parler de} "speak about", {avoir besoin de} "need", {se souvenir de} "remember".

## With en

{croire en Dieu} "believe in God". But {croire quelqu’un}, with no preposition, is to believe what the person says.

## With no preposition

{écouter la parole} "listen to the word", {chercher} "look for", {attendre} "wait for", {regarder} "look at". Here English needs a preposition and French does not. The reverse happens with {entrer}, which takes {dans}: {entrer dans la maison} "enter the house".

## Before an infinitive

Some link with {à}: {commencer à lire} "begin to read", {apprendre à}, {aider à}. Others, with {de}: {essayer de lire} "try to read", {demander de}, {finir de}.

{demander} has both objects: {il demande à Pierre de venir} "he asks Peter to come".`),
  vocab: [
    V('obéir', 'obéir', 'to obey'),
    V('attendre', 'attendre', 'to wait for'),
    V('regarder', 'regarder', 'to look at'),
    V('commencer', 'commencer', 'to begin'),
    V('apprendre', 'apprendre', 'to learn'),
    V('essayer', 'essayer', 'to try'),
    V('besoin', 'besoin', 'need'),
    V('se souvenir', 'souvenir', 'to remember'),
    V('vent', 'vent', 'wind'),
    V('aider', 'aider', 'to help'),
  ],
  rules: [
    { n: '1', text: T('{penser à}, {répondre à}, {obéir à}; {parler de}, {avoir besoin de}.') },
    { n: '2', text: T('{écouter}, {attendre}, {chercher}, {regarder}: direct object, no preposition.') },
    { n: '3', text: T('{commencer à}, {aider à}, {essayer de}, {demander de} + infinitive.') },
  ],
  notes: [
    { label: T('Tu me manques'), text: T('"I miss you" is said the other way round: {tu me manques}, literally "you are lacking to me". The person who is absent is the subject.') },
  ],
  examples: [
    { text: 'Croyez en Dieu, et croyez en moi', gloss: T('Believe in God, and believe in me.') },
    { text: 'à qui obéissent même le vent et la mer', gloss: T('Whom even the wind and the sea obey.') },
    { text: 'écoutait sa parole', gloss: T('She was listening to his word.') },
    { text: 'il commença à se trouver dans le besoin', gloss: T('He began to be in need.') },
  ],
  tables: [
    { caption: T('The verb and what follows it'), head: [T('Verb'), T('Followed by'), T('Example')], rows: [['penser', 'à', 'je pense à Marie'], ['parler', 'à, de', 'je parle à Marie de Pierre'], ['croire', 'en', 'je crois en Dieu'], ['écouter', T('nothing'), 'j’écoute la parole'], ['commencer', T('à + infinitive'), 'je commence à lire'], ['essayer', T('de + infinitive'), 'j’essaie de lire']] },
  ],
  exercise: { kind: 'choose', prompt: T('"I am waiting for Paul" is:'), options: [T('J’attends Paul'), T('J’attends à Paul'), T('J’attends pour Paul')], answer: 0, explanation: T('{attendre} takes a direct object: there is no preposition.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in: "J’essaie ___ lire" ("I am trying to read").'), answer: 'de', hint: T('It is the same preposition as {demander} takes before an infinitive.'), explanation: T('{essayer} links to the infinitive with {de}; {commencer}, with {à}.') },
    { kind: 'choose', prompt: T('{Tu me manques} means:'), options: [T('I miss you'), T('you miss me'), T('you forget me')], answer: 0, explanation: T('The subject, {tu}, is the absent person; {me} is the one who feels it.') },
    { kind: 'match', prompt: T('Match the beginning with the end of the sentence.'), pairs: [{ a: 'je réponds', b: 'à Pierre' }, { a: 'j’entre', b: 'dans la maison' }, { a: 'j’essaie', b: 'de comprendre' }, { a: 'je cherche', b: 'la vérité' }], answer: [0, 1, 2, 3], explanation: T('Each verb has its own link: {à}, {dans}, {de} or none.') },
  ],
};
