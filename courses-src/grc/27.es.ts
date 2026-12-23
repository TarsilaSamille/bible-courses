import { C, T, V } from '../shared.mts';

export default {
  id: 27,
  title: T('«Que, este, aquel»'),
  subtitle: T('ὅς, οὗτος, ἐκεῖνος'),
  section: T('La frase'),
  bibleRef: ['JHN.1.2', 'JHN.1.9', 'JHN.2.22', 'MRK.4.35', 'JHN.15.20'],
  body: C(`El relativo une una frase a un nombre. Los demostrativos señalan.

## El relativo {ὅς}, {ἥ}, {ὅ}

Toma el género y el número del nombre que retoma, pero el caso depende de su papel en su propia frase. En {τῷ λόγῳ ὃν εἶπεν ὁ Ἰησοῦς} «en la palabra que dijo Jesús», {λόγῳ} es dativo y {ὅν} es acusativo, porque es el objeto de {εἶπεν}.

## No confundas

El relativo tiene espíritu áspero y acento: {ἥ} «que», pero {ἡ} «la»; {ὅ} «que, lo que», pero {ὁ} «el».

## {οὗτος} y {ἐκεῖνος}

{οὗτος}, {αὕτη}, {τοῦτο} es «este»; {ἐκεῖνος}, {ἐκείνη}, {ἐκεῖνο} es «aquel». Con nombre, quedan fuera del artículo: {οὗτος ὁ ἄνθρωπος} o {ὁ ἄνθρωπος οὗτος} «este hombre». Solos, valen como pronombre: {οὗτος ἦν ἐν ἀρχῇ} «este estaba en el principio».

## Atracción

A veces el relativo toma el caso del nombre vecino. En {τοῦ λόγου οὗ ἐγὼ εἶπον} «de la palabra que yo dije» se esperaba {ὅν}.`),
  vocab: [
    V('ὅς', 'ὅς', 'que, quien'),
    V('οὗτος', 'οὗτος', 'este'),
    V('ἐκεῖνος', 'ἐκεῖνος', 'aquel'),
    V('ἀληθινός', 'ἀληθινός', 'verdadero'),
    V('φωτίζω', 'φωτίζω', 'iluminar'),
    V('γραφή', 'γραφή', 'escritura'),
    V('μνημονεύω', 'μνημονεύω', 'recordar'),
    V('δοῦλος', 'δοῦλος', 'esclavo, siervo'),
    V('ὅσος', 'ὅσος', 'cuanto, todo lo que'),
  ],
  rules: [
    { n: '1', text: T('Relativo: género y número del nombre retomado; caso según su propia frase.') },
    { n: '2', text: T('{οὗτος} y {ἐκεῖνος} con nombre: fuera del artículo.') },
    { n: '3', text: T('La {τ-} de {τοῦτο} falta en el nominativo masculino y femenino: {οὗτος}, {αὕτη}, {οὗτοι}, {αὗται}.') },
  ],
  notes: [
    { label: T('{Αὕτη} o {αὐτή}'), text: T('Solo los signos separan {αὕτη} «esta» de {αὐτή} «ella misma». La primera tiene espíritu áspero y acento al comienzo; la segunda, suave y acento al final.') },
  ],
  examples: [
    { text: 'οὗτος ἦν ἐν ἀρχῇ πρὸς τὸν θεόν', translit: 'houtos ēn en archē pros ton theon', gloss: T('Este estaba en el principio con Dios.') },
    { text: 'τὸ φῶς τὸ ἀληθινόν, ὃ φωτίζει πάντα ἄνθρωπον', translit: 'to phōs to alēthinon, ho phōtizei panta anthrōpon', gloss: T('la luz verdadera, que ilumina a todo ser humano') },
    { text: 'ἐπίστευσαν τῇ γραφῇ καὶ τῷ λόγῳ ὃν εἶπεν ὁ Ἰησοῦς', translit: 'episteusan tē graphē kai tō logō hon eipen ho Iēsous', gloss: T('Creyeron la Escritura y la palabra que dijo Jesús.') },
    { text: 'ἐν ἐκείνῃ τῇ ἡμέρᾳ', translit: 'en ekeinē tē hēmera', gloss: T('en aquel día') },
  ],
  tables: [
    { caption: T('El relativo'), head: [T('Caso'), T('Masculino'), T('Femenino'), T('Neutro')], rows: [[T('nominativo singular'), 'ὅς', 'ἥ', 'ὅ'], [T('genitivo singular'), 'οὗ', 'ἧς', 'οὗ'], [T('dativo singular'), 'ᾧ', 'ᾗ', 'ᾧ'], [T('acusativo singular'), 'ὅν', 'ἥν', 'ὅ'], [T('nominativo plural'), 'οἵ', 'αἵ', 'ἅ'], [T('genitivo plural'), 'ὧν', 'ὧν', 'ὧν'], [T('dativo plural'), 'οἷς', 'αἷς', 'οἷς'], [T('acusativo plural'), 'οὕς', 'ἅς', 'ἅ']] },
    { caption: T('οὗτος «este»'), head: [T('Caso'), T('Masculino'), T('Femenino'), T('Neutro')], rows: [[T('nominativo singular'), 'οὗτος', 'αὕτη', 'τοῦτο'], [T('genitivo singular'), 'τούτου', 'ταύτης', 'τούτου'], [T('dativo singular'), 'τούτῳ', 'ταύτῃ', 'τούτῳ'], [T('acusativo singular'), 'τοῦτον', 'ταύτην', 'τοῦτο'], [T('nominativo plural'), 'οὗτοι', 'αὗται', 'ταῦτα'], [T('genitivo plural'), 'τούτων', 'τούτων', 'τούτων'], [T('dativo plural'), 'τούτοις', 'ταύταις', 'τούτοις'], [T('acusativo plural'), 'τούτους', 'ταύτας', 'ταῦτα']] },
  ],
  exercise: { kind: 'choose', prompt: T('En {τῷ λόγῳ ὃν εἶπεν ὁ Ἰησοῦς}, ¿por qué {ὅν} es acusativo?'), options: [T('Es el objeto de {εἶπεν}.'), T('Copia el caso de {λόγῳ}.'), T('Es el sujeto de {εἶπεν}.')], answer: 0, explanation: T('El caso del relativo viene de su propia frase: ¿qué dijo Jesús? La palabra.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa con el relativo: «ἡ ἐντολὴ ___ ἔχομεν» («el mandamiento que tenemos»).'), answer: ['ἥν', 'ἣν'], hint: T('Femenino singular, y es el objeto de {ἔχομεν}.'), explanation: T('El género viene de {ἐντολή}; el acusativo, del papel de objeto.') },
    { kind: 'choose', prompt: T('¿Cómo se dice «este mundo»?'), options: [T('ὁ κόσμος οὗτος'), T('ὁ αὐτὸς κόσμος'), T('ἐκεῖνος ὁ κόσμος')], answer: 0, explanation: T('{οὗτος} queda fuera del artículo. {ὁ αὐτὸς κόσμος} es «el mismo mundo» y {ἐκεῖνος} es «aquel».') },
    { kind: 'match', prompt: T('Une la palabra con su sentido.'), pairs: [{ a: 'ἡ', b: T('la (artículo)') }, { a: 'ἥ', b: T('que (relativo)') }, { a: 'αὕτη', b: T('esta') }, { a: 'αὐτή', b: T('ella misma') }], answer: [0, 1, 2, 3], explanation: T('El acento y el espíritu son la única diferencia en cada pareja.') },
  ],
};
