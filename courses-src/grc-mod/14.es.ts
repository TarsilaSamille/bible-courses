import { C, T, V } from '../shared.mts';

export default {
  id: 14,
  title: T('El imperfecto'),
  subtitle: T('έγραφα, μιλούσα, ήθελα'),
  section: T('El verbo'),
  bibleRef: ['LUK.18.13'],
  body: C(`El griego tiene dos pasados simples. {έγραψα} es «escribí», la acción entera. {έγραφα} es «escribía, estaba escribiendo», la acción en curso o de costumbre. Este segundo se llama imperfecto.

## Verbos como γράφω

Se usa la raíz del presente con los finales del pasado: {έγραφα}, {έγραφες}, {έγραφε}, {γράφαμε}, {γράφατε}, {έγραφαν}. El acento retrocede como en el aoristo.

## Verbos en -άω

Entra {-ούσ-}: {μιλούσα} «hablaba», {μιλούσες}, {μιλούσε}, {μιλούσαμε}, {μιλούσατε}, {μιλούσαν}. En la conversación existe también {μίλαγα}, con el mismo sentido.

## Formas para recordar

{ήθελα} «quería», {ήξερα} «sabía», {έλεγα} «decía», {πήγαινα} «iba», {έβλεπα} «veía». {ήμουν} y {είχα} ya cumplen ese papel.

## Los dos juntos

{Διάβαζα όταν ήρθε ο Πέτρος} «yo estaba leyendo cuando vino Pedro». El imperfecto pinta la escena; el aoristo trae el hecho.

## Yo querría

{θα} + imperfecto es «haría»: {θα ήθελα νερό} «querría agua», una petición cortés.`),
  vocab: [
    V('ήθελα', 'θέλω', 'quería'),
    V('ήξερα', 'ξέρω', 'sabía'),
    V('έλεγα', 'λέω', 'decía'),
    V('πήγαινα', 'πηγαίνω', 'iba'),
    V('όταν', 'όταν', 'cuando'),
    V('συχνά', 'συχνά', 'a menudo'),
    V('χτυπάω', 'χτυπάω', 'golpear, llamar'),
    V('περπατάω', 'περπατάω', 'caminar'),
    V('λίμνη', 'λίμνη', 'lago'),
    V('στήθος', 'στήθος', 'pecho'),
  ],
  rules: [
    { n: '1', text: T('Imperfecto: raíz del presente + {-α}, {-ες}, {-ε}, {-αμε}, {-ατε}, {-αν}.') },
    { n: '2', text: T('Verbos en {-άω}: {-ούσα}, {-ούσες}, {-ούσε}.') },
    { n: '3', text: T('Escena o costumbre: imperfecto. Hecho entero: aoristo.') },
  ],
  notes: [
    { label: T('La misma elección en el Nuevo Testamento'), text: T('En Lucas 18:13 el recaudador de impuestos {ἔτυπτεν τὸ στῆθος αὐτοῦ} «se golpeaba el pecho», en imperfecto: la acción se prolonga o se repite. Hoy se diría {χτυπούσε το στήθος του}.') },
  ],
  examples: [
    { text: 'Ο Ιησούς περπατούσε κοντά στη λίμνη.', translit: 'o iisús perpatúse kondá sti límni', gloss: T('Jesús caminaba cerca del lago.') },
    { text: 'ἔτυπτεν τὸ στῆθος αὐτοῦ', translit: 'étipten to stíthos aftú', gloss: T('Griego antiguo: Se golpeaba el pecho.') },
    { text: 'Τα παιδιά έτρωγαν ψωμί όταν ήρθε ο πατέρας.', translit: 'ta pedhyá étroghan psomí ótan írthe o patéras', gloss: T('Los niños comían pan cuando llegó el padre.') },
  ],
  tables: [
    { caption: T('Los dos pasados'), head: [T('Persona'), T('Aoristo'), T('Imperfecto'), T('Imperfecto en -άω')], rows: [['εγώ', 'έγραψα', 'έγραφα', 'μιλούσα'], ['εσύ', 'έγραψες', 'έγραφες', 'μιλούσες'], [T('él, ella'), 'έγραψε', 'έγραφε', 'μιλούσε'], ['εμείς', 'γράψαμε', 'γράφαμε', 'μιλούσαμε'], ['εσείς', 'γράψατε', 'γράφατε', 'μιλούσατε'], [T('ellos, ellas'), 'έγραψαν', 'έγραφαν', 'μιλούσαν']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Pablo escribía a menudo» es:'), options: [T('Ο Παύλος θα γράψει συχνά.'), T('Ο Παύλος γράφει συχνά.'), T('Ο Παύλος έγραφε συχνά.')], answer: 2, explanation: T('La costumbre en el pasado pide el imperfecto, {έγραφε}.') },
  exercises: [
    { kind: 'fill', prompt: T('Imperfecto de {θέλω}: «Εγώ ___ να μάθω» («yo quería aprender»).'), answer: 'ήθελα', hint: T('En lugar de {ε-} aparece {η-}.'), explanation: T('{θέλω} y {ξέρω} llevan {η-} en el pasado.') },
    { kind: 'choose', prompt: T('En {Διάβαζα όταν ήρθε ο Πέτρος}, ¿qué acción ya estaba en curso?'), options: [T('venir'), T('ninguna'), T('leer')], answer: 2, explanation: T('{διάβαζα} es imperfecto, la escena; {ήρθε} es el hecho que ocurre en ella.') },
    { kind: 'match', prompt: T('Une el aoristo con el imperfecto del mismo verbo.'), pairs: [{ a: 'είπα', b: 'έλεγα' }, { a: 'είδα', b: 'έβλεπα' }, { a: 'μίλησα', b: 'μιλούσα' }, { a: 'έφαγα', b: 'έτρωγα' }], answer: [0, 1, 2, 3], explanation: T('El imperfecto parte del presente: {λέω}, {βλέπω}, {μιλάω}, {τρώω}.') },
  ],
};
