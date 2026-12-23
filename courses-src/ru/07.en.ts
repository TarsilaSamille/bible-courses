import { C, T, V } from '../shared.mts';

export default {
  id: 7,
  title: T('Long and short adjectives'),
  subtitle: T('добрый пастырь, Бог свят'),
  section: T('Gender, number and adjective'),
  bibleRef: ['JHN.10.11', 'MAT.11.29', 'REV.21.5'],
  body: C(`The adjective follows the gender and number of the noun. Many have two forms, a long one and a short one.

## The long form

It goes with the noun: {новый закон} (novɨy zakon) "new law", {новая земля} (novaya zemlya) "new earth", {новое слово} (novoye slovo) "new word", {новые люди} (novɨye lyudi) "new people". In the plural there is one form for all three genders.

With the stress on the ending, the masculine is {-ой}: {молодой} (molodoy) "young". After {г}, {к}, {х} you write {-ий}: {великий} (velikiy) "great". Some have a soft consonant: {последний} (posledniy) "last", {последняя} (poslednyaya), {последнее} (posledneye), {последние} (posledniye).

## The short form

It says what someone or something is like. It stands after the noun, with no verb in the present: {Бог свят} (Bog svyat) "God is holy". The masculine has no ending, the feminine has {-а}, the neuter {-о}, the plural {-ы} or {-и}: {добр} (dobr), {добра} (dobra), {добро} (dobro), {добры} (dobrɨ) "good, kind".

## The order

The long adjective usually comes before the noun. The Synodal Bible often puts it after, with a solemn tone: {пастырь добрый} (pastɨr’ dobrɨy) "the good shepherd".`),
  vocab: [
    V('новый', 'новый', 'new'),
    V('добрый', 'добрый', 'good, kind'),
    V('великий', 'великий', 'great'),
    V('святой', 'святой', 'holy'),
    V('последний', 'последний', 'last'),
    V('молодой', 'молодой', 'young'),
    V('пастырь', 'пастырь', 'shepherd'),
    V('кроткий', 'кроткий', 'meek, gentle'),
    V('верный', 'верный', 'faithful, true'),
    V('смиренный', 'смиренный', 'humble'),
  ],
  rules: [
    { n: '1', text: T('Long: {-ый}, {-ая}, {-ое}, {-ые}.') },
    { n: '2', text: T('Short: no ending in the masculine, {-а}, {-о}, {-ы} in the others.') },
    { n: '3', text: T('The short form is a predicate: it says what the subject is like, and does not go with the noun.') },
  ],
  notes: [
    { label: T('Not all have a short form'), text: T('Adjectives that classify, like {небесный} (nebesnɨy) "heavenly" and {последний} (posledniy), are generally used only in the long form.') },
  ],
  examples: [
    { text: 'Я есмь пастырь добрый', translit: 'Ya yesm’ pastɨr’ dobrɨy', gloss: T('I am the good shepherd.') },
    { text: 'Я кроток и смирен сердцем', translit: 'Ya krotok i smiren serdtsem', gloss: T('I am gentle and humble in heart.') },
    { text: 'слова сии истинны и верны', translit: 'slova sii istinnɨ i vernɨ', gloss: T('These words are true and faithful.') },
  ],
  tables: [
    { caption: T('Long and short'), head: [T('Form'), T('Masculine'), T('Feminine'), T('Neuter'), 'Plural'], rows: [[T('long'), 'новый', 'новая', 'новое', 'новые'], [T('long, soft'), 'последний', 'последняя', 'последнее', 'последние'], [T('long, end stress'), 'святой', 'святая', 'святое', 'святые'], [T('short'), 'свят', 'свята', 'свято', 'святы']] },
  ],
  exercise: { kind: 'choose', prompt: T('"A holy word" is:'), options: [T('святая слово'), T('святое слово'), T('святой слово')], answer: 1, explanation: T('{слово} is neuter, and the long neuter adjective ends in {-ое}.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in with {новый} in the long form: "___ книга".'), answer: 'новая', hint: T('{книга} ends in {-а}.'), explanation: T('{книга} is feminine: ending {-ая}.') },
    { kind: 'choose', prompt: T('In which sentence is the adjective in the short form?'), options: [T('Он добрый отец.'), T('Он добр.'), T('Это добрый человек.')], answer: 1, explanation: T('{добр} has no ending: it is the short masculine form.') },
    { kind: 'match', prompt: T('Match the subject with the short form.'), pairs: [{ a: 'Бог', b: 'свят' }, { a: 'земля', b: 'свята' }, { a: 'имя', b: 'свято' }, { a: 'люди', b: 'святы' }], answer: [0, 1, 2, 3], explanation: T('The short form also follows gender and number: nothing, {-а}, {-о}, {-ы}.') },
  ],
};
