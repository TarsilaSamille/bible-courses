import { C, T, V } from '../shared.mts';

export default {
  id: 12,
  title: T('Por, para and the crase'),
  subtitle: T('por amor, para o bem, à luz'),
  section: T('Linking words'),
  bibleRef: ['JHN.14.6', 'PSA.23.2-3', 'GEN.1.5', 'MAT.6.13'],
  body: C(`Prepositions are short linking words. Three of them need care.

## por

It gives the cause, the means, the one who acts and the place passed through: {por amor do seu nome} "for his name's sake", {foi feito por ele} "was made by him", {pelo vale} "through the valley". {senão por mim} is "except through me".

## para

It gives the destination, the purpose and the one something is meant for: {para a outra margem} "to the other side", {para testemunho} "for a witness", {pão para os pobres} "bread for the poor". Before an infinitive it is "in order to": {saiu para semear} "he went out to sow".

## a + a gives à

The preposition {a} "to" fuses with the article {a} "the". This fusion is called crase and is marked with a grave accent: {à luz} "to the light", {às trevas} "to the darkness". Also with {aquele} "that": {àquele}.

## The masculine test

Replace the feminine word with a masculine one. If {ao} appears, write {à}: {foi ao templo} "he went to the temple", so {foi à casa do rei} "he went to the king's house".

## Where there is no crase

Without a feminine article there is no crase: before a masculine, {a pé} "on foot"; before a verb, {a falar}; before the article {uma}. In {a águas tranquilas} "to still waters", {a} is singular and the noun is plural: it is only the preposition.`),
  vocab: [
    V('por', 'por', 'by, through, for'),
    V('para', 'para', 'to, for, in order to'),
    V('à', 'à', 'to the (feminine)'),
    V('margem', 'margem', 'side, shore'),
    V('vale', 'vale', 'valley'),
    V('testemunho', 'testemunho', 'witness, testimony'),
    V('tentação', 'tentação', 'temptation'),
    V('senão', 'senão', 'except'),
    V('tranquilas', 'tranquilo', 'still, calm (feminine plural)'),
    V('noite', 'noite', 'night'),
  ],
  rules: [
    { n: '1', text: T('{por}: cause, means, agent, passage. {para}: destination and purpose.') },
    { n: '2', text: T('{a} + {a} gives {à}; {a} + {as} gives {às}.') },
    { n: '3', text: T('If a masculine noun takes {ao}, the feminine takes {à}.') },
  ],
  notes: [
    { label: T('Before a possessive'), text: T('Before singular {minha}, {tua}, {sua} the article is optional in Brazil, and so is the crase: {à sua casa} and {a sua casa} are both right for "to his house".') },
  ],
  examples: [
    { text: 'Ninguém vem ao Pai senão por mim.', gloss: T('No one comes to the Father except through me.') },
    { text: 'E Deus chamou à luz Dia', gloss: T('And God called the light Day.') },
    { text: 'não nos induzas à tentação', gloss: T('Do not lead us into temptation.') },
    { text: 'guia-me pelas veredas da justiça por amor do seu nome', gloss: T('He leads me along the paths of righteousness for his name\'s sake.') },
  ],
  tables: [
    { caption: T('With and without crase'), head: [T('Phrase'), T('Why')], rows: [['voltou à terra', T('a + article a')], ['às três horas', T('a + article as')], ['voltou ao mar', T('masculine: ao')], ['começou a orar', T('no article before this verb')], ['foi a uma casa', T('uma already fills the article\'s place')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Which sentence is written correctly?'), options: [T('Ele voltou à cidade.'), T('Ele veio à pé.'), T('Ele começou à falar.')], answer: 0, explanation: T('With a masculine noun it would be {ao campo}, so {à cidade}. {pé} is masculine and {falar} is a verb.') },
  exercises: [
    { kind: 'fill', prompt: T('Join the preposition {a} to the article: "Ele deu água ___ ovelhas" ("he gave water to the sheep").'), answer: 'às', hint: T('{ovelhas} is feminine plural.'), explanation: T('With a masculine it would be {aos servos}; with a feminine it is {às ovelhas}.') },
    { kind: 'choose', prompt: T('In {Ele saiu para semear}, {para} tells:'), options: [T('the purpose'), T('the cause'), T('who acts')], answer: 0, explanation: T('Before an infinitive, {para} means "in order to".') },
    { kind: 'match', prompt: T('Match the phrase with the value of the preposition.'), pairs: [{ a: 'feito por ele', b: T('who acts') }, { a: 'andou pelo vale', b: T('place passed through') }, { a: 'pão para os pobres', b: T('who it is for') }, { a: 'morreu por falta de água', b: T('cause') }], answer: [0, 1, 2, 3], explanation: T('{por} has several values; the context picks one.') },
  ],
};
