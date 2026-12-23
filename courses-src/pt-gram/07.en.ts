import { C, T, V } from '../shared.mts';

export default {
  id: 7,
  title: T('The other parts of the clause'),
  subtitle: T('Deus amou o mundo. Eu sou a luz.'),
  section: T('The clause and its parts'),
  bibleRef: ['JHN.3.16', 'JHN.8.12', 'JHN.1.3'],
  body: C(`Inside the subject and the predicate there are smaller parts. Some complete a meaning that would be left open; others only add information.

## What completes the verb

The direct object joins the verb without a preposition: {Deus amou o mundo} "God loved the world". The indirect object joins it with a preposition: {creio em Deus} "I believe in God".

## After a linking verb

{ser} and {estar} "to be", {parecer} "to seem" and {ficar} "to become" can link the subject to a description. That description is the subject complement, in Portuguese {predicativo do sujeito}: {Deus é amor} "God is love".

## Other complements

The noun complement completes a noun: {o amor a Deus} "love for God". The agent says who does the action when the subject receives it: {o mundo foi feito por ele} "the world was made by him".

## The accessory parts

The noun modifier, {adjunto adnominal}, goes with a noun: {o bom Pastor} "the good Shepherd". The adverbial gives the circumstance: {ele voltou cedo} "he came back early". The apposition explains a noun: {Davi, o rei, cantou} "David, the king, sang".

## The vocative

It calls someone and stands outside subject and predicate: {Pai, pequei} "Father, I have sinned".`),
  vocab: [
    V('objeto', 'objeto', 'object'),
    V('complemento', 'complemento', 'complement'),
    V('predicativo', 'predicativo', 'subject complement'),
    V('adjunto', 'adjunto', 'modifier'),
    V('aposto', 'aposto', 'apposition'),
    V('vocativo', 'vocativo', 'vocative'),
    V('amou', 'amar', 'loved'),
    V('mundo', 'mundo', 'world'),
    V('cedo', 'cedo', 'early'),
  ],
  rules: [
    { n: '1', text: T('No preposition: direct object. With a preposition the verb requires: indirect object.') },
    { n: '2', text: T('After a linking verb comes the subject complement, not an object.') },
    { n: '3', text: T('Integral parts complete; accessory parts add. The vocative stands apart.') },
  ],
  notes: [
    { label: T('{estar} does not always link'), text: T('In {o espírito está pronto} "the spirit is ready", {estar} is a linking verb and {pronto} is the subject complement. In {o livro está na mesa} "the book is on the table", {na mesa} shows place: it is an adverbial.') },
  ],
  examples: [
    { text: 'Deus amou o mundo', gloss: T('God loved the world. "O mundo" completes "amou" without a preposition: direct object.') },
    { text: 'Eu sou a luz do mundo', gloss: T('I am the light of the world. "A luz do mundo" follows a linking verb: subject complement.') },
    { text: 'Todas as coisas foram feitas por ele', gloss: T('All things were made by him. The subject "todas as coisas" receives the action; "por ele" is the agent.') },
  ],
  tables: [
    { caption: T('The parts, one example each'), head: [T('Part'), T('Example'), T('Words')], rows: [[T('direct object'), 'Deus amou o mundo.', 'o mundo'], [T('indirect object'), 'Creio em Deus.', 'em Deus'], [T('subject complement'), 'Deus é amor.', 'amor'], [T('noun complement'), 'o amor a Deus', 'a Deus'], [T('agent'), 'O mundo foi feito por ele.', 'por ele'], [T('noun modifier'), 'o bom Pastor', 'o, bom'], [T('adverbial'), 'Ele voltou cedo.', 'cedo'], [T('apposition'), 'Davi, o rei, cantou.', 'o rei']] },
  ],
  exercise: { kind: 'choose', prompt: T('In {creio em Deus}, {em Deus} is:'), options: [T('direct object'), T('indirect object'), T('subject')], answer: 1, explanation: T('It completes the verb with the preposition {em}. The subject is {eu}, understood.') },
  exercises: [
    { kind: 'fill', prompt: T('Replace {a luz} with a pronoun: {Deus criou a luz} "God created light", "Deus ___ criou".'), answer: 'a', hint: T('Direct object, feminine, singular.'), explanation: T('A feminine singular direct object is taken up by the pronoun {a}.') },
    { kind: 'choose', prompt: T('In {Deus é amor}, {amor} is:'), options: [T('direct object'), T('subject complement'), T('adverbial')], answer: 1, explanation: T('{é} is a linking verb: it joins {Deus} to what is said about him.') },
    { kind: 'match', prompt: T('What part is in brackets?'), pairs: [{ a: '(Pai), pequei.', b: T('vocative') }, { a: 'Davi, (o rei), cantou.', b: T('apposition') }, { a: 'A luz foi feita (por Deus).', b: T('agent') }, { a: 'Ele voltou (cedo).', b: T('adverbial') }], answer: [0, 1, 2, 3], explanation: T('The vocative calls; the apposition explains; the agent does the action; the adverbial gives the circumstance.') },
  ],
};
