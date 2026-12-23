import { C, T, V } from '../shared.mts';

export default {
  id: 2,
  title: T('El artículo y los casos'),
  subtitle: T('ὁ, ἡ, τό'),
  section: T('El nombre y el artículo'),
  bibleRef: ['JHN.1.1-5', 'JHN.8.12'],
  body: C(`El artículo griego acompaña al nombre y muestra tres cosas: género, número y caso.

## Tres géneros

{ὁ} (ho) es masculino: {ὁ λόγος} (ho logos) «la palabra». {ἡ} (hē) es femenino: {ἡ ζωή} (hē zōē) «la vida». {τό} (to) es neutro: {τὸ φῶς} (to phōs) «la luz». El género es de la palabra griega y puede ser otro en español.

## Qué es un caso

Caso es la forma que toma la palabra según su papel en la frase. El nominativo marca el sujeto: {ὁ κόσμος} (ho kosmos) «el mundo». El genitivo responde a «de quién, de qué»: {τοῦ κόσμου} (tou kosmou) «del mundo». El dativo responde a «a quién, en qué»: {τῷ κόσμῳ} (tō kosmō) «al mundo». El acusativo marca el objeto: {τὸν κόσμον} (ton kosmon).

## El orden es libre

Como la forma ya dice el papel, el sujeto puede ir al final. En {θεὸς ἦν ὁ λόγος} (theos ēn ho logos), el artículo está con {λόγος}: ese es el sujeto. La frase dice «la Palabra era Dios».

## No hay «un»

El griego no tiene artículo indefinido. {ἄνθρωπος} (anthrōpos) solo puede ser «hombre» o «un hombre».`),
  vocab: [
    V('ὁ', 'ὁ', 'el, la'),
    V('κόσμος', 'κόσμος', 'mundo'),
    V('ζωή', 'ζωή', 'vida'),
    V('φῶς', 'φῶς', 'luz'),
    V('ἄνθρωπος', 'ἄνθρωπος', 'ser humano, hombre'),
    V('σκοτία', 'σκοτία', 'oscuridad, tinieblas'),
    V('ἦν', 'εἰμί', 'era, estaba'),
    V('ἐν', 'ἐν', 'en (con dativo)'),
    V('ἐγώ', 'ἐγώ', 'yo'),
  ],
  rules: [
    { n: '1', text: T('El artículo concuerda con el nombre en género, número y caso.') },
    { n: '2', text: T('Nominativo: sujeto. Genitivo: «de». Dativo: «a, en». Acusativo: objeto.') },
    { n: '3', text: T('En el neutro, el nominativo y el acusativo son iguales: {τό}, {τά}.') },
  ],
  notes: [
    { label: T('Artículo con nombres de persona'), text: T('El griego suele poner artículo ante nombres propios: {ὁ Ἰησοῦς} (ho Iēsous). El español general dice solo «Jesús», y por eso el artículo desaparece en la traducción.') },
  ],
  examples: [
    { text: 'ἐγώ εἰμι τὸ φῶς τοῦ κόσμου', translit: 'egō eimi to phōs tou kosmou', gloss: T('Yo soy la luz del mundo.') },
    { text: 'καὶ τὸ φῶς ἐν τῇ σκοτίᾳ φαίνει', translit: 'kai to phōs en tē skotia phainei', gloss: T('Y la luz brilla en la oscuridad.') },
    { text: 'καὶ ἡ ζωὴ ἦν τὸ φῶς τῶν ἀνθρώπων', translit: 'kai hē zōē ēn to phōs tōn anthrōpōn', gloss: T('Y la vida era la luz de los seres humanos.') },
  ],
  tables: [
    { caption: T('El artículo definido'), head: [T('Caso'), T('Masculino'), T('Femenino'), T('Neutro')], rows: [[T('nominativo singular'), 'ὁ', 'ἡ', 'τό'], [T('genitivo singular'), 'τοῦ', 'τῆς', 'τοῦ'], [T('dativo singular'), 'τῷ', 'τῇ', 'τῷ'], [T('acusativo singular'), 'τόν', 'τήν', 'τό'], [T('nominativo plural'), 'οἱ', 'αἱ', 'τά'], [T('genitivo plural'), 'τῶν', 'τῶν', 'τῶν'], [T('dativo plural'), 'τοῖς', 'ταῖς', 'τοῖς'], [T('acusativo plural'), 'τούς', 'τάς', 'τά']] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Qué quiere decir {τοῦ κόσμου}?'), options: [T('al mundo'), T('los mundos'), T('del mundo')], answer: 2, explanation: T('{τοῦ} es genitivo singular, el caso de «de».') },
  exercises: [
    { kind: 'fill', prompt: T('Pon el artículo en dativo: «ἐν ___ σκοτίᾳ» («en la oscuridad»).'), answer: 'τῇ', hint: T('{σκοτία} es femenino, aquí en singular.'), explanation: T('El dativo femenino singular del artículo es {τῇ}, con una iota debajo.') },
    { kind: 'choose', prompt: T('¿Cuál es el sujeto de {θεὸς ἦν ὁ λόγος}?'), options: [T('θεός'), T('ἦν'), T('ὁ λόγος')], answer: 2, explanation: T('El artículo {ὁ} señala el sujeto aunque vaya al final: «la Palabra era Dios».') },
    { kind: 'match', prompt: T('Une el artículo con su descripción.'), pairs: [{ a: 'ὁ', b: T('sujeto, masculino singular') }, { a: 'τήν', b: T('objeto, femenino singular') }, { a: 'τῶν', b: T('genitivo plural') }, { a: 'ταῖς', b: T('dativo, femenino plural') }], answer: [0, 1, 2, 3], explanation: T('{τῶν} sirve para los tres géneros; los otros tres muestran también el género.') },
  ],
};
