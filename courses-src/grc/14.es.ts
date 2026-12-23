import { C, T, V } from '../shared.mts';

export default {
  id: 14,
  title: T('La tercera declinación'),
  subtitle: T('σάρξ, σαρκός; πνεῦμα, πνεύματος'),
  section: T('El nombre y el artículo'),
  bibleRef: ['JHN.1.14', 'JHN.4.24', 'JHN.3.6', 'MAT.28.19'],
  body: C(`La tercera declinación reúne nombres de los tres géneros. El nominativo suele esconder la raíz; el genitivo la muestra.

## Hallar la raíz

Quita {-ος} del genitivo: {σάρξ}, {σαρκός} da {σαρκ-} «carne». {πνεῦμα}, {πνεύματος} da {πνευματ-} «espíritu». Por eso el diccionario trae las dos formas.

## Los finales

Tras la raíz vienen {-ος}, {-ι}, {-α} en singular y {-ες}, {-ων}, {-σι(ν)}, {-ας} en plural: {σαρκός}, {σαρκί}, {σάρκα}. En el dativo plural la {σ} se funde: {σαρκ} + {σίν} da {σαρξίν}.

## Neutros en {-μα}

Son muchos: {ὄνομα} «nombre», {σῶμα} «cuerpo», {αἷμα} «sangre», {θέλημα} «voluntad». Nominativo y acusativo son iguales, y el plural es en {-ατα}: {ὀνόματα}.

## Familia

{πατήρ} «padre» pierde la {ε} en algunos casos: {πατρός}, {πατρί}, pero {πατέρα}. Así también {μήτηρ} «madre».

## Nombres como {πόλις}

{πόλις} «ciudad» y {πίστις} «fe» tienen genitivo en {-εως}: {πόλεως}, {πίστεως}. Son femeninos.`),
  vocab: [
    V('σάρξ', 'σάρξ', 'carne'),
    V('πνεῦμα', 'πνεῦμα', 'espíritu, viento'),
    V('ὄνομα', 'ὄνομα', 'nombre'),
    V('σῶμα', 'σῶμα', 'cuerpo'),
    V('αἷμα', 'αἷμα', 'sangre'),
    V('μήτηρ', 'μήτηρ', 'madre'),
    V('πόλις', 'πόλις', 'ciudad'),
    V('πίστις', 'πίστις', 'fe'),
    V('χάρις', 'χάρις', 'gracia'),
    V('ὕδωρ', 'ὕδωρ', 'agua'),
    V('νύξ', 'νύξ', 'noche'),
  ],
  rules: [
    { n: '1', text: T('Raíz: genitivo singular sin {-ος}.') },
    { n: '2', text: T('Los nombres en {-μα}, genitivo {-ματος}, son neutros.') },
    { n: '3', text: T('Los nombres en {-ις}, genitivo {-εως}, son casi todos femeninos.') },
  ],
  notes: [
    { label: T('Espíritu y viento'), text: T('{πνεῦμα} puede ser «espíritu» o «viento». En Juan 3:8 la misma palabra aparece con los dos sentidos. El artículo es {τό}, porque el género de la palabra es neutro; eso es gramática, no descripción.') },
  ],
  examples: [
    { text: 'καὶ ὁ λόγος σὰρξ ἐγένετο', translit: 'kai ho logos sarx egeneto', gloss: T('Y la Palabra se hizo carne.') },
    { text: 'πνεῦμα ὁ θεός', translit: 'pneuma ho theos', gloss: T('Dios es espíritu.') },
    { text: 'τὸ γεγεννημένον ἐκ τῆς σαρκὸς σάρξ ἐστιν', translit: 'to gegennēmenon ek tēs sarkos sarx estin', gloss: T('Lo que ha nacido de la carne es carne.') },
    { text: 'εἰς τὸ ὄνομα τοῦ πατρὸς καὶ τοῦ υἱοῦ καὶ τοῦ ἁγίου πνεύματος', translit: 'eis to onoma tou patros kai tou hyiou kai tou hagiou pneumatos', gloss: T('en el nombre del Padre y del Hijo y del Espíritu Santo') },
  ],
  tables: [
    { caption: T('La tercera declinación'), head: [T('Caso'), 'σάρξ', 'πνεῦμα', 'πατήρ', 'πόλις'], rows: [[T('nominativo singular'), 'σάρξ', 'πνεῦμα', 'πατήρ', 'πόλις'], [T('genitivo singular'), 'σαρκός', 'πνεύματος', 'πατρός', 'πόλεως'], [T('dativo singular'), 'σαρκί', 'πνεύματι', 'πατρί', 'πόλει'], [T('acusativo singular'), 'σάρκα', 'πνεῦμα', 'πατέρα', 'πόλιν'], [T('nominativo plural'), 'σάρκες', 'πνεύματα', 'πατέρες', 'πόλεις'], [T('genitivo plural'), 'σαρκῶν', 'πνευμάτων', 'πατέρων', 'πόλεων'], [T('dativo plural'), 'σαρξί(ν)', 'πνεύμασι(ν)', 'πατράσι(ν)', 'πόλεσι(ν)'], [T('acusativo plural'), 'σάρκας', 'πνεύματα', 'πατέρας', 'πόλεις']] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Qué forma muestra la raíz de {σάρξ}?'), options: [T('el nominativo {σάρξ}'), T('el dativo plural {σαρξίν}'), T('el genitivo {σαρκός}')], answer: 2, explanation: T('Sin {-ος} queda {σαρκ-}. En el nominativo y en el dativo plural la {κ} está fundida con la {σ}.') },
  exercises: [
    { kind: 'fill', prompt: T('Pon {πατήρ} en genitivo singular: «ὁ υἱὸς τοῦ ___».'), answer: ['πατρός', 'πατρὸς'], hint: T('La {ε} de la raíz desaparece.'), explanation: T('{πατρ-} + {-ός}: {ὁ υἱὸς τοῦ πατρός} «el hijo del padre».') },
    { kind: 'choose', prompt: T('¿Qué artículo acompaña a {ὄνομα} en nominativo?'), options: [T('ἡ'), T('ὁ'), T('τό')], answer: 2, explanation: T('Los nombres en {-μα} con genitivo en {-ματος} son neutros.') },
    { kind: 'match', prompt: T('Une el nominativo con el genitivo.'), pairs: [{ a: 'πνεῦμα', b: 'πνεύματος' }, { a: 'σάρξ', b: 'σαρκός' }, { a: 'πόλις', b: 'πόλεως' }, { a: 'μήτηρ', b: 'μητρός' }], answer: [0, 1, 2, 3], explanation: T('El genitivo revela la raíz que el nominativo esconde.') },
  ],
};
