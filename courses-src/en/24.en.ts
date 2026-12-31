import { C, T, V } from '../shared.mts';

export default {
  id: 24,
  title: T('The forms of the verb'),
  subtitle: T('speak, speaks, spoke, spoken, speaking'),
  section: T('The verb'),
  bibleRef: ['JHN.10.11', 'PSA.23.5', 'JHN.7.46'],
  body: C(`Most English verbs have up to five forms. With them and the helping verbs we build all the tenses.

## The five

Base: {speak}. With {-s}: {speaks}. Past: {spoke}. Participle, which goes with {have} and in the passive: {spoken}. Form in {-ing}: {speaking}. In regular verbs past and participle are the same: {called}, {called}. {be} is the verb with the most forms.

## Families of irregular verbs

Three different vowels: {sing}, {sang}, {sung}; {begin}, {began}, {begun} "start".

Past and participle the same: {bring}, {brought}, {brought} "carry here"; {keep}, {kept}, {kept}; {find}, {found}, {found}.

All three the same: {put}, {put}, {put}; {let}, {let}, {let} "allow".

Participle the same as the base: {come}, {came}, {come}; {run}, {ran}, {run}.

Participle in {-en} or {-n}: {give}, {gave}, {given}; {know}, {knew}, {known}.

## Writing -ing

A silent {e} drops: {make}, {making}. {see} and {be} keep their {e}: {seeing}, {being}. If the verb ends in one vowel + one consonant, with the stress at the end, the consonant doubles: {run}, {running}. {ie} becomes {y}: {lie}, {lying}.`),
  vocab: [
    V('speak', 'speak', 'to say words, to talk'),
    V('sing', 'sing', 'to make music with the voice'),
    V('begin', 'begin', 'to start'),
    V('bring', 'bring', 'to carry here'),
    V('keep', 'keep', 'to hold on to'),
    V('find', 'find', 'to discover, to come upon'),
    V('put', 'put', 'to place'),
    V('let', 'let', 'to allow'),
    V('run', 'run', 'to move fast on foot'),
    V('lie', 'lie', 'to rest flat'),
  ],
  rules: [
    { n: '1', text: T('The past stands alone: {he spoke}. The participle needs a helping verb: {he has spoken}.') },
    { n: '2', text: T('Learn an irregular verb in three forms: {sing}, {sang}, {sung}.') },
    { n: '3', text: T('{-ing}: a silent {e} drops; the consonant doubles in {running}.') },
  ],
  notes: [
    { label: T('Older verb forms'), text: T('In the KJV, {-est} goes with {thou} and {-eth} with {he}, {she}, {it}, for any ordinary verb: {thou preparest}, {he giveth}. {spake} is {spoke}, {bare} is {bore} "gave birth to, carried", and {gat} is {got}.') },
  ],
  examples: [
    { text: 'the good shepherd giveth his life for the sheep', gloss: T('The good shepherd gives up his life to save the sheep.') },
    { text: 'Thou preparest a table before me', gloss: T('You make a meal ready for me.') },
    { text: 'Never man spake like this man', gloss: T('No one has ever spoken like him.') },
    { text: 'They have begun to sing.', gloss: T('Their singing has started.') },
  ],
  tables: [
    { caption: T('Irregular verbs by family'), head: ['Base', T('Past'), T('Participle'), '-ing'], rows: [['sing', 'sang', 'sung', 'singing'], ['bring', 'brought', 'brought', 'bringing'], ['put', 'put', 'put', 'putting'], ['run', 'ran', 'run', 'running'], ['write', 'wrote', 'written', 'writing']] },
  ],
  exercise: { kind: 'choose', prompt: T('Which sentence is right?'), options: [T('She has sung.'), T('She has sang.'), T('She sung yesterday.')], answer: 0, explanation: T('With {has} goes the participle {sung}; alone, in the past, goes {sang}.') },
  exercises: [
    { kind: 'fill', prompt: T('Write the -ing form of {make}: ___'), answer: 'making', hint: T('The last letter is silent.'), explanation: T('The silent {e} drops before {-ing}.') },
    { kind: 'choose', prompt: T('Which verb is the same in all three forms?'), options: [T('put'), T('run'), T('keep')], answer: 0, explanation: T('{put}, {put}, {put}. But {run} has the past {ran}, and {keep} has {kept}.') },
    { kind: 'match', prompt: T('Match the past with the participle.'), pairs: [{ a: 'began', b: 'begun' }, { a: 'came', b: 'come' }, { a: 'brought', b: 'brought' }, { a: 'knew', b: 'known' }], answer: [0, 1, 2, 3], explanation: T('In {come} the participle goes back to the base; in {bring} it is the same as the past.') },
  ],
};
