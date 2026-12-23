import { C, T, V } from '../shared.mts';

export default {
  id: 28,
  title: T('The language of the Synodal Bible'),
  subtitle: T('Отче, плотию, ибо, глас'),
  section: T('The sentence and translation'),
  bibleRef: ['JHN.1.14', 'MAT.6.9', 'MAT.3.17'],
  body: C(`The Synodal translation, published in full in 1876, is the best-known Russian Bible. Its language keeps forms from Church Slavonic, the old language of the church.

## One more case

To call someone, it sometimes uses the vocative, which ordinary Russian lost: {Отче} "Father!", {Господи} "Lord!", {Боже} "God!". {Господи} and {Боже} are still alive in prayer and in exclamations.

## Long endings

The feminine instrumental may have {-ою}, {-ею} or {-ию}: {водою}, {душею}, {плотию}. Today one writes {водой}, {душой}, {плотью}.

## Solemn words

{ибо} is "for, because", {дабы} is "so that", {сей} is "this", {ныне} is "now, today". Some words have a shorter form than the common one: {глас} for {голос} "voice", {чрез} for {через}, {пред} for {перед}.

## Translations of today

Modern translations replace these forms with current ones and sometimes explain the meaning. Where the Synodal says {Слово стало плотию} "the Word became flesh", a recent translation says that the One who is the Word {стал человеком} "became a man".`),
  vocab: [
    V('ибо', 'ибо', 'for, because (solemn)'),
    V('дабы', 'дабы', 'so that (solemn)'),
    V('сей', 'сей', 'this (old)'),
    V('глас', 'глас', 'voice (solemn)'),
    V('голос', 'голос', 'voice'),
    V('плоть', 'плоть', 'flesh'),
    V('стать', 'стать', 'to become'),
    V('потому что', 'потому что', 'because'),
    V('чрез', 'чрез', 'through (solemn)'),
    V('возлюбленный', 'возлюбленный', 'beloved'),
  ],
  rules: [
    { n: '1', text: T('Old vocative: {Отче}, {Господи}, {Боже}.') },
    { n: '2', text: T('{-ою}, {-ею}, {-ию} in the feminine instrumental equal {-ой}, {-ей}, {-ью}.') },
    { n: '3', text: T('{ибо} is {потому что}; {дабы} is {чтобы}; {сей} is {этот}.') },
  ],
  notes: [
    { label: T('{стать} and {быть}'), text: T('In the Synodal, John 1:1 says {было} "was", and John 1:14 says {стало} "became". The change of verb marks the move from a state to an event.') },
  ],
  examples: [
    { text: 'И Слово стало плотию', translit: 'I Slovo stalo plotiyu', gloss: T('And the Word became flesh.') },
    { text: 'Отче наш, сущий на небесах!', translit: 'Otche nash, sushchiy na nebesakh!', gloss: T('Our Father, who are in heaven!') },
    { text: 'Отец наш на Небесах!', translit: 'Otets nash na Nebesakh!', gloss: T('Our Father in heaven! (modern translation)') },
    { text: 'Сей есть Сын Мой возлюбленный', translit: 'Sey yest’ Sɨn Moy vozlyublennɨy', gloss: T('This is my beloved Son.') },
  ],
  tables: [
    { caption: T('From the Synodal to present-day Russian'), head: [T('Synodal'), T('Today'), T('Meaning')], rows: [['ибо', 'потому что', T('because')], ['дабы', 'чтобы', T('so that')], ['сей', 'этот', T('this')], ['глас', 'голос', T('voice')], ['чрез', 'через', T('through')], ['пред', 'перед', T('before')], ['плотию', 'плотью', T('flesh (instrumental)')]] },
  ],
  exercise: { kind: 'choose', prompt: T('In present-day Russian, the ordinary way to say {ибо} is:'), options: [T('чтобы'), T('потому что'), T('через')], answer: 1, explanation: T('{ибо} gives the reason, like {потому что}. {чтобы} gives the purpose.') },
  exercises: [
    { kind: 'fill', prompt: T('Write the solemn vocative of {отец}: ___'), answer: 'отче', hint: T('It is the first word of the Lord\'s Prayer.'), explanation: T('The vocative changes {ц} to {ч} and ends in {-е}.') },
    { kind: 'choose', prompt: T('{плотию} is:'), options: [T('accusative, old form'), T('instrumental, old form'), T('vocative')], answer: 1, explanation: T('{стать} "to become" takes the instrumental; today one says {плотью}.') },
    { kind: 'match', prompt: T('Match the solemn word with the common one.'), pairs: [{ a: 'глас', b: 'голос' }, { a: 'дабы', b: 'чтобы' }, { a: 'сей', b: 'этот' }, { a: 'пред', b: 'перед' }], answer: [0, 1, 2, 3], explanation: T('Many short forms come from Church Slavonic; the common ones are the Russian ones.') },
  ],
};
