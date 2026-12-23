import { C, T, V } from '../shared.mts';

export default {
  id: 23,
  title: T('Prefixes that change the meaning'),
  subtitle: T('писать: описать, подписать, переписать'),
  section: T('The verb: prefixes and derived forms'),
  bibleRef: ['JHN.19.22', 'JHN.5.24', 'MAT.13.3'],
  body: C(`A prefix may simply give the perfective partner, as in {написать}. Often it does more: it creates a verb with a new meaning.

## The family of {писать}

{описать} is "to describe", {подписать} is "to sign", {записать} is "to note down", {переписать} is "to copy, rewrite". All are perfective.

## The new imperfective

A verb with a new meaning needs its own partner. It usually comes from a suffix such as {-ыва-}: {описать}, {описывать}; {подписать}, {подписывать}; {переписать}, {переписывать}.

## What the prefixes suggest

{вы-} outwards: {выйти} "to go out". {в-} inwards: {войти} "to go in". {пере-} to the other side, or again: {перейти} "to cross, pass over". {до-} up to the end: {дойти} "to reach". {от-} away: {отойти} "to move away". {воз-} or {вос-} upwards: {воскреснуть} "to rise from the dead".

These are clues, not fixed rules: the exact meaning is confirmed in the dictionary. Even so, they help you guess a new verb while reading.`),
  vocab: [
    V('описать', 'описать', 'to describe'),
    V('подписать', 'подписать', 'to sign'),
    V('записать', 'записать', 'to note down'),
    V('переписать', 'переписать', 'to copy, rewrite'),
    V('перейти', 'перейти', 'to cross, pass over'),
    V('дойти', 'дойти', 'to reach'),
    V('отойти', 'отойти', 'to move away'),
    V('сеятель', 'сеятель', 'sower'),
    V('сеять', 'сеять', 'to sow'),
  ],
  rules: [
    { n: '1', text: T('A prefix on a simple verb: as a rule, a perfective verb.') },
    { n: '2', text: T('New meaning, new partner: {описать}, {описывать}.') },
    { n: '3', text: T('{в-} in, {вы-} out, {пере-} across, {от-} away.') },
  ],
  notes: [
    { label: T('The family of {идти}'), text: T('Here the imperfective partner does not use {-ыва-} but {-ходить}: {войти}, {входить}; {перейти}, {переходить}.') },
  ],
  examples: [
    { text: 'что я написал, то написал', translit: 'chto ya napisal, to napisal', gloss: T('What I have written, I have written.') },
    { text: 'перешел от смерти в жизнь', translit: 'pereshel ot smerti v zhizn’', gloss: T('He has passed from death into life.') },
    { text: 'вот, вышел сеятель сеять', translit: 'vot, vɨshel seyatel’ seyat’', gloss: T('Behold, the sower went out to sow.') },
  ],
  tables: [
    { caption: T('The family of писать'), head: [T('Perfective'), T('Imperfective'), T('Meaning')], rows: [['написать', 'писать', T('to write')], ['описать', 'описывать', T('to describe')], ['подписать', 'подписывать', T('to sign')], ['записать', 'записывать', T('to note down')], ['переписать', 'переписывать', T('to copy, rewrite')]] },
  ],
  exercise: { kind: 'choose', prompt: T('{описывать} is:'), options: [T('the perfective of {писать}'), T('the past of {описать}'), T('the imperfective of {описать}')], answer: 2, explanation: T('The suffix {-ыва-} makes the imperfective partner of a verb with a prefix.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in with the perfective "to sign": "Он хочет ___ письмо" ("He wants to sign the letter").'), answer: 'подписать', hint: T('Infinitive from the family of {писать}.'), explanation: T('{под-} is "under": whoever signs writes underneath.') },
    { kind: 'choose', prompt: T('In {перейти}, the prefix suggests:'), options: [T('coming out from inside'), T('going up'), T('going over to the other side')], answer: 2, explanation: T('{пере-} indicates crossing. Going out is {вы-}.') },
    { kind: 'match', prompt: T('Match the verb with its meaning.'), pairs: [{ a: 'описать', b: T('to describe') }, { a: 'записать', b: T('to note down') }, { a: 'переписать', b: T('to copy') }, { a: 'подписать', b: T('to sign') }], answer: [0, 1, 2, 3], explanation: T('The root is the same; the prefix brings the new meaning.') },
  ],
};
