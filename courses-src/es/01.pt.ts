import { C, T, V } from '../shared.mts';

export default {
  id: 1,
  title: T('As letras e os sons'),
  subtitle: T('niño, llamar, perro, hijo, gente'),
  section: T('Sons e acentos'),
  bibleRef: ['JHN.10.11', 'PSA.23.1'],
  body: C(`A escrita do espanhol é bem regular: vendo a palavra, você quase sempre sabe como lê-la.

## Cinco vogais claras

{a}, {e}, {i}, {o}, {u} têm um som só cada uma. O {o} final continua «ô», não vira «u»: {hijo} «filho». Não há vogal nasal como o nosso «ã».

## Letras novas

{ñ} soa como «nh»: {niño} «menino». {ll} soa hoje, em quase toda parte, igual ao {y}: {llamar} «chamar». A pronúncia varia entre um «i» rápido e um «dj» suave.

## O r e o rr

Entre vogais, {r} é leve, como em «cara»: {pero} «mas». {rr} é longo e vibra na ponta da língua: {perro} «cachorro». No começo da palavra, o {r} simples também vibra forte: {rey} «rei».

## j, g e h

{j} é um sopro forte na garganta: {hijo}. Antes de {e} e {i}, o {g} soa igual: {gente} «gente». O {h} não se pronuncia: {hombre} «homem».

## b, v, z, c

{b} e {v} têm o mesmo som, o de «b»: {vida} «vida». {z}, e {c} antes de {e} e {i}, soam «s» na América e, em grande parte da Espanha, como o «th» do inglês «think»: {cielo} «céu», {corazón} «coração».`),
  vocab: [
    V('niño', 'niño', 'menino, criança'),
    V('hijo', 'hijo', 'filho'),
    V('hombre', 'hombre', 'homem'),
    V('gente', 'gente', 'gente, pessoas'),
    V('rey', 'rey', 'rei'),
    V('cielo', 'cielo', 'céu'),
    V('corazón', 'corazón', 'coração'),
    V('vida', 'vida', 'vida'),
    V('perro', 'perro', 'cachorro'),
    V('llamar', 'llamar', 'chamar'),
  ],
  rules: [
    { n: '1', text: T('{b} e {v} soam igual; o {h} é mudo.') },
    { n: '2', text: T('{r} vibra forte no começo da palavra; entre vogais, só {rr} vibra forte.') },
    { n: '3', text: T('{g} antes de {e} e {i} soa como {j}.') },
  ],
  notes: [
    { label: T('O u que não soa'), text: T('Em {que}, {qui}, {gue}, {gui} o {u} não se pronuncia: {querer}, {guerra}. Para que soe, escrevem-se dois pontos: {vergüenza} «vergonha».') },
  ],
  examples: [
    { text: 'Yo soy el buen pastor', gloss: T('Eu sou o bom pastor.') },
    { text: 'Jehová es mi pastor', gloss: T('Jeová é o meu pastor.') },
    { text: 'El niño llama al perro.', gloss: T('O menino chama o cachorro.') },
  ],
  tables: [
    { caption: T('Letras que pedem atenção'), head: [T('Letra'), T('Som'), T('Exemplo')], rows: [['ñ', T('«nh»'), 'niño'], ['j', T('sopro forte de garganta'), 'hijo'], ['g + e, i', T('igual ao {j}'), 'gente'], ['h', T('não soa'), 'hombre'], ['rr', T('vibração longa'), 'perro']] },
  ],
  exercise: { kind: 'choose', prompt: T('Em qual palavra o {r} vibra forte?'), options: [T('pero'), T('rey'), T('cara')], answer: 1, explanation: T('No começo da palavra, um {r} só já vibra forte. Entre vogais ele é leve.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete: «el padre y el ___» («o pai e o filho»).'), answer: 'hijo', hint: T('A primeira letra não se pronuncia.'), explanation: T('{hijo} começa com {h} mudo, e o {j} soa forte na garganta.') },
    { kind: 'choose', prompt: T('Em qual palavra o {g} soa como {j}?'), options: [T('gracia'), T('gente'), T('guerra')], answer: 1, explanation: T('O {g} soa como {j} antes de {e} e {i}. Em {guerra} há um {u} no meio, que o mantém duro.') },
    { kind: 'match', prompt: T('Ligue a palavra ao que ela mostra.'), pairs: [{ a: 'hombre', b: T('uma letra muda') }, { a: 'perro', b: T('um r longo') }, { a: 'niño', b: T('som de «nh»') }, { a: 'cielo', b: T('c que muda de som na Espanha') }], answer: [0, 1, 2, 3], explanation: T('{h} não soa, {rr} vibra, {ñ} é «nh», e o {c} antes de {i} varia conforme a região.') },
  ],
};
