import { C, T, V } from '../shared.mts';

export default {
  id: 1,
  title: T('El alfabeto y los signos'),
  subtitle: T('α β γ δ ε … ω'),
  section: T('El nombre y el artículo'),
  bibleRef: ['JHN.1.1', 'MAT.1.1', 'REV.22.13'],
  body: C(`El griego del Nuevo Testamento tiene 24 letras. Varias ya las conoces: {α}, {ε}, {ι}, {κ}, {ο}, {τ}.

## Letras que engañan

La {ρ} es r, no p. La {ν} es n, no v. La {η} es una «e» larga, y la {ω} es una «o» larga. La s tiene dos formas: {σ} al comienzo y en medio, {ς} al final de la palabra. Las dos aparecen en {σοφός} (sophos) «sabio».

## Los sonidos

Hay más de un modo de pronunciar. Aquí se sigue el escolar: {θ} suena como la «z» de España, {φ} como f, {χ} como la «j», y {γ} como en «gato». Ante otra {γ}, ante {κ} o {χ}, la {γ} suena como n: {ἄγγελος} (angelos) «ángel, mensajero».

## Los espíritus

La palabra que empieza por vocal lleva un signo. El espíritu suave no tiene sonido: {ἀρχή} (archē) «principio». El áspero vale una h aspirada: {ἁμαρτία} (hamartia) «pecado». En el diptongo, el signo va sobre la segunda vocal: {εὐαγγέλιον} (euangelion) «evangelio».

## Acentos y puntuación

El agudo {ά}, el grave {ὰ} y el circunflejo {ᾶ} muestran la sílaba fuerte. El punto y coma griego es nuestro signo de interrogación, y el punto alto equivale a dos puntos o a punto y coma.`),
  vocab: [
    V('λόγος', 'λόγος', 'palabra'),
    V('θεός', 'θεός', 'Dios'),
    V('ἀρχή', 'ἀρχή', 'principio'),
    V('ἄγγελος', 'ἄγγελος', 'ángel, mensajero'),
    V('ἁμαρτία', 'ἁμαρτία', 'pecado'),
    V('εὐαγγέλιον', 'εὐαγγέλιον', 'evangelio, buena noticia'),
    V('σοφός', 'σοφός', 'sabio'),
    V('βίβλος', 'βίβλος', 'libro'),
    V('καί', 'καί', 'y'),
  ],
  rules: [
    { n: '1', text: T('{ς} va al final de la palabra; en las demás posiciones se usa {σ}.') },
    { n: '2', text: T('Espíritu áspero {ἁ}: h aspirada. Espíritu suave {ἀ}: sin sonido.') },
    { n: '3', text: T('{γγ} se lee «ng», como en {ἄγγελος}.') },
  ],
  notes: [
    { label: T('La iota debajo de la letra'), text: T('En {ᾳ}, {ῃ} y {ῳ} hay una iota pequeña debajo de la vocal. No se pronuncia en esta lectura escolar, y por eso la romanización no la muestra: {ἀρχῇ} (archē). Pero distingue formas, así que conviene fijarse en ella.') },
  ],
  examples: [
    { text: 'Ἐν ἀρχῇ ἦν ὁ λόγος', translit: 'en archē ēn ho logos', gloss: T('En el principio era la Palabra.') },
    { text: 'Βίβλος γενέσεως Ἰησοῦ Χριστοῦ', translit: 'biblos geneseōs Iēsou Christou', gloss: T('Libro del origen de Jesucristo') },
    { text: 'ἡ ἀρχὴ καὶ τὸ τέλος', translit: 'hē archē kai to telos', gloss: T('el principio y el fin') },
  ],
  tables: [
    { caption: T('Las 24 letras'), head: [T('Letra'), T('Nombre'), T('Romanización')], rows: [['Α α', T('alfa'), 'a'], ['Β β', 'beta', 'b'], ['Γ γ', T('gamma'), 'g'], ['Δ δ', 'delta', 'd'], ['Ε ε', T('épsilon'), 'e'], ['Ζ ζ', 'zeta', 'z'], ['Η η', 'eta', 'ē'], ['Θ θ', T('theta'), 'th'], ['Ι ι', 'iota', 'i'], ['Κ κ', T('kappa'), 'k'], ['Λ λ', 'lambda', 'l'], ['Μ μ', T('mi'), 'm'], ['Ν ν', T('ni'), 'n'], ['Ξ ξ', T('xi'), 'x'], ['Ο ο', T('ómicron'), 'o'], ['Π π', 'pi', 'p'], ['Ρ ρ', T('rho'), 'r, rh'], ['Σ σ ς', 'sigma', 's'], ['Τ τ', 'tau', 't'], ['Υ υ', T('ípsilon'), 'y, u'], ['Φ φ', T('fi'), 'ph'], ['Χ χ', T('ji'), 'ch'], ['Ψ ψ', 'psi', 'ps'], ['Ω ω', T('omega'), 'ō']] },
    { caption: T('Los diptongos comunes'), head: [T('Diptongo'), T('Romanización'), T('Sonido aproximado')], rows: [['αι', 'ai', T('ai de «aire»')], ['ει', 'ei', T('ei de «rey»')], ['οι', 'oi', T('oi de «hoy»')], ['αυ', 'au', T('au de «causa»')], ['ευ', 'eu', T('eu de «deuda»')], ['ου', 'ou', T('u de «luz»')]] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Cuál de estas palabras empieza con sonido de h?'), options: [T('ἀρχή'), T('ἁμαρτία'), T('ἄγγελος')], answer: 1, explanation: T('{ἁμαρτία} tiene el espíritu áspero sobre la alfa; las otras dos tienen el suave, que no suena.') },
  exercises: [
    { kind: 'fill', prompt: T('Escribe en letras latinas la palabra {λόγος}: ___'), answer: 'logos', hint: T('Cinco letras, una por cada letra griega.'), explanation: T('{λ} l, {ό} o, {γ} g, {ο} o, {ς} s: {λόγος} «palabra».') },
    { kind: 'choose', prompt: T('¿Qué indica el signo {;} al final de una frase griega?'), options: [T('una orden'), T('una pregunta'), T('una lista que sigue')], answer: 1, explanation: T('El punto y coma griego corresponde a nuestro signo de interrogación.') },
    { kind: 'match', prompt: T('Une la letra con su romanización.'), pairs: [{ a: 'θ', b: 'th' }, { a: 'φ', b: 'ph' }, { a: 'χ', b: 'ch' }, { a: 'ψ', b: 'ps' }], answer: [0, 1, 2, 3], explanation: T('Cada una es una sola letra en griego, pero pide dos en letras latinas.') },
  ],
};
