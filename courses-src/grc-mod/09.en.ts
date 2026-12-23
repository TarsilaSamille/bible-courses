import { C, T, V } from '../shared.mts';

export default {
  id: 9,
  title: T('The past: έγραψα'),
  subtitle: T('έγραψα, πίστεψα, αγάπησα'),
  section: T('The verb'),
  bibleRef: ['JHN.11.35'],
  body: C(`To tell what happened, Greek uses the aorist, a past tense that shows the action as a whole: {έγραψα} (éghrapsa) "I wrote".

## Two signs

The first is an s before the ending, often fused with the last consonant of the verb. The second is the stress, which moves back to the third syllable from the end.

{γράφω}, {έγραψα}; {πιστεύω}, {πίστεψα} (pístepsa) "I believed"; {διαβάζω}, {διάβασα} (dhyávasa) "I read"; {ανοίγω} (anígho) "I open", {άνοιξα} (ániksa) "I opened"; {αγαπάω}, {αγάπησα} (aghápisa) "I loved"; {ακούω}, {άκουσα} (ákusa) "I heard".

## The endings

{-α}, {-ες}, {-ε}, {-αμε}, {-ατε}, {-αν}: {πίστεψα}, {πίστεψες}, {πίστεψε}, {πιστέψαμε} (pistépsame), {πιστέψατε}, {πίστεψαν}.

## The ε- in front

If the word is too short for the stress to move back, an {ε-} is added: {έγραψα}, {έγραψες}, {έγραψε}, {έγραψαν}. When it is not needed, it disappears: {γράψαμε} (ghrápsame), {γράψατε}. {πίστεψα} already has three syllables, so no {ε-} appears.`),
  vocab: [
    V('έγραψα', 'γράφω', 'I wrote (éghrapsa)'),
    V('διάβασα', 'διαβάζω', 'I read, past (dhyávasa)'),
    V('μίλησα', 'μιλάω', 'I spoke (mílisa)'),
    V('άκουσα', 'ακούω', 'I heard (ákusa)'),
    V('ανοίγω', 'ανοίγω', 'to open (anígho)'),
    V('σώζω', 'σώζω', 'to save (sózo)'),
    V('δακρύζω', 'δακρύζω', 'to shed tears (dhakrízo)'),
    V('χθες', 'χθες', 'yesterday (khthes)'),
    V('γράμμα', 'γράμμα', 'letter (ghráma)'),
    V('πόρτα', 'πόρτα', 'door (pórta)'),
  ],
  rules: [
    { n: '1', text: T('Past endings: {-α}, {-ες}, {-ε}, {-αμε}, {-ατε}, {-αν}.') },
    { n: '2', text: T('Many verbs in {-φω}, {-πω}, {-βω} and {-εύω} make {-ψα}; many in {-γω}, {-κω} and {-χω}, {-ξα}; those in {-άω}, as a rule, {-ησα}.') },
    { n: '3', text: T('{ε-} comes in only when a syllable is missing for the stress: {έγραψα}, but {γράψαμε}.') },
  ],
  notes: [
    { label: T('Verbs in -ζω'), text: T('Many make {-σα}: {διαβάζω}, {διάβασα}; {σώζω}, {έσωσα} (ésosa) "I saved". Others make {-ξα}: {φωνάζω} (fonázo) "I shout", {φώναξα} (fónaksa). It pays to learn each verb with its past.') },
  ],
  examples: [
    { text: 'ἐδάκρυσεν ὁ Ἰησοῦς', translit: 'edhákrisen o iisús', gloss: T('Ancient Greek, where this past took ε- in long words too: Jesus wept.') },
    { text: 'Ο Ιησούς δάκρυσε.', translit: 'o iisús dhákrise', gloss: T('The same today, without ε-: Jesus wept.') },
    { text: 'Χθες διάβασα το γράμμα του.', translit: 'khthes dhyávasa to ghráma tu', gloss: T('Yesterday I read his letter.') },
  ],
  tables: [
    { caption: T('The aorist'), head: [T('Person'), 'γράφω', 'πιστεύω', 'αγαπάω'], rows: [['εγώ', 'έγραψα', 'πίστεψα', 'αγάπησα'], ['εσύ', 'έγραψες', 'πίστεψες', 'αγάπησες'], [T('he, she'), 'έγραψε', 'πίστεψε', 'αγάπησε'], ['εμείς', 'γράψαμε', 'πιστέψαμε', 'αγαπήσαμε'], ['εσείς', 'γράψατε', 'πιστέψατε', 'αγαπήσατε'], [T('they'), 'έγραψαν', 'πίστεψαν', 'αγάπησαν']] },
  ],
  exercise: { kind: 'choose', prompt: T('"They heard" is:'), options: [T('άκουσαν'), T('ακούσαμε'), T('ακούνε')], answer: 0, explanation: T('{-αν} is "they" in the past; {ακούνε} is present.') },
  exercises: [
    { kind: 'fill', prompt: T('Put {γράφω} in the past: "Χθες εμείς ___ το γράμμα" ("yesterday we wrote the letter").'), answer: 'γράψαμε', hint: T('Here {ε-} is not needed.'), explanation: T('With {-αμε} there are already three syllables, so the stress fits without {ε-}.') },
    { kind: 'choose', prompt: T('Why does {έγραψα} have {ε-} and {μίλησα} not?'), options: [T('{μίλησα} already has three syllables'), T('{μίλησα} is present'), T('{μίλησα} is plural')], answer: 0, explanation: T('{ε-} makes room for the stress, on the third syllable from the end.') },
    { kind: 'match', prompt: T('Match the present with the past.'), pairs: [{ a: 'ανοίγω', b: 'άνοιξα' }, { a: 'πιστεύω', b: 'πίστεψα' }, { a: 'μιλάω', b: 'μίλησα' }, { a: 'διαβάζω', b: 'διάβασα' }], answer: [0, 1, 2, 3], explanation: T('The s fuses with the consonant: {γ} + s gives {ξ}, and {-εύω} gives {-εψα}.') },
  ],
};
