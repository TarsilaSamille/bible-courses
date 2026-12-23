import { C, T, V } from '../shared.mts';

export default {
  id: 4,
  title: T('The past: amou and amava'),
  subtitle: T('falou, falava; foi, era; veio, vinha'),
  section: T('The verb: form and tense'),
  bibleRef: ['JHN.3.16', 'JHN.1.4', 'JHN.1.11', '1CO.13.11'],
  body: C(`Portuguese tells the past mainly with two tenses. They do not differ in how long ago something happened, but in how the event is viewed.

## The perfect: a complete event

{amou} "loved", {recebeu} "received", {partiu} "left". The perfect past shows the action as a finished whole: {Deus amou o mundo} "God loved the world". It moves the story forward.

## The imperfect: background and habit

{amava}, {recebia}, {partia}. The imperfect past shows the action from inside, without telling its end. It serves for what was going on, for habit and for description: {falava como menino} "I used to talk like a child".

## The endings of the imperfect

{-ar} makes {-ava}: {falava}, {falávamos}. {-er} and {-ir} make {-ia}: {recebia}, {partia}. Few are irregular: {era} from {ser}, {tinha} from {ter}, {vinha} from {vir}, {punha} from {pôr} "put".

## Irregular perfects

{foi} "was; went", {esteve} "was", {teve} "had", {veio} "came", {fez} "did, made", {disse} "said", {viu} "saw", {deu} "gave". They are very common in narrative. {disse} is both "he said" and "I said".

## amamos

In Brazil, "we" is the same in the present and the perfect of regular verbs: {amamos} "we love, we loved", {recebemos}, {partimos}. The context decides. In Portugal the perfect in {-ar} has an accent: {amámos}.`),
  vocab: [
    V('mundo', 'mundo', 'world'),
    V('vida', 'vida', 'life'),
    V('menino', 'menino', 'boy, child'),
    V('falar', 'falar', 'to speak'),
    V('pôr', 'pôr', 'to put'),
    V('dar', 'dar', 'to give'),
    V('filho', 'filho', 'son'),
    V('ontem', 'ontem', 'yesterday'),
    V('sempre', 'sempre', 'always'),
    V('quando', 'quando', 'when'),
  ],
  rules: [
    { n: '1', text: T('Complete event: perfect. Background, habit, description: imperfect.') },
    { n: '2', text: T('Imperfect: {-ava} for {-ar}, {-ia} for {-er} and {-ir}.') },
    { n: '3', text: T('{-aram}, {-eram}, {-iram} are the "they" of the perfect: {amaram}, {receberam}, {partiram}.') },
  ],
  notes: [
    { label: T('foi: two verbs'), text: T('{foi} belongs to {ser} and to {ir}. {foi pastor} "he was a shepherd" is from {ser}; {foi para a casa} "he went to the house" is from {ir}.') },
  ],
  examples: [
    { text: 'Deus amou o mundo de tal maneira', gloss: T('God loved the world in such a way.') },
    { text: 'a vida era a luz dos homens', gloss: T('The life was the light of men.') },
    { text: 'Quando eu era menino, falava como menino', gloss: T('When I was a child, I talked like a child.') },
    { text: 'os seus não o receberam', gloss: T('His own did not receive him.') },
  ],
  tables: [
    { caption: T('The two pasts'), head: [T('Person'), T('falar, perfect'), T('falar, imperfect'), T('receber, perfect'), T('receber, imperfect')], rows: [['eu', 'falei', 'falava', 'recebi', 'recebia'], ['tu', 'falaste', 'falavas', 'recebeste', 'recebias'], ['ele, você', 'falou', 'falava', 'recebeu', 'recebia'], ['nós', 'falamos', 'falávamos', 'recebemos', 'recebíamos'], ['vós', 'falastes', 'faláveis', 'recebestes', 'recebíeis'], ['eles, vocês', 'falaram', 'falavam', 'receberam', 'recebiam']] },
    { caption: T('Perfect and imperfect of common verbs, with "he"'), head: [T('Verb'), T('Perfect'), T('Imperfect')], rows: [['ser', 'foi', 'era'], ['ter', 'teve', 'tinha'], ['vir', 'veio', 'vinha'], ['fazer', 'fez', 'fazia'], ['dizer', 'disse', 'dizia'], ['ver', 'viu', 'via']] },
  ],
  exercise: { kind: 'choose', prompt: T('{eles creram} shows:'), options: [T('an old habit'), T('a complete event'), T('a future event')], answer: 1, explanation: T('{-eram} is the "they" of the perfect. The habit would be {criam}.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in with the habit: "Ele sempre ___ aos pobres" (falar: "he always used to speak to the poor").'), answer: 'falava', hint: T('It is the imperfect.'), explanation: T('A past habit takes the imperfect, and {-ar} makes {-ava}.') },
    { kind: 'choose', prompt: T('In {Ontem ele foi para casa}, {foi} comes from:'), options: [T('ser'), T('ir'), T('ficar')], answer: 1, explanation: T('There is movement to a place, so it is the verb {ir}.') },
    { kind: 'match', prompt: T('Match the perfect with the imperfect of the same verb.'), pairs: [{ a: 'veio', b: 'vinha' }, { a: 'fez', b: 'fazia' }, { a: 'disse', b: 'dizia' }, { a: 'teve', b: 'tinha' }], answer: [0, 1, 2, 3], explanation: T('The pairs come from {vir}, {fazer}, {dizer} and {ter}.') },
  ],
};
