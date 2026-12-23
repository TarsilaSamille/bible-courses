import { C, T, V } from '../shared.mts';

export default {
  id: 8,
  title: T('Mi, tu, su'),
  subtitle: T('ο πατέρας μου, το όνομά σου'),
  section: T('El nombre y el artículo'),
  bibleRef: ['JHN.20.28'],
  body: C(`Para decir «mi», el griego pone una palabrita después del nombre y mantiene el artículo: {ο πατέρας μου} (o patéras mu), literalmente «el padre de mí».

## Las formas

{μου} (mu) «mi», {σου} (su) «tu», {του} (tu) «su, de él», {της} (tis) «su, de ella», {μας} (mas) «nuestro», {σας} (sas) «vuestro», {τους} (tus) «su, de ellos».

No cambian con el género ni con el número de la cosa: {το βιβλίο μου} «mi libro», {τα βιβλία μου} «mis libros».

## De él o de ella

El griego distingue lo que «su» deja en duda: {η μητέρα του} (i mitéra tu) «la madre de él», {η μητέρα της} (i mitéra tis) «la madre de ella».

## Un segundo acento

Estas palabritas no tienen fuerza propia y se apoyan en el nombre. Si el nombre lleva el acento en la antepenúltima sílaba, gana otro en la última: {το όνομα}, {το όνομά μου} (to ónomá mu); {ο δάσκαλος}, {ο δάσκαλός μας} (o dháskalós mas).

## Con énfasis

«Es mío» se dice con {δικός} (dhikós): {Το βιβλίο είναι δικό μου} (to vivlío íne dhikó mu) «el libro es mío».`),
  vocab: [
    V('μου', 'μου', 'mi (mu)'),
    V('σου', 'σου', 'tu (su)'),
    V('του', 'του', 'su, de él (tu)'),
    V('της', 'της', 'su, de ella (tis)'),
    V('μας', 'μας', 'nuestro (mas)'),
    V('σας', 'σας', 'vuestro (sas)'),
    V('τους', 'τους', 'su, de ellos (tus)'),
    V('Κύριος', 'κύριος', 'Señor (kírios)'),
    V('δικός', 'δικός', 'propio, de alguien (dhikós)'),
    V('λαός', 'λαός', 'pueblo (laós)'),
  ],
  rules: [
    { n: '1', text: T('Artículo + nombre + {μου}, {σου}, {του}, {της}, {μας}, {σας}, {τους}.') },
    { n: '2', text: T('El posesivo no cambia con la cosa poseída.') },
    { n: '3', text: T('El nombre con acento en la antepenúltima gana un segundo acento: {το όνομά σου}.') },
  ],
  notes: [
    { label: T('El nombre cambia, el posesivo no'), text: T('En acusativo el artículo y el nombre cambian como en la lección anterior: {ο φίλος μου}, {βλέπω τον φίλο μου} (vlépo ton fílo mu) «veo a mi amigo».') },
  ],
  examples: [
    { text: 'ὁ κύριός μου καὶ ὁ θεός μου', translit: 'o kíriós mu ke o theós mu', gloss: T('Griego antiguo: Mi Señor y mi Dios.') },
    { text: 'Ο Κύριός μου και ο Θεός μου.', translit: 'o kíriós mu ke o theós mu', gloss: T('La misma frase en la escritura de hoy: Mi Señor y mi Dios.') },
    { text: 'Τα παιδιά μας αγαπούν τον δάσκαλό τους.', translit: 'ta pedhyá mas aghapún ton dháskaló tus', gloss: T('Nuestros hijos aman a su maestro.') },
  ],
  tables: [
    { caption: T('Los posesivos'), head: [T('Dueño'), T('Forma'), T('Ejemplo')], rows: [[T('yo'), 'μου', 'το σπίτι μου'], [T('tú'), 'σου', 'το σπίτι σου'], [T('él'), 'του', 'το σπίτι του'], [T('ella'), 'της', 'το σπίτι της'], [T('nosotros'), 'μας', 'το σπίτι μας'], [T('vosotros'), 'σας', 'το σπίτι σας'], [T('ellos, ellas'), 'τους', 'το σπίτι τους']] },
  ],
  exercise: { kind: 'choose', prompt: T('«La madre de ella» es:'), options: [T('η μητέρα του'), T('η της μητέρα'), T('η μητέρα της')], answer: 2, explanation: T('{της} señala a una dueña, y el posesivo va después del nombre.') },
  exercises: [
    { kind: 'fill', prompt: T('Pon el posesivo: «ο πατέρας ___» («nuestro padre»).'), answer: 'μας', hint: T('El dueño es «nosotros».'), explanation: T('{μας} es «nuestro», para una cosa o muchas.') },
    { kind: 'choose', prompt: T('¿Qué escritura es correcta?'), options: [T('το όνομα μού'), T('το ονομά μου'), T('το όνομά μου')], answer: 2, explanation: T('{όνομα} lleva el acento en la antepenúltima; con {μου} gana otro en la última y conserva el primero.') },
    { kind: 'match', prompt: T('Une el griego con su sentido.'), pairs: [{ a: 'ο φίλος μου', b: T('mi amigo') }, { a: 'ο φίλος μας', b: T('nuestro amigo') }, { a: 'ο φίλος τους', b: T('el amigo de ellos') }, { a: 'ο φίλος σου', b: T('tu amigo') }], answer: [0, 1, 2, 3], explanation: T('Solo cambia el posesivo, y él indica el dueño.') },
  ],
};
