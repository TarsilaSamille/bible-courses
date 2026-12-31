import { C, T, V } from '../shared.mts';

export default {
  id: 4,
  title: T('Nouns in -ος and -ον: the second declension'),
  subtitle: T('λόγος, ἔργον'),
  section: T('Nouns and the article'),
  bibleRef: ['MRK.2.28', 'MRK.4.4', 'GEN.1.1', 'JHN.6.48'],
  body: C(`The second declension has two patterns: nouns in {-ος}, nearly all masculine, and nouns in {-ον}, neuter.

## The masculine

{λόγος} (logos) "word": {λόγου}, {λόγῳ}, {λόγον}. In the plural: {λόγοι}, {λόγων}, {λόγοις}, {λόγους}. Compare the article {τοῦ}, {τῷ}, {τόν}: the endings are very similar.

## The neuter

{ἔργον} (ergon) "work" differs from the masculine only in the nominative, the accusative and the vocative, which you will see below. In the neuter, nominative and accusative are the same: {ἔργον} in the singular, {ἔργα} (erga) in the plural.

## Neuter plural with a singular verb

When the subject is neuter plural, the verb is usually singular. Mark 4:4 says {ἦλθεν τὰ πετεινά} (ēlthen ta peteina), with a singular verb for "the birds came".

## Calling someone

There is a fifth case, the vocative, for speaking to someone. In nouns in {-ος} the singular ends in {-ε}: {κύριε} (kyrie) "Lord!".

## Feminines in {-ος}

Some nouns in {-ος} are feminine and take the feminine article: {ἡ ὁδός} (hē hodos) "the way", {ἡ ἔρημος} (hē erēmos) "the desert".`),
  vocab: [
    V('κύριος', 'κύριος', 'lord'),
    V('υἱός', 'υἱός', 'son'),
    V('οὐρανός', 'οὐρανός', 'heaven, sky'),
    V('ἄρτος', 'ἄρτος', 'bread'),
    V('ἔργον', 'ἔργον', 'work'),
    V('τέκνον', 'τέκνον', 'child'),
    V('σάββατον', 'σάββατον', 'sabbath'),
    V('πετεινόν', 'πετεινόν', 'bird'),
    V('ὁδός', 'ὁδός', 'way, road'),
    V('ἔρημος', 'ἔρημος', 'desert'),
    V('ἀγρός', 'ἀγρός', 'field'),
  ],
  rules: [
    { n: '1', text: T('Nouns in {-ος}: genitive {-ου}, dative {-ῳ}, accusative {-ον}.') },
    { n: '2', text: T('Neuters: nominative and accusative the same, and plural in {-α}.') },
    { n: '3', text: T('A neuter plural subject usually takes a singular verb.') },
  ],
  notes: [
    { label: T('Son of Man'), text: T('{ὁ υἱὸς τοῦ ἀνθρώπου} (ho hyios tou anthrōpou) has two articles, one for each noun. {ἄνθρωπος} is "human being"; for a man as opposed to a woman there is another word, {ἀνήρ} (anēr).') },
  ],
  examples: [
    { text: 'κύριός ἐστιν ὁ υἱὸς τοῦ ἀνθρώπου καὶ τοῦ σαββάτου', translit: 'kyrios estin ho hyios tou anthrōpou kai tou sabbatou', gloss: T('The Son of Man is lord also of the sabbath.') },
    { text: 'ἐποίησεν ὁ θεὸς τὸν οὐρανὸν καὶ τὴν γῆν', translit: 'epoiēsen ho theos ton ouranon kai tēn gēn', gloss: T('God made the heaven and the earth.') },
    { text: 'ἐγώ εἰμι ὁ ἄρτος τῆς ζωῆς', translit: 'egō eimi ho artos tēs zōēs', gloss: T('I am the bread of life.') },
  ],
  tables: [
    { caption: T('The second declension'), head: [T('Case'), 'λόγος', 'λόγοι (plural)', 'ἔργον', 'ἔργα (plural)'], rows: [[T('nominative'), 'λόγος', 'λόγοι', 'ἔργον', 'ἔργα'], [T('genitive'), 'λόγου', 'λόγων', 'ἔργου', 'ἔργων'], [T('dative'), 'λόγῳ', 'λόγοις', 'ἔργῳ', 'ἔργοις'], [T('accusative'), 'λόγον', 'λόγους', 'ἔργον', 'ἔργα'], [T('vocative'), 'λόγε', 'λόγοι', 'ἔργον', 'ἔργα']] },
  ],
  exercise: { kind: 'choose', prompt: T('In {τὸν οὐρανόν}, what is the case?'), options: [T('nominative'), T('accusative'), T('genitive')], answer: 1, explanation: T('{τόν} and the masculine ending {-ον} mark the object.') },
  exercises: [
    { kind: 'fill', prompt: T('Put {κύριος} in the genitive singular: "ὁ λόγος τοῦ ___".'), answer: 'κυρίου', hint: T('The ending matches the article {τοῦ}.'), explanation: T('Genitive in {-ου}: {ὁ λόγος τοῦ κυρίου} "the word of the Lord". The accent moves to {ί}.') },
    { kind: 'choose', prompt: T('What is the plural of {τὸ ἔργον}?'), options: [T('οἱ ἔργοι'), T('τὰ ἔργα'), T('αἱ ἔργαι')], answer: 1, explanation: T('{ἔργον} is neuter: article {τά} and ending {-α}.') },
    { kind: 'match', prompt: T('Match the singular with the plural of the same case.'), pairs: [{ a: 'ὁ λόγος', b: 'οἱ λόγοι' }, { a: 'τοῦ λόγου', b: 'τῶν λόγων' }, { a: 'τῷ λόγῳ', b: 'τοῖς λόγοις' }, { a: 'τὸν λόγον', b: 'τοὺς λόγους' }], answer: [0, 1, 2, 3], explanation: T('Article and noun change together, case by case.') },
  ],
};
