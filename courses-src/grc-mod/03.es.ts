import { C, T, V } from '../shared.mts';

export default {
  id: 3,
  title: T('El plural'),
  subtitle: T('οι άνθρωποι, οι γυναίκες, τα παιδιά'),
  section: T('El nombre y el artículo'),
  bibleRef: ['MAT.5.9'],
  body: C(`En el plural cambian el artículo y el final del nombre. El artículo es {οι} (i) para masculino y femenino, y {τα} (ta) para neutro.

## Masculinos

{-ος} pasa a {-οι}: {ο άνθρωπος}, {οι άνθρωποι} (i ánthropi) «los hombres». {-ας} y {-ης} pasan a {-ες}: {οι πατέρες} (i patéres) «los padres», {οι μαθητές} (i mathités) «los discípulos».

## Femeninos

{-α} y {-η} pasan a {-ες}: {οι γυναίκες} (i yinékes) «las mujeres», {οι αδελφές} (i adhelfés) «las hermanas».

## Neutros

{-ο} pasa a {-α}: {τα βιβλία} (ta vivlía) «los libros». {-ι} pasa a {-ια}: {τα παιδιά} (ta pedhyá) «los niños». En {-ιά} la i es tan rápida que suena y, en una sola sílaba con la a.

## Atención al oído

{η} y {οι} suenan igual, i. Lo que distingue {η γυναίκα} de {οι γυναίκες} al hablar es el final del nombre.

## «Es» y «son»

{είναι} sirve para «es» y para «son»: {Τα βιβλία είναι εδώ} (ta vivlía íne edhó) «los libros están aquí». Cubre también «está».`),
  vocab: [
    V('αδελφός', 'αδελφός', 'hermano (adhelfós)'),
    V('αδελφή', 'αδελφή', 'hermana (adhelfí)'),
    V('φίλος', 'φίλος', 'amigo (fílos)'),
    V('άγγελος', 'άγγελος', 'ángel (ángelos)'),
    V('ημέρα', 'ημέρα', 'día (iméra)'),
    V('δώρο', 'δώρο', 'regalo, don (dhóro)'),
    V('σπίτι', 'σπίτι', 'casa (spíti)'),
    V('ψωμί', 'ψωμί', 'pan (psomí)'),
    V('εδώ', 'εδώ', 'aquí (edhó)'),
    V('εκεί', 'εκεί', 'allí (ekí)'),
  ],
  rules: [
    { n: '1', text: T('Artículo plural: {οι} para masculino y femenino, {τα} para neutro.') },
    { n: '2', text: T('{-ος} pasa a {-οι}; {-ας}, {-ης}, {-α} y {-η} pasan a {-ες}.') },
    { n: '3', text: T('Neutros: {-ο} pasa a {-α}, {-ι} pasa a {-ια}.') },
  ],
  notes: [
    { label: T('El acento'), text: T('La sílaba fuerte suele quedarse donde estaba: {φίλος}, {φίλοι} (fíli). En los neutros en {-ί} el acento pasa a la a: {παιδί}, {παιδιά}.') },
  ],
  examples: [
    { text: 'Οι μαθητές είναι εδώ.', translit: 'i mathités íne edhó', gloss: T('Los discípulos están aquí.') },
    { text: 'Τα δώρα είναι εκεί.', translit: 'ta dhóra íne ekí', gloss: T('Los regalos están allí.') },
    { text: 'μακάριοι οἱ εἰρηνοποιοί', translit: 'makárii i irinopií', gloss: T('Griego antiguo, con el mismo plural en -οι: Bienaventurados los que hacen la paz.') },
  ],
  tables: [
    { caption: T('Singular y plural'), head: [T('Final'), 'Singular', 'Plural'], rows: [['-ος, -οι', 'ο άνθρωπος', 'οι άνθρωποι'], ['-ας, -ες', 'ο πατέρας', 'οι πατέρες'], ['-ης, -ες', 'ο μαθητής', 'οι μαθητές'], ['-α, -ες', 'η γυναίκα', 'οι γυναίκες'], ['-η, -ες', 'η αδελφή', 'οι αδελφές'], ['-ο, -α', 'το βιβλίο', 'τα βιβλία'], ['-ι, -ια', 'το παιδί', 'τα παιδιά']] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Cuál es el plural de {η ημέρα}?'), options: [T('οι ημέρες'), T('τα ημέρα'), T('οι ημέροι')], answer: 0, explanation: T('El femenino en {-α} hace {-ες}, con el artículo {οι}.') },
  exercises: [
    { kind: 'fill', prompt: T('Escribe en plural solo el nombre de {το δώρο}: τα ___'), answer: 'δώρα', hint: T('Neutro en {-ο}.'), explanation: T('Los neutros en {-ο} cambian {-ο} por {-α}.') },
    { kind: 'choose', prompt: T('Al hablar, ¿qué muestra que {οι αδελφές} es plural?'), options: [T('el final del nombre'), T('el sonido del artículo'), T('la sílaba fuerte')], answer: 0, explanation: T('{η} y {οι} suenan i, y el acento no cambia. Solo el final {-ες} suena distinto.') },
    { kind: 'match', prompt: T('Une el singular con el plural.'), pairs: [{ a: 'ο φίλος', b: 'οι φίλοι' }, { a: 'το σπίτι', b: 'τα σπίτια' }, { a: 'η μητέρα', b: 'οι μητέρες' }, { a: 'το βιβλίο', b: 'τα βιβλία' }], answer: [0, 1, 2, 3], explanation: T('Cada final del singular tiene su final en plural, y el artículo acompaña.') },
  ],
};
