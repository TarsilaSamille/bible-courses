import { C, T, V } from '../shared.mts';

export default {
  id: 37,
  title: T('Reading: the lost son'),
  subtitle: T('Lc 15.11-24'),
  section: T('Readings'),
  bibleRef: ['LUK.15.11-24'],
  body: C(`This story brings together almost everything seen about verbs. The narrator uses one past, and the characters use another.

## The setting and the events (v. 11-16)

{Un homme avait deux fils}: imperfect, the setting. Then come the events in the {passé simple}: {partit}, {dissipa}, {survint}, {commença}, {alla}. {personne ne lui en donnait} goes back to the imperfect: day after day, no one gave him any. {en} is the {carouges}, the pigs' food.

## What he thinks (v. 17-19)

{je meurs de faim!} is present. The plans are in the future: {Je me lèverai, j’irai}, {je lui dirai}. The confession uses the past of speech: {j’ai péché contre le ciel et contre toi}. {traite-moi} is imperative.

## The father (v. 20-24)

{Comme il était encore loin} gives the setting; {son père le vit}, {il courut} are the events. The commands are {vous} forms, to the servants: {Apportez}, {mettez-lui}, {Amenez}, {tuez-le}. In {mettez-lui un anneau au doigt}, {lui} is "on him, to him".

{mon fils que voici était mort, et il est revenu à la vie}: the imperfect says what state he was in, and the {passé composé} what happened.`),
  vocab: [
    V('dissiper', 'dissiper', 'to squander'),
    V('famine', 'famine', 'famine'),
    V('survenir', 'survenir', 'to come about suddenly'),
    V('digne', 'digne', 'worthy'),
    V('robe', 'robe', 'robe, dress'),
    V('anneau', 'anneau', 'ring'),
    V('doigt', 'doigt', 'finger'),
    V('soulier', 'soulier', 'shoe'),
    V('veau', 'veau', 'calf'),
    V('gras', 'gras', 'fat'),
    V('perdu', 'perdre', 'lost'),
    V('retrouver', 'retrouver', 'to find again'),
  ],
  rules: [
    { n: '1', text: T('Narrator: {passé simple} for events, imperfect for the setting.') },
    { n: '2', text: T('Characters who speak: {passé composé}, present, future, imperative.') },
    { n: '3', text: T('{le} is a direct object, {lui} is "to him": {tuez-le}, {mettez-lui}.') },
  ],
  notes: [
    { label: T('que voici'), text: T('{voici} shows something near: "here is". {mon fils que voici} is "this son of mine, who is here". You will hear {voici mon fils} "here is my son" more often.') },
  ],
  examples: [
    { text: 'une grande famine survint dans ce pays', gloss: T('A great famine came upon that country.') },
    { text: 'je ne suis plus digne d’être appelé ton fils', gloss: T('I am no longer worthy to be called your son.') },
    { text: 'mettez-lui un anneau au doigt, et des souliers aux pieds', gloss: T('Put a ring on his finger and shoes on his feet.') },
    { text: 'il était perdu, et il est retrouvé', gloss: T('He was lost, and he is found.') },
  ],
  tables: [
    { caption: T('The verbs of the story'), head: [T('Form'), T('Infinitive'), T('Tense')], rows: [['avait', 'avoir', T('imperfect')], ['partit', 'partir', 'passé simple'], ['irai', 'aller', T('future')], ['ai péché', 'pécher', 'passé composé'], ['courut', 'courir', 'passé simple'], ['apportez', 'apporter', T('imperative')]] },
  ],
  exercise: { kind: 'choose', prompt: T('In {Un homme avait deux fils}, the imperfect serves to:'), options: [T('give an order'), T('present the setting'), T('announce the future')], answer: 1, explanation: T('The situation already existed when the events in the {passé simple} begin.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in: "Je me lèverai, j’___ vers mon père" (aller, future).'), answer: 'irai', hint: T('The root does not look like the infinitive.'), explanation: T('{aller} makes its future with the root {ir-}.') },
    { kind: 'choose', prompt: T('Who receives the commands {Apportez} and {Amenez}?'), options: [T('the younger son'), T('the servants'), T('the elder son')], answer: 1, explanation: T('Verse 22 says {le père dit à ses serviteurs}, and the verb is a {vous} form because they are several.') },
    { kind: 'match', prompt: T('Match the form with the infinitive.'), pairs: [{ a: 'vit', b: 'voir' }, { a: 'meurs', b: 'mourir' }, { a: 'mettez', b: 'mettre' }, { a: 'dirai', b: 'dire' }], answer: [0, 1, 2, 3], explanation: T('{vit} is {passé simple}, {meurs} is present, {mettez} is imperative and {dirai} is future.') },
  ],
};
