import { C, T, V } from '../shared.mts';

export default {
  id: 35,
  title: T('Lectura: el Salmo 23'),
  subtitle: T('Der HERR ist mein Hirte'),
  section: T('Lecturas'),
  bibleRef: ['PSA.23.1-6'],
  body: C(`Lee el salmo entero en voz alta y después vuelve a cada parte.

## Versículos 1 a 3

{mir wird nichts mangeln}: futuro con {wird}; el sujeto es {nichts}, y {mir} es dativo. En {er weidet mich} «él me apacienta», {mich} es acusativo. {auf grüner Aue} «en prado verde» está en dativo: no hay artículo, y el adjetivo toma la terminación de {der}. {um seines Namens willen} «por causa de su nombre» es genitivo: {um … willen} abraza el nombre.

## Versículo 4

{ob ich schon wanderte} «aunque yo anduviera»: hoy se diría {auch wenn}. {im finstern Tal} «en el valle oscuro» responde a {wo?}, dativo. En {fürchte ich}, el verbo va antes del sujeto, porque la dependiente abrió la frase.

## Versículo 5

{vor mir} es «delante de mí», y {einen Tisch} es lo que se prepara. {schenkest … voll ein} viene de {einschenken} «servir bebida»: llenas la copa.

## Versículo 6

{Gutes} es un adjetivo hecho nombre: «lo que es bueno». {werden mir folgen} es futuro, con dativo. {im Hause} trae una {-e} antigua del dativo; hoy, {im Haus}.`),
  vocab: [
    V('mangeln', 'mangeln', 'faltar'),
    V('weiden', 'weiden', 'apacentar'),
    V('die Aue', 'Aue', 'prado'),
    V('führen', 'führen', 'guiar'),
    V('finster', 'finster', 'oscuro'),
    V('das Tal', 'Tal', 'valle'),
    V('das Unglück', 'Unglück', 'mal, desgracia'),
    V('der Stab', 'Stab', 'cayado, vara'),
    V('der Feind', 'Feind', 'enemigo'),
    V('das Haupt', 'Haupt', 'cabeza (elevado)'),
  ],
  rules: [
    { n: '1', text: T('{mangeln}: lo que falta es el sujeto, y la persona va en dativo.') },
    { n: '2', text: T('Dependiente al comienzo: el verbo principal viene enseguida.') },
    { n: '3', text: T('{um … willen} «por causa de» pide genitivo.') },
  ],
  notes: [
    { label: T('Formas antiguas del salmo'), text: T('{führet}, {erquicket}, {salbest}, {schenkest} son hoy {führt}, {erquickt}, {salbst}, {schenkst}. {Stecken} es una palabra antigua para «vara, bastón».') },
  ],
  examples: [
    { text: 'Der HERR ist mein Hirte; mir wird nichts mangeln.', gloss: T('El Señor es mi pastor; nada me faltará.') },
    { text: 'Er weidet mich auf grüner Aue und führet mich zum frischen Wasser.', gloss: T('Él me apacienta en prado verde y me guía al agua fresca.') },
    { text: 'fürchte ich kein Unglück; denn du bist bei mir', gloss: T('No temo ningún mal, pues tú estás conmigo.') },
    { text: 'Gutes und Barmherzigkeit werden mir folgen mein Leben lang', gloss: T('El bien y la misericordia me seguirán toda mi vida.') },
  ],
  tables: [
    { caption: T('mich o mir en el salmo'), head: [T('Verso'), T('Alemán'), T('Caso'), T('Motivo')], rows: [['1', 'mir wird nichts mangeln', T('dativo'), 'mangeln'], ['2', 'er weidet mich', T('acusativo'), T('objeto directo')], ['4', 'du bist bei mir', T('dativo'), 'bei'], ['4', 'trösten mich', T('acusativo'), T('objeto directo')], ['6', 'werden mir folgen', T('dativo'), 'folgen']] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Cuál es el sujeto de {mir wird nichts mangeln}?'), options: [T('mir'), T('der HERR'), T('nichts')], answer: 2, explanation: T('{mir} es dativo y no puede ser sujeto; lo que «faltará» es {nichts}.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa: «denn du bist bei ___» («pues tú estás conmigo»).'), answer: 'mir', hint: T('{bei} pide dativo.'), explanation: T('El dativo de {ich} es {mir}; {mich} es acusativo.') },
    { kind: 'choose', prompt: T('¿Qué verbo está en {du schenkest mir voll ein}?'), options: [T('schenken «regalar»'), T('einschlafen «dormirse»'), T('einschenken «servir bebida»')], answer: 2, explanation: T('La partícula {ein} al final pertenece al verbo y cambia el sentido.') },
    { kind: 'match', prompt: T('Une el nombre con su sentido.'), pairs: [{ a: 'Hirte', b: T('pastor') }, { a: 'Tal', b: T('valle') }, { a: 'Feind', b: T('enemigo') }, { a: 'Stab', b: T('cayado') }], answer: [0, 1, 2, 3], explanation: T('{der Hirte} es uno de los masculinos que ganan {-n}: {den Hirten}.') },
  ],
};
