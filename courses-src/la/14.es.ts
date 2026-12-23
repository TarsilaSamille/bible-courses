import { C, T, V } from '../shared.mts';

export default {
  id: 14,
  title: T('Adjetivos de la tercera y números'),
  subtitle: T('omnis, omne; unus, duo, tres'),
  section: T('Declinaciones y el verbo sum'),
  bibleRef: ['MRK.12.29', 'LUK.15.11', 'MAT.11.30'],
  body: C(`No todo adjetivo sigue a {bonus}. Muchos siguen la tercera declinación.

## Dos formas en el nominativo

{omnis} «todo, toda» sirve al masculino y al femenino, y {omne} al neutro: {omnis homo}, {omnis civitas}, {omne verbum}. Así también {fortis} «fuerte» y {suavis} «suave».

## Una forma o tres

{potens, potentis} «poderoso» tiene una sola forma para los tres géneros. Algunos tienen tres: {acer}, {acris}, {acre} «agudo».

## Los casos

El ablativo singular suele terminar en {-i}: {omni}. El neutro plural termina en {-ia}, {omnia}, y el genitivo plural en {-ium}, {omnium}.

## Los números

{unus}, {duo} y {tres} se declinan. {unus} tiene tres géneros: {unus}, {una}, {unum}, con genitivo {unius} y dativo {uni}. De cuatro a diez no cambian: {quatuor}, {quinque}, {sex}, {septem}, {octo}, {novem}, {decem}.

## Mil

{mille} «mil» no se declina. El plural {milia} «millares» sí, y pide genitivo: {duo milia hominum}.`),
  vocab: [
    V('omnis', 'omnis', 'todo, cada'),
    V('fortis', 'fortis', 'fuerte'),
    V('suavis', 'suavis', 'suave, dulce'),
    V('humilis', 'humilis', 'humilde'),
    V('potens', 'potens', 'poderoso (gen. potentis)'),
    V('unus', 'unus', 'uno'),
    V('duo', 'duo', 'dos'),
    V('tres', 'tres', 'tres'),
    V('septem', 'septem', 'siete'),
    V('decem', 'decem', 'diez'),
    V('primus', 'primus', 'primero'),
    V('secundus', 'secundus', 'segundo'),
  ],
  rules: [
    { n: '1', text: T('{omnis} para masculino y femenino, {omne} para neutro.') },
    { n: '2', text: T('Adjetivo de la tercera: ablativo en {-i}, neutro plural en {-ia}.') },
    { n: '3', text: T('Se declinan {unus}, {duo}, {tres}; de {quatuor} a {decem}, no.') },
  ],
  notes: [
    { label: T('Finales distintos, misma concordancia'), text: T('Nombre y adjetivo pueden ser de declinaciones distintas: {in omni terra}, {servus fortis}. Lo que coincide es género, número y caso.') },
  ],
  examples: [
    { text: 'Dominus Deus tuus, Deus unus est', gloss: T('El Señor tu Dios es un solo Dios.') },
    { text: 'Homo quidam habuit duos filios', gloss: T('Cierto hombre tuvo dos hijos.') },
    { text: 'Jugum enim meum suave est', gloss: T('Porque mi yugo es suave.') },
  ],
  tables: [
    { caption: T('El adjetivo omnis'), head: [T('Caso'), 'Sing. m., f.', 'Sing. n.', 'Plur. m., f.', 'Plur. n.'], rows: [[T('Nominativo'), 'omnis', 'omne', 'omnes', 'omnia'], [T('Genitivo'), 'omnis', 'omnis', 'omnium', 'omnium'], [T('Dativo'), 'omni', 'omni', 'omnibus', 'omnibus'], [T('Acusativo'), 'omnem', 'omne', 'omnes', 'omnia'], [T('Ablativo'), 'omni', 'omni', 'omnibus', 'omnibus']] },
    { caption: T('Dos y tres'), head: [T('Caso'), '2 m.', '2 f.', '2 n.', '3 m., f.', '3 n.'], rows: [[T('Nominativo'), 'duo', 'duæ', 'duo', 'tres', 'tria'], [T('Genitivo'), 'duorum', 'duarum', 'duorum', 'trium', 'trium'], [T('Dativo'), 'duobus', 'duabus', 'duobus', 'tribus', 'tribus'], [T('Acusativo'), 'duos', 'duas', 'duo', 'tres', 'tria'], [T('Ablativo'), 'duobus', 'duabus', 'duobus', 'tribus', 'tribus']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Yugo suave» ({jugum}, neutro) es:'), options: [T('jugum suavis'), T('jugum suavum'), T('jugum suave')], answer: 2, explanation: T('El neutro singular de estos adjetivos termina en {-e}. {suavis} es masculino y femenino.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa: «cum ___ filiis» («con tres hijos»; usa {tres}).'), answer: 'tribus', hint: T('{cum} pide ablativo, y aquí el número se declina.'), explanation: T('El ablativo de {tres} es {tribus}, como en los nombres de la tercera declinación.') },
    { kind: 'choose', prompt: T('Usado solo, {omnia} quiere decir:'), options: [T('todas las mujeres'), T('todo hombre'), T('todas las cosas')], answer: 2, explanation: T('{omnia} es neutro plural, y el neutro sin nombre habla de cosas.') },
    { kind: 'match', prompt: T('Une el número con su sentido.'), pairs: [{ a: 'septem', b: T('siete') }, { a: 'novem', b: T('nueve') }, { a: 'decem', b: T('diez') }, { a: 'quinque', b: T('cinco') }], answer: [0, 1, 2, 3], explanation: T('De cuatro a diez, el número tiene una sola forma.') },
  ],
};
