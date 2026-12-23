import { C, T, V } from '../shared.mts';

export default {
  id: 34,
  title: T('Word order'),
  subtitle: T('Heute hat er ein Buch gelesen'),
  section: T('Word order'),
  bibleRef: ['PSA.121.2', '1JN.4.16', 'MAT.5.14'],
  body: C(`A German sentence seems hard until you notice where the conjugated verb stands. There are three positions.

## Second: the ordinary sentence

Before it there is room for one block only: the subject, the time, the place or the object. {Er liest heute}, {Heute liest er}. A question with {wer}, {was}, {wo} is the same: {Wo wohnst du?}

## First: question and command

{Glaubst du das?} "do you believe this?", {Komm!}

## Last: the dependent clause

{Ich weiß, dass er heute kommt}.

## The frame

When the verb has two parts, the conjugated one is second and the other closes the sentence: {Er hat gestern ein Buch gelesen}, {Er will heute kommen}, {Er steht früh auf}. The rest fits inside.

## The relative clause

"Who, which, that" is {der}, {die}, {das}, with the gender of the noun before it, after a comma and with the verb at the end: {der Mann, der hier wohnt} "the man who lives here". The case depends on its role in the new clause: {der Mann, den ich kenne} "the man I know". English can drop the word; German cannot.`),
  vocab: [
    V('früh', 'früh', 'early'),
    V('kaufen', 'kaufen', 'to buy'),
    V('fast', 'fast', 'almost'),
    V('aber', 'aber', 'but'),
    V('oder', 'oder', 'or'),
    V('welcher', 'welcher', 'which'),
    V('die Hilfe', 'Hilfe', 'help'),
    V('die Bibel', 'Bibel', 'Bible'),
  ],
  rules: [
    { n: '1', text: T('Conjugated verb: second in the ordinary sentence, first in a yes or no question, last in the dependent clause.') },
    { n: '2', text: T('Participle, infinitive and particle close the main clause.') },
    { n: '3', text: T('Relative: gender of the noun before, case from its role in its own clause.') },
  ],
  notes: [
    { label: T('The older order'), text: T('The 1912 Bible sometimes leaves something after the final verb: {Wir haben seinen Stern gesehen im Morgenland}. Today one would say {Wir haben seinen Stern im Morgenland gesehen}. It also uses {welcher} and {welches} as relatives.') },
  ],
  examples: [
    { text: 'Meine Hilfe kommt von dem HERRN, der Himmel und Erde gemacht hat.', gloss: T('My help comes from the Lord, who made heaven and earth.') },
    { text: 'und wer in der Liebe bleibt, der bleibt in Gott', gloss: T('And whoever remains in love remains in God.') },
    { text: 'die Stadt, die auf einem Berge liegt', gloss: T('The city that lies on a hill.') },
    { text: 'Gestern hat meine Schwester ein Buch gekauft.', gloss: T('Yesterday my sister bought a book.') },
  ],
  tables: [
    { caption: T('The relative pronoun'), head: [T('Role'), 'Masc.', 'Fem.', T('Neuter'), 'Plural'], rows: [[T('subject'), 'der', 'die', 'das', 'die'], [T('direct object'), 'den', 'die', 'das', 'die'], [T('dative'), 'dem', 'der', 'dem', 'denen'], [T('genitive'), 'dessen', 'deren', 'dessen', 'deren']] },
  ],
  exercise: { kind: 'choose', prompt: T('Which sentence has the right order today?'), options: [T('Gestern er hat ein Buch gelesen.'), T('Gestern hat er ein Buch gelesen.'), T('Gestern hat er gelesen ein Buch.')], answer: 1, explanation: T('{hat} is in second place, and the participle closes the sentence.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in the relative: "der Mann, ___ ich kenne" ("the man whom I know").'), answer: 'den', hint: T('It has the form of the article; the man is the object of {kenne}.'), explanation: T('Masculine because of {Mann}, accusative because {ich} is the subject.') },
    { kind: 'choose', prompt: T('"The man who lives here" is:'), options: [T('der Mann, der wohnt hier'), T('der Mann, der hier wohnt'), T('der Mann, den hier wohnt')], answer: 1, explanation: T('The relative is the subject, hence {der}, and the verb goes to the end.') },
    { kind: 'match', prompt: T('Match the type of sentence with the position of the conjugated verb.'), pairs: [{ a: 'Heute kommt er.', b: T('second place') }, { a: 'Kommt er heute?', b: T('first place') }, { a: '…, dass er heute kommt', b: T('last place') }], answer: [0, 1, 2], explanation: T('The same verb {kommt} takes three places, according to the type of clause.') },
  ],
};
