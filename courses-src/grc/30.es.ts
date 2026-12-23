import { C, T, V } from '../shared.mts';

export default {
  id: 30,
  title: T('Lectura: las bienaventuranzas (Mateo 5:3-10)'),
  subtitle: T('μακάριοι οἱ πτωχοὶ τῷ πνεύματι'),
  section: T('Lecturas'),
  bibleRef: ['MAT.5.3-10'],
  body: C(`Ocho frases con el mismo diseño: {μακάριοι} + artículo + quién, y después {ὅτι} «porque» + promesa.

## La primera parte

{μακάριοι} «felices» va primero y fuera del artículo: es lo que se afirma, y «son» queda sobrentendido. ¿Quiénes son? A veces adjetivos con artículo, {οἱ πτωχοί} «los pobres», {οἱ πραεῖς} «los mansos». A veces participios: {οἱ πενθοῦντες} «los que lloran», presente activo; {οἱ δεδιωγμένοι} «los que han sido perseguidos», perfecto pasivo.

{τῷ πνεύματι} y {τῇ καρδίᾳ} son dativos que dicen en qué aspecto: pobres «en espíritu», limpios «de corazón».

## La promesa

La primera y la última tienen presente: {αὐτῶν ἐστιν ἡ βασιλεία τῶν οὐρανῶν} «de ellos es el reino de los cielos». Las seis de en medio tienen futuro. Cuatro son pasivos, como {χορτασθήσονται} «serán saciados» y {κληθήσονται} «serán llamados». {κληρονομήσουσιν} «heredarán» es activo, y {ὄψονται} «verán» es medio en la forma.

## El énfasis

{αὐτοί} no era necesario. Da fuerza: «son ellos los que».`),
  vocab: [
    V('πτωχός', 'πτωχός', 'pobre'),
    V('πραΰς', 'πραΰς', 'manso'),
    V('πενθέω', 'πενθέω', 'llorar, estar de luto'),
    V('πεινάω', 'πεινάω', 'tener hambre'),
    V('διψάω', 'διψάω', 'tener sed'),
    V('δικαιοσύνη', 'δικαιοσύνη', 'justicia'),
    V('ἐλεήμων', 'ἐλεήμων', 'misericordioso'),
    V('καθαρός', 'καθαρός', 'limpio, puro'),
    V('εἰρηνοποιός', 'εἰρηνοποιός', 'pacificador'),
    V('κληρονομέω', 'κληρονομέω', 'heredar'),
    V('χορτάζω', 'χορτάζω', 'saciar'),
    V('παρακαλέω', 'παρακαλέω', 'consolar, exhortar'),
  ],
  rules: [
    { n: '1', text: T('Adjetivo fuera del artículo, sin verbo: se entiende «son».') },
    { n: '2', text: T('Artículo + adjetivo o participio dice de quién se habla.') },
    { n: '3', text: T('El dativo puede decir en qué aspecto: {καθαροὶ τῇ καρδίᾳ}.') },
  ],
  notes: [
    { label: T('El orden de los versículos'), text: T('En la edición de Tischendorf, usada aquí, los mansos están en el versículo 4 y los que lloran en el 5. Muchas Biblias traen el orden inverso, siguiendo otros manuscritos. El texto de cada frase es el mismo.') },
  ],
  examples: [
    { text: 'μακάριοι οἱ πτωχοὶ τῷ πνεύματι, ὅτι αὐτῶν ἐστιν ἡ βασιλεία τῶν οὐρανῶν', translit: 'makarioi hoi ptōchoi tō pneumati, hoti autōn estin hē basileia tōn ouranōn', gloss: T('Felices los pobres en espíritu, porque de ellos es el reino de los cielos.') },
    { text: 'μακάριοι οἱ πενθοῦντες, ὅτι αὐτοὶ παρακληθήσονται', translit: 'makarioi hoi penthountes, hoti autoi paraklēthēsontai', gloss: T('Felices los que lloran, porque ellos serán consolados.') },
    { text: 'μακάριοι οἱ καθαροὶ τῇ καρδίᾳ, ὅτι αὐτοὶ τὸν θεὸν ὄψονται', translit: 'makarioi hoi katharoi tē kardia, hoti autoi ton theon opsontai', gloss: T('Felices los limpios de corazón, porque ellos verán a Dios.') },
    { text: 'μακάριοι οἱ εἰρηνοποιοί, ὅτι υἱοὶ θεοῦ κληθήσονται', translit: 'makarioi hoi eirēnopoioi, hoti hyioi theou klēthēsontai', gloss: T('Felices los pacificadores, porque serán llamados hijos de Dios.') },
  ],
  tables: [
    { caption: T('Las promesas'), head: [T('Verbo'), T('Del diccionario'), T('Forma'), T('Sentido')], rows: [['κληρονομήσουσιν', 'κληρονομέω', T('futuro activo'), T('heredarán')], ['παρακληθήσονται', 'παρακαλέω', T('futuro pasivo'), T('serán consolados')], ['χορτασθήσονται', 'χορτάζω', T('futuro pasivo'), T('serán saciados')], ['ἐλεηθήσονται', 'ἐλεέω', T('futuro pasivo'), T('recibirán misericordia')], ['ὄψονται', 'ὁράω', T('futuro medio'), T('verán')], ['κληθήσονται', 'καλέω', T('futuro pasivo'), T('serán llamados')]] },
  ],
  exercise: { kind: 'choose', prompt: T('¿{οἱ δεδιωγμένοι} es participio de qué tiempo y voz?'), options: [T('perfecto pasivo'), T('presente activo'), T('aoristo pasivo')], answer: 0, explanation: T('La reduplicación {δε-} marca el perfecto y {-μένοι} el pasivo, de {διώκω}.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa con {καλέω} en futuro pasivo, «ellos»: «υἱοὶ θεοῦ ___».'), answer: 'κληθήσονται', hint: T('La raíz del pasivo es {κλη-}.'), explanation: T('{κλη} + {θησ} + {ονται}: «serán llamados».') },
    { kind: 'choose', prompt: T('¿Qué dice el dativo en {πτωχοὶ τῷ πνεύματι}?'), options: [T('en qué aspecto son pobres'), T('a quién dan'), T('cuándo son pobres')], answer: 0, explanation: T('Es el mismo uso de {τῇ καρδίᾳ}: «en el espíritu», «en el corazón».') },
    { kind: 'match', prompt: T('Une las personas con la promesa.'), pairs: [{ a: 'οἱ πενθοῦντες', b: 'παρακληθήσονται' }, { a: 'οἱ ἐλεήμονες', b: 'ἐλεηθήσονται' }, { a: 'οἱ καθαροὶ τῇ καρδίᾳ', b: 'τὸν θεὸν ὄψονται' }, { a: 'οἱ πραεῖς', b: 'κληρονομήσουσιν τὴν γῆν' }], answer: [0, 1, 2, 3], explanation: T('Los que lloran serán consolados, los misericordiosos reciben misericordia, los limpios verán a Dios y los mansos heredarán la tierra.') },
  ],
};
