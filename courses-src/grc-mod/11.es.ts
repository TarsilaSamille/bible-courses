import { C, T, V } from '../shared.mts';

export default {
  id: 11,
  title: T('Lectura: Juan 1:1-5'),
  subtitle: T('Ἐν ἀρχῇ ἦν ὁ λόγος · Στην αρχή ήταν ο Λόγος'),
  section: T('Lecturas'),
  bibleRef: ['JHN.1.1-5'],
  body: C(`Abre Juan 1:1-5 en griego antiguo y compáralo con lo que ya sabes. Las frases modernas de aquí se escribieron para esta lección.

## En el principio

{Ἐν ἀρχῇ ἦν ὁ λόγος} «en el principio era la Palabra». Hoy: {Στην αρχή ήταν ο Λόγος}. El antiguo {ἐν} pedía el dativo, un caso que el griego moderno perdió. En su lugar está {σε} con acusativo, aquí {στην αρχή}. El verbo {ἦν} «era» es hoy {ήταν}.

## Los acentos

El texto antiguo se escribe con varios signos: {ἦ}, {ὁ}, {ῇ}. La escritura moderna guarda un solo acento. La lectura no cambia por eso.

## Cuál es el sujeto

En {θεὸς ἦν ὁ λόγος} la palabra {θεός} va primero, pero el sujeto es {ὁ λόγος}, que lleva el artículo. {θεός}, sin artículo, dice qué era la Palabra: {Ο Λόγος ήταν Θεός}.

## La luz

En el verso 5, {τὸ φῶς ἐν τῇ σκοτίᾳ φαίνει} «la luz brilla en las tinieblas» lleva el verbo en presente. Hoy se dice {λάμπει}: {Το φως λάμπει στο σκοτάδι}.

## Falsos amigos

El verbo {φαίνομαι} existe hoy, pero quiere decir «parecer, aparecer». La misma palabra no siempre conserva el mismo sentido.`),
  vocab: [
    V('αρχή', 'αρχή', 'principio'),
    V('σκοτάδι', 'σκοτάδι', 'oscuridad'),
    V('λάμπω', 'λάμπω', 'brillar'),
    V('φαίνομαι', 'φαίνομαι', 'parecer, aparecer'),
    V('με', 'με', 'con'),
    V('γίνομαι', 'γίνομαι', 'hacerse, ocurrir'),
    V('χωρίς', 'χωρίς', 'sin'),
    V('όλα', 'όλος', 'todo, todas las cosas'),
    V('αρχαίος', 'αρχαίος', 'antiguo'),
  ],
  rules: [
    { n: '1', text: T('Antiguo {ἐν} + dativo; hoy {σε} + acusativo.') },
    { n: '2', text: T('En {θεὸς ἦν ὁ λόγος}, el artículo señala el sujeto.') },
    { n: '3', text: T('{ἦν} es hoy {ήταν}.') },
  ],
  notes: [
    { label: T('Lo que ya lees'), text: T('En Juan 1:4, {τὸ φῶς τῶν ἀνθρώπων} «la luz de los hombres» tiene las mismas palabras que hoy: {το φως των ανθρώπων}. El final {-ων} es «de los, de las», en plural.') },
  ],
  examples: [
    { text: 'Ἐν ἀρχῇ ἦν ὁ λόγος', translit: 'en arkhí in o lóghos', gloss: T('Griego antiguo: En el principio era la Palabra.') },
    { text: 'Στην αρχή ήταν ο Λόγος.', translit: 'stin arkhí ítan o lóghos', gloss: T('Griego de hoy: En el principio era la Palabra.') },
    { text: 'τὸ φῶς ἐν τῇ σκοτίᾳ φαίνει', translit: 'to fos en ti skotía féni', gloss: T('Griego antiguo: La luz brilla en las tinieblas.') },
    { text: 'Το φως λάμπει στο σκοτάδι.', translit: 'to fos lámbi sto skotádhi', gloss: T('Griego de hoy: La luz brilla en la oscuridad.') },
  ],
  tables: [
    { caption: T('Antiguo y moderno'), head: [T('Juan 1'), T('Griego de hoy'), T('Sentido')], rows: [['ἐν ἀρχῇ', 'στην αρχή', T('en el principio')], ['ἦν', 'ήταν', T('era')], ['ζωή', 'ζωή', T('vida')], ['ἐν τῇ σκοτίᾳ', 'στο σκοτάδι', T('en la oscuridad')], ['φαίνει', 'λάμπει', T('brilla')]] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Qué usa el griego moderno en lugar de {ἐν} + dativo?'), options: [T('{σε} + nominativo'), T('{με} + dativo'), T('{σε} + acusativo')], answer: 2, explanation: T('El dativo salió del uso común, y {σε} con acusativo ocupó su lugar.') },
  exercises: [
    { kind: 'fill', prompt: T('Di {ἦν} en griego de hoy: «Στην αρχή ___ ο Λόγος».'), answer: 'ήταν', hint: T('Pasado de {είμαι}, con «él».'), explanation: T('{ήταν} es «era» o «eran», para una o varias personas.') },
    { kind: 'choose', prompt: T('En {θεὸς ἦν ὁ λόγος}, ¿por qué el sujeto es {λόγος}?'), options: [T('porque va primero'), T('porque está en acusativo'), T('porque lleva el artículo')], answer: 2, explanation: T('Los dos nombres están en nominativo; el que lleva artículo es aquel de quien se habla.') },
    { kind: 'match', prompt: T('Une lo antiguo con lo moderno.'), pairs: [{ a: 'ἦν', b: 'ήταν' }, { a: 'φαίνει', b: 'λάμπει' }, { a: 'ἐν ἀρχῇ', b: 'στην αρχή' }, { a: 'σκοτία', b: 'σκοτάδι' }], answer: [0, 1, 2, 3], explanation: T('Unas palabras cambiaron poco, otras fueron reemplazadas.') },
  ],
};
