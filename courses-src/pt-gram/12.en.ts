import { C, T, V } from '../shared.mts';

export default {
  id: 12,
  title: T('The grave accent: crasis'),
  subtitle: T('à luz, às três horas, a Deus'),
  section: T('Government, crasis and pronouns'),
  bibleRef: ['GEN.1.5', 'PSA.23.2', 'MAT.6.13'],
  body: C(`Crasis is the merging of two {a} sounds into one. In writing it shows as a grave accent: {à}.

## Where it comes from

Almost always from the preposition {a} "to" with the article {a} "the": {obedecer a} + {a lei} gives {obedecer à lei} "to obey the law". Also from the preposition with {aquele}, {aquela}, {aquilo} "that": {àquele homem} "to that man".

## The test

Replace the feminine noun with a masculine one. If {ao} appears, write {à}: {fui ao templo} "I went to the temple", {fui à cidade} "I went to the city". If only {o} appears, there is no crasis: {vi o templo} "I saw the temple", {vi a cidade} "I saw the city".

## Common cases with the accent

In clock times, {às três horas} "at three o'clock", and in feminine set phrases: {à noite} "at night", {às vezes} "sometimes", {à direita} "on the right".

## Without the accent

There is no feminine article, and so no crasis, before a verb, {começou a orar} "he began to pray"; before a masculine noun, {a Pedro} "to Peter"; before a personal pronoun, {a mim} "to me"; or when {a} is singular and the noun plural: {a águas tranquilas} "to quiet waters".`),
  vocab: [
    V('crase', 'crase', 'crasis'),
    V('acento', 'acento', 'accent mark'),
    V('lei', 'lei', 'law'),
    V('cidade', 'cidade', 'city'),
    V('noite', 'noite', 'night'),
    V('hora', 'hora', 'hour'),
    V('águas', 'água', 'waters'),
    V('chamou', 'chamar', 'called'),
  ],
  rules: [
    { n: '1', text: T('{a} preposition + {a} article gives {à}.') },
    { n: '2', text: T('If the masculine takes {ao}, the feminine takes {à}.') },
    { n: '3', text: T('Before a verb, a masculine noun or a personal pronoun, {a} has no accent.') },
  ],
  notes: [
    { label: T('When it is optional'), text: T('Before a feminine singular possessive the article is optional, and so is the crasis: {a minha alma} or {à minha alma}, in the sense of "to my soul". The same happens after {até} "as far as": {até a porta} or {até à porta} "as far as the door".') },
  ],
  examples: [
    { text: 'E Deus chamou à luz Dia', gloss: T('And God called the light Day. With a masculine noun it would be "chamou ao céu", hence "à luz".') },
    { text: 'guia-me mansamente a águas tranquilas', gloss: T('He gently leads me to quiet waters. Singular "a" before a plural noun: preposition only, no accent.') },
    { text: 'não nos induzas à tentação', gloss: T('Do not lead us into temptation. "Induzir a" plus "a tentação".') },
  ],
  tables: [
    { caption: T('With or without the accent'), head: [T('Example'), T('Accent'), T('Reason')], rows: [['fui à cidade', T('yes'), 'fui ao templo'], ['às três horas', T('yes'), T('clock time')], ['à noite', T('yes'), T('feminine set phrase')], ['começou a orar', T('no'), T('verb')], ['disse a Pedro', T('no'), T('masculine noun')], ['falou a mim', T('no'), T('personal pronoun')]] },
  ],
  exercise: { kind: 'choose', prompt: T('In which sentence is {a} right without the accent?'), options: [T('Ele começou a orar.'), T('Ele obedece a lei.'), T('Ele chegou as três horas.')], answer: 0, explanation: T('There is no article before a verb. The others need {obedece à lei} and {às três horas}.') },
  exercises: [
    { kind: 'fill', prompt: T('Join the preposition {a} with {aquela}: "Respondeu ___ mulher" ("He answered that woman").'), answer: 'àquela', hint: T('The two equal sounds become one, with a grave accent.'), explanation: T('{responder a} requires the preposition, which merges with the start of the demonstrative.') },
    { kind: 'choose', prompt: T('{fui ao templo} shows that we write:'), options: [T('fui à cidade'), T('fui a cidade'), T('fui há cidade')], answer: 0, explanation: T('If the masculine takes {ao}, the feminine takes {à}. {há} is a form of the verb {haver}.') },
    { kind: 'match', prompt: T('Match the example with its explanation.'), pairs: [{ a: 'às três horas', b: T('crasis: clock time') }, { a: 'à noite', b: T('crasis: feminine set phrase') }, { a: 'a orar', b: T('no crasis: verb') }, { a: 'a Paulo', b: T('no crasis: masculine noun') }], answer: [0, 1, 2, 3], explanation: T('Where there can be no feminine article, there is no crasis.') },
  ],
};
