import { C, T, V } from '../shared.mts';

export default {
  id: 11,
  title: T('O acusativo'),
  subtitle: T('den Weg, mich, durch, für, ohne'),
  section: T('Os casos'),
  bibleRef: ['JHN.14.6', 'JHN.10.27', 'ROM.8.31'],
  body: C(`O acusativo marca quem ou o que recebe a ação. No artigo, só o masculino muda: {Ich kenne den Weg} «conheço o caminho».

## Os pronomes

{mich} «me», {dich} «te», {ihn} «o», {sie} «a», {es} para o neutro, {uns} «nos», {euch} «vos», {sie} «os, as». Na frase simples, costumam vir depois do verbo: {Ich kenne sie} «eu as conheço».

## Cinco preposições

{durch} «através de, por», {für} «para, por», {gegen} «contra», {ohne} «sem» e {um} «ao redor de» pedem acusativo: {durch den Fluss} «através do rio», {für mich} «para mim», {ohne ihn} «sem ele».

## Tempo e medida

Duração e frequência também ficam no acusativo: {den ganzen Tag} «o dia inteiro», {jeden Morgen} «toda manhã».

## es gibt

«Há» se diz {es gibt}, sempre no singular, com acusativo: {Es gibt einen Weg} «há um caminho».

## Para onde

Com {in} e {auf}, o acusativo mostra destino: {Er geht in den Garten} «ele entra no jardim». Esse contraste volta na lição das preposições.`),
  vocab: [
    V('kennen', 'kennen', 'conhecer'),
    V('durch', 'durch', 'através de, por'),
    V('für', 'für', 'para, por'),
    V('gegen', 'gegen', 'contra'),
    V('ohne', 'ohne', 'sem'),
    V('um', 'um', 'ao redor de'),
    V('niemand', 'niemand', 'ninguém'),
    V('jeder', 'jeder', 'cada, todo'),
    V('der Morgen', 'Morgen', 'manhã'),
    V('der Garten', 'Garten', 'jardim'),
    V('es gibt', 'geben', 'há'),
  ],
  rules: [
    { n: '1', text: T('{durch}, {für}, {gegen}, {ohne}, {um} pedem acusativo.') },
    { n: '2', text: T('Pronomes: {mich}, {dich}, {ihn}, {sie}, {es}, {uns}, {euch}, {sie}.') },
    { n: '3', text: T('{es gibt} + acusativo serve para uma ou várias coisas.') },
  ],
  notes: [
    { label: T('denn durch mich'), text: T('Em João 14:6, {denn} quer dizer «senão, a não ser». Hoje se diria {außer durch mich}. O {denn} mais comum significa «pois». Em Romanos 8:31, {wider} é o atual {gegen}, e {mag} quer dizer «pode».') },
  ],
  examples: [
    { text: 'niemand kommt zum Vater denn durch mich', gloss: T('Ninguém vem ao Pai senão por mim.') },
    { text: 'und ich kenne sie', gloss: T('E eu as conheço.') },
    { text: 'Ist Gott für uns, wer mag wider uns sein?', gloss: T('Se Deus é por nós, quem pode ser contra nós?') },
    { text: 'Es gibt einen Garten hinter dem Haus.', gloss: T('Há um jardim atrás da casa.') },
  ],
  tables: [
    { caption: T('Pronomes no acusativo'), head: [T('Sujeito'), T('Acusativo'), T('Com für')], rows: [['ich', 'mich', 'für mich'], ['du', 'dich', 'für dich'], ['er', 'ihn', 'für ihn'], [T('sie (ela)'), 'sie', 'für sie'], ['es', 'es', 'für es'], ['wir', 'uns', 'für uns'], ['ihr', 'euch', 'für euch'], [T('sie (eles)'), 'sie', 'für sie']] },
  ],
  exercise: { kind: 'choose', prompt: T('Complete: «Er geht durch ___ Garten» («Ele passa pelo jardim»).'), options: [T('der'), T('dem'), T('den')], answer: 2, explanation: T('{durch} pede acusativo, e {Garten} é masculino.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete com o pronome: «Gott ist für ___» («Deus é por nós»).'), answer: 'uns', hint: T('Acusativo de {wir}.'), explanation: T('{für} pede acusativo, e o acusativo de {wir} é {uns}.') },
    { kind: 'choose', prompt: T('«Há um caminho» é:'), options: [T('Es gibt ein Weg.'), T('Es gibt einem Weg.'), T('Es gibt einen Weg.')], answer: 2, explanation: T('Depois de {es gibt} vem acusativo; {Weg} é masculino.') },
    { kind: 'match', prompt: T('Ligue o sujeito ao pronome no acusativo.'), pairs: [{ a: 'ich', b: 'mich' }, { a: 'du', b: 'dich' }, { a: 'er', b: 'ihn' }, { a: 'wir', b: 'uns' }], answer: [0, 1, 2, 3], explanation: T('{ihn} tem o {n} do artigo {den}.') },
  ],
};
