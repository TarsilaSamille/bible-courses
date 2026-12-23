import { C, T, V } from '../shared.mts';

export default {
  id: 5,
  title: T('The gender of nouns'),
  subtitle: T('la verdad, el problema, la mano'),
  section: T('The noun'),
  bibleRef: ['MAT.6.13', 'EPH.2.8'],
  body: C(`Every Spanish noun is masculine or feminine, even when it names a thing. English has no such system, so learn each noun with its article.

## The ending helps

As a rule, {-o} is masculine and {-a} is feminine: {el libro}, {la casa}. Nouns in {-ción}, {-dad} and {-tud} are feminine: {la oración} "prayer", {la verdad}, {la multitud}. Nouns in {-aje} are masculine: {el viaje} "the journey".

## Outside the rule

{la mano} "the hand" is feminine. {el día} is masculine, and so are several nouns in {-ma} that come from Greek: {el problema}, {el tema}, {el idioma} "the language".

## People

{-o} becomes {-a}: {el hijo}, {la hija} "the daughter". Others have a separate word: {el hombre}, {la mujer}; {el rey}, {la reina} "the queen". Some only change the article: {el testigo} "the witness", a man, and {la testigo}, a woman.

## One noun, two meanings

{el orden} is the arrangement, {la orden} is the command. {el capital} is money, {la capital} is the city.`),
  vocab: [
    V('mano', 'mano', 'hand'),
    V('oración', 'oración', 'prayer; sentence'),
    V('viaje', 'viaje', 'journey'),
    V('problema', 'problema', 'problem'),
    V('hija', 'hija', 'daughter'),
    V('reina', 'reina', 'queen'),
    V('testigo', 'testigo', 'witness'),
    V('poder', 'poder', 'power'),
    V('gracia', 'gracia', 'grace'),
    V('multitud', 'multitud', 'crowd'),
  ],
  rules: [
    { n: '1', text: T('{-ción}, {-dad}, {-tud}: feminine. {-aje}: masculine.') },
    { n: '2', text: T('{la mano} is feminine; {el día} and {el problema} are masculine.') },
    { n: '3', text: T('The article can change the meaning: {el orden}, {la orden}.') },
  ],
  notes: [
    { label: T('Watch these'), text: T('The ending does not tell you the gender of these: {la leche} "milk", {la sangre} "blood", {la sal} "salt", {la nariz} "nose", {el árbol} "tree", {el dolor} "pain", {el color} "color", {el puente} "bridge".') },
  ],
  examples: [
    { text: 'porque tuyo es el reino, y el poder, y la gloria', gloss: T('For yours is the kingdom, and the power, and the glory.') },
    { text: 'Porque por gracia sois salvos por medio de la fe', gloss: T('For by grace you are saved, through faith.') },
    { text: 'La mano del rey es fuerte.', gloss: T('The king\'s hand is strong.') },
  ],
  tables: [
    { caption: T('Ending and gender'), head: [T('Ending'), T('Gender'), T('Example')], rows: [['-ción', T('feminine'), 'la oración'], ['-dad', T('feminine'), 'la verdad'], ['-tud', T('feminine'), 'la multitud'], ['-aje', T('masculine'), 'el viaje'], [T('-ma (from Greek)'), T('masculine'), 'el problema']] },
  ],
  exercise: { kind: 'choose', prompt: T('Which of these nouns is masculine?'), options: [T('oración'), T('mano'), T('idioma')], answer: 2, explanation: T('{idioma} comes from Greek and is masculine despite the {-a}. {mano} is feminine despite the {-o}.') },
  exercises: [
    { kind: 'fill', prompt: T('Add the definite article: "___ verdad".'), answer: 'la', hint: T('Look at the ending -dad.'), explanation: T('Nouns in {-dad} are feminine: {la verdad}.') },
    { kind: 'choose', prompt: T('{la orden del rey} is:'), options: [T('how the palace is arranged'), T('the king\'s money'), T('what the king commands')], answer: 2, explanation: T('With {la}, {orden} is a command. With {el}, it is an arrangement.') },
    { kind: 'match', prompt: T('Match the masculine with the feminine.'), pairs: [{ a: 'el hijo', b: 'la hija' }, { a: 'el hombre', b: 'la mujer' }, { a: 'el rey', b: 'la reina' }, { a: 'el testigo', b: 'la testigo' }], answer: [0, 1, 2, 3], explanation: T('Some change the ending, others have a separate word, and {testigo} only changes the article.') },
  ],
};
