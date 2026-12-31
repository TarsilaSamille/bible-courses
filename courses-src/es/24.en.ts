import { C, T, V } from '../shared.mts';

export default {
  id: 24,
  title: T('Ways of saying "you"'),
  subtitle: T('tú eres, usted es, vosotros sois'),
  section: T('Pronouns'),
  bibleRef: ['MAT.16.15-16', 'JHN.15.14', 'JHN.20.26'],
  body: C(`English says "you" to everyone. Spanish chooses by the distance between people and by region.

## One person

{tú} is for family, friends, children and also for God, in prayer: {Tú eres el Cristo} "you are the Christ". {usted} is respectful, and takes the verb in the third person: {usted es}, {usted tiene}.

## Several people

In Spain, {vosotros} is the plural of {tú}: {vosotros sois}. {ustedes} is the plural of {usted}. In the Americas, {ustedes} serves for everyone: {ustedes son}.

## vos

In countries such as Argentina and Uruguay, {vos} takes the place of {tú}, with forms of its own: {vos sos}, {vos tenés}, {vos hablás}.

## Everything matches

With {usted} go {su}, {lo}, {la}, {le}: {usted y su casa} "you and your house". With {tú}, {tu} and {te}. With {vosotros}, {vuestro} and {os}. The sets are not mixed when speaking to the same person.`),
  vocab: [
    V('usted', 'usted', 'you (respectful)'),
    V('ustedes', 'ustedes', 'you (plural)'),
    V('vosotros', 'vosotros', 'you (plural, Spain)'),
    V('señor', 'señor', 'sir, lord'),
    V('señora', 'señora', 'madam, lady'),
    V('amigo', 'amigo', 'friend'),
    V('paz', 'paz', 'peace'),
    V('maestro', 'maestro', 'teacher, master'),
    V('saludar', 'saludar', 'to greet'),
    V('respeto', 'respeto', 'respect'),
  ],
  rules: [
    { n: '1', text: T('{usted} and {ustedes}: verb in the third person.') },
    { n: '2', text: T('Plural of {tú}: {vosotros} in Spain, {ustedes} in the Americas.') },
    { n: '3', text: T('Pronoun, verb and possessive follow the same set.') },
  ],
  notes: [
    { label: T('In the Reina-Valera 1960'), text: T('In the verses read here, {tú} is for one person and {vosotros} for several, whatever their rank. Jesus addresses Peter as {tú}, and Peter answers Jesus with {tú} as well.') },
  ],
  examples: [
    { text: 'Tú eres el Cristo, el Hijo del Dios viviente.', gloss: T('You are the Christ, the Son of the living God.') },
    { text: 'Vosotros sois mis amigos, si hacéis lo que yo os mando.', gloss: T('You are my friends if you do what I command you.') },
    { text: '¿Es usted el maestro?', gloss: T('Are you the teacher?') },
  ],
  tables: [
    { caption: T('Who is addressed how'), head: [T('Form'), T('Verb ser'), T('Possessive'), T('Object')], rows: [['tú', 'eres', 'tu', 'te'], ['vos', 'sos', 'tu', 'te'], ['usted', 'es', 'su', 'lo, la, le'], ['vosotros', 'sois', 'vuestro', 'os'], ['ustedes', 'son', 'su', 'los, las, les']] },
  ],
  exercise: { kind: 'choose', prompt: T('How do you say "you have" with respect, to one person?'), options: [T('usted tiene'), T('usted tienes'), T('tú tienes')], answer: 0, explanation: T('{usted} takes the verb in the third person. {tú tienes} is familiar.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in: "Vosotros ___ la luz" ({ser}, present).'), answer: 'sois', hint: T('It ends in {-is}, like {estáis}.'), explanation: T('With {vosotros}, the present of {ser} is {sois}.') },
    { kind: 'choose', prompt: T('In Mexico, a mother speaks to her two sons. Which sentence is natural?'), options: [T('Ustedes son mis hijos'), T('Vosotros sois mis hijos'), T('Usted es mis hijos')], answer: 0, explanation: T('In the Americas the plural of {tú} is {ustedes}. {vosotros} belongs to Spain.') },
    { kind: 'match', prompt: T('Match the form with the possessive.'), pairs: [{ a: 'tú', b: 'tu casa' }, { a: 'usted', b: 'su casa' }, { a: 'vosotros', b: 'vuestra casa' }], answer: [0, 1, 2], explanation: T('Each form of address has its own set of words.') },
  ],
};
