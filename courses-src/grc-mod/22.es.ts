import { C, T, V } from '../shared.mts';

export default {
  id: 22,
  title: T('Lectura: el Padre Nuestro'),
  subtitle: T('Πάτερ ἡμῶν · Πατέρα μας'),
  section: T('Lecturas'),
  bibleRef: ['MAT.6.9-13'],
  body: C(`En las iglesias ortodoxas griegas el Padre Nuestro todavía se dice en griego antiguo. Con lo que sabes, ya puedes seguir Mateo 6:9-13. Las frases modernas de aquí son explicaciones, no una traducción publicada.

## El comienzo

{πάτερ ἡμῶν} «Padre nuestro»: {πάτερ} es el vocativo antiguo; hoy, {Πατέρα μας}. {ὁ ἐν τοῖς οὐρανοῖς} «que estás en los cielos» usa {ἐν} con dativo; hoy, {στους ουρανούς}.

## Tres deseos

{ἁγιασθήτω}, {ἐλθάτω}, {γενηθήτω} son órdenes en tercera persona: «sea santificado», «venga», «hágase». El griego moderno perdió esa forma y usa {ας}: {ας έρθει η βασιλεία σου} «venga tu reino».

## El pan

{τὸν ἄρτον ἡμῶν}: el pan antiguo es {ἄρτος}, el de hoy, {ψωμί}. {δὸς ἡμῖν} «danos» es hoy {δώσε μας}. {σήμερον} pasó a {σήμερα}.

## El perdón

{ἄφες ἡμῖν τὰ ὀφειλήματα ἡμῶν} «perdónanos nuestras deudas». Hoy «perdonar» es {συγχωρώ}, y «deuda», {χρέος}.

## La prohibición

{μὴ εἰσενέγκῃς ἡμᾶς} «no nos lleves»: {μή} con subjuntivo, como el {μη} de hoy.`),
  vocab: [
    V('προσευχή', 'προσευχή', 'oración'),
    V('συγχωρώ', 'συγχωρώ', 'perdonar'),
    V('χρέος', 'χρέος', 'deuda'),
    V('πειρασμός', 'πειρασμός', 'tentación'),
    V('πονηρός', 'πονηρός', 'malo, maligno'),
    V('ἄρτος', 'ἄρτος', 'pan, en griego antiguo'),
    V('ορθόδοξος', 'ορθόδοξος', 'ortodoxo'),
    V('Αμήν', 'αμήν', 'amén'),
    V('όπως', 'όπως', 'como, así como'),
  ],
  rules: [
    { n: '1', text: T('Orden antigua en tercera persona: {ἐλθάτω}. Hoy: {ας έρθει}.') },
    { n: '2', text: T('{ἡμῶν} «nuestro» es hoy {μας}; {ἡμῖν} «a nosotros» también es {μας}.') },
    { n: '3', text: T('{μή} prohíbe, antes y ahora.') },
  ],
  notes: [
    { label: T('Nuestro y vuestro sonaban igual'), text: T('Con la pronunciación de hoy, {ἡμῶν} «nuestro» y {ὑμῶν} «vuestro» se leen igual, imón. {μας} y {σας} deshacen la confusión.') },
  ],
  examples: [
    { text: 'πάτερ ἡμῶν ὁ ἐν τοῖς οὐρανοῖς', translit: 'páter imón o en tis uranís', gloss: T('Griego antiguo: Padre nuestro, que estás en los cielos.') },
    { text: 'ἐλθάτω ἡ βασιλεία σου', translit: 'eltháto i vasilía su', gloss: T('Griego antiguo: Venga tu reino.') },
    { text: 'τὸν ἄρτον ἡμῶν τὸν ἐπιούσιον δὸς ἡμῖν σήμερον', translit: 'ton árton imón ton epiúsion dhos imín símeron', gloss: T('Griego antiguo: Danos hoy nuestro pan de cada día.') },
    { text: 'Δώσε μας σήμερα το ψωμί μας.', translit: 'dhóse mas símera to psomí mas', gloss: T('Griego de hoy: Danos hoy nuestro pan.') },
  ],
  tables: [
    { caption: T('Antiguo y moderno'), head: [T('Mateo 6'), T('Griego de hoy'), T('Sentido')], rows: [['πάτερ ἡμῶν', 'Πατέρα μας', T('Padre nuestro')], ['τὸ ὄνομά σου', 'το όνομά σου', T('tu nombre')], ['ἐλθάτω', 'ας έρθει', T('venga')], ['δὸς ἡμῖν', 'δώσε μας', T('danos')], ['σήμερον', 'σήμερα', T('hoy')]] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Cómo expresa el griego de hoy {ἐλθάτω} «venga»?'), options: [T('έλα'), T('ας έρθει'), T('ήρθε')], answer: 1, explanation: T('El deseo sobre una tercera persona usa {ας}; {έλα} habla con alguien, y {ήρθε} es pasado.') },
  exercises: [
    { kind: 'fill', prompt: T('Pasa al griego de hoy el {ἡμῶν} de {πάτερ ἡμῶν}: «Πατέρα ___».'), answer: 'μας', hint: T('«Nuestro», después del nombre.'), explanation: T('El posesivo moderno de «nosotros» es {μας}.') },
    { kind: 'choose', prompt: T('En {τὸν ἄρτον ἡμῶν … δὸς ἡμῖν}, ¿qué se pide?'), options: [T('perdón'), T('pan'), T('un nombre')], answer: 1, explanation: T('{ἄρτον} es el acusativo de {ἄρτος}, el objeto de «da».') },
    { kind: 'match', prompt: T('Une lo antiguo con lo moderno.'), pairs: [{ a: 'ἄρτος', b: 'ψωμί' }, { a: 'σήμερον', b: 'σήμερα' }, { a: 'πάτερ', b: 'πατέρα' }, { a: 'ἐν τοῖς οὐρανοῖς', b: 'στους ουρανούς' }], answer: [0, 1, 2, 3], explanation: T('Solo «pan» cambió de palabra; los otros cambiaron de forma.') },
  ],
};
