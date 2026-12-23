import { C, T, V } from '../shared.mts';

export default {
  id: 13,
  title: T('Sons, sílabas e acentos'),
  subtitle: T('amor, vida, lâmpada'),
  section: T('A flexão e a concordância'),
  bibleRef: ['PSA.119.105', 'PSA.23.5', 'LUK.2.14'],
  body: C(`A letra é o sinal escrito; o fonema é o som. {chave} tem cinco letras e quatro fonemas, porque {ch} representa um som só.

## A sílaba tônica

É a mais forte da palavra. Se é a última, a palavra é oxítona: {amor}. Se é a penúltima, paroxítona: {vida}. Se é a antepenúltima, proparoxítona: {lâmpada}.

## Quem leva acento

Todas as proparoxítonas: {cálice}, {médico}. As oxítonas terminadas em {-a}, {-e}, {-o}, com ou sem {-s}, e em {-em}, {-ens}: {Josué}, {avó}, {também}. As paroxítonas com finais menos comuns, como {-l}, {-r}, {-n}, {-x}, {-i} e ditongo: {fácil}, {caráter}, {glória}. Os monossílabos tônicos em {-a}, {-e}, {-o}: {fé}, {pó}.

## Os sinais

O agudo marca vogal tônica aberta, {avó}, ou {i} e {u} tônicos, {saída}; aparece também no final {-ém}, {também}. O circunflexo marca vogal fechada, {avô}. O til indica som nasal, {mãe}. O grave indica crase, {à}.`),
  vocab: [
    V('sílaba', 'sílaba', 'grupo de sons dito de uma vez'),
    V('lâmpada', 'lâmpada', 'objeto que dá luz'),
    V('cálice', 'cálice', 'copo com pé'),
    V('glória', 'glória', 'honra, esplendor'),
    V('fé', 'fé', 'confiança em Deus'),
    V('avó', 'avó', 'mãe do pai ou da mãe'),
    V('avô', 'avô', 'pai do pai ou da mãe'),
    V('chave', 'chave', 'objeto que abre a porta'),
    V('também', 'também', 'do mesmo modo'),
  ],
  rules: [
    { n: '1', text: T('Toda proparoxítona leva acento.') },
    { n: '2', text: T('Em geral, paroxítona terminada em {-a}, {-e}, {-o} ou {-em}, sem ditongo no fim, não leva acento: {casa}, {homem}.') },
    { n: '3', text: T('Agudo: em geral, som aberto. Circunflexo: som fechado.') },
  ],
  notes: [
    { label: T('O acento que distingue'), text: T('{pôde} é passado e {pode} é presente. {pôr} é verbo e {por} é preposição. {têm} e {vêm} são plural; {tem} e {vem}, singular.') },
  ],
  examples: [
    { text: 'Lâmpada para os meus pés é tua palavra', gloss: T('«Lâmpada» é proparoxítona. «Pés» é monossílabo tônico em «-es».') },
    { text: 'o meu cálice transborda', gloss: T('«Cálice»: a sílaba forte é «cá», a antepenúltima.') },
    { text: 'Glória a Deus nas alturas', gloss: T('«Glória» é paroxítona terminada em ditongo.') },
  ],
  tables: [
    { caption: T('A posição da sílaba tônica'), head: [T('Nome'), T('Sílaba forte'), T('Sem acento'), T('Com acento')], rows: [['oxítona', T('última'), 'amor, feliz', 'avó, também'], ['paroxítona', T('penúltima'), 'vida, homem', 'fácil, glória'], ['proparoxítona', T('antepenúltima'), T('nenhuma'), 'cálice, médico']] },
  ],
  exercise: { kind: 'choose', prompt: T('{cálice} leva acento porque é:'), options: [T('oxítona'), T('proparoxítona'), T('paroxítona')], answer: 1, explanation: T('A sílaba forte é a antepenúltima, e todas as palavras assim são acentuadas.') },
  exercises: [
    { kind: 'fill', prompt: T('Falta o acento em «lampada». Escreva certo: ___.'), answer: 'lâmpada', hint: T('Antes de {m}, a vogal tem som fechado.'), explanation: T('É proparoxítona, e a vogal fechada leva circunflexo.') },
    { kind: 'choose', prompt: T('Por que {fácil} tem acento e {vida} não?'), options: [T('{fácil} é oxítona'), T('{fácil} termina em {-l}'), T('{fácil} é adjetivo')], answer: 1, explanation: T('As duas são paroxítonas; o final {-l} pede acento, e o final {-a} não.') },
    { kind: 'match', prompt: T('Ligue a palavra ao seu tipo.'), pairs: [{ a: 'amor', b: 'oxítona' }, { a: 'vida', b: 'paroxítona' }, { a: 'médico', b: 'proparoxítona' }, { a: 'fé', b: T('monossílabo tônico') }], answer: [0, 1, 2, 3], explanation: T('Conte as sílabas a partir do fim da palavra.') },
  ],
};
