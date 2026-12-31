import { C, T, V } from '../shared.mts';

export default {
  id: 18,
  title: T('El adverbio: cómo se forma'),
  subtitle: T('mansamente, fielmente, bem, depressa'),
  section: T('El adjetivo y el adverbio'),
  bibleRef: ['PSA.23.2', 'LUK.15.22', '1CO.13.12', 'MAT.8.8'],
  body: C(`El adverbio dice cómo, cuándo, dónde o cuánto. No cambia en género ni en número.

## Adjetivo + -mente

Se pone el adjetivo en femenino y se une {-mente}: {manso}, {mansa}, {mansamente}. Si el adjetivo tiene una sola forma, se une directamente: {fiel}, {fielmente}; {alegre}, {alegremente}.

## El acento desaparece

{fácil}, {facilmente}; {único}, {unicamente}; {público}, {publicamente}. La fuerza pasa a {-men-}, y el acento escrito cae; el español, en cambio, lo guarda: «fácilmente». La tilde nasal se queda: {cristão}, {cristãmente} «cristianamente».

## Dos seguidos

Solo el último lleva {-mente}, como en español: {clara e simplesmente} «clara y sencillamente».

## Los cortos

Muchos adverbios no llevan {-mente}: {bem} «bien», {mal}, {hoje} «hoy», {ontem} «ayer», {aqui}, {ali} «allí», {logo} «pronto», {cedo} «temprano», {tarde}, {sempre} «siempre», {depressa} «deprisa». Hay también grupos de palabras: {de repente}, {às vezes} «a veces», {face a face} «cara a cara», {em verdade} «en verdad».

## muito

Ante nombre, {muito} concuerda: {muitas casas} «muchas casas». Ante adjetivo o junto a verbo es adverbio y no cambia: {casas muito altas} «casas muy altas», {elas choraram muito} «ellas lloraron mucho». El portugués usa la misma palabra para «muy» y «mucho».`),
  vocab: [
    V('mansamente', 'mansamente', 'mansamente'),
    V('fielmente', 'fielmente', 'fielmente'),
    V('depressa', 'depressa', 'deprisa'),
    V('somente', 'somente', 'solamente'),
    V('bem', 'bem', 'bien'),
    V('logo', 'logo', 'pronto'),
    V('cedo', 'cedo', 'temprano'),
    V('tarde', 'tarde', 'tarde'),
    V('agora', 'agora', 'ahora'),
    V('então', 'então', 'entonces'),
  ],
  rules: [
    { n: '1', text: T('Femenino del adjetivo + {-mente}.') },
    { n: '2', text: T('El acento escrito cae: {fácil}, {facilmente}.') },
    { n: '3', text: T('{muito} ante adjetivo no cambia.') },
  ],
  notes: [
    { label: T('Mal y mau'), text: T('{mal} es lo contrario de {bem}: {falou mal} «habló mal». {mau} es lo contrario de {bom}: {um homem mau} «un hombre malo». En Brasil suelen sonar igual; cambia por {bem} o {bom} para decidir.') },
  ],
  examples: [
    { text: 'guia-me mansamente a águas tranquilas', gloss: T('Me guía mansamente a aguas tranquilas.') },
    { text: 'Trazei depressa a melhor roupa', gloss: T('Traed deprisa la mejor ropa.') },
    { text: 'mas, então, veremos face a face', gloss: T('Pero entonces veremos cara a cara.') },
    { text: 'dize somente uma palavra', gloss: T('Di solamente una palabra.') },
  ],
  tables: [
    { caption: T('Del adjetivo al adverbio'), head: [T('Adjetivo'), T('Femenino'), T('Adverbio')], rows: [['claro', 'clara', 'claramente'], ['santo', 'santa', 'santamente'], ['justo', 'justa', 'justamente'], ['fácil', 'fácil', 'facilmente'], ['feliz', 'feliz', 'felizmente'], ['suave', 'suave', 'suavemente']] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Cuál es el adverbio de {único}?'), options: [T('unicamente'), T('únicamente'), T('unicomente')], answer: 0, explanation: T('Se usa el femenino {única}, y el acento cae.') },
  exercises: [
    { kind: 'fill', prompt: T('Forma el adverbio de {justo}: «Ele julga ___» («juzga con justicia»).'), answer: 'justamente', hint: T('Pasa primero por el femenino.'), explanation: T('{justa} + {-mente} da {justamente}.') },
    { kind: 'choose', prompt: T('¿Qué frase es correcta?'), options: [T('As águas são muito tranquilas.'), T('As águas são muitas tranquilas.'), T('As águas são muita tranquilas.')], answer: 0, explanation: T('Ante adjetivo, {muito} es adverbio y no cambia.') },
    { kind: 'match', prompt: T('Une el adverbio con su contrario.'), pairs: [{ a: 'bem', b: 'mal' }, { a: 'cedo', b: 'tarde' }, { a: 'sempre', b: 'nunca' }, { a: 'aqui', b: 'ali' }], answer: [0, 1, 2, 3], explanation: T('Son adverbios cortos, sin {-mente}.') },
  ],
};
