import { C, T, V } from '../shared.mts';

export default {
  id: 10,
  title: T('O nominativo'),
  subtitle: T('Ich bin das Licht der Welt'),
  section: T('Os casos'),
  bibleRef: ['JHN.8.12', 'MAT.5.13-14', 'JHN.1.1'],
  body: C(`O nominativo é a forma do dicionário: {der}, {die}, {das}. Ele tem dois usos.

## O sujeito

É quem age ou de quem se fala: {Der Hirte sucht das Schaf} «o pastor procura a ovelha». O verbo concorda com ele.

## O nome depois de sein

Com {sein} «ser», os dois lados são a mesma pessoa ou coisa, e os dois ficam no nominativo: {Er ist der Vater} «ele é o pai», nunca {den}. O mesmo acontece com {werden} «tornar-se» e {heißen} «chamar-se»: {Er wird ein guter König} «ele se torna um bom rei».

## O presente de sein

{ich bin} «eu sou», {du bist} «tu és», {er ist} «ele é», {wir sind} «nós somos», {ihr seid} «vós sois», {sie sind} «eles são». O pronome é obrigatório, porque o alemão não deixa o sujeito de fora como o português. {sein} cobre «ser» e também «estar»: {Du bist bei mir} «tu estás comigo».

## Achar o sujeito

Ele nem sempre vem primeiro. Em {Den Sohn liebt der Vater}, {der Vater} é o sujeito: «o pai ama o filho».`),
  vocab: [
    V('sein', 'sein', 'ser, estar'),
    V('werden', 'werden', 'tornar-se'),
    V('heißen', 'heißen', 'chamar-se'),
    V('der König', 'König', 'rei'),
    V('das Salz', 'Salz', 'sal'),
    V('die Erde', 'Erde', 'terra'),
    V('der Jünger', 'Jünger', 'discípulo'),
    V('bei', 'bei', 'junto de, com'),
    V('gut', 'gut', 'bom'),
  ],
  rules: [
    { n: '1', text: T('O sujeito fica no nominativo, em qualquer posição da frase.') },
    { n: '2', text: T('Depois de {sein}, {werden}, {heißen}: nominativo outra vez.') },
    { n: '3', text: T('{sein}: {bin}, {bist}, {ist}, {sind}, {seid}, {sind}.') },
  ],
  notes: [
    { label: T('João 1:1'), text: T('Em {Gott war das Wort}, os dois nomes estão no nominativo por causa de {war} «era». O sujeito é {das Wort}, de quem o versículo vem falando. A Bíblia Schlachter diz na ordem direta: {das Wort war Gott}.') },
  ],
  examples: [
    { text: 'Ihr seid das Salz der Erde.', gloss: T('Vós sois o sal da terra.') },
    { text: 'Ihr seid das Licht der Welt.', gloss: T('Vós sois a luz do mundo.') },
    { text: 'und das Wort war Gott', gloss: T('E a Palavra era Deus.') },
    { text: 'Den König sucht der Mann.', gloss: T('O homem procura o rei.') },
  ],
  tables: [
    { caption: T('O presente de sein'), head: [T('Pessoa'), T('Forma'), T('Sentido')], rows: [['ich', 'bin', T('sou, estou')], ['du', 'bist', T('és, estás')], ['er, sie, es', 'ist', T('é, está')], ['wir', 'sind', T('somos')], ['ihr', 'seid', T('sois')], ['sie', 'sind', T('são')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Complete: «Er ist ___ guter König» («Ele é um bom rei»).'), options: [T('einen'), T('ein'), T('einem')], answer: 1, explanation: T('Depois de {sein} vem o nominativo, e {einen} seria objeto direto.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete com {sein}: «Ihr ___ das Salz der Erde» («Vós sois o sal da terra»).'), answer: 'seid', hint: T('A forma de {ihr} é diferente da de {wir}.'), explanation: T('{ihr seid} é «vós sois»; {sind} serve a {wir} e {sie}.') },
    { kind: 'choose', prompt: T('Qual é o sujeito de «Den Vater liebt der Sohn»?'), options: [T('den Vater'), T('der Sohn'), T('os dois')], answer: 1, explanation: T('{der} é nominativo e marca quem ama; {den} marca quem é amado.') },
    { kind: 'match', prompt: T('Ligue o pronome à forma de {sein}.'), pairs: [{ a: 'ich', b: 'bin' }, { a: 'du', b: 'bist' }, { a: 'er', b: 'ist' }, { a: 'wir', b: 'sind' }], answer: [0, 1, 2, 3], explanation: T('Não há regra que ligue estas formas; elas se decoram.') },
  ],
};
