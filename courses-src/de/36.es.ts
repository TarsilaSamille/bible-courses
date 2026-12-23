import { C, T, V } from '../shared.mts';

export default {
  id: 36,
  title: T('Lectura: Juan 1:1-5'),
  subtitle: T('Im Anfang war das Wort'),
  section: T('Lecturas'),
  bibleRef: ['JHN.1.1-5'],
  body: C(`Cinco versículos de palabras sencillas, con mucha gramática dentro.

## Versículo 1

{Im Anfang war das Wort}: el tiempo abre la frase, el verbo va en segundo y el sujeto después. {bei Gott} es dativo. En {Gott war das Wort}, los dos nombres están en nominativo, y el sujeto es {das Wort}.

## Versículos 2 y 3

{Dasselbe} «lo mismo» retoma {das Wort}, neutro. {durch dasselbe} y {ohne dasselbe} son acusativo. {sind … gemacht} es pasiva sin {worden}: «fueron hechas». En {was gemacht ist}, la relativa lleva el verbo conjugado al final.

## Versículo 4

{In ihm}: {ihm} es el dativo de {es} y retoma el Verbo. {der Menschen} es genitivo plural: «de los hombres».

## Versículo 5

Después de tantos {war}, aparece un presente: {scheint} «brilla». La luz sigue brillando. {hat's} es {hat es} acortado, y {es} es la luz. {begriffen} es el participio de {begreifen}, sin {ge-} por causa de {be-}. El verbo significa «comprender» y viene de {greifen} «agarrar». La Biblia de Elberfeld usa {erfaßt}, que también une los dos sentidos.`),
  vocab: [
    V('der Anfang', 'Anfang', 'principio'),
    V('das Wort', 'Wort', 'palabra'),
    V('dasselbe', 'dasselbe', 'lo mismo'),
    V('das Ding', 'Ding', 'cosa'),
    V('machen', 'machen', 'hacer'),
    V('das Leben', 'Leben', 'vida'),
    V('die Finsternis', 'Finsternis', 'tinieblas'),
    V('begreifen', 'begreifen', 'comprender'),
    V('greifen', 'greifen', 'agarrar'),
    V('scheinen', 'scheinen', 'brillar'),
  ],
  rules: [
    { n: '1', text: T('Lo que abre la frase no tiene que ser el sujeto: {Im Anfang war das Wort}.') },
    { n: '2', text: T('{ihm} sirve a {er} y a {es}.') },
    { n: '3', text: T('El participio con {be-} no lleva {ge-}: {begriffen}.') },
  ],
  notes: [
    { label: T('Otras traducciones'), text: T('En el versículo 3, la Schlachter dice {Alles ist durch dasselbe entstanden}: {entstehen} «llegar a existir», con {sein}, en vez de la pasiva. En el versículo 5 usa {leuchtet} «alumbra» donde Lutero tiene {scheint}.') },
  ],
  examples: [
    { text: 'Im Anfang war das Wort, und das Wort war bei Gott, und Gott war das Wort.', gloss: T('En el principio era la Palabra, y la Palabra estaba con Dios, y la Palabra era Dios.') },
    { text: 'und ohne dasselbe ist nichts gemacht, was gemacht ist', gloss: T('Y sin ella nada fue hecho de lo que ha sido hecho.') },
    { text: 'In ihm war das Leben, und das Leben war das Licht der Menschen.', gloss: T('En ella estaba la vida, y la vida era la luz de los hombres.') },
    { text: 'und die Finsternis hat\'s nicht begriffen', gloss: T('Y las tinieblas no la comprendieron (la luz).') },
  ],
  tables: [
    { caption: T('Las palabras que retoman otras'), head: [T('Verso'), T('Palabra'), T('Retoma'), T('Caso')], rows: [['2', 'dasselbe', 'das Wort', T('nominativo')], ['3', 'durch dasselbe', 'das Wort', T('acusativo')], ['4', 'in ihm', 'das Wort', T('dativo')], ['5', 'hat\'s (es)', 'das Licht', T('acusativo')]] },
  ],
  exercise: { kind: 'choose', prompt: T('¿A qué se refiere {dasselbe} en el versículo 2?'), options: [T('das Wort'), T('Gott'), T('der Anfang')], answer: 0, explanation: T('{dasselbe} es neutro, y {das Wort} es el único neutro de los tres.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa con {Mensch} en plural: «das Licht der ___» («la luz de los hombres»).'), answer: 'Menschen', hint: T('Masculino de {-en}.'), explanation: T('En el genitivo plural, el artículo es {der} y el nombre queda como en el plural común.') },
    { kind: 'choose', prompt: T('¿Qué verbo de los versículos 4 y 5 está en presente simple?'), options: [T('scheint'), T('war'), T('hat begriffen')], answer: 0, explanation: T('{war} es Präteritum y {hat begriffen} es Perfekt; {scheint} habla de ahora.') },
    { kind: 'match', prompt: T('Une la expresión con su sentido.'), pairs: [{ a: 'im Anfang', b: T('en el principio') }, { a: 'bei Gott', b: T('con Dios') }, { a: 'in ihm', b: T('en él') }, { a: 'in der Finsternis', b: T('en las tinieblas') }], answer: [0, 1, 2, 3], explanation: T('Las cuatro expresiones están en dativo: {in} aquí dice dónde o cuándo, y {bei} pide dativo.') },
  ],
};
