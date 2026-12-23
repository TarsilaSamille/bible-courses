import { C, T, V } from '../shared.mts';

export default {
  id: 23,
  title: T('Pronombres de objeto: me, te, lo, le'),
  subtitle: T('με βλέπει, μου μιλάει, σ’ αγαπώ'),
  section: T('Los pronombres'),
  bibleRef: ['JHN.21.17'],
  body: C(`El griego tiene pronombres cortos que se apoyan en el verbo, por lo general delante de él.

## A quién se ve

Son formas del acusativo: {με} «me», {σε} «te», {τον} «lo», {την} «la», {το} «lo», neutro; {μας} «nos», {σας} «os», {τους}, {τις}, {τα} «los, las». {Ο Θεός με βλέπει} «Dios me ve». {Τον ξέρω} «lo conozco».

## A quién se dice o se da

Son formas del genitivo, iguales a los posesivos: {μου} «me, a mí», {σου}, {του} «le, a él», {της} «le, a ella», {μας}, {σας}, {τους}. {Μου μιλάει} «me habla». {Του δίνω νερό} «le doy agua».

## Los dos juntos

La persona va primero, la cosa después: {Μου το δίνει} «me lo da».

## El lugar

Con {δεν}, {θα} y {να}, el pronombre queda entre ellos y el verbo: {δεν τον ξέρω}, {θα σε δω}, {θέλω να σου πω}. Después de una orden afirmativa va detrás: {Δώσε μου νερό!}

## Formas fuertes

{εμένα} «a mí» y {εσένα} «a ti» sirven para destacar y para después de preposición: {για εσένα} «para ti».`),
  vocab: [
    V('με', 'εγώ', 'me'),
    V('σε', 'εσύ', 'te'),
    V('τον', 'αυτός', 'lo, él'),
    V('εμένα', 'εγώ', 'a mí, mí'),
    V('εσένα', 'εσύ', 'a ti, ti'),
    V('για', 'για', 'para, por, sobre'),
    V('αρέσω', 'αρέσω', 'gustar'),
    V('στέλνω', 'στέλνω', 'enviar'),
    V('ψαλμός', 'ψαλμός', 'salmo'),
    V('δείχνω', 'δείχνω', 'mostrar'),
  ],
  rules: [
    { n: '1', text: T('Pronombre corto delante del verbo: {τον βλέπω}.') },
    { n: '2', text: T('Persona antes de cosa: {μου το δίνει}.') },
    { n: '3', text: T('{δεν}, {θα}, {να} + pronombre + verbo.') },
  ],
  notes: [
    { label: T('Gustar'), text: T('En griego, como en español, la cosa gusta a la persona: {Μου αρέσει το βιβλίο} «me gusta el libro», {Μου αρέσουν οι ψαλμοί} «me gustan los salmos». El verbo concuerda con la cosa.') },
  ],
  examples: [
    { text: 'σὺ γινώσκεις ὅτι φιλῶ σε', translit: 'si yinóskis óti filó se', gloss: T('Griego antiguo, con el pronombre después del verbo: Tú sabes que te quiero.') },
    { text: 'Ξέρεις ότι σ’ αγαπώ.', translit: 'kséris óti saghapó', gloss: T('Griego de hoy, con el pronombre delante: Sabes que te quiero.') },
    { text: 'Ο δάσκαλος μας έδειξε το βιβλίο.', translit: 'o dháskalos mas édhikse to vivlío', gloss: T('El maestro nos mostró el libro.') },
  ],
  tables: [
    { caption: T('Los pronombres cortos'), head: [T('Persona'), T('Ve'), T('Habla a')], rows: [[T('yo'), 'με βλέπει', 'μου μιλάει'], [T('tú'), 'σε βλέπει', 'σου μιλάει'], [T('él'), 'τον βλέπει', 'του μιλάει'], [T('ella'), 'τη βλέπει', 'της μιλάει'], [T('nosotros'), 'μας βλέπει', 'μας μιλάει'], [T('vosotros'), 'σας βλέπει', 'σας μιλάει'], [T('ellos'), 'τους βλέπει', 'τους μιλάει']] },
  ],
  exercise: { kind: 'choose', prompt: T('«No lo conozco» es:'), options: [T('Τον δεν ξέρω.'), T('Δεν ξέρω τον.'), T('Δεν τον ξέρω.')], answer: 2, explanation: T('El pronombre corto queda entre {δεν} y el verbo.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa: «Η μητέρα ___ δίνει ψωμί» («la madre me da pan»).'), answer: 'μου', hint: T('«A mí», igual al posesivo «mi».'), explanation: T('Quien recibe va en genitivo: {μου}, no {με}.') },
    { kind: 'choose', prompt: T('{Θα της το πω} quiere decir:'), options: [T('Se lo diré a él'), T('Ella me lo dirá'), T('Se lo diré a ella')], answer: 2, explanation: T('{της} es «a ella», {το} es «eso», y {πω} es «yo».') },
    { kind: 'match', prompt: T('Une la frase con su sentido.'), pairs: [{ a: 'Με ακούει.', b: T('Él me oye.') }, { a: 'Σε ακούει.', b: T('Él te oye.') }, { a: 'Τους ακούει.', b: T('Él los oye.') }, { a: 'Μας ακούει.', b: T('Él nos oye.') }], answer: [0, 1, 2, 3], explanation: T('El verbo es el mismo; el pronombre dice quién es oído.') },
  ],
};
