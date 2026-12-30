import { C, T, V } from '../shared.mts';

export default {
  id: 19,
  title: T('El aoristo segundo'),
  subtitle: T('ἦλθεν, ἔλαβον, εἶδον, ἔγνω'),
  section: T('El verbo'),
  bibleRef: ['JHN.1.10-11', 'MAT.2.2', 'JHN.12.21', 'MRK.2.17'],
  body: C(`Algunos de los verbos más usados forman el aoristo sin {σ}. Cambian la raíz, como «traigo» y «traje».

## La forma

{λαμβάνω} «recibo» tiene {ἔλαβον} «recibí». Hay aumento, una raíz nueva y finales iguales a los del imperfecto: {ἔλαβον}, {ἔλαβες}, {ἔλαβεν}. Lo que separa a los dos es la raíz: {ἐλάμβανον} «recibía», {ἔλαβον} «recibí».

## El sentido es el mismo

«Primero» y «segundo» son dos modos de formarlo, no dos significados.

## Raíces muy distintas

{ἔρχομαι}, {ἦλθον} «vine»; {ὁράω}, {εἶδον} «vi»; {λέγω}, {εἶπον} «dije»; {ἐσθίω}, {ἔφαγον} «comí».

## Fuera del indicativo

El aumento cae: {λαβεῖν} «recibir», {ἐλθεῖν} «venir», {ἰδεῖν} «ver», {εἰπεῖν} «decir», donde la {ε} es de la raíz {εἰπ-}. El infinitivo lleva circunflejo al final.

## {ἔγνων}

{γινώσκω} tiene {ἔγνων}, {ἔγνως}, {ἔγνω}, {ἔγνωμεν}, {ἔγνωτε}, {ἔγνωσαν}, con vocal larga en todas las personas.`),
  vocab: [
    V('ἔλαβον', 'λαμβάνω', 'recibí, recibieron'),
    V('εἶδον', 'ὁράω', 'vi, vieron'),
    V('εἶπον', 'λέγω', 'dije, dijeron'),
    V('ἔσχον', 'ἔχω', 'tuve, tuvieron'),
    V('παραλαμβάνω', 'παραλαμβάνω', 'recibir, acoger'),
    V('εὑρίσκω', 'εὑρίσκω', 'hallar'),
    V('πίπτω', 'πίπτω', 'caer'),
    V('ἀποθνῄσκω', 'ἀποθνῄσκω', 'morir'),
    V('προσκυνέω', 'προσκυνέω', 'postrarse, adorar'),
    V('ἴδιος', 'ἴδιος', 'propio'),
    V('ἁμαρτωλός', 'ἁμαρτωλός', 'pecador'),
  ],
  rules: [
    { n: '1', text: T('Aoristo segundo: aumento + raíz propia + {-ον}, {-ες}, {-ε(ν)}.') },
    { n: '2', text: T('Los finales son los del imperfecto; la raíz decide.') },
    { n: '3', text: T('Infinitivo del aoristo segundo activo: {-εῖν}, sin aumento.') },
  ],
  notes: [
    { label: T('Finales mezclados'), text: T('En el Nuevo Testamento, el aoristo segundo recibe a veces finales con {α}: {εἶπαν} «dijeron» al lado de {εἶπον}. {φέρω} «llevar» tiene {ἤνεγκα}, con {α}, y {ἤνεγκαν} «llevaron». El sentido no cambia.') },
  ],
  examples: [
    { text: 'εἰς τὰ ἴδια ἦλθεν, καὶ οἱ ἴδιοι αὐτὸν οὐ παρέλαβον', translit: 'eis ta idia ēlthen, kai hoi idioi auton ou parelabon', gloss: T('Vino a lo suyo, y los suyos no lo recibieron.') },
    { text: 'ὁ κόσμος αὐτὸν οὐκ ἔγνω', translit: 'ho kosmos auton ouk egnō', gloss: T('El mundo no lo conoció.') },
    { text: 'ἤλθομεν προσκυνῆσαι αὐτῷ', translit: 'ēlthomen proskynēsai autō', gloss: T('Vinimos a adorarlo.') },
    { text: 'θέλομεν τὸν Ἰησοῦν ἰδεῖν', translit: 'thelomen ton Iēsoun idein', gloss: T('Queremos ver a Jesús.') },
  ],
  tables: [
    { caption: T('Aoristos segundos frecuentes'), head: [T('Presente'), T('Aoristo'), T('Infinitivo aoristo'), T('Sentido')], rows: [['λαμβάνω', 'ἔλαβον', 'λαβεῖν', T('recibir')], ['ἔρχομαι', 'ἦλθον', 'ἐλθεῖν', T('venir')], ['ὁράω', 'εἶδον', 'ἰδεῖν', T('ver')], ['λέγω', 'εἶπον', 'εἰπεῖν', T('decir')], ['ἔχω', 'ἔσχον', 'σχεῖν', T('tener')], ['ἐσθίω', 'ἔφαγον', 'φαγεῖν', T('comer')], ['εὑρίσκω', 'εὗρον', 'εὑρεῖν', T('hallar')], ['πίπτω', 'ἔπεσον', 'πεσεῖν', T('caer')], ['ἀποθνῄσκω', 'ἀπέθανον', 'ἀποθανεῖν', T('morir')]] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Qué forma es aoristo, «él recibió»?'), options: [T('ἐλάμβανεν'), T('ἔλαβεν'), T('λαμβάνει')], answer: 1, explanation: T('La raíz del aoristo es {λαβ-}. {λαμβαν-} es la del presente y el imperfecto.') },
  exercises: [
    { kind: 'fill', prompt: T('Pon {ἔρχομαι} en infinitivo aoristo: «θέλω ___» («quiero venir»).'), answer: 'ἐλθεῖν', hint: T('Parte de {ἦλθον}, sin el aumento.'), explanation: T('Sin aumento, la raíz es {ἐλθ-}; el final es {-εῖν}.') },
    { kind: 'choose', prompt: T('La diferencia entre aoristo primero y segundo está:'), options: [T('en el sentido'), T('en la forma'), T('en el tiempo: uno es más antiguo')], answer: 1, explanation: T('Son dos modos de formar el mismo tiempo, como «took» y «walked» en inglés.') },
    { kind: 'match', prompt: T('Une el presente con el aoristo.'), pairs: [{ a: 'ὁράω', b: 'εἶδον' }, { a: 'λέγω', b: 'εἶπον' }, { a: 'ἐσθίω', b: 'ἔφαγον' }, { a: 'πίπτω', b: 'ἔπεσον' }], answer: [0, 1, 2, 3], explanation: T('Son raíces que no se adivinan a partir del presente; aprende el par.') },
  ],
};
