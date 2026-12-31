import { C, T, V } from '../shared.mts';

export default {
  id: 18,
  title: T('The future'),
  subtitle: T('je parlerai, il viendra, nous serons'),
  section: T('Verbs'),
  bibleRef: ['PSA.23.6', 'MAT.22.39', 'MAT.5.8', 'LUK.15.18'],
  body: C(`The French future is one word: the infinitive plus an ending that comes from the verb "to have", {avoir}.

## The form

{parler} gives {je parlerai}, {tu parleras}, {il parlera}, {nous parlerons}, {vous parlerez}, {ils parleront}. Verbs in {-re} lose the {-e}: {rendre}, {je rendrai}.

## Irregular roots

The endings are the same, but the root changes: {être}, {je serai}; {avoir}, {j’aurai}; {aller}, {j’irai}; {faire}, {je ferai}; {venir}, {je viendrai}; {voir}, {je verrai}; {pouvoir}, {je pourrai}; {vouloir}, {je voudrai}; {savoir}, {je saurai}; {devoir}, {je devrai}.

## Two futures

{je vais parler} is more common in conversation for something near. {je parlerai} serves for promises and predictions, and dominates in the Bible.

The future also gives solemn commands: {Tu aimeras ton prochain} "You shall love your neighbor".

## After quand

If the sentence is about the future, {quand} takes the future: {quand il viendra} "when he comes". English uses the present here.`),
  vocab: [
    V('habiter', 'habiter', 'to live (in a place)'),
    V('prochain', 'prochain', 'neighbor; next'),
    V('promesse', 'promesse', 'promise'),
    V('manquer', 'manquer', 'to be missing, to lack'),
    V('suivre', 'suivre', 'to follow'),
    V('boire', 'boire', 'to drink'),
    V('donner', 'donner', 'to give'),
    V('régner', 'régner', 'to reign'),
    V('règne', 'règne', 'reign, kingdom'),
    V('fin', 'fin', 'end'),
  ],
  rules: [
    { n: '1', text: T('Infinitive + {-ai}, {-as}, {-a}, {-ons}, {-ez}, {-ont}.') },
    { n: '2', text: T('Irregular verbs: only the root changes, and it ends in {r}.') },
    { n: '3', text: T('{quand} + future, when speaking of what is to come.') },
  ],
  notes: [
    { label: T('si takes no future'), text: T('With {si} "if", the condition stays in the present: {si tu crois, tu verras} "if you believe, you will see". The future goes only in the other part.') },
  ],
  examples: [
    { text: 'j’habiterai dans la maison de l’Éternel', gloss: T('I will live in the house of the Eternal.') },
    { text: 'Tu aimeras ton prochain comme toi-même', gloss: T('You shall love your neighbor as yourself.') },
    { text: 'Je me lèverai, j’irai vers mon père', gloss: T('I will get up, I will go to my father.') },
    { text: 'ils verront Dieu', gloss: T('They will see God.') },
  ],
  tables: [
    { caption: T('Future'), head: [T('Person'), 'parler', 'être', 'avoir', 'aller'], rows: [['je, j’', 'parlerai', 'serai', 'aurai', 'irai'], ['tu', 'parleras', 'seras', 'auras', 'iras'], ['il, elle', 'parlera', 'sera', 'aura', 'ira'], ['nous', 'parlerons', 'serons', 'aurons', 'irons'], ['vous', 'parlerez', 'serez', 'aurez', 'irez'], ['ils, elles', 'parleront', 'seront', 'auront', 'iront']] },
  ],
  exercise: { kind: 'choose', prompt: T('"He will come" is:'), options: [T('il viendra'), T('il venira'), T('il vient')], answer: 0, explanation: T('The future root of {venir} is {viendr-}. {il vient} is present.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in: "Ils ___ libres" (être, future).'), answer: 'seront', hint: T('The root is the same as in {je serai}.'), explanation: T('Root {ser-} plus the "they" ending, {-ont}.') },
    { kind: 'choose', prompt: T('"When he comes, I will speak" is:'), options: [T('Quand il viendra, je parlerai'), T('Quand il venait, je parlerai'), T('Quand il viendra, je parlais')], answer: 0, explanation: T('Both events are in the future, and here {quand} takes the future.') },
    { kind: 'match', prompt: T('Match the form with the infinitive.'), pairs: [{ a: 'aurai', b: 'avoir' }, { a: 'irai', b: 'aller' }, { a: 'ferai', b: 'faire' }, { a: 'verrai', b: 'voir' }], answer: [0, 1, 2, 3], explanation: T('The ending {-ai} is regular; what you learn is the root.') },
  ],
};
