import { C, T, V } from '../shared.mts';

export default {
  id: 20,
  title: T('La negación'),
  subtitle: T('não, nunca, ninguém, nada, nem'),
  section: T('El adjetivo y el adverbio'),
  bibleRef: ['LUK.15.16', 'JHN.1.18', 'MAT.6.15', 'REV.21.4'],
  body: C(`{não} va antes del verbo: {não temo} «no temo». Si hay pronombre pequeño, queda entre los dos: {não o viu} «no lo vio».

## Las palabras negativas

{ninguém} «nadie», {nada}, {nunca}, {nenhum} «ningún, ninguno». Antes del verbo bastan: {ninguém lhe dava nada} «nadie le daba nada». Después del verbo piden {não} delante: {não vi ninguém} «no vi a nadie», {não disse nada} «no dijo nada». Funciona como en español.

## nem

{nem} es «ni»: {nem pranto, nem clamor, nem dor} «ni llanto, ni clamor, ni dolor». También quiere decir «ni siquiera»: {nem Pedro entendeu} «ni Pedro entendió».

## sem y senão

{sem} es «sin»: {sem ele} «sin él». {senão} es «sino, excepto»: {ninguém vem senão por mim} «nadie viene sino por mí». Separado, {se não} es condición: {se não vier} «si no viene».

## algum después del nombre

{mal algum} quiere decir «ningún mal», como «mal alguno». Antes del nombre, {algum mal} es positivo: «algún mal».

## La Almeida antigua

A veces el pronombre va antes de {não}: {vos não perdoará} en lugar de {não vos perdoará} «no os perdonará». Es un orden antiguo, con el mismo sentido.

## En el habla

En Brasil se oye {não vou não} «no voy, no». El segundo {não} refuerza.`),
  vocab: [
    V('não', 'não', 'no'),
    V('nenhum', 'nenhum', 'ningún, ninguno'),
    V('nem', 'nem', 'ni'),
    V('dor', 'dor', 'dolor'),
    V('pranto', 'pranto', 'llanto'),
    V('clamor', 'clamor', 'clamor'),
    V('morte', 'morte', 'muerte'),
    V('ofensas', 'ofensa', 'ofensas'),
    V('visto', 'ver', 'visto'),
    V('entender', 'entender', 'entender'),
  ],
  rules: [
    { n: '1', text: T('{não} + pronombre + verbo.') },
    { n: '2', text: T('Negativa después del verbo pide {não} antes.') },
    { n: '3', text: T('{nem} enlaza negativas: {nem} … {nem} …') },
  ],
  notes: [
    { label: T('Alguém en Juan 1.18'), text: T('{Deus nunca foi visto por alguém} «Dios nunca fue visto por nadie» usa {alguém} tras la negación, como en el portugués antiguo. Hoy se dice {por ninguém}.') },
  ],
  examples: [
    { text: 'ninguém lhe dava nada', gloss: T('Nadie le daba nada.') },
    { text: 'Deus nunca foi visto por alguém.', gloss: T('Nadie ha visto jamás a Dios.') },
    { text: 'não haverá mais morte, nem pranto, nem clamor, nem dor', gloss: T('No habrá más muerte, ni llanto, ni clamor, ni dolor.') },
    { text: 'também vosso Pai vos não perdoará as vossas ofensas', gloss: T('Tampoco vuestro Padre os perdonará vuestras ofensas.') },
  ],
  tables: [
    { caption: T('Antes o después del verbo'), head: [T('Antes'), T('Después'), T('Sentido')], rows: [['Ninguém veio.', 'Não veio ninguém.', T('nadie vino')], ['Nada faltou.', 'Não faltou nada.', T('no faltó nada')], ['Nunca menti.', 'Não menti nunca.', T('nunca mentí')]] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Qué frase es correcta?'), options: [T('Vi ninguém.'), T('Vi não ninguém.'), T('Não vi ninguém.')], answer: 2, explanation: T('{ninguém} está después del verbo, y por eso {não} va antes.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa con «ninguna persona», en una palabra: «___ conhece o futuro».'), answer: 'ninguém', hint: T('Es lo contrario de {alguém}.'), explanation: T('Antes del verbo, {ninguém} basta para negar.') },
    { kind: 'choose', prompt: T('{não temo mal algum} quiere decir:'), options: [T('temo cierto mal'), T('no temo todos, solo algunos'), T('no temo ningún mal')], answer: 2, explanation: T('Después del nombre, {algum} es negativo.') },
    { kind: 'match', prompt: T('Une la palabra con su sentido.'), pairs: [{ a: 'nem', b: T('ni') }, { a: 'sem', b: T('sin') }, { a: 'senão', b: T('sino, excepto') }, { a: 'se não', b: T('si no') }], answer: [0, 1, 2, 3], explanation: T('{senão}, junto, es excepción; {se não}, separado, es condición.') },
  ],
};
