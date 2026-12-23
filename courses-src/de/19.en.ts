import { C, T, V } from '../shared.mts';

export default {
  id: 19,
  title: T('Verbs found on every page'),
  subtitle: T('haben, werden, wissen, gehen, tun'),
  section: T('Verbs'),
  bibleRef: ['REV.21.5', 'JHN.14.5', 'JHN.13.35'],
  body: C(`You already know {sein}. These verbs keep it company in almost every text.

## haben

{ich habe}, {du hast}, {er hat}, {wir haben}, {ihr habt}, {sie haben}. Where English says "I am hungry", German uses "have" with {Hunger} "hunger", {Durst} "thirst" and {Angst} "fear": {Ich habe Hunger} "I am hungry".

## werden

{ich werde}, {du wirst}, {er wird}, {wir werden}, {ihr werdet}, {sie werden}. On its own it means "to become": {Es wird Nacht} "night is falling". Later it will form the future and the passive.

## wissen and kennen

English has one verb "to know"; German has two. {wissen} is knowing a fact: {ich weiß}, {du weißt}, {er weiß}, {wir wissen}. {kennen} is being acquainted with a person or place: {Ich kenne Maria}.

## tun and machen

{machen} is "to make" and often "to do": {Brot machen}. {tun} is "to do", acting in general: {Gutes tun} "to do good". Present: {ich tue}, {du tust}, {er tut}, {wir tun}.

## gehen, kommen, sagen

They are regular in the present: {er geht} "he goes", {er kommt} "he comes", {er sagt} "he says".`),
  vocab: [
    V('wissen', 'wissen', 'to know (a fact)'),
    V('gehen', 'gehen', 'to go'),
    V('sagen', 'sagen', 'to say'),
    V('tun', 'tun', 'to do'),
    V('machen', 'machen', 'to make, do'),
    V('der Hunger', 'Hunger', 'hunger'),
    V('der Durst', 'Durst', 'thirst'),
    V('die Angst', 'Angst', 'fear'),
    V('siehe', 'sehen', 'behold'),
    V('wo', 'wo', 'where'),
  ],
  rules: [
    { n: '1', text: T('{haben}: {habe}, {hast}, {hat}, {haben}, {habt}, {haben}.') },
    { n: '2', text: T('{werden}: {werde}, {wirst}, {wird}, {werden}, {werdet}, {werden}.') },
    { n: '3', text: T('A fact: {wissen}. A person or place: {kennen}.') },
  ],
  notes: [
    { label: T('A verb without -t'), text: T('{ich weiß} and {er weiß} are the same, with no ending. The same will happen with the modal verbs, such as {ich kann}, {er kann} "I can, he can". In John 13:35 {so} is an old way of saying "if"; today, {wenn}.') },
  ],
  examples: [
    { text: 'Siehe, ich mache alles neu!', gloss: T('Behold, I make everything new!') },
    { text: 'HERR, wir wissen nicht, wo du hin gehst', gloss: T('Lord, we do not know where you are going.') },
    { text: 'so ihr Liebe untereinander habt', gloss: T('If you have love for one another.') },
    { text: 'Er hat Hunger und macht Brot.', gloss: T('He is hungry and makes bread.') },
  ],
  tables: [
    { caption: T('Four verbs in the present'), head: [T('Person'), 'haben', 'werden', 'wissen', 'tun'], rows: [['ich', 'habe', 'werde', 'weiß', 'tue'], ['du', 'hast', 'wirst', 'weißt', 'tust'], ['er, sie, es', 'hat', 'wird', 'weiß', 'tut'], ['wir', 'haben', 'werden', 'wissen', 'tun'], ['ihr', 'habt', 'werdet', 'wisst', 'tut'], ['sie, Sie', 'haben', 'werden', 'wissen', 'tun']] },
  ],
  exercise: { kind: 'choose', prompt: T('"I know" (a fact) is:'), options: [T('ich wissen'), T('ich weiß'), T('ich weißt')], answer: 1, explanation: T('With {ich}, {wissen} becomes {weiß}, with no ending.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in with {haben}: "Er ___ Hunger" ("He is hungry").'), answer: 'hat', hint: T('The {b} of the infinitive disappears.'), explanation: T('{du hast} and {er hat} lose the {b}.') },
    { kind: 'choose', prompt: T('"I know Maria" is:'), options: [T('Ich weiß Maria.'), T('Ich kenne Maria.'), T('Ich habe Maria.')], answer: 1, explanation: T('For people use {kennen}; {wissen} is for facts.') },
    { kind: 'match', prompt: T('Match the verb with its meaning.'), pairs: [{ a: 'gehen', b: T('to go') }, { a: 'kommen', b: T('to come') }, { a: 'sagen', b: T('to say') }, { a: 'werden', b: T('to become') }], answer: [0, 1, 2, 3], explanation: T('{werden} looks like a future form, but on its own it is "to become".') },
  ],
};
