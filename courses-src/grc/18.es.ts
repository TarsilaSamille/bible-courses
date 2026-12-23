import { C, T, V } from '../shared.mts';

export default {
  id: 18,
  title: T('El futuro y la voz media'),
  subtitle: T('λύσω, λύσομαι; ἔσται, ὄψονται'),
  section: T('El verbo'),
  bibleRef: ['JHN.8.32', 'MAT.1.21', 'MAT.6.21', 'MAT.5.8'],
  body: C(`El futuro activo es fácil de formar: una {σ} entre la raíz y los finales del presente.

## Futuro activo

{λύω}, {λύσω} «soltaré», {λύσεις}, {λύσει}. Las consonantes se funden con la {σ} como en el aoristo, pero sin aumento: {γράψω}, {διώξω}, {βαπτίσω}. El contracto alarga la vocal: {ἀγαπήσω}, {ποιήσω}.

## Qué es la voz media

En la voz activa el sujeto actúa. En la media actúa y está implicado en lo que hace: en sí, para sí o en su interés. Los finales son {-ομαι}, {-ῃ}, {-εται}, {-όμεθα}, {-εσθε}, {-ονται}. El futuro medio es {λύσομαι}.

## Activo en presente, medio en futuro

Varios verbos comunes tienen presente activo y futuro con finales medios, que se traduce como activo: {γινώσκω}, {γνώσομαι} «conoceré»; {λαμβάνω}, {λήμψομαι} «recibiré»; {ὁράω}, {ὄψομαι} «veré». Lo mismo hace {εἰμί}: {ἔσομαι}.

## Futuro que manda

Como en español, el futuro puede ser orden: {καλέσεις τὸ ὄνομα αὐτοῦ Ἰησοῦν} «llamarás su nombre Jesús».`),
  vocab: [
    V('ἐλευθερόω', 'ἐλευθερόω', 'liberar'),
    V('λαμβάνω', 'λαμβάνω', 'tomar, recibir'),
    V('λαός', 'λαός', 'pueblo'),
    V('θησαυρός', 'θησαυρός', 'tesoro'),
    V('ἐκεῖ', 'ἐκεῖ', 'allí'),
    V('ὅπου', 'ὅπου', 'donde'),
    V('ὄψομαι', 'ὁράω', 'veré'),
    V('γνώσομαι', 'γινώσκω', 'conoceré'),
    V('ἀπό', 'ἀπό', 'de, desde (con genitivo)'),
  ],
  rules: [
    { n: '1', text: T('Futuro activo: raíz + {σ} + finales del presente, sin aumento.') },
    { n: '2', text: T('Futuro medio: raíz + {σ} + {-ομαι}, {-ῃ}, {-εται}…') },
    { n: '3', text: T('Si el futuro es solo medio, tradúcelo como activo: {ὄψονται} «verán».') },
  ],
  notes: [
    { label: T('Verbos en {λ}, {μ}, {ν}, {ρ}'), text: T('Si la raíz termina en {λ}, {μ}, {ν} o {ρ}, el futuro por lo general no muestra la {σ} y se conjuga como {ποιῶ}: {μένω} «permanezco», {μενῶ} «permaneceré». El acento distingue las dos formas.') },
  ],
  examples: [
    { text: 'καὶ ἡ ἀλήθεια ἐλευθερώσει ὑμᾶς', translit: 'kai hē alētheia eleutherōsei hymas', gloss: T('Y la verdad os hará libres.') },
    { text: 'αὐτὸς γὰρ σώσει τὸν λαὸν αὐτοῦ', translit: 'autos gar sōsei ton laon autou', gloss: T('Pues él salvará a su pueblo.') },
    { text: 'ἐκεῖ ἔσται καὶ ἡ καρδία σου', translit: 'ekei estai kai hē kardia sou', gloss: T('Allí estará también tu corazón.') },
    { text: 'αὐτοὶ τὸν θεὸν ὄψονται', translit: 'autoi ton theon opsontai', gloss: T('Ellos verán a Dios.') },
  ],
  tables: [
    { caption: T('El futuro'), head: [T('Persona'), T('Activo'), T('Medio'), 'ὁράω'], rows: [[T('yo'), 'λύσω', 'λύσομαι', 'ὄψομαι'], [T('tú'), 'λύσεις', 'λύσῃ', 'ὄψῃ'], [T('él, ella'), 'λύσει', 'λύσεται', 'ὄψεται'], [T('nosotros'), 'λύσομεν', 'λυσόμεθα', 'ὀψόμεθα'], [T('vosotros'), 'λύσετε', 'λύσεσθε', 'ὄψεσθε'], [T('ellos, ellas'), 'λύσουσι(ν)', 'λύσονται', 'ὄψονται']] },
  ],
  exercise: { kind: 'choose', prompt: T('{ὄψονται}, de {ὁράω}, es:'), options: [T('futuro medio, «ellos verán»'), T('futuro activo, «ellos verán»'), T('presente medio, «ellos se ven»')], answer: 0, explanation: T('El final {-ονται} es medio, aunque la traducción sea activa. El presente de {ὁράω} tiene otra raíz.') },
  exercises: [
    { kind: 'fill', prompt: T('Pon {γράφω} en futuro activo, «yo»: ___'), answer: 'γράψω', hint: T('{φ} + {σ} se escriben con una sola letra.'), explanation: T('{φσ} da {ψ}, y no hay aumento: «escribiré».') },
    { kind: 'choose', prompt: T('¿Qué forma quiere decir «él liberará»?'), options: [T('ἐλευθερώσει'), T('ἐλευθεροῖ'), T('ἠλευθέρωσεν')], answer: 0, explanation: T('El futuro tiene {σ} y no tiene aumento. Las otras son presente y aoristo.') },
    { kind: 'match', prompt: T('Une el presente con el futuro.'), pairs: [{ a: 'λαμβάνω', b: 'λήμψομαι' }, { a: 'γινώσκω', b: 'γνώσομαι' }, { a: 'ὁράω', b: 'ὄψομαι' }, { a: 'εἰμί', b: 'ἔσομαι' }], answer: [0, 1, 2, 3], explanation: T('Los cuatro tienen futuro con finales medios y traducción activa.') },
  ],
};
