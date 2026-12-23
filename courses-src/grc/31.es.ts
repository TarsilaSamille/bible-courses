import { C, T, V } from '../shared.mts';

export default {
  id: 31,
  title: T('Lectura: el Padrenuestro (Mateo 6:9-13)'),
  subtitle: T('πάτερ ἡμῶν ὁ ἐν τοῖς οὐρανοῖς'),
  section: T('Lecturas'),
  bibleRef: ['MAT.6.9-13'],
  body: C(`La oración reúne casi todo: casos, imperativos, aoristos y pronombres.

## La llamada

{πάτερ} es el vocativo de {πατήρ}. {ὁ ἐν τοῖς οὐρανοῖς} «el que está en los cielos»: el artículo hace de una expresión con preposición una descripción.

## Tres peticiones en «él»

{ἁγιασθήτω τὸ ὄνομά σου}, {ἐλθάτω ἡ βασιλεία σου}, {γενηθήτω τὸ θέλημά σου}. Son imperativos aoristos de tercera persona, con {-τω}. El verbo va primero, y el sujeto termina en {σου} «tu». {ἁγιασθήτω} es pasivo: «sea santificado».

## Las peticiones en «tú»

{δὸς ἡμῖν} «danos» y {ἄφες ἡμῖν} «perdónanos» son imperativos aoristos. {ὡς καὶ ἡμεῖς ἀφήκαμεν}: el aoristo dice «como también nosotros hemos perdonado».

{μὴ εἰσενέγκῃς} es la prohibición con {μή} y subjuntivo aoristo, de {εἰσφέρω} «llevar adentro». {ῥῦσαι} «libra» es imperativo aoristo medio de {ῥύομαι}.

## El final

{ἀπὸ τοῦ πονηροῦ} puede ser «del mal» o «del Maligno»: el genitivo es igual en neutro y en masculino.`),
  vocab: [
    V('ἁγιάζω', 'ἁγιάζω', 'santificar'),
    V('θέλημα', 'θέλημα', 'voluntad'),
    V('ἐπιούσιος', 'ἐπιούσιος', 'de cada día (sentido incierto)'),
    V('σήμερον', 'σήμερον', 'hoy'),
    V('ὀφείλημα', 'ὀφείλημα', 'deuda'),
    V('ὀφειλέτης', 'ὀφειλέτης', 'deudor'),
    V('εἰσφέρω', 'εἰσφέρω', 'llevar adentro'),
    V('πειρασμός', 'πειρασμός', 'tentación, prueba'),
    V('ῥύομαι', 'ῥύομαι', 'librar'),
    V('ὡς', 'ὡς', 'como'),
  ],
  rules: [
    { n: '1', text: T('{-θήτω} es el imperativo aoristo pasivo de «él»: {ἁγιασθήτω}.') },
    { n: '2', text: T('Las peticiones afirmativas están en imperativo; la negativa, en {μή} + subjuntivo aoristo.') },
    { n: '3', text: T('Artículo + expresión con preposición describe al nombre: {ὁ ἐν τοῖς οὐρανοῖς}.') },
  ],
  notes: [
    { label: T('El pan {ἐπιούσιος}'), text: T('{ἐπιούσιος} es una palabra rarísima, y su sentido se discute: «de hoy», «de mañana», «necesario». La antigua tradición latina ayudó a fijar «de cada día».') },
  ],
  examples: [
    { text: 'πάτερ ἡμῶν ὁ ἐν τοῖς οὐρανοῖς, ἁγιασθήτω τὸ ὄνομά σου', translit: 'pater hēmōn ho en tois ouranois, hagiasthētō to onoma sou', gloss: T('Padre nuestro que estás en los cielos, santificado sea tu nombre.') },
    { text: 'ἐλθάτω ἡ βασιλεία σου, γενηθήτω τὸ θέλημά σου, ὡς ἐν οὐρανῷ καὶ ἐπὶ γῆς', translit: 'elthatō hē basileia sou, genēthētō to thelēma sou, hōs en ouranō kai epi gēs', gloss: T('Venga tu reino, hágase tu voluntad, como en el cielo, también en la tierra.') },
    { text: 'τὸν ἄρτον ἡμῶν τὸν ἐπιούσιον δὸς ἡμῖν σήμερον', translit: 'ton arton hēmōn ton epiousion dos hēmin sēmeron', gloss: T('Nuestro pan de cada día dánoslo hoy.') },
    { text: 'ἀλλὰ ῥῦσαι ἡμᾶς ἀπὸ τοῦ πονηροῦ', translit: 'alla rhysai hēmas apo tou ponērou', gloss: T('Mas líbranos del mal.') },
  ],
  tables: [
    { caption: T('Los verbos de la oración'), head: [T('Forma'), T('Verbo'), T('Análisis'), T('Sentido')], rows: [['ἁγιασθήτω', 'ἁγιάζω', T('imperativo aoristo pasivo, «él»'), T('sea santificado')], ['ἐλθάτω', 'ἔρχομαι', T('imperativo aoristo activo, «él»'), T('venga')], ['γενηθήτω', 'γίνομαι', T('imperativo aoristo pasivo en la forma, «él»'), T('hágase')], ['δός', 'δίδωμι', T('imperativo aoristo activo, «tú»'), T('da')], ['ἄφες', 'ἀφίημι', T('imperativo aoristo activo, «tú»'), T('perdona')], ['εἰσενέγκῃς', 'εἰσφέρω', T('subjuntivo aoristo activo, «tú»'), T('(no) lleves adentro')], ['ῥῦσαι', 'ῥύομαι', T('imperativo aoristo medio, «tú»'), T('libra')]] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Por qué {εἰσενέγκῃς} está en subjuntivo?'), options: [T('Va después de {ἵνα}.'), T('Es petición negativa con {μή} en aoristo.'), T('Es una pregunta.')], answer: 1, explanation: T('Para prohibir en aoristo, el griego usa {μή} con subjuntivo en la segunda persona.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa con «a nosotros», dativo: «τὸν ἄρτον ἡμῶν τὸν ἐπιούσιον δὸς ___ σήμερον».'), answer: 'ἡμῖν', hint: T('«Nosotros» empieza por {η}, no por {υ}.'), explanation: T('Quien recibe el pan va en dativo plural: {ἡμῖν}.') },
    { kind: 'choose', prompt: T('{ἐλθάτω ἡ βασιλεία σου} tiene como sujeto:'), options: [T('«tú», el Padre'), T('ἡ βασιλεία σου'), T('«nosotros»')], answer: 1, explanation: T('{-τω} es tercera persona, y {ἡ βασιλεία} es nominativo: «venga tu reino».') },
    { kind: 'match', prompt: T('Une el verbo con su complemento o sujeto en la oración.'), pairs: [{ a: 'ἁγιασθήτω', b: 'τὸ ὄνομά σου' }, { a: 'γενηθήτω', b: 'τὸ θέλημά σου' }, { a: 'δός', b: 'τὸν ἄρτον' }, { a: 'ἄφες', b: 'τὰ ὀφειλήματα' }], answer: [0, 1, 2, 3], explanation: T('Los dos primeros tienen sujeto, en «él»; los dos últimos tienen objeto, en acusativo.') },
  ],
};
