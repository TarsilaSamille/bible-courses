import { C, T, V } from '../shared.mts';

export default {
  id: 26,
  title: T('Joining equal clauses: e, mas, ou, pois'),
  subtitle: T('e, nem, mas, porém, ou, pois, portanto'),
  section: T('Linking words'),
  bibleRef: ['ROM.6.23', 'MRK.10.27', 'ROM.5.1', 'PSA.22.8'],
  body: C(`Coordinating conjunctions join two clauses that stand on their own.

## Adding

{e} "and" adds. The Bible starts many sentences with {E}, to carry the story on: {E disse Deus} "and God said". {nem} "nor" adds negatives.

## Opposing

{mas} "but" opens the second clause: {morreu, mas vive} "he died, but he lives". {porém}, {contudo} and {todavia} say the same in a formal tone and are free in their place: {Jesus, porém, olhando para eles, disse} "but Jesus, looking at them, said". Do not confuse {mas} "but" with {mais} "more".

## Choosing

{ou} "or" gives an option. Repeated, it shows both sides: {ou vivamos ou morramos} "whether we live or die".

## Explaining and concluding

{porque} and {porquanto} "because, for" give the reason. {portanto} and {logo} "therefore" give the conclusion: {Penso, logo existo} "I think, therefore I am".

## The two kinds of pois

Before the verb, at the start of the clause, {pois} explains, like {porque}: {livre-o, pois nele tem prazer} "let him rescue him, for he delights in him". After the verb, between commas, {pois} concludes, like {portanto}: {Sendo, pois, justificados pela fé, temos paz com Deus} "being therefore justified by faith, we have peace with God". {pois} is not "but".`),
  vocab: [
    V('mas', 'mas', 'but'),
    V('porém', 'porém', 'however, but'),
    V('todavia', 'todavia', 'yet, nevertheless'),
    V('ou', 'ou', 'or'),
    V('pois', 'pois', 'for; therefore'),
    V('porque', 'porque', 'because'),
    V('portanto', 'portanto', 'therefore'),
    V('justificados', 'justificar', 'justified'),
    V('salário', 'salário', 'wages'),
    V('prazer', 'prazer', 'pleasure, delight'),
  ],
  rules: [
    { n: '1', text: T('{mas} opens the clause; {porém} may come after the first word.') },
    { n: '2', text: T('{pois} at the start of the clause: "for, because".') },
    { n: '3', text: T('{pois} after the verb, between commas: "therefore".') },
  ],
  notes: [
    { label: T('Logo'), text: T('{logo} has two uses. As an adverb of time it is "soon": {ele virá logo} "he will come soon". Between two clauses it is "therefore": {creio, logo falo} "I believe, therefore I speak".') },
  ],
  examples: [
    { text: 'mas o dom gratuito de Deus é a vida eterna', gloss: T('But the free gift of God is eternal life.') },
    { text: 'Jesus, porém, olhando para eles, disse', gloss: T('But Jesus, looking at them, said.') },
    { text: 'livre-o, pois nele tem prazer', gloss: T('Let him rescue him, for he delights in him.') },
    { text: 'Sendo, pois, justificados pela fé, temos paz com Deus', gloss: T('Being therefore justified by faith, we have peace with God.') },
  ],
  tables: [
    { caption: T('What each one does'), head: [T('Role'), T('Conjunctions')], rows: [[T('adding'), 'e, nem'], [T('opposing'), 'mas, porém, contudo, todavia'], [T('choosing'), 'ou'], [T('explaining'), 'porque, porquanto, pois'], [T('concluding'), T('portanto, logo; pois + commas')]] },
  ],
  exercise: { kind: 'choose', prompt: T('In {Orai, pois o dia está perto}, {pois} means:'), options: [T('but'), T('or'), T('because')], answer: 2, explanation: T('It is at the start of the second clause and gives the reason for the command.') },
  exercises: [
    { kind: 'fill', prompt: T('Add the three-letter word of opposition: "Ele caiu, ___ não morreu" ("he fell but did not die").'), answer: 'mas', hint: T('Do not confuse it with the word of quantity.'), explanation: T('{mas} opposes two clauses; {mais} speaks of quantity.') },
    { kind: 'choose', prompt: T('In {Vinde, pois, e vede}, {pois} is equivalent to:'), options: [T('todavia'), T('porquanto'), T('portanto')], answer: 2, explanation: T('After the verb and between commas, {pois} concludes.') },
    { kind: 'match', prompt: T('Match the conjunction with its role.'), pairs: [{ a: 'ou', b: T('choosing') }, { a: 'porém', b: T('opposing') }, { a: 'porquanto', b: T('explaining') }, { a: 'portanto', b: T('concluding') }], answer: [0, 1, 2, 3], explanation: T('Each conjunction shows the relation between the two clauses.') },
  ],
};
