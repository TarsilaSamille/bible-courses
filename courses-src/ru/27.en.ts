import { C, T, V } from '../shared.mts';

export default {
  id: 27,
  title: T('Word order'),
  subtitle: T('Книга на столе. На столе книга.'),
  section: T('The sentence and translation'),
  bibleRef: ['GEN.1.1', 'JHN.1.1', 'JHN.1.18'],
  body: C(`Since the case already shows who does what, the order is free for another job: separating the known from the new.

## The new goes to the end

In a neutral sentence you begin with what is known and end with the news. {Брат читает книгу} answers "what is the brother reading?". {Книгу читает брат} answers "who is reading the book?". The basic meaning is the same; what stands out changes.

## Order does the work of the article

{Книга на столе} "The book is on the table": a known book is meant. {На столе книга} "There is a book on the table": the book is the news.

## When something appears

To present a new fact, the verb often comes before the subject: {Пришёл отец} "Father has come".

## Out of the usual place

Putting the object at the beginning can make it stand out: {Бога не видел никто никогда}. {Бога} opens the sentence as its topic, and the weight falls on {никто никогда} "no one, ever". To find the subject, look for the nominative, not for the first word.`),
  vocab: [
    V('стол', 'стол', 'table'),
    V('начало', 'начало', 'beginning'),
    V('сотворить', 'сотворить', 'to create'),
    V('вечер', 'вечер', 'evening'),
    V('утро', 'утро', 'morning'),
    V('вопрос', 'вопрос', 'question'),
    V('ответ', 'ответ', 'answer'),
    V('тьма', 'тьма', 'darkness'),
    V('порядок', 'порядок', 'order'),
    V('потом', 'потом', 'then, afterwards'),
  ],
  rules: [
    { n: '1', text: T('The known first, the news at the end.') },
    { n: '2', text: T('The subject is the nominative, wherever it stands.') },
    { n: '3', text: T('A new fact that arises: verb before the subject.') },
  ],
  notes: [
    { label: T('The voice decides too'), text: T('In speech, a word said with more force can be the news anywhere. The rule of the end holds for a sentence said in a neutral tone.') },
  ],
  examples: [
    { text: 'В начале сотворил Бог небо и землю.', translit: 'V nachale sotvoril Bog nebo i zemlyu.', gloss: T('In the beginning God created heaven and earth.') },
    { text: 'В начале было Слово', translit: 'V nachale bɨlo Slovo', gloss: T('In the beginning was the Word.') },
    { text: 'Бога не видел никто никогда', translit: 'Boga ne videl nikto nikogda', gloss: T('No one has ever seen God.') },
  ],
  tables: [
    { caption: T('The same action, three questions'), head: [T('Question'), T('Answer')], rows: [[T('What is the brother reading?'), 'Брат читает книгу.'], [T('Who is reading the book?'), 'Книгу читает брат.'], [T('What is the brother doing with the book?'), 'Брат книгу читает.']] },
  ],
  exercise: { kind: 'choose', prompt: T('{Сестру любит брат}: who loves?'), options: [T('the brother'), T('the sister'), T('both, each other')], answer: 0, explanation: T('{брат} is in the nominative, and {сестру} in the accusative, though it comes first.') },
  exercises: [
    { kind: 'fill', prompt: T('Answer "who is reading the letter?" with the Russian word for "sister": "Письмо читает ___".'), answer: 'сестра', hint: T('The reader is the subject. Which case is it in?'), explanation: T('The subject stays in the nominative, at the end of the sentence too.') },
    { kind: 'choose', prompt: T('"There is a book on the table" (news: the book) is:'), options: [T('На столе книга.'), T('Книга на столе.'), T('Книга на стол.')], answer: 0, explanation: T('What is new stays at the end. {Книга на столе} speaks of a book already known.') },
    { kind: 'match', prompt: T('Match the sentence with the question it answers.'), pairs: [{ a: 'Отец пришёл вчера.', b: T('When did father come?') }, { a: 'Вчера пришёл отец.', b: T('Who came yesterday?') }, { a: 'Отец читает письмо.', b: T('What is father reading?') }, { a: 'Письмо читает отец.', b: T('Who is reading the letter?') }], answer: [0, 1, 2, 3], explanation: T('Look at the last word: it carries the answer.') },
  ],
};
