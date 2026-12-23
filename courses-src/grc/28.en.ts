import { C, T, V } from '../shared.mts';

export default {
  id: 28,
  title: T('Numbers and time'),
  subtitle: T('εἷς, δύο, τρεῖς; νυκτός; ὥρα τρίτη'),
  section: T('The sentence'),
  bibleRef: ['MRK.12.29', 'JHN.2.1', 'JHN.3.2', 'MAT.4.2', 'MRK.15.25'],
  body: C(`The first numbers change their form; the others, up to one hundred, are nearly all fixed.

## One, two, three

"One" has three genders: {εἷς}, {μία}, {ἕν}. Watch the marks: {εἷς} "one", {εἰς} "into"; {ἕν} "one", {ἐν} "in". {δύο} "two" changes only in the dative, {δυσίν}. {τρεῖς} "three" has the neuter {τρία}. From {οὐδέ} "nor" and {εἷς} comes {οὐδείς}, {οὐδεμία}, {οὐδέν} "no one, none, nothing".

## Case marks time

The genitive tells the period within which something happens: {νυκτός} "by night". The dative tells when: {τῇ ἡμέρᾳ τῇ τρίτῃ} "on the third day". The accusative tells how long: {ἡμέρας τεσσεράκοντα} "for forty days".

## The hours

The twelve hours of the day were counted from sunrise. The third hour is about nine in the morning; the sixth, about noon; the ninth, about three in the afternoon. These are approximate, because daylight varies with the season.`),
  vocab: [
    V('εἷς', 'εἷς', 'one'),
    V('δύο', 'δύο', 'two'),
    V('τρεῖς', 'τρεῖς', 'three'),
    V('πέντε', 'πέντε', 'five'),
    V('ἑπτά', 'ἑπτά', 'seven'),
    V('δέκα', 'δέκα', 'ten'),
    V('δώδεκα', 'δώδεκα', 'twelve'),
    V('πρῶτος', 'πρῶτος', 'first'),
    V('δεύτερος', 'δεύτερος', 'second'),
    V('γάμος', 'γάμος', 'wedding'),
    V('νηστεύω', 'νηστεύω', 'to fast'),
  ],
  rules: [
    { n: '1', text: T('Time in the genitive: within. In the dative: when. In the accusative: how long.') },
    { n: '2', text: T('{εἷς}, {μία}, {ἕν} agrees with the noun.') },
    { n: '3', text: T('Ordinals decline like {ἀγαθός} or {ἅγιος}: {τρίτος}, {τρίτη}, {τρίτον}.') },
  ],
  notes: [
    { label: T('Counting the first day too'), text: T('In ancient counting it was common to include the starting day. So {τῇ ἡμέρᾳ τῇ τρίτῃ} may correspond to what we call "two days later".') },
  ],
  examples: [
    { text: 'κύριος ὁ θεὸς ἡμῶν κύριος εἷς ἐστιν', translit: 'kyrios ho theos hēmōn kyrios heis estin', gloss: T('The Lord our God is one Lord.') },
    { text: 'τῇ ἡμέρᾳ τῇ τρίτῃ γάμος ἐγένετο', translit: 'tē hēmera tē tritē gamos egeneto', gloss: T('On the third day there was a wedding.') },
    { text: 'οὗτος ἦλθεν πρὸς αὐτὸν νυκτός', translit: 'houtos ēlthen pros auton nyktos', gloss: T('This man came to him by night.') },
    { text: 'νηστεύσας ἡμέρας τεσσεράκοντα', translit: 'nēsteusas hēmeras tesserakonta', gloss: T('having fasted for forty days') },
  ],
  tables: [
    { caption: T('One, two, three'), head: [T('Case'), T('one (m.)'), T('one (f.)'), T('one (n.)'), T('two'), T('three'), T('three (n.)')], rows: [[T('nominative'), 'εἷς', 'μία', 'ἕν', 'δύο', 'τρεῖς', 'τρία'], [T('genitive'), 'ἑνός', 'μιᾶς', 'ἑνός', 'δύο', 'τριῶν', 'τριῶν'], [T('dative'), 'ἑνί', 'μιᾷ', 'ἑνί', 'δυσί(ν)', 'τρισί(ν)', 'τρισί(ν)'], [T('accusative'), 'ἕνα', 'μίαν', 'ἕν', 'δύο', 'τρεῖς', 'τρία']] },
  ],
  exercise: { kind: 'choose', prompt: T('{ἡμέρας τεσσεράκοντα} in Matthew 4:2 is accusative. What does it show?'), options: [T('which day it began'), T('how long it lasted'), T('what part of the day it was')], answer: 1, explanation: T('The accusative of time gives the length: forty days of fasting.') },
  exercises: [
    { kind: 'fill', prompt: T('Say "by night", with {νύξ} in the genitive: "ἦλθεν ___".'), answer: 'νυκτός', hint: T('The stem is {νυκτ-}.'), explanation: T('Third declension, genitive in {-ός}: "he came by night".') },
    { kind: 'choose', prompt: T('{ὥρα τρίτη} in Mark 15:25, counting from sunrise, is about:'), options: [T('three in the morning'), T('nine in the morning'), T('three in the afternoon')], answer: 1, explanation: T('The day began around six; the third hour ends at about nine.') },
    { kind: 'match', prompt: T('Match the word with its meaning.'), pairs: [{ a: 'εἷς', b: T('one (masculine)') }, { a: 'εἰς', b: T('into') }, { a: 'ἕν', b: T('one (neuter)') }, { a: 'ἐν', b: T('in') }], answer: [0, 1, 2, 3], explanation: T('The rough breathing marks the number; the smooth one marks the preposition.') },
  ],
};
