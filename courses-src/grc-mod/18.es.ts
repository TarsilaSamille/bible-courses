import { C, T, V } from '../shared.mts';

export default {
  id: 18,
  title: T('Otros tipos de nombre'),
  subtitle: T('το πνεύμα, το έθνος, η πόλη'),
  section: T('El nombre y el artículo'),
  bibleRef: ['JHN.4.24'],
  body: C(`Algunos nombres muy comunes, sobre todo en la Biblia, hacen el plural de otro modo.

## Neutros en -μα

Ganan {-τα}: {το όνομα}, {τα ονόματα} «los nombres»; {το πνεύμα} «el espíritu», {τα πνεύματα}; {το σώμα} «el cuerpo», {τα σώματα}. El acento avanza cuando la palabra crece: {όνομα}, {ονόματα}.

## Neutros en -ος

Parecen masculinos, pero el artículo es {το}. El plural es en {-η}: {το έθνος} «la nación», {τα έθνη}; {το λάθος} «el error», {τα λάθη}; {το μέρος} «el lugar», {τα μέρη}.

## Femeninos antiguos en -η

Algunos tienen plural en {-εις}: {η πόλη} «la ciudad», {οι πόλεις}; {η δύναμη} «la fuerza», {οι δυνάμεις}; {η πίστη} «la fe» sigue el mismo modelo.

## Masculinos en -άς

Ganan {-δες}: {ο ψαράς} «el pescador», {οι ψαράδες}; también {ο παππούς} «el abuelo», {οι παππούδες}.

## El objeto

En acusativo los neutros quedan iguales, y los femeninos también: {βλέπω τις πόλεις}. El masculino pierde la {-ς} en singular: {τον ψαρά}.`),
  vocab: [
    V('πνεύμα', 'πνεύμα', 'espíritu'),
    V('σώμα', 'σώμα', 'cuerpo'),
    V('έθνος', 'έθνος', 'nación'),
    V('λάθος', 'λάθος', 'error'),
    V('μέρος', 'μέρος', 'lugar, parte'),
    V('πόλη', 'πόλη', 'ciudad'),
    V('δύναμη', 'δύναμη', 'fuerza, poder'),
    V('πίστη', 'πίστη', 'fe'),
    V('ψαράς', 'ψαράς', 'pescador'),
    V('παππούς', 'παππούς', 'abuelo'),
    V('θέλημα', 'θέλημα', 'voluntad'),
  ],
  rules: [
    { n: '1', text: T('Neutro en {-μα}: plural {-ματα}.') },
    { n: '2', text: T('Neutro en {-ος}: plural {-η}.') },
    { n: '3', text: T('{η πόλη}, {η δύναμη}: plural en {-εις}.') },
  ],
  notes: [
    { label: T('La luz y las luces'), text: T('{το φως} tiene plural propio: {τα φώτα}. Es de la misma familia que el antiguo {φῶς}, {φῶτα}.') },
  ],
  examples: [
    { text: 'πνεῦμα ὁ θεός', translit: 'pnévma o theós', gloss: T('Griego antiguo, sin el verbo: Dios es espíritu.') },
    { text: 'Ο Θεός είναι πνεύμα.', translit: 'o theós íne pnévma', gloss: T('Griego de hoy, con el verbo: Dios es espíritu.') },
    { text: 'Ο Πέτρος και ο Ανδρέας ήταν ψαράδες.', translit: 'o pétros ke o andhréas ítan psarádhes', gloss: T('Pedro y Andrés eran pescadores.') },
  ],
  tables: [
    { caption: T('Cuatro plurales'), head: [T('Tipo'), 'Singular', 'Plural'], rows: [[T('neutro -μα'), 'το πνεύμα', 'τα πνεύματα'], [T('neutro -ος'), 'το έθνος', 'τα έθνη'], [T('femenino -η'), 'η πόλη', 'οι πόλεις'], [T('masculino -άς'), 'ο ψαράς', 'οι ψαράδες']] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Cuál es el plural de {το σώμα}?'), options: [T('τα σώματα'), T('οι σώμες'), T('τα σώμη')], answer: 0, explanation: T('Los neutros en {-μα} hacen {-ματα}.') },
  exercises: [
    { kind: 'fill', prompt: T('Plural de {η πόλη}: «οι ___» («las ciudades»).'), answer: 'πόλεις', hint: T('El final no es {-ες}.'), explanation: T('{πόλη} guarda el plural antiguo en {-εις}.') },
    { kind: 'choose', prompt: T('¿Qué artículo lleva {έθνος}?'), options: [T('το'), T('ο'), T('η')], answer: 0, explanation: T('Es neutro, a pesar del final {-ος}: {το έθνος}, {τα έθνη}.') },
    { kind: 'match', prompt: T('Une el singular con el plural.'), pairs: [{ a: 'το λάθος', b: 'τα λάθη' }, { a: 'το όνομα', b: 'τα ονόματα' }, { a: 'η δύναμη', b: 'οι δυνάμεις' }, { a: 'ο ψαράς', b: 'οι ψαράδες' }], answer: [0, 1, 2, 3], explanation: T('Cada tipo tiene su plural; el artículo ayuda a reconocer el tipo.') },
  ],
};
