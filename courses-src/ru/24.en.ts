import { C, T, V } from '../shared.mts';

export default {
  id: 24,
  title: T('Participles and gerunds'),
  subtitle: T('верующий, сказанный, говоря, сказав'),
  section: T('The verb: prefixes and derived forms'),
  bibleRef: ['JHN.5.24', 'MAT.4.4', 'MAT.26.75', 'JHN.20.22'],
  body: C(`A participle is a verb in the form of an adjective. A gerund, in Russian grammar, is a verb in the form of an adverb. The Synodal Bible uses both a great deal.

## The one who does

The present active participle has {-щий}: {читающий} "who reads", {верующий} "who believes". The past one has {-вший}: {читавший} "who was reading". They change like adjectives and are equal to {который}: {верующий} is {который верует}.

## What was done

The past passive participle has {-нный} or {-тый}: {сказанный} "said", {написанный} "written", {взятый} "taken". The doer goes in the instrumental: {слово, сказанное Иисусом} "the word said by Jesus".

The short form has a single {н} and serves as a predicate: {написано} "it is written".

## The gerund

Its form does not change, and it tells of another action of the same subject. The imperfective one, in {-я} or {-а}, is simultaneous: {говоря} "saying". The perfective one, in {-в}, is generally earlier: {сказав} "having said".`),
  vocab: [
    V('верующий', 'веровать', 'who believes; believer'),
    V('веровать', 'веровать', 'to believe, have faith'),
    V('слушающий', 'слушать', 'who listens'),
    V('сказанный', 'сказать', 'said'),
    V('написано', 'написать', 'it is written'),
    V('говоря', 'говорить', 'saying'),
    V('сказав', 'сказать', 'having said'),
    V('вспомнить', 'вспомнить', 'to remember'),
    V('вечный', 'вечный', 'eternal'),
    V('дунуть', 'дунуть', 'to breathe, blow'),
  ],
  rules: [
    { n: '1', text: T('{-щий}: who does. {-вший}: who was doing or did. {-нный}, {-тый}: what was done.') },
    { n: '2', text: T('The participle agrees with the noun in gender, number and case.') },
    { n: '3', text: T('The gerund does not change and has the same subject as the main verb.') },
  ],
  notes: [
    { label: T('Which verb it comes from'), text: T('{сказанный} comes from the perfective {сказать}, not from {говорить}. The participle in {-нный} usually comes from perfective verbs.') },
  ],
  examples: [
    { text: 'слушающий слово Мое и верующий в Пославшего Меня имеет жизнь вечную', translit: 'slushayushchiy slovo Moye i veruyushchiy v Poslavshego Menya imeyet zhizn’ vechnuyu', gloss: T('Whoever hears my word and believes in the one who sent me has eternal life.') },
    { text: 'написано: не хлебом одним будет жить человек', translit: 'napisano: ne khlebom odnim budet zhit’ chelovek', gloss: T('It is written: man shall not live by bread alone.') },
    { text: 'И вспомнил Петр слово, сказанное ему Иисусом', translit: 'I vspomnil Petr slovo, skazannoye yemu Iisusom', gloss: T('And Peter remembered the word said to him by Jesus.') },
    { text: 'Сказав это, дунул', translit: 'Skazav eto, dunul', gloss: T('Having said this, he breathed.') },
  ],
  tables: [
    { caption: T('The derived forms'), head: [T('Form'), T('Example'), T('Meaning')], rows: [[T('present active'), 'читающий', T('who reads')], [T('past active'), 'читавший', T('who was reading')], [T('past passive'), 'прочитанный', T('read (done)')], [T('imperfective gerund'), 'читая', T('while reading')], [T('perfective gerund'), 'прочитав', T('having read')]] },
  ],
  exercise: { kind: 'choose', prompt: T('{человек, который читает} can become:'), options: [T('читающий человек'), T('прочитанный человек'), T('читавший человек')], answer: 0, explanation: T('A present action done by the person: present active participle, {-щий}.') },
  exercises: [
    { kind: 'fill', prompt: T('Write the imperfective gerund of {говорить}, "saying, speaking": ___'), answer: 'говоря', hint: T('Take the ending off {говорят} and add the vowel of the gerund.'), explanation: T('The imperfective forms its gerund in {-я}.') },
    { kind: 'choose', prompt: T('In {слово, сказанное Иисусом}, who spoke?'), options: [T('Jesus, in the instrumental'), T('Jesus, in the genitive'), T('someone else, to Jesus')], answer: 0, explanation: T('With the passive, the doer goes in the instrumental: {Иисусом}.') },
    { kind: 'match', prompt: T('Match the form with its meaning.'), pairs: [{ a: 'верующий', b: T('who believes') }, { a: 'написанный', b: T('written') }, { a: 'говоря', b: T('saying') }, { a: 'сказав', b: T('having said') }], answer: [0, 1, 2, 3], explanation: T('{-щий} is who does, {-нный} what was done; {-я} goes along with and {-в} comes before.') },
  ],
};
