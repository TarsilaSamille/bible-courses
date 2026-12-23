import { C, T, V } from '../shared.mts';

export default {
  id: 13,
  title: T('Sonidos, sílabas y acentos'),
  subtitle: T('amor, vida, lâmpada'),
  section: T('La flexión y la concordancia'),
  bibleRef: ['PSA.119.105', 'PSA.23.5', 'LUK.2.14'],
  body: C(`La letra es el signo escrito; el fonema es el sonido. {chave} «llave» tiene cinco letras y cuatro fonemas, porque {ch} representa un solo sonido.

## La sílaba tónica

Es la más fuerte de la palabra. Si es la última, la palabra es {oxítona}, aguda: {amor} «amor». Si es la penúltima, {paroxítona}, llana: {vida} «vida». Si es la antepenúltima, {proparoxítona}, esdrújula: {lâmpada} «lámpara».

## Cuáles llevan acento

Todas las esdrújulas: {cálice} «cáliz», {médico} «médico». Las agudas terminadas en {-a}, {-e}, {-o}, con o sin {-s}, y en {-em}, {-ens}: {Josué} «Josué», {avó} «abuela», {também} «también». Las llanas con finales menos comunes, como {-l}, {-r}, {-n}, {-x}, {-i} y diptongo: {fácil} «fácil», {caráter} «carácter», {glória} «gloria». Los monosílabos tónicos en {-a}, {-e}, {-o}: {fé} «fe», {pó} «polvo».

## Los signos

El agudo marca vocal tónica abierta, {avó}, o {i} y {u} tónicas, {saída} «salida»; aparece también en el final {-ém}, {também}. El circunflejo marca vocal cerrada, {avô} «abuelo». La tilde ondulada indica sonido nasal, {mãe} «madre». El grave indica crasis, {à}.`),
  vocab: [
    V('sílaba', 'sílaba', 'sílaba'),
    V('lâmpada', 'lâmpada', 'lámpara'),
    V('cálice', 'cálice', 'cáliz'),
    V('glória', 'glória', 'gloria'),
    V('fé', 'fé', 'fe'),
    V('avó', 'avó', 'abuela'),
    V('avô', 'avô', 'abuelo'),
    V('chave', 'chave', 'llave'),
    V('também', 'também', 'también'),
  ],
  rules: [
    { n: '1', text: T('Toda esdrújula lleva acento.') },
    { n: '2', text: T('En general, una llana terminada en {-a}, {-e}, {-o} o {-em}, sin diptongo final, no lleva acento: {casa}, {homem}.') },
    { n: '3', text: T('Agudo: en general, sonido abierto. Circunflejo: sonido cerrado.') },
  ],
  notes: [
    { label: T('El acento que distingue'), text: T('{pôde} «pudo» es pasado y {pode} «puede» es presente. {pôr} «poner» es verbo y {por} «por» es preposición. {têm} «tienen» y {vêm} «vienen» son plural; {tem} y {vem}, singular.') },
  ],
  examples: [
    { text: 'Lâmpada para os meus pés é tua palavra', gloss: T('Tu palabra es lámpara para mis pies. «Lâmpada» es esdrújula. «Pés» es monosílabo tónico en «-es».') },
    { text: 'o meu cálice transborda', gloss: T('Mi cáliz rebosa. «Cálice»: la sílaba fuerte es «cá», la antepenúltima.') },
    { text: 'Glória a Deus nas alturas', gloss: T('Gloria a Dios en las alturas. «Glória» es llana terminada en diptongo.') },
  ],
  tables: [
    { caption: T('La posición de la sílaba tónica'), head: [T('Nombre'), T('Sílaba fuerte'), T('Sin acento'), T('Con acento')], rows: [['oxítona', T('última'), 'amor, feliz', 'avó, também'], ['paroxítona', T('penúltima'), 'vida, homem', 'fácil, glória'], ['proparoxítona', T('antepenúltima'), T('ninguna'), 'cálice, médico']] },
  ],
  exercise: { kind: 'choose', prompt: T('{cálice} lleva acento porque es:'), options: [T('oxítona'), T('proparoxítona'), T('paroxítona')], answer: 1, explanation: T('La sílaba fuerte es la antepenúltima, y todas las palabras así llevan acento.') },
  exercises: [
    { kind: 'fill', prompt: T('Falta el acento en «lampada» («lámpara»). Escribe bien: ___.'), answer: 'lâmpada', hint: T('Ante {m}, la vocal tiene sonido cerrado.'), explanation: T('Es esdrújula, y la vocal cerrada lleva circunflejo.') },
    { kind: 'choose', prompt: T('¿Por qué {fácil} lleva acento y {vida} no?'), options: [T('{fácil} es aguda'), T('{fácil} termina en {-l}'), T('{fácil} es adjetivo')], answer: 1, explanation: T('Las dos son llanas; el final {-l} pide acento, y el final {-a} no.') },
    { kind: 'match', prompt: T('Une la palabra con su tipo.'), pairs: [{ a: 'amor', b: 'oxítona' }, { a: 'vida', b: 'paroxítona' }, { a: 'médico', b: 'proparoxítona' }, { a: 'fé', b: T('monosílabo tónico') }], answer: [0, 1, 2, 3], explanation: T('Cuenta las sílabas desde el final de la palabra.') },
  ],
};
