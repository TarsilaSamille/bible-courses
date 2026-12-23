import { C, T, V } from '../shared.mts';

export default {
  id: 16,
  title: T('Cómo nacen las palabras'),
  subtitle: T('pescador, misericordioso, barquinho, desobedecer'),
  section: T('El sustantivo'),
  bibleRef: ['MAT.4.19', 'MAT.5.7', 'MRK.4.36', 'LUK.15.17'],
  body: C(`Una palabra puede dar otras con una pieza al final, el sufijo, o al principio, el prefijo. Quien conoce algunos entiende palabras nuevas sin diccionario.

## Quien hace

{-dor}: {pescar}, {pescador}; {trabalhar} «trabajar», {trabalhador} «trabajador»; {salvar}, {salvador}. {-eiro}, el «-ero» español: {carpinteiro} «carpintero», {pedreiro} «albañil», de {pedra} «piedra».

## El nombre de la acción

{-ção}, el «-ción» español: {salvar}, {salvação}; {criar} «crear», {criação}. {-mento}, el «-miento» español: {mandar}, {mandamento}; {nascer} «nacer», {nascimento}.

## El nombre de la cualidad

{-dade}, el «-dad» español: {bom} «bueno», {bondade}; {santo}, {santidade}. {-eza}: {triste}, {tristeza}; {pobre}, {pobreza}.

## Adjetivos

{-oso} es «lleno de»: {misericordioso}, {poderoso}. {-vel} es «que se puede»: {amar}, {amável} «amable»; {crer}, {crível} «creíble».

## Pequeño

{-inho}: {barco}, {barquinho} «barquito»; {filho}, {filhinho} «hijito». Muestra tamaño y también cariño.

## Al principio

{des-} e {in-} niegan: {desobedecer}, {injusto}. {in-} cambia según la letra: {impuro}, {imortal} «inmortal», {ilegal}, {irregular}. {re-} repite o trae de vuelta: {reviver} «revivir», {renascer} «renacer».`),
  vocab: [
    V('pescador', 'pescador', 'pescador'),
    V('trabalhador', 'trabalhador', 'trabajador'),
    V('salvação', 'salvação', 'salvación'),
    V('misericordioso', 'misericordioso', 'misericordioso'),
    V('barquinho', 'barco', 'barquito'),
    V('pobreza', 'pobreza', 'pobreza'),
    V('santidade', 'santidade', 'santidad'),
    V('desobedecer', 'desobedecer', 'desobedecer'),
    V('injusto', 'injusto', 'injusto'),
    V('reviver', 'reviver', 'revivir'),
  ],
  rules: [
    { n: '1', text: T('{-dor} y {-eiro}: quien hace.') },
    { n: '2', text: T('{-oso}: lleno de. {-vel}: que se puede.') },
    { n: '3', text: T('{in-} pasa a {im-} ante {p} y {b}, y a {i-} ante {l}, {m} y {r}.') },
  ],
  notes: [
    { label: T('No todo re- repite'), text: T('En {receber} «recibir» y {responder}, el comienzo {re-} no quiere decir «de nuevo» en el portugués de hoy. El sentido se aprende entero.') },
  ],
  examples: [
    { text: 'eu vos farei pescadores de homens', gloss: T('Os haré pescadores de hombres.') },
    { text: 'bem-aventurados os misericordiosos', gloss: T('Bienaventurados los misericordiosos.') },
    { text: 'havia também com ele outros barquinhos', gloss: T('Había también con él otras barquitas.') },
  ],
  tables: [
    { caption: T('Sufijos útiles'), head: [T('Sufijo'), T('Sentido'), 'Base', T('Resultado')], rows: [['-dor', T('quien hace'), 'semear', 'semeador'], ['-ção', T('acción'), 'criar', 'criação'], ['-dade', T('cualidad'), 'santo', 'santidade'], ['-eza', T('cualidad'), 'puro', 'pureza'], ['-oso', T('lleno de'), 'poder', 'poderoso'], ['-inho', T('pequeño, querido'), 'barco', 'barquinho']] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Qué es un {semeador}?'), options: [T('el acto de sembrar'), T('quien siembra'), T('un campo pequeño')], answer: 1, explanation: T('{-dor} indica quien hace la acción del verbo.') },
  exercises: [
    { kind: 'fill', prompt: T('Escribe el contrario de {justo}: «Isso é ___».'), answer: 'injusto', hint: T('Usa un prefijo de negación.'), explanation: T('Ante {j} el prefijo queda {in-}.') },
    { kind: 'choose', prompt: T('¿Qué palabra está bien formada?'), options: [T('inpuro'), T('impuro'), T('ipuro')], answer: 1, explanation: T('Ante {p}, {in-} se escribe {im-}.') },
    { kind: 'match', prompt: T('Une la base con la palabra que nace de ella.'), pairs: [{ a: 'pobre', b: 'pobreza' }, { a: 'salvar', b: 'salvação' }, { a: 'poder', b: 'poderoso' }, { a: 'nascer', b: 'nascimento' }], answer: [0, 1, 2, 3], explanation: T('Dos nombran una acción, una nombra una cualidad y una es adjetivo.') },
  ],
};
