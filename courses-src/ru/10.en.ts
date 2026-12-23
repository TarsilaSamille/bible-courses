import { C, T, V } from '../shared.mts';

export default {
  id: 10,
  title: T('Living beings and things'),
  subtitle: T('люблю Бога, вижу свет'),
  section: T('The cases'),
  bibleRef: ['MAT.22.37', 'MAT.5.44', 'GEN.1.4'],
  body: C(`In the accusative, Russian separates what is alive from what is not. English has no such distinction in its nouns.

## Masculine singular

A thing: the accusative is the same as the nominative. {я вижу свет} (ya vizhu svet) "I see the light". A person or animal: it is the same as the genitive. {я люблю Бога} (ya lyublyu Boga) "I love God", {я вижу отца} (ya vizhu ottsa) "I see the father".

## Plural

In the plural the rule covers all three genders: {я вижу книги} (ya vizhu knigi) "I see the books", but {я вижу учеников} (ya vizhu uchenikov) "I see the disciples" and {я вижу сестёр} (ya vizhu sestyor) "I see the sisters".

The feminine singular in {-а} stays out of this: {сестру} (sestru) "sister" and {воду} (vodu) "water" have the same ending {-у}.

## The genitive plural

It is the most varied one. Hard masculine nouns have {-ов}: {законов} (zakonov) "of the laws". Many soft words, and those in {ж}, {ш}, {щ}, {ч}, have {-ей}: {царей} (tsarey) "of the kings". Feminine nouns in {-а} and neuter ones in {-о} lose the vowel: {книг} (knig) "of the books", {слов} (slov) "of the words".

## The other cases

They are the same for all three genders: dative {-ам}, instrumental {-ами}, prepositional {-ах}.`),
  vocab: [
    V('видеть', 'видеть', 'to see'),
    V('сестра', 'сестра', 'sister'),
    V('возлюби', 'возлюбить', 'love! (solemn)'),
    V('всякий', 'всякий', 'every, any'),
    V('увидел', 'увидеть', 'saw'),
    V('хороший', 'хороший', 'good'),
    V('твой', 'твой', 'your'),
    V('ваш', 'ваш', 'your (plural)'),
    V('любите', 'любить', 'love!'),
  ],
  rules: [
    { n: '1', text: T('Living masculine singular: accusative same as genitive. Thing: same as nominative.') },
    { n: '2', text: T('In the plural, the same split covers all three genders.') },
    { n: '3', text: T('Dative, instrumental and prepositional plural: {-ам}, {-ами}, {-ах}.') },
  ],
  notes: [
    { label: T('People and a people'), text: T('{люди} (lyudi) "people" counts as living: {я вижу людей} (ya vizhu lyudey). {народ} (narod) "a people" names a group and counts as a thing: {я вижу народ} (ya vizhu narod).') },
  ],
  examples: [
    { text: 'возлюби Господа Бога твоего', translit: 'vozlyubi Gospoda Boga tvoyego', gloss: T('Love the Lord your God.') },
    { text: 'любите врагов ваших', translit: 'lyubite vragov vashikh', gloss: T('Love your enemies.') },
    { text: 'И увидел Бог свет, что он хорош', translit: 'I uvidel Bog svet, chto on khorosh', gloss: T('And God saw the light, that it was good.') },
  ],
  tables: [
    { caption: T('The plural in the six cases'), head: [T('Case'), T('Thing'), T('Person'), T('Feminine'), T('Neuter')], rows: [[T('nominative'), 'законы', 'ученики', 'книги', 'слова'], [T('genitive'), 'законов', 'учеников', 'книг', 'слов'], [T('dative'), 'законам', 'ученикам', 'книгам', 'словам'], [T('accusative'), 'законы', 'учеников', 'книги', 'слова'], ['instrumental', 'законами', 'учениками', 'книгами', 'словами'], [T('prepositional'), 'законах', 'учениках', 'книгах', 'словах']] },
  ],
  exercise: { kind: 'choose', prompt: T('Choose the accusative of {ученики} in "Я вижу ___".'), options: [T('ученики'), T('учеников'), T('ученикам')], answer: 1, explanation: T('The disciples are people: the accusative plural is the same as the genitive.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in with {брат} in the singular: "Он любит ___" ("He loves his brother").'), answer: 'брата', hint: T('A brother is a living being.'), explanation: T('The masculine accusative of a living being is the same as the genitive: {-а}.') },
    { kind: 'choose', prompt: T('In which sentence is the object the same as the nominative?'), options: [T('Я вижу сына.'), T('Я вижу дом.'), T('Я вижу воду.')], answer: 1, explanation: T('{дом} is a thing and masculine: it does not change in the accusative.') },
    { kind: 'match', prompt: T('Match the noun with its genitive plural.'), pairs: [{ a: 'закон', b: 'законов' }, { a: 'царь', b: 'царей' }, { a: 'книга', b: 'книг' }, { a: 'человек', b: 'людей' }], answer: [0, 1, 2, 3], explanation: T('Hard: {-ов}; soft: {-ей}; feminine in {-а}: no vowel. {человек} uses the plural {люди}.') },
  ],
};
