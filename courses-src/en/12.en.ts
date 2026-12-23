import { C, T, V } from '../shared.mts';

export default {
  id: 12,
  title: T('Verb + particle'),
  subtitle: T('put on, cast out, get up, come unto'),
  section: T('The sentence'),
  bibleRef: ['EPH.6.11', 'MRK.1.34', 'MAT.11.28'],
  body: C(`English joins a short verb to a particle, such as {on}, {out}, {up}, and makes a new verb. These are {phrasal verbs}.

## The meaning of the whole

Sometimes it is clear: {go out} "leave", {come in} "enter", {sit down} "take a seat". Other times it cannot be guessed: {give up} "stop trying", {find out} "discover". Learn the pair as one word.

## Pairs to start with

{put on} "dress in", {take off} "remove clothes", {get up} "leave one's bed", {wake up} "stop sleeping", {pick up} "lift", {go on} "continue", {look after} "care for".

The tense shows in the verb; the particle does not change: {she put on the coat}, {he got up}.

## In the Bible

The KJV has many: {cast out} "drive away", {rise up} "stand", {take up} "lift and carry", {lay down} "give up, set aside".

## Older prepositions

{unto} is today's {to}: {come unto me} is {come to me}. {upon} is {on}, and it is still used in a raised style. In the passive, {of} can stand for {by}: {am known of mine} is "my own know me".`),
  vocab: [
    V('put on', 'put on', 'to dress in'),
    V('take off', 'take off', 'to remove (clothes)'),
    V('get up', 'get up', 'to leave one\'s bed; to stand'),
    V('give up', 'give up', 'to stop trying'),
    V('find out', 'find out', 'to discover'),
    V('cast out', 'cast out', 'to drive away'),
    V('lay down', 'lay down', 'to give up, to set aside'),
    V('look after', 'look after', 'to care for'),
    V('unto', 'unto', 'to (older)'),
    V('rest', 'rest', 'relief from work'),
    V('armour', 'armour', 'metal clothing for battle'),
  ],
  rules: [
    { n: '1', text: T('Verb + particle is one unit: learn the meaning of the pair.') },
    { n: '2', text: T('The tense changes the verb, not the particle: {get up}, {got up}.') },
    { n: '3', text: T('In the KJV, {unto} matches {to}, and {upon} matches {on}.') },
  ],
  notes: [
    { label: T('The one-word verb'), text: T('Many pairs have a more formal synonym, of Latin origin: {go on} and {continue}, {find out} and {discover}. In conversation, the pair is more common.') },
  ],
  examples: [
    { text: 'Put on the whole armour of God', gloss: T('Dress in all the armour that God gives.') },
    { text: 'and cast out many devils', gloss: T('and he drove many evil spirits away') },
    { text: 'Come unto me, all ye that labour and are heavy laden, and I will give you rest', gloss: T('Come to me, all of you who are tired and weighed down, and I will let you rest.') },
    { text: 'She got up early and went out.', gloss: T('She left her bed early and then left the house.') },
  ],
  tables: [
    { caption: T('Common pairs'), head: [T('Pair'), T('Meaning'), T('Past')], rows: [['put on', T('dress in'), 'put on'], ['take off', T('remove'), 'took off'], ['get up', T('leave the bed'), 'got up'], ['give up', T('stop trying'), 'gave up'], ['find out', T('discover'), 'found out']] },
  ],
  exercise: { kind: 'choose', prompt: T('{He gave up} means:'), options: [T('he stopped trying'), T('he handed something over'), T('he went higher')], answer: 0, explanation: T('The pair has its own meaning, which is not the sum of {give} and {up}.') },
  exercises: [
    { kind: 'fill', prompt: T('Put in the past: "He ___ up at six yesterday" ({get up}).'), answer: 'got', hint: T('The vowel of the verb changes; the particle stays the same.'), explanation: T('{get} is irregular, with past {got}, and {up} does not change.') },
    { kind: 'choose', prompt: T('{Come unto me} is today:'), options: [T('Come to me.'), T('Come from me.'), T('Come with me.')], answer: 0, explanation: T('{unto} is the older form of {to} and shows direction.') },
    { kind: 'match', prompt: T('Match the pair with its opposite.'), pairs: [{ a: 'put on', b: 'take off' }, { a: 'go out', b: 'come in' }, { a: 'give up', b: 'go on' }, { a: 'stand up', b: 'sit down' }], answer: [0, 1, 2, 3], explanation: T('The particle often shows the movement, and each pair here has an opposite.') },
  ],
};
