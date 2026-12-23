import { C, T, V } from '../shared.mts';

export default {
  id: 4,
  title: T('Ser y tener'),
  subtitle: T('είμαι, είσαι, είναι; έχω, έχεις, έχει'),
  section: T('El verbo'),
  bibleRef: ['JHN.14.6'],
  body: C(`Son los dos verbos más usados. El diccionario griego presenta el verbo en la forma de «yo», porque el griego moderno no tiene infinitivo como «ser» o «tener».

## είμαι

{είμαι} (íme) «soy, estoy», {είσαι} (íse) «eres, estás», {είναι} (íne) «es, está», {είμαστε} (ímaste) «somos», {είστε} (íste) «sois», {είναι} «son».

## έχω

{έχω} (ékho) «tengo», {έχεις} (ékhis), {έχει} (ékhi), {έχουμε} (ékhume), {έχετε} (ékhete), {έχουν} (ékhun).

## El pronombre es opcional

El final del verbo ya dice quién es. {εγώ} (eghó) «yo», {εσύ} (esí) «tú», {εμείς} (emís) «nosotros» y {εσείς} (esís) «vosotros» aparecen para destacar.

## Trato de respeto

Con {εσείς} y el verbo en plural se habla también a una sola persona, con respeto: {Είστε ο δάσκαλος;} (íste o dháskalos) «¿Es usted el maestro?».

## Negar y preguntar

{δεν} (dhen) «no» va delante del verbo: {δεν έχω ψωμί} (dhen ékho psomí) «no tengo pan». La pregunta termina en {;}, que es el signo de interrogación griego.`),
  vocab: [
    V('είμαι', 'είμαι', 'ser, estar (íme)'),
    V('έχω', 'έχω', 'tener (ékho)'),
    V('εγώ', 'εγώ', 'yo (eghó)'),
    V('εσύ', 'εσύ', 'tú (esí)'),
    V('εμείς', 'εμείς', 'nosotros (emís)'),
    V('εσείς', 'εσείς', 'vosotros, ustedes (esís)'),
    V('δεν', 'δεν', 'no (dhen)'),
    V('δάσκαλος', 'δάσκαλος', 'maestro (dháskalos)'),
    V('αλήθεια', 'αλήθεια', 'verdad (alíthya)'),
    V('ελπίδα', 'ελπίδα', 'esperanza (elpídha)'),
  ],
  rules: [
    { n: '1', text: T('{είμαι}: είμαι, είσαι, είναι, είμαστε, είστε, είναι.') },
    { n: '2', text: T('{έχω}: έχω, έχεις, έχει, έχουμε, έχετε, έχουν.') },
    { n: '3', text: T('{δεν} va justo delante del verbo.') },
  ],
  notes: [
    { label: T('Dos formas vivas'), text: T('Para «sois» oirás {είστε} y también {είσαστε} (ísaste). Para «tienen», {έχουν} y, en la conversación, {έχουνε} (ékhune). El sentido es el mismo.') },
  ],
  examples: [
    { text: 'ἐγώ εἰμι ἡ ὁδὸς καὶ ἡ ἀλήθεια καὶ ἡ ζωή', translit: 'eghó imi i odhós ke i alíthia ke i zoí', gloss: T('Griego antiguo: Yo soy el camino, la verdad y la vida. Hoy εἰμι se dice είμαι.') },
    { text: 'Εμείς έχουμε ελπίδα.', translit: 'emís ékhume elpídha', gloss: T('Nosotros tenemos esperanza.') },
    { text: 'Δεν είσαι ο Πέτρος;', translit: 'dhen íse o pétros', gloss: T('¿No eres Pedro?') },
  ],
  tables: [
    { caption: T('είμαι y έχω en presente'), head: [T('Persona'), 'είμαι', 'έχω'], rows: [['εγώ', 'είμαι', 'έχω'], ['εσύ', 'είσαι', 'έχεις'], [T('él, ella'), 'είναι', 'έχει'], ['εμείς', 'είμαστε', 'έχουμε'], ['εσείς', 'είστε', 'έχετε'], [T('ellos, ellas'), 'είναι', 'έχουν']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Somos discípulos» es:'), options: [T('Είστε μαθητές.'), T('Είμαστε μαθητές.'), T('Είναι μαθητές.')], answer: 1, explanation: T('{είμαστε} es «nosotros»; {είστε} es «vosotros», y {είναι} es «él» o «ellos».') },
  exercises: [
    { kind: 'fill', prompt: T('Completa con {έχω}: «Εσύ ___ ψωμί» («tú tienes pan»).'), answer: 'έχεις', hint: T('Final de «tú».'), explanation: T('La persona «tú» termina en {-εις}.') },
    { kind: 'choose', prompt: T('¿Qué indica el signo {;} al final de la frase griega?'), options: [T('una pausa'), T('una pregunta'), T('una orden')], answer: 1, explanation: T('El signo de interrogación griego tiene la forma de nuestro punto y coma.') },
    { kind: 'match', prompt: T('Une el verbo con la persona.'), pairs: [{ a: 'είμαι', b: 'εγώ' }, { a: 'είσαι', b: 'εσύ' }, { a: 'έχουμε', b: 'εμείς' }, { a: 'έχετε', b: 'εσείς' }], answer: [0, 1, 2, 3], explanation: T('El final del verbo muestra la persona, y por eso el pronombre puede faltar.') },
  ],
};
