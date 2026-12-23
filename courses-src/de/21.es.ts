import { C, T, V } from '../shared.mts';

export default {
  id: 21,
  title: T('Prefijos que no se sueltan'),
  subtitle: T('verstehen: ich verstehe'),
  section: T('Los verbos'),
  bibleRef: ['MAT.6.13', '1CO.13.7', 'MAT.5.7'],
  body: C(`Ocho prefijos quedan siempre unidos al verbo: {be-}, {emp-}, {ent-}, {er-}, {ge-}, {miss-}, {ver-} y {zer-}. {verstehen} «entender» da {ich verstehe dich} «yo te entiendo», sin nada al final de la frase.

## La fuerza cae en la raíz

Se dice verSTEhen, beSUchen «visitar», erKLÄren «explicar». En los verbos que se separan es al revés: AUFstehen.

## Lo que sugieren los prefijos

El sentido no siempre se adivina, pero hay tendencias. {zer-} indica romper en pedazos: {zerbrechen} «hacer pedazos». {ent-} indica alejarse: {entkommen} «escapar». {er-} suele indicar resultado: {erkennen} «reconocer», de {kennen}. {ver-} a veces indica pérdida o error: {verlieren} «perder», {verführen} «descarriar».

## be- y el objeto directo

{be-} muchas veces da al verbo un objeto directo: {auf die Frage antworten} «responder a la pregunta» es lo mismo que {die Frage beantworten}, con acusativo.`),
  vocab: [
    V('verstehen', 'verstehen', 'entender'),
    V('besuchen', 'besuchen', 'visitar'),
    V('erklären', 'erklären', 'explicar'),
    V('bekommen', 'bekommen', 'recibir'),
    V('erkennen', 'erkennen', 'reconocer'),
    V('verlieren', 'verlieren', 'perder'),
    V('erlösen', 'erlösen', 'redimir, librar'),
    V('vergeben', 'vergeben', 'perdonar'),
    V('antworten', 'antworten', 'responder'),
    V('die Frage', 'Frage', 'pregunta'),
  ],
  rules: [
    { n: '1', text: T('{be-}, {emp-}, {ent-}, {er-}, {ge-}, {miss-}, {ver-}, {zer-} no se separan.') },
    { n: '2', text: T('En general, la fuerza cae en la raíz: verSTEhen.') },
    { n: '3', text: T('El prefijo cambia el sentido; aprende el verbo entero.') },
  ],
  notes: [
    { label: T('Un parecido engañoso'), text: T('{bekommen} es «recibir»: {Ich bekomme einen Brief} «recibo una carta». Quien sabe inglés puede confundirlo con «become», que en alemán es {werden}.') },
  ],
  examples: [
    { text: 'sondern erlöse uns von dem Übel', gloss: T('Mas líbranos del mal.') },
    { text: 'sie verträgt alles', gloss: T('Todo lo soporta (el amor).') },
    { text: 'denn sie werden Barmherzigkeit erlangen', gloss: T('Porque alcanzarán misericordia.') },
    { text: 'Ich verstehe die Frage nicht.', gloss: T('No entiendo la pregunta.') },
  ],
  tables: [
    { caption: T('La misma raíz, otros prefijos'), head: [T('Verbo'), T('¿Se separa?'), T('Ejemplo'), T('Sentido')], rows: [['ankommen', T('sí'), 'er kommt an', T('él llega')], ['bekommen', T('no'), 'er bekommt', T('él recibe')], ['aufstehen', T('sí'), 'er steht auf', T('él se levanta')], ['verstehen', T('no'), 'er versteht', T('él entiende')]] },
  ],
  exercise: { kind: 'choose', prompt: T('«Yo te entiendo» es:'), options: [T('Ich verstehe dich.'), T('Ich stehe dich ver.'), T('Ich stehe ver dich.')], answer: 0, explanation: T('{ver-} queda unido al verbo.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa con {besuchen}: «Er ___ seine Mutter» («Él visita a su madre»).'), answer: 'besucht', hint: T('Presente, tercera persona; el prefijo no se mueve.'), explanation: T('{be-} no se separa: solo cambia la terminación.') },
    { kind: 'choose', prompt: T('¿Cuál de estos verbos no se separa?'), options: [T('bekommen'), T('ankommen'), T('mitkommen')], answer: 0, explanation: T('{be-} es prefijo fijo; {an} y {mit} se sueltan en presente.') },
    { kind: 'match', prompt: T('Une el verbo con su sentido.'), pairs: [{ a: 'bekommen', b: T('recibir') }, { a: 'erklären', b: T('explicar') }, { a: 'verlieren', b: T('perder') }, { a: 'vergeben', b: T('perdonar') }], answer: [0, 1, 2, 3], explanation: T('En {vergeben} está {geben} «dar», igual que «donar» está en «perdonar».') },
  ],
};
