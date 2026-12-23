import { C, T, V } from '../shared.mts';

export default {
  id: 26,
  title: T('tu and vous'),
  subtitle: T('tu es, vous êtes'),
  section: T('Pronouns'),
  bibleRef: ['JHN.14.9', 'LUK.1.28', 'MAT.5.13', 'MAT.6.9'],
  body: C(`French has two ways of saying "you", and the choice shows the relation between the people.

## tu

It is for one person: family, friends, children, close colleagues. The verb is the {tu} form: {tu viens?} "are you coming?".

## vous

It has two uses. In the plural, it serves for any group. In the singular, it is respectful address: {vous venez, madame?} "are you coming, madam?". The verb is always the {vous} form, even for one person.

The adjective, however, follows reality: {vous êtes prêt} for a man, {vous êtes prête} for a woman, {vous êtes prêts} for several people.

## With a stranger

Start with {vous}. People move to {tu} when both agree. The verbs are {tutoyer} "to say tu" and {vouvoyer} "to say vous".

## In the Bible

In the Segond, {vous} is plural: Jesus says {tu} to one person and {vous} to the group. God too is addressed as {tu}: {que ton nom soit sanctifié}. So the French text shows what modern English "you" hides: how many people are being spoken to.`),
  vocab: [
    V('tu', 'tu', 'you (one person)'),
    V('vous', 'vous', 'you (several, or polite)'),
    V('madame', 'madame', 'madam, Mrs'),
    V('monsieur', 'monsieur', 'sir, Mr'),
    V('prêt', 'prêt', 'ready'),
    V('tutoyer', 'tutoyer', 'to address as tu'),
    V('vouvoyer', 'vouvoyer', 'to address as vous'),
    V('grâce', 'grâce', 'grace'),
    V('sel', 'sel', 'salt'),
    V('nom', 'nom', 'name'),
  ],
  rules: [
    { n: '1', text: T('{tu}: one person you are close to, and God in prayer.') },
    { n: '2', text: T('{vous}: several people, or one person with respect.') },
    { n: '3', text: T('With {vous}, the verb is plural and the adjective follows reality.') },
  ],
  notes: [
    { label: T('Older prayers'), text: T('Older prayers address God as {vous}. The Lord\'s Prayer used to be said that way: {Notre Père qui êtes aux cieux}. The Segond says {Notre Père qui es aux cieux}.') },
  ],
  examples: [
    { text: 'Il y a si longtemps que je suis avec vous, et tu ne m’as pas connu, Philippe!', gloss: T('I have been with you all so long, and you have not known me, Philip!') },
    { text: 'le Seigneur est avec toi', gloss: T('The Lord is with you.') },
    { text: 'Vous êtes le sel de la terre', gloss: T('You are the salt of the earth.') },
  ],
  tables: [
    { caption: T('Choosing the form of address'), head: [T('To whom'), T('Word'), T('Example')], rows: [[T('a friend'), 'tu', 'tu es prêt'], [T('a lady you do not know'), 'vous', 'vous êtes prête'], [T('two friends'), 'vous', 'vous êtes prêts'], [T('God, in the Segond'), 'tu', 'tu es avec moi']] },
  ],
  exercise: { kind: 'choose', prompt: T('To a man you do not know, politely, you say:'), options: [T('Tu es prêt?'), T('Vous êtes prêts?'), T('Vous êtes prêt?')], answer: 2, explanation: T('Respect calls for {vous}, and the adjective stays singular, because it is one person.') },
  exercises: [
    { kind: 'fill', prompt: T('Change "tu parles" to the polite form: "vous ___".'), answer: 'parlez', hint: T('The verb goes into the second person plural.'), explanation: T('{vous} takes the ending {-ez}, even when you speak to only one person.') },
    { kind: 'choose', prompt: T('In John 14.9, who is {vous} in {je suis avec vous}?'), options: [T('Philip alone, politely'), T('the Father'), T('the group of disciples')], answer: 2, explanation: T('To Philip Jesus says {tu} in the same sentence. {vous} is the whole group.') },
    { kind: 'match', prompt: T('Match the {tu} form with the {vous} form.'), pairs: [{ a: 'tu as', b: 'vous avez' }, { a: 'tu es', b: 'vous êtes' }, { a: 'tu fais', b: 'vous faites' }, { a: 'tu dis', b: 'vous dites' }], answer: [0, 1, 2, 3], explanation: T('{êtes}, {faites} and {dites} are the {vous} forms that do not end in {-ez}.') },
  ],
};
