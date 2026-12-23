import { C, T, V } from '../shared.mts';

export default {
  id: 18,
  title: T('Pronouns'),
  subtitle: T('I, me, my, mine, myself'),
  section: T('Pronouns'),
  bibleRef: ['JHN.13.34', 'MAT.22.39', 'JHN.10.27'],
  body: C(`A pronoun changes its form according to its role in the sentence.

## Subject and object

{I}, {he}, {she}, {we}, {they} do the action. {me}, {him}, {her}, {us}, {them} receive the action or come after a preposition: {he loves them}, {with me}. {you} and {it} serve for both roles.

## The possessive looks at the owner

{his} is for a man, {her} for a woman, {its} for a thing or an animal. The word that follows does not matter: {her son}, {his mother}. Possessives have no plural: {my book}, {my books}.

On its own, with no noun after it, use {mine}, {yours}, {his}, {hers}, {ours}, {theirs}: {this is mine} "it belongs to me".

## Reflexives

{myself}, {yourself}, {himself}, {herself}, {itself} in the singular; {ourselves}, {yourselves}, {themselves} in the plural. They say that the action comes back to the subject: {he denied himself}. Between several people, use {one another} or {each other}: {love one another} "each of you love the others".

## Pointing words

Near: {this} for one, {these} for several. Far: {that} for one, {those} for several.`),
  vocab: [
    V('me', 'I', 'object form of I'),
    V('him', 'he', 'object form of he'),
    V('them', 'they', 'object form of they'),
    V('his', 'his', 'belonging to him'),
    V('her', 'her', 'belonging to her; object form of she'),
    V('mine', 'mine', 'belonging to me'),
    V('himself', 'himself', 'he, as the one acted upon'),
    V('these', 'this', 'the ones near here'),
    V('those', 'that', 'the ones over there'),
    V('neighbour', 'neighbour', 'person living near; fellow person'),
    V('deny', 'deny', 'to say no to'),
  ],
  rules: [
    { n: '1', text: T('Before the verb, {I, he, she, we, they}; after it, {me, him, her, us, them}.') },
    { n: '2', text: T('{his} and {her} agree with the owner, not with the thing.') },
    { n: '3', text: T('Reflexives: {-self} in the singular, {-selves} in the plural.') },
  ],
  notes: [
    { label: T('its and it\'s'), text: T('{its} is possessive: {the tree and its fruit}. {it\'s} is {it is} or {it has}: {it\'s good}.') },
  ],
  examples: [
    { text: 'That ye love one another; as I have loved you', gloss: T('Love each other in the way I have loved you.') },
    { text: 'Thou shalt love thy neighbour as thyself', gloss: T('Love the person near you as you love yourself.') },
    { text: 'and I know them, and they follow me', gloss: T('they are known to me, and they come after me') },
    { text: 'This book is mine; those books are hers.', gloss: T('This one belongs to me; the others belong to her.') },
  ],
  tables: [
    { caption: T('The five forms'), head: [T('Subject'), T('Object'), T('Before a noun'), T('On its own'), T('Reflexive')], rows: [['I', 'me', 'my', 'mine', 'myself'], ['you', 'you', 'your', 'yours', 'yourself, yourselves'], ['he', 'him', 'his', 'his', 'himself'], ['she', 'her', 'her', 'hers', 'herself'], ['it', 'it', 'its', T('(rare)'), 'itself'], ['we', 'us', 'our', 'ours', 'ourselves'], ['they', 'them', 'their', 'theirs', 'themselves']] },
  ],
  exercise: { kind: 'choose', prompt: T('Mary has a son. Which is right?'), options: [T('Mary and her son'), T('Mary and his son'), T('Mary and hers son')], answer: 0, explanation: T('The owner is {Mary}, so we use {her}. {hers} stands on its own, with no noun after it.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in with the right form of {they}: "He taught ___".'), answer: 'them', hint: T('It comes after the verb and receives the action.'), explanation: T('As the object of the verb, {they} changes its form: {them}.') },
    { kind: 'choose', prompt: T('Which sentence says that the book belongs to me?'), options: [T('The book is mine.'), T('The book is my.'), T('The book is me.')], answer: 0, explanation: T('With no noun after it, the possessive is {mine}; {my} needs a noun.') },
    { kind: 'match', prompt: T('Match the subject with the reflexive.'), pairs: [{ a: 'he', b: 'himself' }, { a: 'she', b: 'herself' }, { a: 'we', b: 'ourselves' }, { a: 'they', b: 'themselves' }], answer: [0, 1, 2, 3], explanation: T('In the plural, {-self} becomes {-selves}.') },
  ],
};
