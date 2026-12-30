import { C, T, V } from '../shared.mts';

export default {
  id: 14,
  title: T('Números en los casos y en orden'),
  subtitle: T('двум господам, в третий день, двое или трое'),
  section: T('Pronombres y numerales'),
  bibleRef: ['MAT.6.24', 'MAT.18.20', '1CO.15.4'],
  body: C(`Los números también cambian de caso. Y hay otros dos tipos: los que ponen en orden y los que cuentan un grupo.

## Dos, tres, cinco en los casos

{два} hace {двух} en genitivo, {двум} en dativo y {двумя} en instrumental. {три} hace {трёх}, {трём}, {тремя}. {пять} sigue a los femeninos en {-ь}: {пяти}, {пятью}.

En estos casos el nombre va en el mismo caso que el número, en plural: {двум братьям} «a dos hermanos», {с пятью хлебами} «con cinco panes».

## Primero, segundo

Los ordinales son adjetivos: {первый день} «primer día», {вторая книга} «segundo libro», {пятое слово} «quinta palabra». {третий} «tercero» es especial: {третья}, {третье}, {третьи}.

Para decir en qué día ocurre algo, el ruso usa {в} con acusativo: {в первый день} «en el primer día».

## Dos juntos

{двое}, {трое} y {четверо} cuentan personas como grupo, muchas veces sin nombre al lado: {двое или трое} «dos o tres». Con nombre, piden el genitivo plural: {двое детей} «dos niños».`),
  vocab: [
    V('первый', 'первый', 'primero'),
    V('второй', 'второй', 'segundo'),
    V('третий', 'третий', 'tercero'),
    V('двое', 'двое', 'dos (en grupo)'),
    V('трое', 'трое', 'tres (en grupo)'),
    V('никто', 'никто', 'nadie'),
    V('господин', 'господин', 'señor, amo'),
    V('собраны', 'собрать', 'reunidos'),
    V('воскреснуть', 'воскреснуть', 'resucitar'),
    V('дети', 'ребёнок', 'niños, hijos'),
  ],
  rules: [
    { n: '1', text: T('Fuera del nominativo y del acusativo, número y nombre van en el mismo caso.') },
    { n: '2', text: T('Los ordinales concuerdan con el nombre como adjetivos.') },
    { n: '3', text: T('«En tal día»: {в} + acusativo, {в третий день}.') },
  ],
  notes: [
    { label: T('El acusativo de dos y tres'), text: T('Con personas, {два}, {три} y {четыре} siguen la regla de los seres vivos: {я вижу двух братьев} «veo a dos hermanos». Con cosas quedan iguales: {я вижу два дома}.') },
  ],
  examples: [
    { text: 'Никто не может служить двум господам', translit: 'Nikto ne mozhet sluzhit’ dvum gospodam', gloss: T('Nadie puede servir a dos señores.') },
    { text: 'где двое или трое собраны во имя Мое', translit: 'gde dvoye ili troye sobranɨ vo imya Moye', gloss: T('Donde dos o tres están reunidos en mi nombre.') },
    { text: 'воскрес в третий день', translit: 'voskres v tretiy den’', gloss: T('Resucitó al tercer día.') },
  ],
  tables: [
    { caption: T('Dos, tres y cinco en los casos'), head: [T('Caso'), 'два', 'три', 'пять'], rows: [[T('nominativo'), 'два, две', 'три', 'пять'], [T('genitivo'), 'двух', 'трёх', 'пяти'], [T('dativo'), 'двум', 'трём', 'пяти'], ['instrumental', 'двумя', 'тремя', 'пятью'], [T('prepositivo'), 'двух', 'трёх', 'пяти']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Servir a dos reyes» es:'), options: [T('служить двух царей'), T('служить два царя'), T('служить двум царям')], answer: 2, explanation: T('{служить} pide el dativo, y número y nombre van juntos: {двум царям}.') },
  exercises: [
    { kind: 'fill', prompt: T('Pon {пять} en genitivo: «до ___ дней» («hasta cinco días»).'), answer: 'пяти', hint: T('Se declina como {жизнь}.'), explanation: T('{пять} cambia {-ь} por {-и}, como {жизни}.') },
    { kind: 'choose', prompt: T('¿Qué quiere decir {в третий день}?'), options: [T('durante tres días'), T('tres veces al día'), T('en el tercer día')], answer: 2, explanation: T('{третий} es ordinal, y {в} con acusativo marca el día.') },
    { kind: 'match', prompt: T('Une el número con su ordinal.'), pairs: [{ a: 'один', b: 'первый' }, { a: 'два', b: 'второй' }, { a: 'три', b: 'третий' }, { a: 'пять', b: 'пятый' }], answer: [0, 1, 2, 3], explanation: T('Los dos primeros tienen raíz distinta; los otros se parecen al número.') },
  ],
};
