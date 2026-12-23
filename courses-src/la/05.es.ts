import { C, T, V } from '../shared.mts';

export default {
  id: 5,
  title: T('Los verbos esenciales'),
  subtitle: T('eo, venio, habeo, facio, dico, possum, volo'),
  section: T('Los tiempos del verbo y los modos'),
  bibleRef: ['JHN.14.28', 'JHN.15.5', 'JHN.4.17'],
  body: C(`El final del verbo latino dice quién actúa, y por eso el pronombre puede faltar: {venio} «vengo», {venis} «vienes».

## Los finales de las personas

Se repiten en casi todos los verbos: {-o} o {-m} «yo», {-s} «tú», {-t} «él, ella», {-mus} «nosotros», {-tis} «vosotros», {-nt} «ellos, ellas».

## Ir y venir

{eo} «voy» es corto e irregular: {eo}, {is}, {it}, {imus}, {itis}, {eunt}. La Vulgata usa mucho {vado}, con el mismo sentido. {venio} es «vengo».

## Tener, hacer, decir

{habeo} «tengo», {facio} «hago», {dico} «digo». El diccionario latino presenta el verbo por esta forma de «yo», y no por el infinitivo.

## Poder y querer

{possum} «puedo» es pariente de {sum}: {potes}, {potest}, {possumus}. {volo} es «quiero», {vis} «quieres», {vult} «quiere». Los dos piden infinitivo: {venire possum} «puedo venir».

## Dónde y adónde

{in} + ablativo es lugar: {in terra} «en la tierra». {in} + acusativo es movimiento: {in terram} «a la tierra».`),
  vocab: [
    V('eo', 'eo', 'ir (inf. ire)'),
    V('vado', 'vado', 'ir (inf. vadere)'),
    V('venio', 'venio', 'venir (inf. venire)'),
    V('habeo', 'habeo', 'tener (inf. habere)'),
    V('facio', 'facio', 'hacer (inf. facere)'),
    V('dico', 'dico', 'decir (inf. dicere)'),
    V('possum', 'possum', 'poder (inf. posse)'),
    V('volo', 'volo', 'querer (inf. velle)'),
    V('scio', 'scio', 'saber (inf. scire)'),
    V('nihil', 'nihil', 'nada'),
    V('quo', 'quo', 'adónde'),
  ],
  rules: [
    { n: '1', text: T('Finales: {-o} o {-m}, {-s}, {-t}, {-mus}, {-tis}, {-nt}.') },
    { n: '2', text: T('{possum} y {volo} + infinitivo.') },
    { n: '3', text: T('{in} + ablativo: dónde. {in} + acusativo: adónde.') },
  ],
  notes: [
    { label: T('Venit tiene dos tiempos'), text: T('{venit} puede ser «viene» o «vino». La escritura es la misma, y el contexto decide.') },
  ],
  examples: [
    { text: 'Vado, et venio ad vos.', gloss: T('Voy, y vengo a vosotros.') },
    { text: 'sine me nihil potestis facere', gloss: T('Sin mí no podéis hacer nada.') },
    { text: 'Non habeo virum.', gloss: T('No tengo marido.') },
  ],
  tables: [
    { caption: T('El presente de los verbos esenciales'), head: [T('Verbo'), T('yo'), T('tú'), T('él, ella'), T('nosotros'), T('vosotros'), T('ellos')], rows: [[T('ir'), 'eo', 'is', 'it', 'imus', 'itis', 'eunt'], [T('venir'), 'venio', 'venis', 'venit', 'venimus', 'venitis', 'veniunt'], [T('tener'), 'habeo', 'habes', 'habet', 'habemus', 'habetis', 'habent'], [T('hacer'), 'facio', 'facis', 'facit', 'facimus', 'facitis', 'faciunt'], [T('decir'), 'dico', 'dicis', 'dicit', 'dicimus', 'dicitis', 'dicunt'], [T('poder'), 'possum', 'potes', 'potest', 'possumus', 'potestis', 'possunt'], [T('querer'), 'volo', 'vis', 'vult', 'volumus', 'vultis', 'volunt']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Podemos» es:'), options: [T('potestis'), T('possunt'), T('possumus')], answer: 2, explanation: T('{-mus} es el final de «nosotros». En {possum}, como en {sum}, aparece en {-umus}.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa: «Servi ad dominum ___» («los siervos vienen al señor»; usa {venio}).'), answer: 'veniunt', hint: T('Presente, tercera persona del plural.'), explanation: T('«Ellos» termina en {-nt}, y {venio} pone {-u-} antes.') },
    { kind: 'choose', prompt: T('{Servus in terram venit} habla de:'), options: [T('permanencia en la tierra'), T('salida de la tierra'), T('movimiento a la tierra')], answer: 2, explanation: T('{in} con el acusativo {terram} muestra adónde se va.') },
    { kind: 'match', prompt: T('Une el latín con su sentido.'), pairs: [{ a: 'eunt', b: T('van') }, { a: 'dicunt', b: T('dicen') }, { a: 'volunt', b: T('quieren') }, { a: 'faciunt', b: T('hacen') }], answer: [0, 1, 2, 3], explanation: T('Todos terminan en {-nt}, «ellos». La base muestra el verbo.') },
  ],
};
