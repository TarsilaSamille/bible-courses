import { C, T, V } from '../shared.mts';

export default {
  id: 8,
  title: T('La tercera declinación'),
  subtitle: T('rex, regis; nomen, nominis'),
  section: T('Declinaciones y el verbo sum'),
  bibleRef: ['JHN.19.19', 'GEN.1.4', 'MAT.28.19'],
  body: C(`La tercera declinación reúne nombres de los tres géneros, y el nominativo no tiene un final fijo: {rex} «rey», {homo} «hombre», {nomen} «nombre».

## El genitivo muestra la base

El genitivo termina en {-is}. Quita ese final y tienes la base: {rex, regis}, base {reg-}; {homo, hominis}, base {homin-}. Los demás casos nacen de ella: {regem}, {hominem}. Por eso se aprende el nombre con el genitivo y el género.

## Masculinos y femeninos

Acusativo en {-em}, dativo en {-i}, ablativo en {-e}. En plural, {-es} sirve al nominativo y al acusativo: {reges}.

## Neutros

Como todo neutro, tienen nominativo y acusativo iguales: {nomen}. En plural terminan en {-a}: {nomina}.

## El grupo con -i-

Algunos nombres tienen genitivo plural en {-ium}: {mons, montis} «monte», {montium}; {nox, noctis} «noche», {noctium}. Neutros como {mare, maris} «mar» tienen ablativo en {-i} y plural en {-ia}: {mari}, {maria}.`),
  vocab: [
    V('rex', 'rex', 'rey (m., gen. regis)'),
    V('homo', 'homo', 'hombre, ser humano (m., gen. hominis)'),
    V('pater', 'pater', 'padre (m., gen. patris)'),
    V('mater', 'mater', 'madre (f., gen. matris)'),
    V('frater', 'frater', 'hermano (m., gen. fratris)'),
    V('caro', 'caro', 'carne (f., gen. carnis)'),
    V('veritas', 'veritas', 'verdad (f., gen. veritatis)'),
    V('civitas', 'civitas', 'ciudad (f., gen. civitatis)'),
    V('nomen', 'nomen', 'nombre (n., gen. nominis)'),
    V('mons', 'mons', 'monte (m., gen. montis)'),
    V('nox', 'nox', 'noche (f., gen. noctis)'),
    V('mare', 'mare', 'mar (n., gen. maris)'),
  ],
  rules: [
    { n: '1', text: T('Genitivo sin {-is}: la base del nombre.') },
    { n: '2', text: T('Masculino y femenino: {-em}, {-i}, {-e}; plural {-es}.') },
    { n: '3', text: T('Neutro: nominativo y acusativo iguales, plural en {-a}.') },
  ],
  notes: [
    { label: T('No confundas los finales'), text: T('{-is} es genitivo singular en la tercera ({regis} «del rey»), pero dativo y ablativo plural en la primera y la segunda ({servis} «a los siervos»). Saber la declinación del nombre evita el error.') },
  ],
  examples: [
    { text: 'Jesus Nazarenus, Rex Judæorum', gloss: T('Jesús Nazareno, Rey de los Judíos.') },
    { text: 'Et vidit Deus lucem', gloss: T('Y Dios vio la luz.') },
    { text: 'in nomine Patris, et Filii', gloss: T('En el nombre del Padre y del Hijo.') },
  ],
  tables: [
    { caption: T('La tercera declinación'), head: [T('Caso'), 'Sing. m., f.', 'Plur. m., f.', 'Sing. n.', 'Plur. n.'], rows: [[T('Nominativo'), 'rex', 'reges', 'nomen', 'nomina'], [T('Genitivo'), 'regis', 'regum', 'nominis', 'nominum'], [T('Dativo'), 'regi', 'regibus', 'nomini', 'nominibus'], [T('Acusativo'), 'regem', 'reges', 'nomen', 'nomina'], [T('Ablativo'), 'rege', 'regibus', 'nomine', 'nominibus']] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Cuál es la base de {homo, hominis}?'), options: [T('hom-'), T('homo-'), T('homin-')], answer: 2, explanation: T('Se quita {-is} del genitivo. El nominativo, solo, engaña.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa: «in ___ Patris» («en nombre del Padre»; usa {nomen}).'), answer: 'nomine', hint: T('Ablativo singular, con la base del genitivo.'), explanation: T('La base es {nomin-}, y el ablativo de esta declinación termina en {-e}.') },
    { kind: 'choose', prompt: T('{lucem} es:'), options: [T('nominativo singular'), T('genitivo plural'), T('acusativo singular')], answer: 2, explanation: T('{-em} es el acusativo singular. El nominativo es {lux} y un genitivo plural terminaría en {-um}.') },
    { kind: 'match', prompt: T('Une el nominativo con el genitivo.'), pairs: [{ a: 'rex', b: 'regis' }, { a: 'caro', b: 'carnis' }, { a: 'mons', b: 'montis' }, { a: 'veritas', b: 'veritatis' }], answer: [0, 1, 2, 3], explanation: T('El genitivo revela la base que el nominativo esconde.') },
  ],
};
