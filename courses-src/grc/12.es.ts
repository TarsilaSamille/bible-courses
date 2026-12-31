import { C, T, V } from '../shared.mts';

export default {
  id: 12,
  title: T('Cuatro verbos irregulares: εἰμί, οἶδα, φημί, ἔρχομαι'),
  subtitle: T('ἦν, οἶδα, ἔφη, ἔρχεται'),
  section: T('El verbo'),
  bibleRef: ['JHN.1.10', 'JHN.9.25', 'JHN.4.25', 'JHN.14.3'],
  body: C(`Estos verbos se apartan del modelo de {λύω} y aparecen por todas partes.

## {εἰμί} en pasado y en futuro

El imperfecto es {ἤμην}, {ἦς}, {ἦν}, {ἦμεν}, {ἦτε}, {ἦσαν}: «yo era, tú eras». Este verbo no tiene aoristo; {ἦν} sirve para «era», «estaba» y «fue». El futuro es {ἔσομαι} «seré», {ἔσται} «será», {ἔσονται} «serán».

## {οἶδα}

Quiere decir «sé». La forma es de perfecto, pero el sentido es presente: {οἶδα}, {οἶδας}, {οἶδεν}, {οἴδαμεν}, {οἴδατε}, {οἴδασιν}.

## {φημί}

Es otro verbo para «decir». Se encuentran sobre todo {φησίν} «dice» y {ἔφη} «dijo».

## {ἔρχομαι}

Quiere decir «venir, ir». Sus finales son otros: {ἔρχομαι}, {ἔρχῃ}, {ἔρχεται}, {ἐρχόμεθα}, {ἔρχεσθε}, {ἔρχονται}. Son los finales de la voz media. Muchos verbos tienen solo formas medias en el presente y se traducen como activos: {γίνομαι} «llegar a ser», {δύναμαι} «poder», {πορεύομαι} «ir».`),
  vocab: [
    V('οἶδα', 'οἶδα', 'saber'),
    V('φημί', 'φημί', 'decir, afirmar'),
    V('ἔρχομαι', 'ἔρχομαι', 'venir, ir'),
    V('πορεύομαι', 'πορεύομαι', 'ir, caminar'),
    V('τυφλός', 'τυφλός', 'ciego'),
    V('ἄρτι', 'ἄρτι', 'ahora'),
    V('πάλιν', 'πάλιν', 'de nuevo'),
    V('ἔσται', 'εἰμί', 'será'),
    V('ἦσαν', 'εἰμί', 'eran, estaban'),
  ],
  rules: [
    { n: '1', text: T('{ἦν} es «era, estaba»; {ἔσται} es «será».') },
    { n: '2', text: T('{οἶδα} tiene forma de perfecto y sentido de presente: «sé».') },
    { n: '3', text: T('Finales medios del presente: {-ομαι}, {-ῃ}, {-εται}, {-όμεθα}, {-εσθε}, {-ονται}.') },
  ],
  notes: [
    { label: T('Palabras que se apoyan'), text: T('En presente, {εἰμί} se apoya en la palabra anterior y muchas veces pierde el acento: {κύριός ἐστιν}. Es lo que se llama enclítica. La forma {εἶ} «eres» no hace esto. Después de {οὐκ}, o cuando quiere decir «existe», la forma de «él» se escribe {ἔστιν}.') },
  ],
  examples: [
    { text: 'ἐν τῷ κόσμῳ ἦν', translit: 'en tō kosmō ēn', gloss: T('Estaba en el mundo.') },
    { text: 'ἓν οἶδα, ὅτι τυφλὸς ὢν ἄρτι βλέπω', translit: 'hen oida, hoti typhlos ōn arti blepō', gloss: T('Una cosa sé: yo era ciego y ahora veo.') },
    { text: 'οἶδα ὅτι Μεσσίας ἔρχεται', translit: 'oida hoti Messias erchetai', gloss: T('Sé que viene el Mesías.') },
    { text: 'πάλιν ἔρχομαι', translit: 'palin erchomai', gloss: T('Vengo otra vez.') },
  ],
  tables: [
    { caption: T('Formas para reconocer'), head: [T('Persona'), T('εἰμί, imperfecto'), T('εἰμί, futuro'), 'οἶδα', 'ἔρχομαι'], rows: [[T('yo'), 'ἤμην', 'ἔσομαι', 'οἶδα', 'ἔρχομαι'], [T('tú'), 'ἦς', 'ἔσῃ', 'οἶδας', 'ἔρχῃ'], [T('él, ella'), 'ἦν', 'ἔσται', 'οἶδε(ν)', 'ἔρχεται'], [T('nosotros'), 'ἦμεν', 'ἐσόμεθα', 'οἴδαμεν', 'ἐρχόμεθα'], [T('vosotros'), 'ἦτε', 'ἔσεσθε', 'οἴδατε', 'ἔρχεσθε'], [T('ellos, ellas'), 'ἦσαν', 'ἔσονται', 'οἴδασι(ν)', 'ἔρχονται']] },
  ],
  exercise: { kind: 'choose', prompt: T('{οἴδαμεν} quiere decir:'), options: [T('sabemos'), T('vimos'), T('decimos')], answer: 0, explanation: T('{οἶδα} tiene sentido presente, y {-μεν} es «nosotros».') },
  exercises: [
    { kind: 'fill', prompt: T('Pon {ἔρχομαι} en la forma de «él», presente: «ὁ κύριος ___».'), answer: 'ἔρχεται', hint: T('El final medio de «él» tiene {τ}.'), explanation: T('El final medio de tercera persona es {-εται}: «el Señor viene».') },
    { kind: 'choose', prompt: T('¿Qué forma es futuro?'), options: [T('ἔσται'), T('ἦν'), T('ἐστίν')], answer: 0, explanation: T('{ἔσται} «será». {ἦν} es pasado y {ἐστίν} es presente.') },
    { kind: 'match', prompt: T('Une la forma con su sentido.'), pairs: [{ a: 'ἔφη', b: T('él dijo') }, { a: 'ἦσαν', b: T('ellos eran') }, { a: 'οἶδας', b: T('tú sabes') }, { a: 'ἔρχονται', b: T('ellos vienen') }], answer: [0, 1, 2, 3], explanation: T('Los finales {-σαν}, {-ας} y {-ονται} muestran la persona; {ἔφη} se aprende entero.') },
  ],
};
