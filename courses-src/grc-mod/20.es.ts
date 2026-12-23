import { C, T, V } from '../shared.mts';

export default {
  id: 20,
  title: T('«El», «un» o nada'),
  subtitle: T('ο άνθρωπος, ένας άνθρωπος, άνθρωποι'),
  section: T('El nombre y el artículo'),
  bibleRef: ['LUK.15.11'],
  body: C(`El griego tiene artículo definido, artículo indefinido y, muchas veces, ningún artículo.

## Un, una

{ένας} es masculino, {μία} o {μια} es femenino, {ένα} es neutro: {ένας άνθρωπος} «un hombre», {μια γυναίκα} «una mujer», {ένα παιδί} «un niño». En acusativo el masculino es {έναν}: {βλέπω έναν άνθρωπο}. Es la misma palabra que el número «uno».

## En plural no existe

«Unos, unas» se dice sin artículo o con {μερικοί} «algunos»: {έχω φίλους} «tengo amigos».

## Cuándo no se pone nada

Con profesión o papel: {είναι δάσκαλος} «es maestro». Con cantidad indefinida: {θέλω ψωμί} «quiero pan». Con {έχω} y cosas abstractas: {έχω ελπίδα} «tengo esperanza».

## Cuándo se pone ο, η, το

Con nombre propio, {ο Παύλος}; con posesivo, {ο φίλος μου}; con ideas en general, {η αγάπη} «el amor»; con un grupo entero, {οι άνθρωποι} «los hombres, la gente en general».

## Adjetivo con artículo

El artículo puede convertir el adjetivo en nombre: {οι φτωχοί} «los pobres», {το καλό} «el bien».`),
  vocab: [
    V('ένας', 'ένας', 'un, uno'),
    V('μία', 'ένας', 'una'),
    V('μερικοί', 'μερικοί', 'algunos'),
    V('φτωχός', 'φτωχός', 'pobre'),
    V('πλούσιος', 'πλούσιος', 'rico'),
    V('γιατρός', 'γιατρός', 'médico'),
    V('βασιλιάς', 'βασιλιάς', 'rey'),
    V('προφήτης', 'προφήτης', 'profeta'),
    V('χωριό', 'χωριό', 'aldea'),
    V('ιστορία', 'ιστορία', 'historia'),
  ],
  rules: [
    { n: '1', text: T('{ένας}, {μία}, {ένα}; acusativo masculino {έναν}.') },
    { n: '2', text: T('Profesión después de {είμαι}: sin artículo.') },
    { n: '3', text: T('Nombre propio, posesivo e idea general: con artículo definido.') },
  ],
  notes: [
    { label: T('El griego antiguo no tenía «un»'), text: T('El griego del Nuevo Testamento por lo general dejaba el nombre solo, o ponía {τις} «cierto» después: {ἄνθρωπός τις} «cierto hombre». El griego de hoy usa {ένας}.') },
  ],
  examples: [
    { text: 'ἄνθρωπός τις εἶχεν δύο υἱούς', translit: 'ánthropós tis íkhen dhío iús', gloss: T('Griego antiguo: Cierto hombre tenía dos hijos.') },
    { text: 'Ένας άνθρωπος είχε δύο γιους.', translit: 'énas ánthropos íkhe dhío yus', gloss: T('Griego de hoy: Un hombre tenía dos hijos.') },
    { text: 'Ο Λουκάς ήταν γιατρός.', translit: 'o lukás ítan yatrós', gloss: T('Lucas era médico.') },
  ],
  tables: [
    { caption: T('El artículo indefinido'), head: [T('Caso'), T('Masculino'), T('Femenino'), T('Neutro')], rows: [[T('nominativo'), 'ένας φίλος', 'μια φίλη', 'ένα βιβλίο'], [T('acusativo'), 'έναν φίλο', 'μια φίλη', 'ένα βιβλίο']] },
  ],
  exercise: { kind: 'choose', prompt: T('«María es maestra» es:'), options: [T('Μαρία είναι η δασκάλα.'), T('Η Μαρία είναι ένας δασκάλα.'), T('Η Μαρία είναι δασκάλα.')], answer: 2, explanation: T('El nombre propio lleva {η}, y la profesión va sin artículo.') },
  exercises: [
    { kind: 'fill', prompt: T('Pon «un»: «Βλέπω ___ άγγελο» («veo un ángel»).'), answer: 'έναν', hint: T('Masculino, en acusativo.'), explanation: T('El objeto masculino pide {έναν}, con {ν}.') },
    { kind: 'choose', prompt: T('{οι φτωχοί} quiere decir:'), options: [T('un pobre'), T('la pobreza'), T('los pobres')], answer: 2, explanation: T('El artículo plural hace del adjetivo el nombre de un grupo.') },
    { kind: 'match', prompt: T('Une el nombre con «un, una».'), pairs: [{ a: 'προφήτης', b: 'ένας' }, { a: 'ιστορία', b: 'μία' }, { a: 'χωριό', b: 'ένα' }], answer: [0, 1, 2], explanation: T('{-ης} es masculino, {-α} femenino y {-ο} neutro.') },
  ],
};
