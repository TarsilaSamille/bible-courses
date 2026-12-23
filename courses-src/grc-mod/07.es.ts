import { C, T, V } from '../shared.mts';

export default {
  id: 7,
  title: T('El objeto: el acusativo'),
  subtitle: T('βλέπω τον κόσμο'),
  section: T('El nombre y el artículo'),
  bibleRef: ['JHN.3.16'],
  body: C(`El nombre griego cambia de forma según su papel en la frase. Cada forma se llama caso. Hasta aquí usamos el nominativo, el caso de quien hace la acción. Quien recibe la acción va en acusativo.

## El artículo

{ο} pasa a {τον} (ton), {η} pasa a {την} (tin), {το} no cambia. En plural: {τους} (tus), {τις} (tis), {τα}.

## El nombre masculino

En singular pierde la {-ς}: {ο κόσμος}, {τον κόσμο} (ton kózmo) «el mundo»; {ο πατέρας}, {τον πατέρα} (ton patéra). En plural, {-οι} pasa a {-ους}: {τους φίλους} (tus fílus) «a los amigos».

## Femenino y neutro

El nombre no cambia; en el femenino solo avisa el artículo: {βλέπω τη μητέρα} (vlépo ti mitéra) «veo a la madre», {βλέπω τις μητέρες}.

## Quién ama a quién

{Ο Πέτρος αγαπάει τον Παύλο} (o pétros aghapái ton pávlo) «Pedro ama a Pablo». Los finales muestran los papeles, aunque cambie el orden.

## Después de preposición

Las preposiciones comunes piden acusativo. {σε} (se) «en, a» se une al artículo: {στον κόσμο} (ston kózmo) «en el mundo», {στο σπίτι} (sto spíti) «en casa».`),
  vocab: [
    V('κόσμος', 'κόσμος', 'mundo (kózmos)'),
    V('γιος', 'γιος', 'hijo (yos)'),
    V('κόρη', 'κόρη', 'hija (kóri)'),
    V('νερό', 'νερό', 'agua (neró)'),
    V('εκκλησία', 'εκκλησία', 'iglesia (eklisía)'),
    V('καρδιά', 'καρδιά', 'corazón (kardhyá)'),
    V('σε', 'σε', 'en, a (se)'),
    V('δίνω', 'δίνω', 'dar (dhíno)'),
    V('βρίσκω', 'βρίσκω', 'encontrar (vrísko)'),
    V('ψάχνω', 'ψάχνω', 'buscar (psákhno)'),
  ],
  rules: [
    { n: '1', text: T('Artículos del acusativo: {τον}, {την}, {το}; {τους}, {τις}, {τα}.') },
    { n: '2', text: T('El masculino singular pierde la {-ς}: {ο φίλος}, {τον φίλο}.') },
    { n: '3', text: T('{σε} se une al artículo: {στον}, {στην}, {στο}, {στους}, {στις}, {στα}.') },
  ],
  notes: [
    { label: T('La ν que va y viene'), text: T('{την} pierde la {ν} ante muchas consonantes: {τη μητέρα}, {τη ζωή}. Se queda ante vocal y ante {κ}, {π}, {τ}, {ξ}, {ψ}: {την αγάπη}, {την καρδιά}. En {τον} la escritura actual suele mantener la {ν}.') },
  ],
  examples: [
    { text: 'Ο Θεός αγαπάει τον κόσμο.', translit: 'o theós aghapái ton kózmo', gloss: T('Dios ama al mundo.') },
    { text: 'ἠγάπησεν ὁ θεὸς τὸν κόσμον', translit: 'ighápisen o theós ton kózmon', gloss: T('Griego antiguo, con ν al final del nombre: Dios amó al mundo.') },
    { text: 'Η γυναίκα βρίσκει τους μαθητές στο σπίτι.', translit: 'i yinéka vríski tus mathités sto spíti', gloss: T('La mujer encuentra a los discípulos en casa.') },
  ],
  tables: [
    { caption: T('Quién actúa y quién recibe'), head: [T('Nombre'), T('Nominativo'), T('Acusativo')], rows: [[T('amigo'), 'ο φίλος', 'τον φίλο'], [T('padre'), 'ο πατέρας', 'τον πατέρα'], [T('hermana'), 'η αδελφή', 'την αδελφή'], [T('libro'), 'το βιβλίο', 'το βιβλίο'], [T('amigos'), 'οι φίλοι', 'τους φίλους'], [T('padres'), 'οι πατέρες', 'τους πατέρες'], [T('hermanas'), 'οι αδελφές', 'τις αδελφές']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Veo al hermano» es:'), options: [T('Βλέπω ο αδελφός.'), T('Βλέπω τον αδελφό.'), T('Βλέπω τον αδελφός.')], answer: 1, explanation: T('Quien es visto va en acusativo: {ο} pasa a {τον} y la {-ς} cae.') },
  exercises: [
    { kind: 'fill', prompt: T('Une {σε} + {τον}: «___ ουρανό» («en el cielo»).'), answer: 'στον', hint: T('Una sola palabra de cuatro letras.'), explanation: T('{σε} pierde la {ε} y se une al artículo.') },
    { kind: 'choose', prompt: T('En {Τον Πέτρο αγαπάει ο Παύλος}, ¿quién ama?'), options: [T('Pedro'), T('Pablo'), T('los dos')], answer: 1, explanation: T('{ο Παύλος} está en nominativo y {τον Πέτρο} en acusativo. El orden no cambia los papeles.') },
    { kind: 'match', prompt: T('Une el nominativo con el acusativo.'), pairs: [{ a: 'ο γιος', b: 'τον γιο' }, { a: 'οι φίλοι', b: 'τους φίλους' }, { a: 'η κόρη', b: 'την κόρη' }, { a: 'οι μητέρες', b: 'τις μητέρες' }], answer: [0, 1, 2, 3], explanation: T('El artículo cambia en todos estos, y el nombre masculino cambia también.') },
  ],
};
