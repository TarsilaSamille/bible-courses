import { C, T, V } from '../shared.mts';

export default {
  id: 16,
  title: T('Verbos en -μαι y la pasiva'),
  subtitle: T('έρχομαι, φοβάμαι, γεννήθηκε'),
  section: T('El verbo'),
  bibleRef: ['LUK.15.24'],
  body: C(`Muchos verbos griegos tienen otro juego de finales, en {-μαι}. Unos son así por naturaleza; otros son la pasiva de un verbo común.

## Dos modelos

{έρχομαι} «vengo», {έρχεσαι}, {έρχεται}, {ερχόμαστε}, {έρχεστε}, {έρχονται}.

{φοβάμαι} «tengo miedo», {φοβάσαι}, {φοβάται}, {φοβόμαστε}, {φοβάστε}, {φοβούνται}. Así van {κοιμάμαι} «duermo» y {θυμάμαι} «recuerdo».

## La pasiva

De {γράφω} viene {γράφομαι}: {Το γράμμα γράφεται} «la carta se escribe». Quien hace la acción va con {από}: {από τον Παύλο} «por Pablo».

## El pasado en -θηκα

{φοβήθηκα} «tuve miedo», {κοιμήθηκα} «dormí», {γεννήθηκα} «nací», {χάθηκα} «me perdí», {βρέθηκα} «fui encontrado». Los finales son los del pasado común: {-α}, {-ες}, {-ε}, {-αμε}, {-ατε}, {-αν}. Algunos verbos traen {-τηκα}: {γράφτηκε} «fue escrito». {έρχομαι} es una excepción, con {ήρθα}.

## Unos a otros

En plural, la forma puede ser recíproca: {αγαπιούνται} «se aman».`),
  vocab: [
    V('φοβάμαι', 'φοβάμαι', 'tener miedo'),
    V('κοιμάμαι', 'κοιμάμαι', 'dormir'),
    V('θυμάμαι', 'θυμάμαι', 'recordar'),
    V('κάθομαι', 'κάθομαι', 'sentarse, estar sentado'),
    V('σηκώνομαι', 'σηκώνομαι', 'levantarse'),
    V('γεννιέμαι', 'γεννιέμαι', 'nacer'),
    V('χάνομαι', 'χάνομαι', 'perderse'),
    V('βρίσκομαι', 'βρίσκομαι', 'encontrarse, estar'),
    V('από', 'από', 'de, por'),
    V('Βηθλεέμ', 'Βηθλεέμ', 'Belén'),
  ],
  rules: [
    { n: '1', text: T('Presente: {-ομαι}, {-εσαι}, {-εται}, {-όμαστε}, {-εστε}, {-ονται}.') },
    { n: '2', text: T('Pasado: por lo general {-θηκα} o {-τηκα}, con los finales comunes del pasado.') },
    { n: '3', text: T('Quien actúa en la pasiva: {από} + acusativo.') },
  ],
  notes: [
    { label: T('Después de να y θα'), text: T('Estos verbos cambian {-ηκα} por {-ώ}: {φοβήθηκα}, {να φοβηθώ}; {γεννήθηκε}, {θα γεννηθεί} «nacerá». Los finales son los de {μπορώ}.') },
  ],
  examples: [
    { text: 'Ο Ιησούς γεννήθηκε στη Βηθλεέμ.', translit: 'o iisús yeníthike sti vithleém', gloss: T('Jesús nació en Belén.') },
    { text: 'ἦν ἀπολωλὼς καὶ εὑρέθη', translit: 'in apololós ke evréthi', gloss: T('Griego antiguo: Estaba perdido y fue encontrado.') },
    { text: 'Ο γιος μου χάθηκε και βρέθηκε.', translit: 'o yos mu kháthike ke vréthike', gloss: T('Mi hijo se perdió y fue encontrado.') },
  ],
  tables: [
    { caption: T('Presente en -μαι'), head: [T('Persona'), 'έρχομαι', 'φοβάμαι'], rows: [['εγώ', 'έρχομαι', 'φοβάμαι'], ['εσύ', 'έρχεσαι', 'φοβάσαι'], [T('él, ella'), 'έρχεται', 'φοβάται'], ['εμείς', 'ερχόμαστε', 'φοβόμαστε'], ['εσείς', 'έρχεστε', 'φοβάστε'], [T('ellos, ellas'), 'έρχονται', 'φοβούνται']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Los discípulos tienen miedo» es:'), options: [T('Οι μαθητές φοβάται.'), T('Οι μαθητές φοβούνται.'), T('Οι μαθητές φοβάσαι.')], answer: 1, explanation: T('«Ellos» en los verbos como {φοβάμαι} termina en {-ούνται}.') },
  exercises: [
    { kind: 'fill', prompt: T('¿Quién escribió? «Το γράμμα γράφτηκε ___ τον Παύλο» («por Pablo»).'), answer: 'από', hint: T('La preposición que también significa «de, desde».'), explanation: T('En la pasiva, quien actúa va después de {από}, en acusativo.') },
    { kind: 'choose', prompt: T('¿Qué forma es el pasado de {κοιμάμαι}?'), options: [T('κοιμάται'), T('κοιμήθηκα'), T('θα κοιμηθώ')], answer: 1, explanation: T('{-θηκα} marca el pasado; {κοιμάται} es presente y {θα κοιμηθώ} es futuro.') },
    { kind: 'match', prompt: T('Une el presente con el pasado.'), pairs: [{ a: 'έρχομαι', b: 'ήρθα' }, { a: 'φοβάμαι', b: 'φοβήθηκα' }, { a: 'χάνομαι', b: 'χάθηκα' }, { a: 'βρίσκομαι', b: 'βρέθηκα' }], answer: [0, 1, 2, 3], explanation: T('Tres siguen {-θηκα}; {έρχομαι} tiene pasado propio.') },
  ],
};
