import { C, T, V } from '../shared.mts';

export default {
  id: 9,
  title: T('El pasado: έγραψα'),
  subtitle: T('έγραψα, πίστεψα, αγάπησα'),
  section: T('El verbo'),
  bibleRef: ['JHN.11.35'],
  body: C(`Para contar lo que pasó, el griego usa el aoristo, un pasado que muestra la acción entera: {έγραψα} (éghrapsa) «escribí».

## Dos señales

La primera es una s antes del final, muchas veces fundida con la consonante del verbo. La segunda es el acento, que retrocede a la antepenúltima sílaba.

{γράφω}, {έγραψα}; {πιστεύω}, {πίστεψα} (pístepsa) «creí»; {διαβάζω}, {διάβασα} (dhyávasa) «leí»; {ανοίγω} (anígho) «abro», {άνοιξα} (ániksa) «abrí»; {αγαπάω}, {αγάπησα} (aghápisa) «amé»; {ακούω}, {άκουσα} (ákusa) «oí».

## Los finales

{-α}, {-ες}, {-ε}, {-αμε}, {-ατε}, {-αν}: {πίστεψα}, {πίστεψες}, {πίστεψε}, {πιστέψαμε} (pistépsame), {πιστέψατε}, {πίστεψαν}.

## La ε- de delante

Si la palabra es demasiado corta para que el acento retroceda, entra una {ε-}: {έγραψα}, {έγραψες}, {έγραψε}, {έγραψαν}. Cuando no hace falta, desaparece: {γράψαμε} (ghrápsame), {γράψατε}. {πίστεψα} ya tiene tres sílabas, y la {ε-} no aparece.`),
  vocab: [
    V('έγραψα', 'γράφω', 'escribí (éghrapsa)'),
    V('διάβασα', 'διαβάζω', 'leí (dhyávasa)'),
    V('μίλησα', 'μιλάω', 'hablé (mílisa)'),
    V('άκουσα', 'ακούω', 'oí (ákusa)'),
    V('ανοίγω', 'ανοίγω', 'abrir (anígho)'),
    V('σώζω', 'σώζω', 'salvar (sózo)'),
    V('δακρύζω', 'δακρύζω', 'derramar lágrimas (dhakrízo)'),
    V('χθες', 'χθες', 'ayer (khthes)'),
    V('γράμμα', 'γράμμα', 'carta, letra (ghráma)'),
    V('πόρτα', 'πόρτα', 'puerta (pórta)'),
  ],
  rules: [
    { n: '1', text: T('Finales del pasado: {-α}, {-ες}, {-ε}, {-αμε}, {-ατε}, {-αν}.') },
    { n: '2', text: T('Muchos verbos en {-φω}, {-πω}, {-βω} y {-εύω} hacen {-ψα}; muchos en {-γω}, {-κω} y {-χω}, {-ξα}; los en {-άω}, por lo general, {-ησα}.') },
    { n: '3', text: T('La {ε-} solo entra cuando falta sílaba para el acento: {έγραψα}, pero {γράψαμε}.') },
  ],
  notes: [
    { label: T('Verbos en -ζω'), text: T('Muchos hacen {-σα}: {διαβάζω}, {διάβασα}; {σώζω}, {έσωσα} (ésosa) «salvé». Otros hacen {-ξα}: {φωνάζω} (fonázo) «grito», {φώναξα} (fónaksa). Conviene aprender cada verbo con su pasado.') },
  ],
  examples: [
    { text: 'ἐδάκρυσεν ὁ Ἰησοῦς', translit: 'edhákrisen o iisús', gloss: T('Griego antiguo, donde este pasado llevaba ε- también en palabras largas: Jesús lloró.') },
    { text: 'Ο Ιησούς δάκρυσε.', translit: 'o iisús dhákrise', gloss: T('Lo mismo hoy, sin la ε-: Jesús lloró.') },
    { text: 'Χθες διάβασα το γράμμα του.', translit: 'khthes dhyávasa to ghráma tu', gloss: T('Ayer leí la carta de él.') },
  ],
  tables: [
    { caption: T('El aoristo'), head: [T('Persona'), 'γράφω', 'πιστεύω', 'αγαπάω'], rows: [['εγώ', 'έγραψα', 'πίστεψα', 'αγάπησα'], ['εσύ', 'έγραψες', 'πίστεψες', 'αγάπησες'], [T('él, ella'), 'έγραψε', 'πίστεψε', 'αγάπησε'], ['εμείς', 'γράψαμε', 'πιστέψαμε', 'αγαπήσαμε'], ['εσείς', 'γράψατε', 'πιστέψατε', 'αγαπήσατε'], [T('ellos, ellas'), 'έγραψαν', 'πίστεψαν', 'αγάπησαν']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Oyeron» es:'), options: [T('άκουσαν'), T('ακούσαμε'), T('ακούνε')], answer: 0, explanation: T('{-αν} es «ellos» en pasado; {ακούνε} es presente.') },
  exercises: [
    { kind: 'fill', prompt: T('Pon {γράφω} en pasado: «Χθες εμείς ___ το γράμμα» («ayer nosotros escribimos la carta»).'), answer: 'γράψαμε', hint: T('Aquí la {ε-} no hace falta.'), explanation: T('Con {-αμε} ya hay tres sílabas, y el acento cabe sin la {ε-}.') },
    { kind: 'choose', prompt: T('¿Por qué {έγραψα} tiene {ε-} y {μίλησα} no?'), options: [T('{μίλησα} ya tiene tres sílabas'), T('{μίλησα} es presente'), T('{μίλησα} es plural')], answer: 0, explanation: T('La {ε-} sirve para dar lugar al acento, en la antepenúltima.') },
    { kind: 'match', prompt: T('Une el presente con el pasado.'), pairs: [{ a: 'ανοίγω', b: 'άνοιξα' }, { a: 'πιστεύω', b: 'πίστεψα' }, { a: 'μιλάω', b: 'μίλησα' }, { a: 'διαβάζω', b: 'διάβασα' }], answer: [0, 1, 2, 3], explanation: T('La s se funde con la consonante: {γ} + s da {ξ}, y {-εύω} da {-εψα}.') },
  ],
};
