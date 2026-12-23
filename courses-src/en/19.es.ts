import { C, T, V } from '../shared.mts';

export default {
  id: 19,
  title: T('Cómo se forma el adverbio'),
  subtitle: T('quick, quickly; good, well; hard, hardly'),
  section: T('El adverbio'),
  bibleRef: ['JHN.13.27', 'MAT.26.75', 'MAT.19.23'],
  body: C(`El adjetivo describe un nombre: {a quick answer} «una respuesta rápida». El adverbio dice cómo ocurre la acción: {he answered quickly} «él respondió deprisa».

## La regla: -ly

{quick}, {quickly}; {bitter}, {bitterly} «amargamente». Es nuestro «-mente». Consonante + {y} pasa a {-ily}: {happy}, {happily}. El final consonante + {le} pasa a {-ly}: {gentle}, {gently} «con suavidad».

## Sin -ly

{fast} «rápido», {hard} «con fuerza», {early} «temprano» y {late} «tarde» sirven de adjetivo y de adverbio: {a hard stone}, {he works hard} «él trabaja mucho».

El adverbio de {good} es {well}: {she sings well} «ella canta bien».

## Cuidado con el sentido

{hardly} no es el adverbio de {hard}: quiere decir «casi no». {he hardly slept} es «él casi no durmió». {lately} es «últimamente».

{friendly} «amistoso» y {lovely} «encantador» terminan en {-ly}, pero son adjetivos.

## Después de be, feel, look

Esos verbos describen al sujeto, por eso piden adjetivo: {he is happy}, {she looks sad} «ella parece triste», {it feels good}.`),
  vocab: [
    V('quickly', 'quickly', 'deprisa'),
    V('bitterly', 'bitterly', 'amargamente'),
    V('gently', 'gently', 'con suavidad'),
    V('well', 'well', 'bien'),
    V('fast', 'fast', 'rápido, deprisa'),
    V('hard', 'hard', 'duro; con fuerza'),
    V('hardly', 'hardly', 'casi no'),
    V('early', 'early', 'temprano'),
    V('late', 'late', 'tarde'),
    V('friendly', 'friendly', 'amistoso'),
    V('quick', 'quick', 'rápido'),
  ],
  rules: [
    { n: '1', text: T('Adjetivo + {-ly}; consonante + {y} pasa a {-ily}.') },
    { n: '2', text: T('{good} tiene el adverbio {well}; {fast}, {hard}, {early}, {late} no cambian.') },
    { n: '3', text: T('Después de {be}, {look} y {feel}, adjetivo.') },
  ],
  notes: [
    { label: T('hardly en la KJV'), text: T('En Mateo 19:23, {hardly} tiene el sentido antiguo «con dificultad»: {a rich man shall hardly enter}. Hoy, en la conversación, {hardly} se entiende como «casi no».') },
  ],
  examples: [
    { text: 'That thou doest, do quickly', gloss: T('Lo que haces, hazlo pronto.') },
    { text: 'And he went out, and wept bitterly', gloss: T('Y, saliendo, lloró amargamente.') },
    { text: 'a rich man shall hardly enter into the kingdom of heaven', gloss: T('Un rico entrará con dificultad en el reino de los cielos.') },
    { text: 'She sings well and speaks gently.', gloss: T('Ella canta bien y habla con suavidad.') },
  ],
  tables: [
    { caption: T('Del adjetivo al adverbio'), head: [T('Adjetivo'), T('Adverbio'), T('Cambio')], rows: [['quick', 'quickly', '+ ly'], ['happy', 'happily', 'y → ily'], ['gentle', 'gently', 'le → ly'], ['fast', 'fast', T('ninguno')], ['good', 'well', T('otra palabra')]] },
  ],
  exercise: { kind: 'choose', prompt: T('{He hardly slept} quiere decir que él:'), options: [T('durmió profundamente'), T('casi no durmió'), T('durmió en el suelo duro')], answer: 1, explanation: T('{hardly} es «casi no» y no tiene el sentido de {hard}.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa con el adverbio de {good}: «She teaches ___» («Ella enseña bien»).'), answer: 'well', hint: T('Es irregular, sin -ly.'), explanation: T('{good} describe el nombre; para la acción se usa {well}.') },
    { kind: 'choose', prompt: T('¿Qué frase es correcta?'), options: [T('She looks happily.'), T('She looks happy.'), T('She looks happiness.')], answer: 1, explanation: T('{look}, con el sentido de «parecer», describe al sujeto y pide adjetivo.') },
    { kind: 'match', prompt: T('Une la palabra con su sentido.'), pairs: [{ a: 'hard', b: T('con fuerza') }, { a: 'hardly', b: T('casi no') }, { a: 'late', b: T('tarde') }, { a: 'lately', b: T('últimamente') }], answer: [0, 1, 2, 3], explanation: T('Con {hard} y {late}, {-ly} crea otro sentido.') },
  ],
};
