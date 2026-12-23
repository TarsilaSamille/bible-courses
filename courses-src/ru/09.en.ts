import { C, T, V } from '../shared.mts';

export default {
  id: 9,
  title: T('What chooses the case'),
  subtitle: T('верить Богу, без любви, к Отцу'),
  section: T('The cases'),
  bibleRef: ['JHN.14.6', 'MAT.12.30', 'MAT.6.24'],
  body: C(`The case is not free. Most of the time a verb or a preposition demands it.

## Verbs

{любить} (lyubit’) "to love" and {знать} (znat’) "to know" take the accusative. {верить} (verit’) "to believe", {служить} (sluzhit’) "to serve" and {помогать} (pomogat’) "to help" take the dative: {верить Богу} (verit’ Bogu) "to believe God". {бояться} (boyat’sya) "to fear" takes the genitive: {бояться зла} (boyat’sya zla) "to fear evil".

## Prepositions

{без} (bez) "without", {от} (ot) "from", {из} (iz) "out of", {до} (do) "until" and {у} (u) "by, at" take the genitive. {к} (k) "to, towards" takes the dative. {через} (cherez) "through" takes the accusative.

{с} (s) "with" takes the instrumental: {с миром} (s mirom) "with peace". {о} (o) "about" takes the prepositional: {о слове} (o slove) "about the word".

## {в} and {на}: place or destination

For place, the prepositional: {в доме} (v dome) "in the house". For destination, the accusative: {в дом} (v dom) "into the house". The same holds for {на} (na) "on".

## Soft endings

Words with a soft consonant at the end change {а} to {я}, {у} to {ю}, {ы} to {и}. Feminine nouns in {-ь} have a pattern of their own.`),
  vocab: [
    V('любить', 'любить', 'to love'),
    V('верить', 'верить', 'to believe'),
    V('служить', 'служить', 'to serve'),
    V('помогать', 'помогать', 'to help'),
    V('бояться', 'бояться', 'to fear'),
    V('без', 'без', 'without'),
    V('от', 'от', 'from'),
    V('к', 'к', 'to, towards'),
    V('через', 'через', 'through'),
    V('с', 'с', 'with'),
    V('на', 'на', 'on'),
    V('дождь', 'дождь', 'rain'),
  ],
  rules: [
    { n: '1', text: T('Learn verbs and prepositions together with the case they take.') },
    { n: '2', text: T('{в} and {на}: prepositional for place, accusative for destination.') },
    { n: '3', text: T('{верить} and {служить} take the dative.') },
  ],
  notes: [
    { label: T('A supporting vowel'), text: T('Before certain groups of consonants the preposition gains {о}: {ко Мне} (ko Mne) "to me", {во тьме} (vo t’me) "in the darkness", {со Мною} (so Mnoyu) "with me". The case does not change.') },
  ],
  examples: [
    { text: 'никто не приходит к Отцу, как только через Меня', translit: 'nikto ne prikhodit k Ottsu, kak tol’ko cherez Menya', gloss: T('No one comes to the Father except through me.') },
    { text: 'Кто не со Мною, тот против Меня', translit: 'Kto ne so Mnoyu, tot protiv Menya', gloss: T('Whoever is not with me is against me.') },
    { text: 'Не можете служить Богу и маммоне', translit: 'Ne mozhete sluzhit’ Bogu i mammone', gloss: T('You cannot serve God and mammon.') },
  ],
  tables: [
    { caption: T('Soft endings in the singular'), head: [T('Case'), T('Masculine'), T('Feminine -я'), T('Feminine -ь')], rows: [[T('nominative'), 'дождь', 'земля', 'жизнь'], [T('genitive'), 'дождя', 'земли', 'жизни'], [T('dative'), 'дождю', 'земле', 'жизни'], [T('accusative'), 'дождь', 'землю', 'жизнь'], ['instrumental', 'дождём', 'землёй', 'жизнью'], [T('prepositional'), 'дожде', 'земле', 'жизни']] },
  ],
  exercise: { kind: 'choose', prompt: T('"He went into the house": which form gives the destination?'), options: [T('в дом'), T('в доме'), T('из дома')], answer: 0, explanation: T('Movement into a place takes {в} with the accusative. {в доме} gives only the place.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in with {Бог}: "верить ___" ("to believe God").'), answer: 'Богу', hint: T('{верить} takes the dative.'), explanation: T('The masculine dative ends in {-у}.') },
    { kind: 'choose', prompt: T('Which form comes after {без} "without"?'), options: [T('веры'), T('веру'), T('верой')], answer: 0, explanation: T('{без} takes the genitive: {без веры} "without faith".') },
    { kind: 'match', prompt: T('Match the preposition with the case it takes.'), pairs: [{ a: T('от "from"'), b: T('genitive') }, { a: T('к "towards"'), b: T('dative') }, { a: T('через "through"'), b: T('accusative') }, { a: T('с "with"'), b: 'instrumental' }], answer: [0, 1, 2, 3], explanation: T('Each preposition brings its case, and the end of the noun confirms it.') },
  ],
};
