import { C, T, V } from '../shared.mts';

export default {
  id: 20,
  title: T('The future and the particle бы'),
  subtitle: T('буду читать, прочитаю, прочитал бы'),
  section: T('The verb: tense, mood and negation'),
  bibleRef: ['PSA.22.1', 'JHN.14.3', 'JHN.11.21'],
  body: C(`The future has two forms, one for each aspect. The hypothesis is made with a single particle.

## Imperfective future

It is {быть} in the future plus the infinitive: {я буду читать} "I will read, I will be reading". The forms are {буду}, {будешь}, {будет}, {будем}, {будете}, {будут}. Alone, {буду} is "I will be".

## Perfective future

The perfective uses the present endings: {я прочитаю} "I will read to the end", {он скажет} "he will say". It does not combine with {буду}.

## The particle {бы}

{бы} with the past says what would happen: {он сказал бы} "he would say", {я хотел бы} "I would like". The verb has the form of the past, but the sentence speaks of a hypothesis, which may be past, present or future.

## If

{если} with the present or future is a possible condition: {если он придёт, я скажу} "if he comes, I will tell". {если бы} with the past is an imagined condition: {если бы он пришёл, я сказал бы} "if he came, I would tell", or "if he had come, I would have told". The context decides.`),
  vocab: [
    V('бы', 'бы', 'particle of the hypothesis'),
    V('буду', 'быть', 'I will be'),
    V('нуждаться', 'нуждаться', 'to be in need'),
    V('умереть', 'умереть', 'to die'),
    V('ожить', 'ожить', 'to come back to life'),
    V('опять', 'опять', 'again'),
    V('здесь', 'здесь', 'here'),
    V('место', 'место', 'place'),
    V('приготовить', 'приготовить', 'to prepare'),
    V('если бы', 'если бы', 'if (imagined)'),
  ],
  rules: [
    { n: '1', text: T('Imperfective: {буду} + infinitive. Perfective: present endings.') },
    { n: '2', text: T('{бы} + past: "would do, would have done".') },
    { n: '3', text: T('Possible condition: {если}. Imagined condition: {если бы}.') },
  ],
  notes: [
    { label: T('Future after {если}'), text: T('Speaking of what is to come, Russian puts the future also after {если} and {когда}: {когда он придёт} is "when he comes", literally "when he will come".') },
  ],
  examples: [
    { text: 'я ни в чем не буду нуждаться', translit: 'ya ni v chem ne budu nuzhdat’sya', gloss: T('I will be in need of nothing.') },
    { text: 'приду опять и возьму вас к Себе', translit: 'pridu opyat’ i voz’mu vas k Sebe', gloss: T('I will come again and take you to myself.') },
    { text: 'если бы Ты был здесь, не умер бы брат мой', translit: 'yesli bɨ Tɨ bɨl zdes’, ne umer bɨ brat moy', gloss: T('If you had been here, my brother would not have died.') },
  ],
  tables: [
    { caption: T('The two futures'), head: [T('Person'), 'читать', 'прочитать', 'прийти'], rows: [['я', 'буду читать', 'прочитаю', 'приду'], ['ты', 'будешь читать', 'прочитаешь', 'придёшь'], ['он, она', 'будет читать', 'прочитает', 'придёт'], ['мы', 'будем читать', 'прочитаем', 'придём'], ['вы', 'будете читать', 'прочитаете', 'придёте'], ['они', 'будут читать', 'прочитают', 'придут']] },
  ],
  exercise: { kind: 'choose', prompt: T('"I will say" (once, a complete act) is:'), options: [T('я буду сказать'), T('я сказал'), T('я скажу')], answer: 2, explanation: T('{сказать} is perfective: its future uses the present endings, without {буду}.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in with {быть} in the future: "мы ___ читать" ("we will read").'), answer: 'будем', hint: T('Same ending as {читаем}.'), explanation: T('"We" ends in {-ем}: {будем}.') },
    { kind: 'choose', prompt: T('What does {он сказал бы} mean?'), options: [T('he said'), T('he will say'), T('he would say')], answer: 2, explanation: T('{бы} takes the sentence out of facts and into hypothesis.') },
    { kind: 'match', prompt: T('Match the form with its meaning.'), pairs: [{ a: 'я читал', b: T('I was reading') }, { a: 'я читаю', b: T('I read') }, { a: 'я прочитаю', b: T('I will read to the end') }, { a: 'я прочитал бы', b: T('I would read to the end') }], answer: [0, 1, 2, 3], explanation: T('The past has {-л}; the perfective with present endings is future; {бы} marks the hypothesis.') },
  ],
};
