import { C, T, V } from '../shared.mts';

export default {
  id: 31,
  title: T('As preposições e seus casos'),
  subtitle: T('in der Krippe, in die Krippe'),
  section: T('As preposições'),
  bibleRef: ['LUK.2.7', 'LUK.2.12', 'JHN.1.14'],
  body: C(`Cada preposição pede um caso. Você já viu as que pedem acusativo ({durch}, {für}, {gegen}, {ohne}, {um}) e as que pedem dativo ({aus}, {bei}, {mit}, {nach}, {seit}, {von}, {zu}).

## As nove de dois casos

{an} «junto a, em», {auf} «sobre», {hinter} «atrás de», {in} «em», {neben} «ao lado de», {über} «acima de», {unter} «debaixo de, entre», {vor} «diante de», {zwischen} «entre dois».

## Onde ou para onde

{wo?} «onde?» pede dativo: {Das Kind liegt in der Krippe} «a criança está na manjedoura». {wohin?} «para onde?» pede acusativo: {Sie legt das Kind in die Krippe} «ela põe a criança na manjedoura». O que decide é o destino, e não o simples movimento: {Er geht im Garten spazieren} «ele passeia no jardim» tem dativo, porque não sai dali.

## Verbos em par

{liegen} «estar deitado» e {legen} «deitar»; {stehen} «estar de pé» e {stellen} «pôr de pé»; {sitzen} «estar sentado» e {setzen} «sentar». O primeiro de cada par responde a {wo?}, o segundo a {wohin?}.

## Ir a

Cidades e países sem artigo: {nach Berlin}. Pessoas: {zu meinem Vater}. Para dentro de um lugar: {in die Stadt} «à cidade».`),
  vocab: [
    V('an', 'an', 'junto a, em'),
    V('auf', 'auf', 'sobre'),
    V('hinter', 'hinter', 'atrás de'),
    V('neben', 'neben', 'ao lado de'),
    V('über', 'über', 'acima de, sobre'),
    V('unter', 'unter', 'debaixo de; entre'),
    V('vor', 'vor', 'diante de; antes de'),
    V('zwischen', 'zwischen', 'entre (dois)'),
    V('liegen', 'liegen', 'estar deitado, ficar'),
    V('legen', 'legen', 'deitar, pôr'),
    V('die Krippe', 'Krippe', 'manjedoura'),
    V('die Stadt', 'Stadt', 'cidade'),
  ],
  rules: [
    { n: '1', text: T('{wo?} dativo; {wohin?} acusativo, com as nove preposições de dois casos.') },
    { n: '2', text: T('{liegen}, {stehen}, {sitzen}: onde. {legen}, {stellen}, {setzen}: para onde.') },
    { n: '3', text: T('{nach} para cidades, {zu} para pessoas, {in} para dentro de um lugar.') },
  ],
  notes: [
    { label: T('A mesma manjedoura, dois casos'), text: T('Em Lucas 2:7, Maria põe o filho {in eine Krippe}, acusativo: é o destino. Em 2:12, os pastores o acharão {in einer Krippe}, dativo: é o lugar onde ele está.') },
  ],
  examples: [
    { text: 'und legte ihn in eine Krippe', gloss: T('E o deitou numa manjedoura.') },
    { text: 'und in einer Krippe liegen', gloss: T('E deitado numa manjedoura.') },
    { text: 'und wohnte unter uns', gloss: T('E habitou entre nós.') },
    { text: 'Das Buch liegt auf dem Tisch.', gloss: T('O livro está sobre a mesa.') },
  ],
  tables: [
    { caption: T('Onde e para onde'), head: [T('Preposição'), 'wo?', 'wohin?'], rows: [['in', 'in der Stadt', 'in die Stadt'], ['auf', 'auf dem Tisch', 'auf den Tisch'], ['an', 'an der Tür', 'an die Tür'], ['vor', 'vor dem Haus', 'vor das Haus'], ['unter', 'unter dem Baum', 'unter den Baum']] },
  ],
  exercise: { kind: 'choose', prompt: T('«A criança está na manjedoura» é:'), options: [T('Das Kind liegt in die Krippe.'), T('Das Kind liegt in der Krippe.'), T('Das Kind liegt in den Krippe.')], answer: 1, explanation: T('{liegen} diz onde, e o dativo feminino é {der}.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete com o artigo definido: «Sie legt das Buch auf ___ Tisch» («Ela põe o livro na mesa»).'), answer: 'den', hint: T('Pergunte {wohin?}; {Tisch} é masculino.'), explanation: T('{legen} indica destino, e o acusativo masculino é {den}.') },
    { kind: 'choose', prompt: T('Qual preposição pede dativo em qualquer situação?'), options: [T('auf'), T('mit'), T('in')], answer: 1, explanation: T('{auf} e {in} variam conforme {wo?} e {wohin?}; {mit} não varia.') },
    { kind: 'match', prompt: T('Ligue a preposição ao sentido.'), pairs: [{ a: 'auf', b: T('sobre') }, { a: 'hinter', b: T('atrás de') }, { a: 'neben', b: T('ao lado de') }, { a: 'vor', b: T('diante de') }], answer: [0, 1, 2, 3], explanation: T('As quatro mudam de caso conforme lugar ou destino.') },
  ],
};
