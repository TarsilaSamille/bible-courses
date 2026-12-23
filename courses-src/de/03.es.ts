import { C, T, V } from '../shared.mts';

export default {
  id: 3,
  title: T('El artículo definido'),
  subtitle: T('der Vater, die Mutter, das Kind'),
  section: T('Los artículos'),
  bibleRef: ['JHN.14.6', 'JHN.10.9', 'GEN.1.4'],
  body: C(`El alemán tiene tres géneros: masculino, femenino y neutro. El artículo muestra cuál: {der Vater} «el padre», {die Mutter} «la madre», {das Kind} «el niño».

## El género es de la palabra

No siempre coincide con el español: {die Sonne} «el sol» es femenino y {der Mond} «la luna» es masculino. Aprende cada nombre junto con su artículo.

## En plural, die

En plural los tres géneros usan el mismo artículo: {die Väter}, {die Mütter}, {die Kinder}.

## El artículo cambia con el papel en la frase

Quien actúa es el sujeto: {Der Vater kommt} «el padre viene». Quien recibe la acción es el objeto directo: {Ich sehe den Vater} «veo al padre». Solo cambió el masculino, de {der} a {den}. El femenino, el neutro y el plural quedan igual: {Ich sehe die Mutter}, {Ich sehe das Kind}.

Esos papeles se llaman casos. Son cuatro, y cada uno tendrá su lección. La tabla de abajo es un mapa para consultar; por ahora bastan las dos primeras filas.`),
  vocab: [
    V('die Mutter', 'Mutter', 'madre'),
    V('das Kind', 'Kind', 'niño, hijo'),
    V('die Sonne', 'Sonne', 'sol'),
    V('der Mond', 'Mond', 'luna'),
    V('der Weg', 'Weg', 'camino'),
    V('die Wahrheit', 'Wahrheit', 'verdad'),
    V('das Leben', 'Leben', 'vida'),
    V('die Finsternis', 'Finsternis', 'tinieblas'),
    V('der Anfang', 'Anfang', 'principio'),
    V('sehen', 'sehen', 'ver'),
    V('kommen', 'kommen', 'venir'),
  ],
  rules: [
    { n: '1', text: T('Masculino {der}, femenino {die}, neutro {das}; plural {die} para todos.') },
    { n: '2', text: T('En el objeto directo solo cambia el masculino: {der} pasa a {den}.') },
    { n: '3', text: T('Aprende el nombre con su artículo: {die Sonne}, y no solo {Sonne}.') },
  ],
  notes: [
    { label: T('Artículo unido a la preposición'), text: T('{im} es {in dem} «en el», {am} es {an dem}, {zum} es {zu dem}, {zur} es {zu der}, {vom} es {von dem}. Es como «al» y «del» en español.') },
  ],
  examples: [
    { text: 'Ich bin der Weg und die Wahrheit und das Leben', gloss: T('Yo soy el camino y la verdad y la vida.') },
    { text: 'Ich bin die Tür', gloss: T('Yo soy la puerta.') },
    { text: 'Da schied Gott das Licht von der Finsternis', gloss: T('Entonces Dios separó la luz de las tinieblas.') },
    { text: 'Die Mutter sieht den Mond.', gloss: T('La madre ve la luna.') },
  ],
  tables: [
    { caption: T('El artículo definido en los cuatro casos'), head: [T('Papel'), 'Masc.', 'Fem.', T('Neutro'), 'Plural'], rows: [[T('sujeto (nominativo)'), 'der', 'die', 'das', 'die'], [T('objeto directo (acusativo)'), 'den', 'die', 'das', 'die'], [T('a quién (dativo)'), 'dem', 'der', 'dem', 'den'], [T('de quién (genitivo)'), 'des', 'der', 'des', 'der']] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Qué artículo lleva {Kind}?'), options: [T('das'), T('der'), T('die')], answer: 0, explanation: T('{Kind} es neutro, sea cual sea el sexo del niño.') },
  exercises: [
    { kind: 'fill', prompt: T('Pon el artículo definido: «Hier ist ___ Mutter» («Aquí está la madre»).'), answer: 'die', hint: T('Femenino, sujeto.'), explanation: T('El artículo femenino del sujeto es {die}.') },
    { kind: 'choose', prompt: T('Completa: «Ich sehe ___ Vater» («Veo al padre»).'), options: [T('den'), T('der'), T('die')], answer: 0, explanation: T('El padre recibe la acción de ver: es objeto directo, y el masculino pasa de {der} a {den}.') },
    { kind: 'match', prompt: T('Une la forma corta con las dos palabras.'), pairs: [{ a: 'im', b: 'in dem' }, { a: 'zum', b: 'zu dem' }, { a: 'zur', b: 'zu der' }, { a: 'vom', b: 'von dem' }], answer: [0, 1, 2, 3], explanation: T('La última letra muestra el artículo: {m} de {dem}, {r} de {der}.') },
  ],
};
