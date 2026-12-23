import { C, T, V } from '../shared.mts';

export default {
  id: 6,
  title: T('El presente y el verbo «ser»'),
  subtitle: T('λέγω, λέγεις, λέγει'),
  section: T('El verbo'),
  bibleRef: ['JHN.9.38', 'JHN.6.47', 'MAT.5.14', 'JHN.10.27', 'JHN.16.31'],
  body: C(`El verbo griego cambia de final según la persona. El diccionario lo presenta en la forma de «yo» del presente: {λέγω} (legō) «digo».

## Los finales

{λέγω}, {λέγεις}, {λέγει}, {λέγομεν}, {λέγετε}, {λέγουσι} (legō, legeis, legei, legomen, legete, legousi). Quita {-ω} y pon los finales: {πιστεύω} (pisteuō) «creo», {πιστεύομεν} «creemos». El final de «ellos» puede ganar una {ν}: {λέγουσιν}.

## El pronombre es opcional

El final ya dice la persona. {ἐγώ} (egō) «yo» y {σύ} (sy) «tú» aparecen para destacar.

## Qué dice el presente

Muestra la acción en curso, repetida o general. {ἀκούω} (akouō) puede ser «oigo» o «estoy oyendo». El contexto elige.

## El verbo «ser»

Es irregular: {εἰμί}, {εἶ}, {ἐστίν}, {ἐσμέν}, {ἐστέ}, {εἰσίν} (eimi, ei, estin, esmen, este, eisin). Cubre «ser» y «estar».

## Negar

Se pone {οὐ} (ou) antes del verbo. Ante vocal con espíritu suave es {οὐκ}; con áspero, {οὐχ}: {οὐκ ἀκούω} «no oigo».`),
  vocab: [
    V('λέγω', 'λέγω', 'decir'),
    V('πιστεύω', 'πιστεύω', 'creer'),
    V('ἀκούω', 'ἀκούω', 'oír'),
    V('ἔχω', 'ἔχω', 'tener'),
    V('γινώσκω', 'γινώσκω', 'conocer'),
    V('γράφω', 'γράφω', 'escribir'),
    V('βλέπω', 'βλέπω', 'ver, mirar'),
    V('εἰμί', 'εἰμί', 'ser, estar'),
    V('οὐ', 'οὐ', 'no'),
    V('ἀμήν', 'ἀμήν', 'amén, en verdad'),
    V('σύ', 'σύ', 'tú'),
  ],
  rules: [
    { n: '1', text: T('Presente: {-ω}, {-εις}, {-ει}, {-ομεν}, {-ετε}, {-ουσι(ν)}.') },
    { n: '2', text: T('{οὐ} ante consonante, {οὐκ} ante espíritu suave, {οὐχ} ante áspero.') },
    { n: '3', text: T('Una pregunta puede tener las mismas palabras que la afirmación; el signo {;} la distingue.') },
  ],
  notes: [
    { label: T('Oír con genitivo'), text: T('{ἀκούω} puede llevar en genitivo aquello o aquel que se oye: {τῆς φωνῆς μου ἀκούουσιν} (tēs phōnēs mou akouousin), «oyen mi voz». Ese «de» no se traduce.') },
  ],
  examples: [
    { text: 'πιστεύω, κύριε', translit: 'pisteuō, kyrie', gloss: T('Creo, Señor.') },
    { text: 'Ὑμεῖς ἐστε τὸ φῶς τοῦ κόσμου', translit: 'hymeis este to phōs tou kosmou', gloss: T('Vosotros sois la luz del mundo.') },
    { text: 'ἄρτι πιστεύετε;', translit: 'arti pisteuete?', gloss: T('¿Ahora creéis?') },
    { text: 'ἀμὴν ἀμὴν λέγω ὑμῖν', translit: 'amēn amēn legō hymin', gloss: T('En verdad, en verdad os digo.') },
  ],
  tables: [
    { caption: T('El presente'), head: [T('Persona'), 'λέγω', 'πιστεύω', 'εἰμί'], rows: [[T('yo'), 'λέγω', 'πιστεύω', 'εἰμί'], [T('tú'), 'λέγεις', 'πιστεύεις', 'εἶ'], [T('él, ella'), 'λέγει', 'πιστεύει', 'ἐστί(ν)'], [T('nosotros'), 'λέγομεν', 'πιστεύομεν', 'ἐσμέν'], [T('vosotros'), 'λέγετε', 'πιστεύετε', 'ἐστέ'], [T('ellos, ellas'), 'λέγουσι(ν)', 'πιστεύουσι(ν)', 'εἰσί(ν)']] },
  ],
  exercise: { kind: 'choose', prompt: T('{ἀκούουσιν} quiere decir:'), options: [T('ellos oyen'), T('vosotros oís'), T('nosotros oímos')], answer: 0, explanation: T('{-ουσιν} es el final de «ellos, ellas».') },
  exercises: [
    { kind: 'fill', prompt: T('Pon {λέγω} en la forma de «nosotros», presente: «ἡμεῖς ___».'), answer: 'λέγομεν', hint: T('El final tiene cuatro letras y termina en {ν}.'), explanation: T('«Nosotros» en el presente termina en {-ομεν}.') },
    { kind: 'choose', prompt: T('¿Cuál es correcto para «no tengo»? {ἔχω} empieza con espíritu suave.'), options: [T('οὐκ ἔχω'), T('οὐχ ἔχω'), T('οὐ ἔχω')], answer: 0, explanation: T('Ante vocal con espíritu suave, la negación es {οὐκ}.') },
    { kind: 'match', prompt: T('Une la forma de {εἰμί} con la persona.'), pairs: [{ a: 'εἶ', b: T('tú') }, { a: 'ἐστίν', b: T('él, ella') }, { a: 'ἐσμέν', b: T('nosotros') }, { a: 'ἐστέ', b: T('vosotros') }], answer: [0, 1, 2, 3], explanation: T('En {ἐσμέν} y {ἐστέ} todavía se ven los finales {-μεν} y {-τε}.') },
  ],
};
