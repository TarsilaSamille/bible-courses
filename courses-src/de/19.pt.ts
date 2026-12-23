import { C, T, V } from '../shared.mts';

export default {
  id: 19,
  title: T('Verbos que aparecem em toda página'),
  subtitle: T('haben, werden, wissen, gehen, tun'),
  section: T('Os verbos'),
  bibleRef: ['REV.21.5', 'JHN.14.5', 'JHN.13.35'],
  body: C(`Você já conhece {sein}. Estes verbos o acompanham em quase todo texto.

## haben

{ich habe}, {du hast}, {er hat}, {wir haben}, {ihr habt}, {sie haben}. Como em português, usa-se «ter» com {Hunger} «fome», {Durst} «sede» e {Angst} «medo»: {Ich habe Hunger} «tenho fome».

## werden

{ich werde}, {du wirst}, {er wird}, {wir werden}, {ihr werdet}, {sie werden}. Sozinho, é «tornar-se»: {Es wird Nacht} «anoitece». Mais adiante ele formará o futuro e a passiva.

## wissen e kennen

{wissen} é saber um fato: {ich weiß}, {du weißt}, {er weiß}, {wir wissen}. {kennen} é conhecer uma pessoa ou um lugar: {Ich kenne Maria}. É a mesma divisão de «saber» e «conhecer».

## tun e machen

Os dois são «fazer». {machen} é mais comum, sobretudo para produzir algo: {Brot machen}. {tun} fala do agir em geral: {Gutes tun} «fazer o bem». Presente: {ich tue}, {du tust}, {er tut}, {wir tun}.

## gehen, kommen, sagen

São regulares no presente: {er geht}, {er kommt}, {er sagt}.`),
  vocab: [
    V('wissen', 'wissen', 'saber'),
    V('gehen', 'gehen', 'ir'),
    V('sagen', 'sagen', 'dizer'),
    V('tun', 'tun', 'fazer, agir'),
    V('machen', 'machen', 'fazer'),
    V('der Hunger', 'Hunger', 'fome'),
    V('der Durst', 'Durst', 'sede'),
    V('die Angst', 'Angst', 'medo'),
    V('siehe', 'sehen', 'eis, vê'),
    V('wo', 'wo', 'onde'),
  ],
  rules: [
    { n: '1', text: T('{haben}: {habe}, {hast}, {hat}, {haben}, {habt}, {haben}.') },
    { n: '2', text: T('{werden}: {werde}, {wirst}, {wird}, {werden}, {werdet}, {werden}.') },
    { n: '3', text: T('Fato: {wissen}. Pessoa ou lugar: {kennen}.') },
  ],
  notes: [
    { label: T('Um verbo sem -t'), text: T('{ich weiß} e {er weiß} são iguais, sem terminação. O mesmo acontecerá com os verbos modais, como {ich kann}, {er kann} «posso, pode». Em João 13:35, {so} é uma forma antiga de dizer «se»; hoje, {wenn}.') },
  ],
  examples: [
    { text: 'Siehe, ich mache alles neu!', gloss: T('Eis que faço tudo novo!') },
    { text: 'HERR, wir wissen nicht, wo du hin gehst', gloss: T('Senhor, não sabemos para onde vais.') },
    { text: 'so ihr Liebe untereinander habt', gloss: T('Se tiverdes amor uns aos outros.') },
    { text: 'Er hat Hunger und macht Brot.', gloss: T('Ele tem fome e faz pão.') },
  ],
  tables: [
    { caption: T('Quatro verbos no presente'), head: [T('Pessoa'), 'haben', 'werden', 'wissen', 'tun'], rows: [['ich', 'habe', 'werde', 'weiß', 'tue'], ['du', 'hast', 'wirst', 'weißt', 'tust'], ['er, sie, es', 'hat', 'wird', 'weiß', 'tut'], ['wir', 'haben', 'werden', 'wissen', 'tun'], ['ihr', 'habt', 'werdet', 'wisst', 'tut'], ['sie, Sie', 'haben', 'werden', 'wissen', 'tun']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Eu sei» é:'), options: [T('ich wissen'), T('ich weiß'), T('ich weißt')], answer: 1, explanation: T('Com {ich}, {wissen} vira {weiß}, sem terminação.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete com {haben}: «Er ___ Hunger» («Ele tem fome»).'), answer: 'hat', hint: T('O {b} do infinitivo desaparece.'), explanation: T('{du hast} e {er hat} perdem o {b}.') },
    { kind: 'choose', prompt: T('«Conheço Maria» é:'), options: [T('Ich weiß Maria.'), T('Ich kenne Maria.'), T('Ich habe Maria.')], answer: 1, explanation: T('Para pessoas usa-se {kennen}; {wissen} é para fatos.') },
    { kind: 'match', prompt: T('Ligue o verbo ao sentido.'), pairs: [{ a: 'gehen', b: T('ir') }, { a: 'kommen', b: T('vir') }, { a: 'sagen', b: T('dizer') }, { a: 'werden', b: T('tornar-se') }], answer: [0, 1, 2, 3], explanation: T('Cuidado com {werden}: parece uma forma de futuro, mas sozinho é «tornar-se».') },
  ],
};
