import { C, T, V } from '../shared.mts';

export default {
  id: 31,
  title: T('Reading: the storm, Mark 4:35-41'),
  subtitle: T('Peace, be still; there was a great calm'),
  section: T('Readings'),
  bibleRef: ['MRK.4.35-41'],
  body: C(`This short scene brings together almost everything we have seen. Read it first in the KJV and then look at the points below.

## Verses 35 and 36

{when the even was come}: {even} is "evening", and {was come} is a perfect with {be}, today {had come}. {he saith} is a present used to tell a story. {Let us pass over} is an invitation: "let's cross". {had sent away} is past perfect: first they sent the crowd off, then they left.

## Verses 37 and 38

{there arose a great storm}: {there} opens the sentence, and the subject {a great storm} comes after the verb. {arose} is the past of {arise}. {asleep} is an adjective, "sleeping". {carest thou not that we perish?} is today {don't you care that we are perishing?}.

## Verse 39

{Peace, be still} speaks to the sea with {be} in the base form: it is a command. {ceased} "stopped" is regular. {a great calm} takes {a} because it is something new in the story.

## Verses 40 and 41

{Why are ye so fearful?} already has today's order: {be} before the subject. {What manner of man is this} is "what kind of man is this". Notice {the wind and the sea obey him}: two subjects, a plural verb, and {obey} with no preposition.`),
  vocab: [
    V('storm', 'storm', 'violent wind and rain'),
    V('wind', 'wind', 'moving air'),
    V('wave', 'wave', 'moving ridge of water'),
    V('sea', 'sea', 'large body of salt water'),
    V('ship', 'ship', 'large boat'),
    V('asleep', 'asleep', 'sleeping'),
    V('perish', 'perish', 'to die, to be destroyed'),
    V('arose', 'arise', 'got up; came into being'),
    V('rebuke', 'rebuke', 'to speak sharply to'),
    V('calm', 'calm', 'stillness'),
    V('fearful', 'fearful', 'full of fear'),
    V('still', 'still', 'without movement or sound'),
  ],
  rules: [
    { n: '1', text: T('{was come} in the KJV is today {had come}.') },
    { n: '2', text: T('{there} + verb + subject brings something new into the scene.') },
    { n: '3', text: T('Two subjects joined by {and} take a plural verb: {the wind and the sea obey}.') },
  ],
  notes: [
    { label: T('Two meanings of still'), text: T('In {be still}, {still} is an adjective: "quiet, not moving". In {he is still here}, it is an adverb: "even now". The context decides.') },
  ],
  examples: [
    { text: 'And there arose a great storm of wind, and the waves beat into the ship', gloss: T('A violent wind came up, and water was coming into the boat.') },
    { text: 'Master, carest thou not that we perish?', gloss: T('Teacher, does it not matter to you that we are dying?') },
    { text: 'And the wind ceased, and there was a great calm', gloss: T('The wind stopped, and everything became very quiet.') },
    { text: 'What manner of man is this, that even the wind and the sea obey him?', gloss: T('Who can this man be, if even wind and sea do what he says?') },
  ],
  tables: [
    { caption: T('From the KJV to today\'s English'), head: ['KJV', T('Today')], rows: [['when the even was come', 'when evening had come'], ['he saith unto them', 'he says to them'], ['carest thou not?', 'don\'t you care?'], ['why are ye so fearful?', 'why are you so afraid?'], ['ye have no faith', 'you have no faith']] },
  ],
  exercise: { kind: 'choose', prompt: T('In {there arose a great storm}, the subject is:'), options: [T('there'), T('a great storm'), T('arose')], answer: 1, explanation: T('{there} just opens the sentence; what came up was the storm.') },
  exercises: [
    { kind: 'fill', prompt: T('Write it with today\'s verb: "he ___ to them" (KJV: {he saith unto them}).'), answer: 'says', hint: T('Keep the present, with today\'s ending.'), explanation: T('{saith} is the older present of {say} for {he}; today it is {says}.') },
    { kind: 'choose', prompt: T('In {Peace, be still}, the word {still} is:'), options: [T('"even now"'), T('"quiet, not moving"'), T('"in spite of that"')], answer: 1, explanation: T('After {be}, in the command to the sea, {still} is an adjective.') },
    { kind: 'match', prompt: T('Match the form with its name.'), pairs: [{ a: 'had sent away', b: T('past perfect') }, { a: 'ceased', b: T('past simple') }, { a: 'be still', b: T('command') }, { a: 'they obey', b: T('present') }], answer: [0, 1, 2, 3], explanation: T('{had} + participle looks further back; {-ed} tells the event; the base form without a subject commands; {obey}, with a plural subject, is present.') },
  ],
};
