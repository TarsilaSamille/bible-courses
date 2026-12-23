import { C, T, V } from '../shared.mts';

export default {
  id: 23,
  title: T('Prepositions'),
  subtitle: T('à, de, en, dans, sur, chez, pour'),
  section: T('Prepositions'),
  bibleRef: ['JHN.1.14', 'ROM.8.31', 'PSA.23.5', 'LUK.2.11'],
  body: C(`Prepositions link words and show place, time, purpose or company. You already know {à} and {de}; here are the other most common ones.

## Place

{dans} "in, inside": {dans la vallée} "in the valley". {sur} "on", {sous} "under", {devant} "in front of", {derrière} "behind", {entre} "between", {parmi} "among", {vers} "toward".

{chez} + person is "at the home of": {chez Pierre}, {chez moi} "at my home".

## Cities and countries

City: {à Jérusalem}. Feminine country: {en France}. Masculine country: {au Brésil}. The same word serves for "being in" and "going to".

## Time

{dans deux jours} is "two days from now". {en deux jours} is the time taken: "within two days". {avant} "before", {après} "after", {pendant} "during, for".

## Purpose, company, lack

{pour} "for, in order to", {avec} "with", {sans} "without", {contre} "against". {pour} and {sans} can take an infinitive: {pour vivre} "in order to live", {sans parler} "without speaking".`),
  vocab: [
    V('dans', 'dans', 'in, inside'),
    V('sur', 'sur', 'on'),
    V('sous', 'sous', 'under'),
    V('devant', 'devant', 'in front of'),
    V('derrière', 'derrière', 'behind'),
    V('parmi', 'parmi', 'among'),
    V('chez', 'chez', 'at the home of'),
    V('vers', 'vers', 'toward'),
    V('pour', 'pour', 'for, in order to'),
    V('contre', 'contre', 'against'),
    V('ville', 'ville', 'town, city'),
    V('vallée', 'vallée', 'valley'),
  ],
  rules: [
    { n: '1', text: T('City: {à}. Feminine country: {en}. Masculine country: {au}.') },
    { n: '2', text: T('{chez} goes with people, not with places.') },
    { n: '3', text: T('{dans} + time: from now. {en} + time: time taken.') },
  ],
  notes: [
    { label: T('Countries with a vowel'), text: T('A masculine country beginning with a vowel also takes {en}: {en Israël}. A plural country takes {aux}: {aux États-Unis} "in the United States".') },
  ],
  examples: [
    { text: 'elle a habité parmi nous', gloss: T('It lived among us.') },
    { text: 'Si Dieu est pour nous, qui sera contre nous?', gloss: T('If God is for us, who will be against us?') },
    { text: 'Tu dresses devant moi une table', gloss: T('You set a table before me.') },
    { text: 'dans la ville de David, il vous est né un Sauveur', gloss: T('In the city of David a Savior has been born to you.') },
  ],
  tables: [
    { caption: T('Place'), head: [T('Preposition'), T('Meaning'), T('Example')], rows: [['dans', T('inside'), 'dans la maison'], ['sur', T('on'), 'sur la table'], ['sous', T('under'), 'sous l’arbre'], ['devant', T('in front of'), 'devant la porte'], ['derrière', T('behind'), 'derrière la maison'], ['chez', T('at the home of'), 'chez mon père']] },
  ],
  exercise: { kind: 'choose', prompt: T('"At Peter\'s home" is:'), options: [T('dans Pierre'), T('en Pierre'), T('chez Pierre')], answer: 2, explanation: T('{chez} already contains the idea of home and goes with the person\'s name.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in: "Il va ___ France" ("he is going to France"; {France} is feminine).'), answer: 'en', hint: T('With {Brésil}, masculine, it would be {au}.'), explanation: T('A feminine country takes {en}, with no article, both for going and for being there.') },
    { kind: 'choose', prompt: T('"He will come two days from now" is:'), options: [T('Il viendra en deux jours'), T('Il viendra pendant deux jours'), T('Il viendra dans deux jours')], answer: 2, explanation: T('{dans} + time points to the future, counting from now.') },
    { kind: 'match', prompt: T('Match the opposites.'), pairs: [{ a: 'sur', b: 'sous' }, { a: 'devant', b: 'derrière' }, { a: 'avec', b: 'sans' }, { a: 'pour', b: 'contre' }], answer: [0, 1, 2, 3], explanation: T('{sur} and {sous} oppose above and below; {devant} and {derrière}, front and back.') },
  ],
};
