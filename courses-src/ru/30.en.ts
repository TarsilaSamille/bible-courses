import { C, T, V } from '../shared.mts';

export default {
  id: 30,
  title: T('Reading: the Lord\'s Prayer'),
  subtitle: T('Отче наш, сущий на небесах'),
  section: T('Readings'),
  bibleRef: ['MAT.6.9-13', 'LUK.11.3'],
  body: C(`Many Russians know this prayer by heart. It brings together the vocative, the wish with {да} and the imperative.

## The call

{Отче наш} "our Father" opens with the vocative. {сущий} is "who is", an old participle linked to {быть}. {на небесах} is the prepositional plural of {небо}.

## Three wishes

{да святится имя Твое}, {да приидет Царствие Твое}, {да будет воля Твоя}: {да} plus the third person. The subject comes after the verb. {приидет} is the old form of {придёт} "will come".

## The requests

{дай} "give", {прости} "forgive" and {избавь} "deliver" are perfective imperatives: they ask for a complete act. {хлеб наш насущный} is the object, in the accusative. {должникам нашим} is dative plural, because {прощать} takes the dative of the person.

{не введи нас в искушение} uses the perfective {ввести} "to lead in", with {в} and the accusative. {от лукавого} is genitive: "from evil" or "from the evil one".

## Matthew and Luke

Matthew says {дай нам на сей день}, perfective, for today. Luke says {подавай нам на каждый день}, imperfective, for each day. The aspect follows the meaning.`),
  vocab: [
    V('сущий', 'сущий', 'who is (old)'),
    V('царствие', 'царствие', 'kingdom (solemn)'),
    V('насущный', 'насущный', 'daily, essential'),
    V('подавать', 'подавать', 'to give, provide (imperfective)'),
    V('ввести', 'ввести', 'to lead in'),
    V('искушение', 'искушение', 'temptation'),
    V('избавить', 'избавить', 'to deliver'),
    V('лукавый', 'лукавый', 'crafty; the evil one'),
    V('сила', 'сила', 'power, strength'),
    V('царство', 'царство', 'kingdom'),
  ],
  rules: [
    { n: '1', text: T('{да} + third person: solemn wish.') },
    { n: '2', text: T('{прости нам долги}: the person in the dative, the debt in the accusative.') },
    { n: '3', text: T('Single request, perfective: {дай}. Repeated request, imperfective: {подавай}.') },
  ],
  notes: [
    { label: T('{Не} with the perfective'), text: T('The ordinary prohibition uses the imperfective. With the perfective, as in {не введи}, the sentence sounds more like a plea that something may not happen.') },
  ],
  examples: [
    { text: 'да приидет Царствие Твое; да будет воля Твоя и на земле, как на небе', translit: 'da priidet Tsarstviye Tvoye; da budet volya Tvoya i na zemle, kak na nebe', gloss: T('Your kingdom come; your will be done also on earth, as in heaven.') },
    { text: 'хлеб наш насущный дай нам на сей день', translit: 'khleb nash nasushchnɨy day nam na sey den’', gloss: T('Give us this day our daily bread.') },
    { text: 'хлеб наш насущный подавай нам на каждый день', translit: 'khleb nash nasushchnɨy podavay nam na kazhdɨy den’', gloss: T('Give us each day our daily bread.') },
    { text: 'не введи нас в искушение, но избавь нас от лукавого', translit: 'ne vvedi nas v iskusheniye, no izbav’ nas ot lukavogo', gloss: T('Lead us not into temptation, but deliver us from evil.') },
  ],
  tables: [
    { caption: T('The verbs of the prayer'), head: [T('Text'), T('Verb'), T('Form')], rows: [['да святится', 'святиться', T('wish, third person')], ['да приидет', 'прийти', T('wish, third person')], ['дай', 'дать', T('perfective imperative')], ['прости', 'простить', T('perfective imperative')], ['прощаем', 'прощать', T('present, "we"')], ['избавь', 'избавить', T('perfective imperative')]] },
  ],
  exercise: { kind: 'choose', prompt: T('In {да святится имя Твое}, the subject is:'), options: [T('{имя Твое}'), T('{да}'), T('an unexpressed "we"')], answer: 0, explanation: T('{имя} is in the nominative, and the verb agrees with it in the third person.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in with {мы} in the dative: "прости ___ долги наши".'), answer: 'нам', hint: T('Whose debt is forgiven? To whom?'), explanation: T('{простить} takes the person in the dative.') },
    { kind: 'choose', prompt: T('Why does Luke use {подавай} and not {дай}?'), options: [T('the request holds for each day'), T('the request speaks of the past'), T('the bread is in the genitive')], answer: 0, explanation: T('{на каждый день} shows repetition, and repetition calls for the imperfective.') },
    { kind: 'match', prompt: T('Match the phrase with the case of its noun.'), pairs: [{ a: 'на небесах', b: T('prepositional') }, { a: 'должникам', b: T('dative') }, { a: 'в искушение', b: T('accusative, destination') }, { a: 'от лукавого', b: T('genitive') }], answer: [0, 1, 2, 3], explanation: T('The endings {-ах}, {-ам}, {-ого} and the {в} of movement give the answer.') },
  ],
};
