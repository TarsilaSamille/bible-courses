import { C, T, V } from '../shared.mts';

export default {
  id: 29,
  title: T('El imperativo'),
  subtitle: T('Komm! Kommt! Kommen Sie!'),
  section: T('Los verbos'),
  bibleRef: ['LUK.1.30', 'PHP.4.4', 'MAT.11.28', 'JHN.4.7'],
  body: C(`La orden cambia según la persona con quien se habla.

## A uno solo, con du

Se usa la raíz, sin {-st} y sin pronombre: {Komm!} «¡ven!», {Geh!} «¡ve!». Los verbos que cambian {e} por {i} o {ie} mantienen el cambio: {Gib!} «¡da!», {Sprich!} «¡habla!», {Lies!} «¡lee!». Los que cambian {a} por {ä} no lo mantienen: {Schlaf!} «¡duerme!». La raíz en {-t} o {-d} lleva {-e}: {Arbeite!}. Muchos otros verbos también la admiten, sobre todo en la Biblia: {Führe!} «¡guía!».

## A varios, con ihr

Es la forma del presente sin el pronombre: {Kommt!} «¡venid!», {Gebt!} «¡dad!».

## A usted, a ustedes

Infinitivo más {Sie}: {Kommen Sie!} «¡venga!, ¡vengan!».

## A nosotros mismos

{Gehen wir!} «¡vamos!» o {Lasst uns gehen!}.

## sein

{Sei still!} «¡quédate quieto!», {Seid still!}, {Seien Sie still!}.

## Prohibir

Basta {nicht}: {Fürchte dich nicht!} «¡no temas!». Los verbos que se separan sueltan la partícula: {Steh auf!} «¡levántate!».`),
  vocab: [
    V('sich fürchten', 'fürchten', 'temer'),
    V('sich freuen', 'freuen', 'alegrarse'),
    V('still', 'still', 'quieto, callado'),
    V('lassen', 'lassen', 'dejar'),
    V('her', 'her', 'hacia acá'),
    V('mühselig', 'mühselig', 'fatigado'),
    V('beladen', 'beladen', 'cargado'),
    V('allewege', 'allewege', 'siempre (antiguo)'),
    V('fröhlich', 'fröhlich', 'alegre'),
  ],
  rules: [
    { n: '1', text: T('{du}: raíz sin {-st}, con {e} a {i}: {Gib!}') },
    { n: '2', text: T('{ihr}: forma del presente sin el pronombre: {Gebt!}') },
    { n: '3', text: T('{Sie}: infinitivo + {Sie}: {Geben Sie!}') },
  ],
  notes: [
    { label: T('Kommet, freuet'), text: T('La Biblia de 1912 guarda una {e} en el plural: {Kommet}, {Freuet euch}. Hoy se dice {Kommt}, {Freut euch}. El pronombre {euch} queda porque el verbo es {sich freuen}.') },
  ],
  examples: [
    { text: 'Fürchte dich nicht, Maria!', gloss: T('¡No temas, María!') },
    { text: 'Freuet euch in dem HERRN allewege!', gloss: T('¡Alegraos siempre en el Señor!') },
    { text: 'Kommet her zu mir alle, die ihr mühselig und beladen seid', gloss: T('Venid a mí todos los que estáis fatigados y cargados.') },
    { text: 'Gib mir zu trinken!', gloss: T('¡Dame de beber!') },
  ],
  tables: [
    { caption: T('El imperativo'), head: [T('Verbo'), 'du', 'ihr', 'Sie'], rows: [['kommen', 'Komm!', 'Kommt!', 'Kommen Sie!'], ['geben', 'Gib!', 'Gebt!', 'Geben Sie!'], ['schlafen', 'Schlaf!', 'Schlaft!', 'Schlafen Sie!'], ['arbeiten', 'Arbeite!', 'Arbeitet!', 'Arbeiten Sie!'], ['sein', 'Sei!', 'Seid!', 'Seien Sie!'], ['aufstehen', 'Steh auf!', 'Steht auf!', 'Stehen Sie auf!']] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Qué frase se dice a un solo amigo?'), options: [T('Gebt mir Brot!'), T('Geben Sie mir Brot!'), T('Gib mir Brot!')], answer: 2, explanation: T('{Gib} es la forma de {du}; {Gebt} habla a varios; {Geben Sie} es formal.') },
  exercises: [
    { kind: 'fill', prompt: T('Di a varios niños, con {sein}: «___ fröhlich!» («¡Estad alegres!»).'), answer: 'Seid', hint: T('Es igual a la forma del presente con {ihr}.'), explanation: T('Con {ihr}, el imperativo es el presente sin pronombre.') },
    { kind: 'choose', prompt: T('«Fürchte dich nicht!» se dirige a:'), options: [T('varias personas, con {ihr}'), T('alguien tratado de {Sie}'), T('una persona, con {du}')], answer: 2, explanation: T('El pronombre {dich} es el de {du}. A varios sería {Fürchtet euch nicht!}') },
    { kind: 'match', prompt: T('Une la orden con quien la oye.'), pairs: [{ a: 'Geh!', b: T('un amigo') }, { a: 'Geht!', b: T('varios amigos') }, { a: 'Gehen Sie!', b: T('trato formal') }, { a: 'Gehen wir!', b: T('nosotros') }], answer: [0, 1, 2, 3], explanation: T('Solo las formas con {Sie} y {wir} llevan pronombre.') },
  ],
};
