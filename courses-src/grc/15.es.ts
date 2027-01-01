import { C, T, V } from '../shared.mts';

export default {
  id: 15,
  title: T('Los pronombres personales'),
  subtitle: T('ἐγώ, σύ, αὐτός'),
  section: T('Los pronombres'),
  bibleRef: ['JHN 15:16', '1CO 12:5', '1TH 4:16', 'JHN 1:5', '1JN 4:19'],
  body: C(`Los pronombres también tienen casos.

## Yo y tú

{ἐγώ} «yo» tiene {μου} «mi, de mí», {μοι} «a mí», {με} «me». {σύ} «tú» tiene {σου}, {σοι}, {σε}. Las formas {ἐμοῦ}, {ἐμοί}, {ἐμέ}, y también {σοῦ}, {σοί}, {σέ} con acento, dan más fuerza y son comunes tras preposición.

## Nosotros y vosotros

{ἡμεῖς} «nosotros» y {ὑμεῖς} «vosotros» solo difieren en la primera letra. {η} es «nosotros», {υ} es «vosotros»: {ἡμῶν} «nuestro», {ὑμῶν} «vuestro».

## El posesivo

Para «mi padre» el griego dice «el padre de mí»: {ὁ πατήρ μου}.

## Los tres usos de {αὐτός}

Solo y fuera del nominativo, {αὐτός} es nuestro «él, ella»: {αὐτόν} «lo», {αὐτῇ} «a ella», {αὐτοῦ} «de él». Junto a un nombre, pero sin artículo justo antes, es «mismo, en persona»: {αὐτὸς ὁ κύριος} «el Señor mismo». Justo después del artículo, es «el mismo» de identidad: {ὁ αὐτὸς κύριος} «el mismo Señor».

## El género sigue a la palabra

{αὐτό} en Juan 1:5 retoma {τὸ φῶς}, neutro, aunque en español se diga «ella», la luz.`),
  vocab: [
    V('ἡμεῖς', 'ἡμεῖς', 'nosotros'),
    V('ὑμεῖς', 'ὑμεῖς', 'vosotros, ustedes'),
    V('αὐτός', 'αὐτός', 'él; mismo'),
    V('μου', 'ἐγώ', 'mi, de mí'),
    V('σε', 'σύ', 'te'),
    V('ἐκλέγομαι', 'ἐκλέγομαι', 'escoger'),
    V('καταλαμβάνω', 'καταλαμβάνω', 'alcanzar, dominar'),
    V('οὕτως', 'οὕτως', 'así'),
    V('πρός', 'πρός', 'hacia, junto a (con acusativo)'),
  ],
  rules: [
    { n: '1', text: T('{ἡμ-} es «nosotros»; {ὑμ-} es «vosotros».') },
    { n: '2', text: T('El pronombre sujeto aparece para destacar o contrastar.') },
    { n: '3', text: T('{αὐτὸς ὁ}: «él en persona». {ὁ αὐτός}: «el mismo, no otro».') },
  ],
  notes: [
    { label: T('{Αὐτός} como sujeto'), text: T('En nominativo y sin nombre, {αὐτός} da énfasis: «él mismo» o solo «él», con fuerza. En 1 Juan 4:19, {αὐτὸς πρῶτος ἠγάπησεν ἡμᾶς} es «él nos amó primero».') },
  ],
  examples: [
    { text: 'οὐχ ὑμεῖς με ἐξελέξασθε, ἀλλ’ ἐγὼ ἐξελεξάμην ὑμᾶς', translit: 'ouch hymeis me exelexasthe, all’ egō exelexamēn hymas', gloss: T('No me escogisteis vosotros a mí, sino que yo os escogí a vosotros.') },
    { text: 'ὁ αὐτὸς κύριος', translit: 'ho autos kyrios', gloss: T('el mismo Señor') },
    { text: 'αὐτὸς ὁ κύριος … καταβήσεται ἀπ’ οὐρανοῦ', translit: 'autos ho kyrios … katabēsetai ap’ ouranou', gloss: T('El Señor mismo descenderá del cielo.') },
    { text: 'ἡ σκοτία αὐτὸ οὐ κατέλαβεν', translit: 'hē skotia auto ou katelaben', gloss: T('La oscuridad no la dominó.') },
  ],
  tables: [
    { caption: T('Los pronombres personales'), head: [T('Caso'), T('yo'), T('tú'), T('nosotros'), T('vosotros')], rows: [[T('nominativo'), 'ἐγώ', 'σύ', 'ἡμεῖς', 'ὑμεῖς'], [T('genitivo'), 'ἐμοῦ, μου', 'σοῦ, σου', 'ἡμῶν', 'ὑμῶν'], [T('dativo'), 'ἐμοί, μοι', 'σοί, σοι', 'ἡμῖν', 'ὑμῖν'], [T('acusativo'), 'ἐμέ, με', 'σέ, σε', 'ἡμᾶς', 'ὑμᾶς']] },
    { caption: T('αὐτός: él, ella, ello'), head: [T('Caso'), T('Masculino'), T('Femenino'), T('Neutro')], rows: [[T('nominativo singular'), 'αὐτός', 'αὐτή', 'αὐτό'], [T('genitivo singular'), 'αὐτοῦ', 'αὐτῆς', 'αὐτοῦ'], [T('dativo singular'), 'αὐτῷ', 'αὐτῇ', 'αὐτῷ'], [T('acusativo singular'), 'αὐτόν', 'αὐτήν', 'αὐτό'], [T('nominativo plural'), 'αὐτοί', 'αὐταί', 'αὐτά'], [T('genitivo plural'), 'αὐτῶν', 'αὐτῶν', 'αὐτῶν'], [T('dativo plural'), 'αὐτοῖς', 'αὐταῖς', 'αὐτοῖς'], [T('acusativo plural'), 'αὐτούς', 'αὐτάς', 'αὐτά']] },
  ],
  exercise: { kind: 'choose', prompt: T('{ὁ αὐτὸς λόγος} quiere decir:'), options: [T('la misma palabra, no otra'), T('la palabra de él'), T('la palabra en sí')], answer: 0, explanation: T('Justo tras el artículo, {αὐτός} es «el mismo, no otro». «La palabra en sí» sería {αὐτὸς ὁ λόγος}.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa con «nuestro», genitivo de {ἡμεῖς}: «ὁ πατὴρ ___».'), answer: 'ἡμῶν', hint: T('El final es el del genitivo plural.'), explanation: T('{ἡμῶν} es «de nosotros». Con {υ}, {ὑμῶν}, sería «de vosotros».') },
    { kind: 'choose', prompt: T('En {ἡ σκοτία αὐτὸ οὐ κατέλαβεν}, {αὐτό} retoma:'), options: [T('τὸ φῶς'), T('ἡ σκοτία'), T('ὁ λόγος')], answer: 0, explanation: T('{αὐτό} es neutro, y el único nombre neutro de los tres es {φῶς}.') },
    { kind: 'match', prompt: T('Une el pronombre con su sentido.'), pairs: [{ a: 'μοι', b: T('a mí') }, { a: 'ἡμῖν', b: T('a nosotros') }, { a: 'ὑμῖν', b: T('a vosotros') }, { a: 'αὐτῇ', b: T('a ella') }], answer: [0, 1, 2, 3], explanation: T('Todos son dativos, el caso de «a quién».') },
  ],
};
