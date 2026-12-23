import { C, T, V } from '../shared.mts';

export default {
  id: 8,
  title: T('The six cases'),
  subtitle: T('кто? кого? кому? кем? о ком?'),
  section: T('The cases'),
  bibleRef: ['JHN.14.2', 'MAT.4.4', 'MAT.4.10'],
  body: C(`In English, word order and prepositions show who does what. In Russian the end of the noun shows it. These forms are called cases, and there are six. Sometimes two cases share an ending.

## What each one says

The nominative is the subject: {закон свят} (zakon svyat) "the law is holy". It is the dictionary form.

The genitive is "of": {слово отца} (slovo ottsa) "the father's word".

The dative is "to, for" someone: {слово отцу} (slovo ottsu) "a word to the father".

The accusative is the direct object, the thing that receives the action: {я знаю правду} (ya znayu pravdu) "I know the truth".

The instrumental is "with, by means of": {словом} (slovom) "with a word".

The prepositional appears only after a preposition, such as {в} (v) "in" and {о} (o) "about": {в слове} (v slove) "in the word".

## The questions

Russians remember the cases by questions. {Кто? Что?} (Kto? Chto?) asks for the nominative; {кого? чего?} (kogo? chego?) the genitive; {кому? чему?} (komu? chemu?) the dative; {кого? что?} (kogo? chto?) the accusative; {кем? чем?} (kem? chem?) the instrumental; {о ком? о чём?} (o kom? o chyom?) the prepositional.`),
  vocab: [
    V('кто', 'кто', 'who'),
    V('правда', 'правда', 'truth, righteousness'),
    V('знать', 'знать', 'to know'),
    V('в', 'в', 'in'),
    V('о', 'о', 'about'),
    V('обитель', 'обитель', 'dwelling'),
    V('много', 'много', 'much, many'),
    V('один', 'один', 'one; alone'),
    V('жить', 'жить', 'to live'),
    V('Господь', 'Господь', 'Lord'),
  ],
  rules: [
    { n: '1', text: T('The end of the noun shows its role in the sentence.') },
    { n: '2', text: T('The prepositional appears only after a preposition.') },
    { n: '3', text: T('Feminine in {-а}: the accusative is {-у}, the instrumental is {-ой}.') },
  ],
  notes: [
    { label: T('The old feminine instrumental'), text: T('The Synodal Bible also uses the longer form {-ою}: {водою} (vodoyu) instead of {водой} (vodoy) "with water". The meaning is the same.') },
  ],
  examples: [
    { text: 'В доме Отца Моего обителей много', translit: 'V dome Ottsa Moyego obiteley mnogo', gloss: T('In my Father\'s house there are many dwellings.') },
    { text: 'не хлебом одним будет жить человек', translit: 'ne khlebom odnim budet zhit’ chelovek', gloss: T('Man shall not live by bread alone.') },
    { text: 'Господу Богу твоему поклоняйся', translit: 'Gospodu Bogu tvoyemu poklonyaysya', gloss: T('Worship the Lord your God.') },
  ],
  tables: [
    { caption: T('The six cases in the singular'), head: [T('Case'), T('Masculine'), T('Feminine'), T('Neuter')], rows: [[T('nominative'), 'закон', 'вода', 'слово'], [T('genitive'), 'закона', 'воды', 'слова'], [T('dative'), 'закону', 'воде', 'слову'], [T('accusative'), 'закон', 'воду', 'слово'], ['instrumental', 'законом', 'водой', 'словом'], [T('prepositional'), 'законе', 'воде', 'слове']] },
  ],
  exercise: { kind: 'choose', prompt: T('In {дом отца} "the father\'s house", {отца} is in the:'), options: [T('dative'), T('instrumental'), T('genitive')], answer: 2, explanation: T('The genitive says whose the thing is: "of the father".') },
  exercises: [
    { kind: 'fill', prompt: T('Put {слово} in the prepositional: "в ___" ("in the word").'), answer: 'слове', hint: T('Change only the last vowel.'), explanation: T('In the prepositional, {закон}, {вода} and {слово} end in {-е}.') },
    { kind: 'choose', prompt: T('Complete with the direct object: "Я знаю ___" ("I know the truth").'), options: [T('правда'), T('правдой'), T('правду')], answer: 2, explanation: T('The direct object goes in the accusative, and a feminine in {-а} changes to {-у}.') },
    { kind: 'match', prompt: T('Match the case with its question.'), pairs: [{ a: T('genitive'), b: 'чего?' }, { a: T('dative'), b: 'чему?' }, { a: 'instrumental', b: 'чем?' }, { a: T('prepositional'), b: 'о чём?' }], answer: [0, 1, 2, 3], explanation: T('These are the questions with {что} "what" in four cases.') },
  ],
};
