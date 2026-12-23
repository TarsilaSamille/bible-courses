import { C, T, V } from '../shared.mts';

export default {
  id: 9,
  title: T('Para que servem os casos'),
  subtitle: T('wer? wen? wem? wessen?'),
  section: T('Os casos'),
  bibleRef: ['LUK.1.32', 'JHN.3.16'],
  body: C(`Caso é a forma que o artigo toma para mostrar o papel do nome na frase. O alemão tem quatro.

## Uma frase com os quatro

{Der Vater gibt dem Sohn das Brot des Bruders}: «o pai dá ao filho o pão do irmão». Quem dá? {der Vater}, nominativo. O que ele dá? {das Brot}, acusativo. A quem? {dem Sohn}, dativo. De quem é o pão? {des Bruders}, genitivo.

## As perguntas

Cada caso responde a uma pergunta: {wer?} «quem?» pede o nominativo; {wen?} «quem?», como objeto, pede o acusativo; {wem?} «a quem?» pede o dativo; {wessen?} «de quem?» pede o genitivo. Para coisas, {was?} «o quê?» serve ao nominativo e ao acusativo.

## A ordem fica mais livre

Como o artigo mostra o papel, a frase pode começar por outro elemento: {Dem Sohn gibt der Vater das Brot}. Quem dá continua sendo o pai. Em português, trocar a ordem pode trocar o sentido; em alemão, olhe primeiro o artigo.`),
  vocab: [
    V('wer', 'wer', 'quem (sujeito)'),
    V('wen', 'wer', 'quem (objeto direto)'),
    V('wem', 'wer', 'a quem'),
    V('wessen', 'wer', 'de quem'),
    V('was', 'was', 'o quê'),
    V('geben', 'geben', 'dar'),
    V('der Stuhl', 'Stuhl', 'cadeira; trono (Bíblia de 1912)'),
    V('die Welt', 'Welt', 'mundo'),
    V('suchen', 'suchen', 'procurar'),
  ],
  rules: [
    { n: '1', text: T('Nominativo: {wer?} Acusativo: {wen?} Dativo: {wem?} Genitivo: {wessen?}') },
    { n: '2', text: T('O caso aparece sobretudo no artigo.') },
    { n: '3', text: T('A ordem pode mudar; o artigo diz quem faz o quê.') },
  ],
  notes: [
    { label: T('Uma pista nas letras'), text: T('{wer}, {wen}, {wem} terminam como o artigo masculino: {der}, {den}, {dem}. A pergunta já traz a letra da resposta: {Wem?} {Dem Sohn}.') },
  ],
  examples: [
    { text: 'und Gott der HERR wird ihm den Stuhl seines Vaters David geben', gloss: T('E Deus, o Senhor, lhe dará o trono de seu pai Davi.') },
    { text: 'Also hat Gott die Welt geliebt', gloss: T('Assim Deus amou o mundo.') },
    { text: 'Der Mutter gibt das Kind ein Brot.', gloss: T('À mãe a criança dá um pão.') },
  ],
  tables: [
    { caption: T('Os quatro casos'), head: [T('Caso'), T('Pergunta'), 'Masc.', T('Papel')], rows: [[T('nominativo'), 'wer?', 'der Vater', T('quem age')], [T('acusativo'), 'wen?', 'den Vater', T('quem recebe a ação')], [T('dativo'), 'wem?', 'dem Vater', T('a quem')], [T('genitivo'), 'wessen?', 'des Vaters', T('de quem')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Em «Dem Sohn gibt der Vater das Brot», quem dá?'), options: [T('o pai'), T('o filho'), T('o pão')], answer: 0, explanation: T('{der Vater} está no nominativo. {dem Sohn} é dativo: o filho recebe.') },
  exercises: [
    { kind: 'fill', prompt: T('Faça a pergunta para {den Vater}: «___ suchst du?» («Quem procuras?»).'), answer: 'Wen', hint: T('Tem a mesma letra final do artigo {den}.'), explanation: T('Quem é procurado é objeto direto, acusativo.') },
    { kind: 'choose', prompt: T('Em {das Haus des Vaters} «a casa do pai», {des Vaters} está em que caso?'), options: [T('genitivo'), T('dativo'), T('acusativo')], answer: 0, explanation: T('Diz de quem é a casa e responde a {wessen?}.') },
    { kind: 'match', prompt: T('Ligue a pergunta ao caso.'), pairs: [{ a: 'wer?', b: T('nominativo') }, { a: 'wen?', b: T('acusativo') }, { a: 'wem?', b: T('dativo') }, { a: 'wessen?', b: T('genitivo') }], answer: [0, 1, 2, 3], explanation: T('Fazer a pergunta certa é o melhor caminho para achar o caso.') },
  ],
};
