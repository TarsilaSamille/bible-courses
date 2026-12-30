import { C, T, V } from '../shared.mts';

export default {
  id: 10,
  title: T('Word order'),
  subtitle: T('神はその光を見た (Kami wa sono hikari o mita)'),
  section: T('The sentence'),
  bibleRef: ['GEN.1.1', 'JHN.10.11'],
  body: C(`In English the usual order is subject, verb, object. In Japanese the verb comes last: subject, object, verb.

## An example

{イエスは弟子を見た} (Iesu wa deshi o mita) is, piece by piece, "Jesus / the disciple / saw".

## Particles hold the sentence together

Each noun has a particle behind it that tells its role. {は} (wa) shows whom we are talking about, {を} (o) shows what receives the action, {に} (ni) shows to whom or where to. That is why nouns can change places without changing roles. The verb stays at the end.

## To whom and what

Usually the receiver comes before the thing: {イエスは弟子にパンを与えた} (Iesu wa deshi ni pan o ataeta) "Jesus gave bread to the disciple".

## When and where

Time usually comes early in the sentence: {今日、イエスは町に来た} (kyō, Iesu wa machi ni kita) "today Jesus came to the town".

## Details come first

Everything that describes a noun stands in front of it: {神の子} (Kami no ko) "child of God", {この人} (kono hito) "this person".

## How to read

Find the verb at the end, then go back and look at the particle of each noun.`),
  vocab: [
    V('与える', '与える', 'ataeru, to give'),
    V('創造する', '創造する', 'sōzō suru, to create'),
    V('天', '天', 'ten, heaven'),
    V('地', '地', 'chi, earth'),
    V('羊', '羊', 'hitsuji, sheep'),
    V('家', '家', 'ie, house'),
    V('父', '父', 'chichi, father'),
    V('捨てる', '捨てる', 'suteru, to throw away, to abandon; to lay down (one\'s life)'),
  ],
  rules: [
    { n: '1', text: T('The verb closes the sentence.') },
    { n: '2', text: T('The particle comes after the noun and tells its role.') },
    { n: '3', text: T('What describes comes before what is described.') },
  ],
  notes: [
    { label: T('Honor in the verb'), text: T('In Genesis 1:1 the verb is {創造された} (sōzō sareta) "created", not just {創造した} (sōzō shita). The form with {された} (sareta) shows respect for God.') },
  ],
  examples: [
    { text: 'はじめに神は天と地とを創造された', translit: 'Hajime ni Kami wa ten to chi to o sōzō sareta.', gloss: T('In the beginning God created heaven and earth.') },
    { text: 'よい羊飼は、羊のために命を捨てる', translit: 'Yoi hitsujikai wa, hitsuji no tame ni inochi o suteru.', gloss: T('The good shepherd lays down his life for the sheep.') },
    { text: '父は子供に本を与えた。', translit: 'Chichi wa kodomo ni hon o ataeta.', gloss: T('The father gave the child a book.') },
  ],
  tables: [
    { caption: T('Piece by piece'), head: [T('Piece'), T('Reading'), T('Role')], rows: [['イエスは', 'Iesu wa', T('whom we talk about')], ['弟子に', 'deshi ni', T('to whom')], ['パンを', 'pan o', T('what is given')], ['与えた', 'ataeta', T('verb: gave')]] },
  ],
  exercise: { kind: 'choose', prompt: T('How do you say "Jesus saw the disciple"?'), options: [T('弟子はイエスを見た (deshi wa Iesu o mita)'), T('イエスは弟子を見た (Iesu wa deshi o mita)'), T('イエスは見た弟子を (Iesu wa mita deshi o)')], answer: 1, explanation: T('The one who is seen takes {を} (o), and the verb goes at the end. The option with {弟子は} (deshi wa) says that the disciple saw Jesus.') },
  exercises: [
    { kind: 'fill', prompt: T('"To eat bread": {パン} (pan) ___ {食べる} (taberu). One hiragana letter.'), answer: 'を', hint: T('It marks what receives the action.'), explanation: T('The bread receives the action of eating, so it takes {を} (o).') },
    { kind: 'choose', prompt: T('In {父は弟子に水を与えた} (chichi wa deshi ni mizu o ataeta), who receives the water?'), options: [T('the father'), T('the disciple'), T('nobody')], answer: 1, explanation: T('{に} (ni) marks the person to whom something is given.') },
    { kind: 'match', prompt: T('Match the particle with its role.'), pairs: [{ a: 'は (wa)', b: T('whom we talk about') }, { a: 'を (o)', b: T('what receives the action') }, { a: 'に (ni)', b: T('to whom it is given') }, { a: 'の (no)', b: T('the owner') }], answer: [0, 1, 2, 3], explanation: T('The particle comes right after the noun it belongs to.') },
  ],
};
