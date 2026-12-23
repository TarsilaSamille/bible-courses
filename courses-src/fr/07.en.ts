import { C, T, V } from '../shared.mts';

export default {
  id: 7,
  title: T('The plural of nouns'),
  subtitle: T('les eaux, les cieux, les yeux'),
  section: T('The noun'),
  bibleRef: ['GEN.1.1', 'PSA.23.2', 'PSA.121.1', 'JHN.10.27'],
  body: C(`The plural is marked in writing with {-s}, but that {-s} is not heard. What tells the ear is the article.

## The general rule

{la montagne}, {les montagnes} "the mountains". {la main}, {les mains} "the hands".

## No change

Nouns that already end in {-s}, {-x} or {-z} stay the same: {le fils}, {les fils}; {la voix} "the voice", {les voix}; {la brebis} "the sheep", {les brebis}; {le nez} "the nose", {les nez}.

## Plural in -x

{-eau} and nearly all nouns in {-eu} add {-x}: {les eaux}, {les troupeaux}, {le feu} "the fire", {les feux}. Some in {-ou} do too: {le genou} "the knee", {les genoux}. The others in {-ou} take {-s}: {les trous} "the holes".

## -al becomes -aux

{le cheval} "the horse", {les chevaux}; {le mal} "evil", {les maux}. There are a few exceptions, such as {les festivals}.

## Irregular ones

{l’œil} "the eye" makes {les yeux}. {le ciel} makes {les cieux} in the Bible and in elevated language.`),
  vocab: [
    V('montagne', 'montagne', 'mountain'),
    V('main', 'main', 'hand'),
    V('voix', 'voix', 'voice'),
    V('brebis', 'brebis', 'sheep, ewe'),
    V('feu', 'feu', 'fire'),
    V('genou', 'genou', 'knee'),
    V('cheval', 'cheval', 'horse'),
    V('mal', 'mal', 'evil'),
    V('yeux', 'œil', 'eyes'),
    V('cieux', 'ciel', 'heavens'),
    V('entendre', 'entendre', 'to hear'),
  ],
  rules: [
    { n: '1', text: T('General plural: {-s} written and silent.') },
    { n: '2', text: T('{-s}, {-x}, {-z} do not change; {-eau} adds {-x}; {-al} usually becomes {-aux}.') },
    { n: '3', text: T('{œil} makes {yeux}; {ciel} makes {cieux}.') },
  ],
  notes: [
    { label: T('Linking in the plural'), text: T('Before a vowel the {s} of {les} sounds like "z": {les yeux} is read "lay-zyuh", {les hommes} "lay-zom".') },
  ],
  examples: [
    { text: 'Dieu créa les cieux et la terre', gloss: T('God created the heavens and the earth.') },
    { text: 'Je lève mes yeux vers les montagnes', gloss: T('I lift my eyes toward the mountains.') },
    { text: 'Il me dirige près des eaux paisibles', gloss: T('He leads me beside the quiet waters.') },
    { text: 'Mes brebis entendent ma voix', gloss: T('My sheep hear my voice.') },
  ],
  tables: [
    { caption: T('Singular and plural'), head: [T('Ending'), 'Singular', 'Plural'], rows: [[T('general rule'), 'la main', 'les mains'], ['-s, -x, -z', 'la voix', 'les voix'], ['-eau', 'l’eau', 'les eaux'], ['-eu', 'le feu', 'les feux'], ['-al', 'le cheval', 'les chevaux'], [T('irregular'), 'l’œil', 'les yeux']] },
  ],
  exercise: { kind: 'choose', prompt: T('The plural of {le mal} is:'), options: [T('les mals'), T('les maux'), T('les males')], answer: 1, explanation: T('{mal} follows the {-al} rule: the plural is in {-aux}.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in: "le cheval, les ___" ("the horses").'), answer: 'chevaux', hint: T('Same rule as {mal}.'), explanation: T('The ending {-al} becomes {-aux}.') },
    { kind: 'choose', prompt: T('Which of these nouns does not change in the plural?'), options: [T('le feu'), T('la voix'), T('la main')], answer: 1, explanation: T('{voix} already ends in {-x}. {feu} makes {feux} and {main} makes {mains}.') },
    { kind: 'match', prompt: T('Match the singular with the plural.'), pairs: [{ a: 'œil', b: 'yeux' }, { a: 'ciel', b: 'cieux' }, { a: 'eau', b: 'eaux' }, { a: 'genou', b: 'genoux' }], answer: [0, 1, 2, 3], explanation: T('{œil} and {ciel} change the word; {eau} and {genou} only add {-x}.') },
  ],
};
