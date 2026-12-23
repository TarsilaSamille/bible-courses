import { C, T, V } from '../shared.mts';

export default {
  id: 27,
  title: T('Possessives'),
  subtitle: T('mon âme, ta parole, leurs yeux, le mien'),
  section: T('Pronouns'),
  bibleRef: ['PSA.23.3', 'MAT.22.37', 'JHN.17.17', 'LUK.15.31'],
  body: C(`The possessive agrees with the thing possessed, not with the owner.

## Before the noun

{mon père}, {ma mère}, {mes frères} "my". In the same way {ton}, {ta}, {tes} "your" and {son}, {sa}, {ses} "his, her, its". {notre} "our" and {votre} "your" serve both genders, with the plurals {nos} and {vos}. {leur} "their" has the plural {leurs}.

## Before a vowel

{ma}, {ta} and {sa} become {mon}, {ton} and {son} before a vowel or silent {h}, even with a feminine noun: {mon âme} "my soul", {ton amie}.

## His or her

{son livre} can be "his book" or "her book": only the gender of the book counts. For more than one owner, {leur livre}.

## Without the noun

{le mien} "mine", {la mienne}, {les miens}, {les miennes}; {le tien}, {le sien}; {le nôtre}, {le vôtre}, {le leur}. Here the article is required.

## Belonging to someone

{être à} shows the owner: {ce livre est à moi} "this book is mine".`),
  vocab: [
    V('mon', 'mon', 'my'),
    V('ton', 'ton', 'your'),
    V('son', 'son', 'his, her, its'),
    V('notre', 'notre', 'our'),
    V('votre', 'votre', 'your'),
    V('leur', 'leur', 'their'),
    V('mien', 'mien', 'mine'),
    V('pensée', 'pensée', 'thought'),
    V('bâton', 'bâton', 'staff, stick'),
    V('restaurer', 'restaurer', 'to restore'),
  ],
  rules: [
    { n: '1', text: T('It agrees with the thing: {mon}, {ma}, {mes}.') },
    { n: '2', text: T('Feminine before a vowel: {mon}, {ton}, {son}.') },
    { n: '3', text: T('One owner: {son}, {sa}, {ses}. Several owners: {leur}, {leurs}.') },
  ],
  notes: [
    { label: T('The accent of nôtre'), text: T('{notre} before a noun has no accent: {notre pain}. {le nôtre} "ours", without the noun, takes a circumflex. The same with {votre} and {le vôtre}.') },
  ],
  examples: [
    { text: 'Il restaure mon âme', gloss: T('He restores my soul.') },
    { text: 'de tout ton cœur, de toute ton âme, et de toute ta pensée', gloss: T('With all your heart, with all your soul and with all your thought.') },
    { text: 'ta parole est la vérité', gloss: T('Your word is the truth.') },
    { text: 'tout ce que j’ai est à toi', gloss: T('All that I have is yours.') },
  ],
  tables: [
    { caption: T('Possessives'), head: [T('Owner'), T('Masculine'), T('Feminine'), 'Plural', T('Without the noun')], rows: [['je', 'mon', 'ma', 'mes', 'le mien'], ['tu', 'ton', 'ta', 'tes', 'le tien'], ['il, elle', 'son', 'sa', 'ses', 'le sien'], ['nous', 'notre', 'notre', 'nos', 'le nôtre'], ['vous', 'votre', 'votre', 'vos', 'le vôtre'], ['ils, elles', 'leur', 'leur', 'leurs', 'le leur']] },
  ],
  exercise: { kind: 'choose', prompt: T('"My soul" is:'), options: [T('mon âme'), T('ma âme'), T('mes âme')], answer: 0, explanation: T('{âme} is feminine, but it begins with a vowel: use {mon}.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in: "Paul aime ___ sœur" ("Paul loves his sister").'), answer: 'sa', hint: T('{sœur} is feminine and begins with a consonant.'), explanation: T('The owner is a man, but the possessive follows {sœur}.') },
    { kind: 'choose', prompt: T('"Their house" is:'), options: [T('leur maison'), T('leurs maison'), T('sa maison')], answer: 0, explanation: T('Several owners, one house: {leur} stays singular. {sa} is for one owner.') },
    { kind: 'match', prompt: T('Match the noun phrase with the form without the noun.'), pairs: [{ a: 'mon livre', b: 'le mien' }, { a: 'ma maison', b: 'la mienne' }, { a: 'mes frères', b: 'les miens' }, { a: 'mes sœurs', b: 'les miennes' }], answer: [0, 1, 2, 3], explanation: T('The gender and number of the thing are still visible in {le mien} and its forms.') },
  ],
};
