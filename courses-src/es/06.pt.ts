import { C, T, V } from '../shared.mts';

export default {
  id: 6,
  title: T('O plural dos nomes'),
  subtitle: T('libros, verdades, luces, corazones'),
  section: T('O nome'),
  bibleRef: ['ROM.8.38', 'JHN.1.5'],
  body: C(`O plural espanhol termina em {-s}. O que muda é se entra um {e} antes.

## Depois de vogal: -s

{libro}, {libros}; {casa}, {casas}; {hombre}, {hombres}.

## Depois de consoante: -es

{verdad}, {verdades}; {flor}, {flores}; {rey}, {reyes}. O final {-ción} faz {-ciones}: {oración}, {oraciones} «orações». Não há plurais como «-ões», «-ães» ou «-ais»: {animal} faz {animales}.

## z vira c

{luz}, {luces}; {voz}, {voces} «vozes»; {vez}, {veces} «vezes».

## Os que não mudam

Os que terminam em {-s} sem força na última sílaba ficam iguais: {el lunes}, {los lunes}; {la crisis}, {las crisis}.

## O acento acompanha a regra

A sílaba forte continua a mesma, e o acento some ou aparece: {corazón}, {corazones}; {joven}, {jóvenes}.

## Homens e mulheres juntos

O masculino plural serve ao grupo misto: {los hijos} pode ser «os filhos e as filhas», e {los padres}, «os pais».`),
  vocab: [
    V('flor', 'flor', 'flor'),
    V('voz', 'voz', 'voz'),
    V('vez', 'vez', 'vez'),
    V('lunes', 'lunes', 'segunda-feira'),
    V('animal', 'animal', 'animal'),
    V('padres', 'padre', 'pais'),
    V('tinieblas', 'tiniebla', 'trevas'),
    V('muerte', 'muerte', 'morte'),
    V('crisis', 'crisis', 'crise'),
    V('hermano', 'hermano', 'irmão'),
  ],
  rules: [
    { n: '1', text: T('Vogal + {-s}; consoante + {-es}.') },
    { n: '2', text: T('{-z} faz {-ces}: {luz}, {luces}.') },
    { n: '3', text: T('{corazón} perde o acento em {corazones}; {joven} ganha em {jóvenes}.') },
  ],
  notes: [
    { label: T('Padre e pai'), text: T('{el padre} é «o pai»; também se usa para «o padre». {los padres} costuma ser «os pais», pai e mãe.') },
  ],
  examples: [
    { text: 'que ni la muerte, ni la vida, ni ángeles', gloss: T('Que nem a morte, nem a vida, nem anjos') },
    { text: 'y las tinieblas no prevalecieron contra ella', gloss: T('E as trevas não prevaleceram contra ela.') },
    { text: 'Los corazones de los jóvenes cantan.', gloss: T('Os corações dos jovens cantam.') },
  ],
  tables: [
    { caption: T('Como se faz o plural'), head: [T('Final'), 'Singular', 'Plural'], rows: [[T('vogal'), 'casa', 'casas'], [T('consoante'), 'flor', 'flores'], ['-z', 'voz', 'voces'], ['-ción', 'oración', 'oraciones'], [T('-s sem força'), 'el lunes', 'los lunes']] },
  ],
  exercise: { kind: 'choose', prompt: T('Qual é o plural de {voz}?'), options: [T('voces'), T('vozes'), T('vozs')], answer: 0, explanation: T('Antes de {e}, o {z} se escreve {c}.') },
  exercises: [
    { kind: 'fill', prompt: T('Ponha no plural: «el corazón, los ___».'), answer: 'corazones', hint: T('Consoante no final, e cuidado com o acento.'), explanation: T('Junta-se {-es}. A força cai na penúltima, e a palavra em {-s} já não precisa de acento.') },
    { kind: 'choose', prompt: T('Qual nome fica igual no plural?'), options: [T('lunes'), T('rey'), T('flor')], answer: 0, explanation: T('{lunes} termina em {-s} sem força na última sílaba: {los lunes}. {rey} faz {reyes}.') },
    { kind: 'match', prompt: T('Ligue o singular ao plural.'), pairs: [{ a: 'la luz', b: 'las luces' }, { a: 'la ley', b: 'las leyes' }, { a: 'la oración', b: 'las oraciones' }, { a: 'el hermano', b: 'los hermanos' }], answer: [0, 1, 2, 3], explanation: T('Vogal pede {-s}, consoante pede {-es}, e {z} vira {c}.') },
  ],
};
