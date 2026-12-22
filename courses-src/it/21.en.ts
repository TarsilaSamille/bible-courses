import { C, T, V } from '../shared.mts';

export default {
  id: 21,
  title: T('Possessives, demonstratives and indefinites'),
  subtitle: T('il mio, questo, quel, nessuno'),
  section: T('Article and pronouns'),
  bibleRef: ['MAT.22.37-39', 'MAT.6.10'],
  body: C(`These words point: whose it is, which one it is, whether some or none.

## Possessives

{il mio}, {il tuo}, {il suo}, {il nostro}, {il vostro}, {il loro}. They agree with the thing, not with the owner: {la sua casa} is "his house" or "her house". {loro} never changes: {la loro casa}.

## This and that

{questo} is "this": {questo libro}, {questa casa}. {quello} is "that" and, before the noun, imitates the article: {quel libro}, {quello spirito}, {quell’uomo}, {quei libri}, {quegli uomini}.

## Someone and no one

{qualcuno} "someone", {qualcosa} "something", {nessuno} "no one", {niente} and {nulla} "nothing", {ognuno} "each one", {tutti} "everyone".

## The double negative

After the verb, {nessuno} and {niente} require {non}: {non vedo nessuno}. Before the verb, they do not: {nessuno viene}.`),
  vocab: [
    V('tuo', 'tuo', 'your'),
    V('suo', 'suo', 'his, her'),
    V('nostro', 'nostro', 'our'),
    V('questo', 'questo', 'this'),
    V('quello', 'quello', 'that'),
    V('qualcuno', 'qualcuno', 'someone'),
    V('qualcosa', 'qualcosa', 'something'),
    V('niente', 'niente', 'nothing'),
    V('tutto', 'tutto', 'all'),
    V('prossimo', 'prossimo', 'neighbor; next'),
  ],
  rules: [
    { n: '1', text: T('The possessive agrees with the thing possessed.') },
    { n: '2', text: T('{quel}, {quello}, {quell’}, {quei}, {quegli} follow the article {il}, {lo}, {l’}, {i}, {gli}.') },
    { n: '3', text: T('Verb + {nessuno} or {niente}: needs {non}.') },
  ],
  notes: [
    { label: T('suo and Suo'), text: T('In formal address, {il Suo} is "your". Many write it with a capital to avoid confusion.') },
  ],
  examples: [
    { text: 'con tutto il tuo cuore, con tutta la tua anima e con tutta la tua mente', gloss: T('with all your heart, with all your soul and with all your mind') },
    { text: 'Ama il tuo prossimo come te stesso', gloss: T('Love your neighbor as yourself.') },
    { text: 'Non ho visto nessuno in quella casa.', gloss: T('I saw no one in that house.') },
  ],
  tables: [
    { caption: T('Possessives'), head: [T('Owner'), 'il', 'la', 'i', 'le'], rows: [['io', 'mio', 'mia', 'miei', 'mie'], ['tu', 'tuo', 'tua', 'tuoi', 'tue'], ['lui, lei', 'suo', 'sua', 'suoi', 'sue'], ['noi', 'nostro', 'nostra', 'nostri', 'nostre'], ['voi', 'vostro', 'vostra', 'vostri', 'vostre'], ['loro', 'loro', 'loro', 'loro', 'loro']] },
  ],
  exercise: { kind: 'choose', prompt: T('{la sua casa}, speaking of Paul, is:'), options: [T('his house'), T('their house'), T('her house, for certain')], answer: 0, explanation: T('{sua} is feminine because of {casa}. The owner may be a man or a woman.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in with "those": "___ uomini" (like the article {gli}).'), answer: 'quegli', hint: T('que- + article'), explanation: T('Before the noun, {quello} imitates the article: {gli uomini}, {quegli uomini}.') },
    { kind: 'choose', prompt: T('Which sentence is right?'), options: [T('Non vedo niente'), T('Vedo niente'), T('Niente non vedo')], answer: 0, explanation: T('After the verb, {niente} requires {non}. Before the verb it is not used.') },
    { kind: 'match', prompt: T('Match the opposites.'), pairs: [{ a: 'qualcuno', b: 'nessuno' }, { a: 'qualcosa', b: 'niente' }, { a: 'questo', b: 'quello' }], answer: [0, 1, 2], explanation: T('The first two pairs oppose some and none; the last, near and far.') },
  ],
};
