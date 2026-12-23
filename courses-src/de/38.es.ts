import { C, T, V } from '../shared.mts';

export default {
  id: 38,
  title: T('Lectura final: Marcos 4:35-41'),
  subtitle: T('Und der Wind legte sich'),
  section: T('Lecturas'),
  bibleRef: ['MRK.4.35-41'],
  body: C(`Una historia corta en {Präteritum}. Léela de una vez; las palabras nuevas están en el vocabulario.

## La partida

{des Abends} «al anochecer» es un genitivo de tiempo. {Laßt uns hinüberfahren} es la orden que incluye a quien habla: «pasemos al otro lado». {wie er im Schiff war} lleva el verbo al final.

## La tempestad

{es erhob sich ein großer Windwirbel} «se levantó un gran torbellino»: {es} abre la frase, pero el sujeto es {Windwirbel}. {warf Wellen in das Schiff} es acusativo, destino. {schlief auf einem Kissen} es dativo, lugar. {voll ward} es {voll wurde}: «se llenó».

## La palabra de Jesús

{Und er stand auf}: {aufstehen}, con la partícula al final. {Schweig und verstumme!} son dos imperativos con {du}: él habla al mar como a una persona. {der Wind legte sich}: al pie de la letra «se acostó», es decir, se calmó.

## Las preguntas

{daß ihr keinen Glauben habt}: {keinen}, porque {der Glaube} es masculino y objeto directo. {sind ihm gehorsam} «le obedecen»: el adjetivo {gehorsam} pide dativo.`),
  vocab: [
    V('hinüberfahren', 'hinüberfahren', 'pasar al otro lado'),
    V('das Schiff', 'Schiff', 'barco'),
    V('der Wind', 'Wind', 'viento'),
    V('die Welle', 'Welle', 'ola'),
    V('das Kissen', 'Kissen', 'almohada'),
    V('aufwecken', 'aufwecken', 'despertar'),
    V('bedrohen', 'bedrohen', 'amenazar'),
    V('schweigen', 'schweigen', 'callar'),
    V('verstummen', 'verstummen', 'enmudecer'),
    V('die Stille', 'Stille', 'silencio, calma'),
    V('furchtsam', 'furchtsam', 'miedoso'),
    V('gehorsam', 'gehorsam', 'obediente'),
  ],
  rules: [
    { n: '1', text: T('{in das Schiff} es destino, acusativo; {im Schiff} es lugar, dativo.') },
    { n: '2', text: T('El {es} del comienzo puede solo guardar el lugar; el sujeto viene después.') },
    { n: '3', text: T('Pasados fuertes del texto: {sprach}, {nahmen}, {warf}, {schlief}, {stand}.') },
  ],
  notes: [
    { label: T('Antiguo y actual'), text: T('{also daß} es hoy {sodass} «de modo que». {fragst du nichts darnach} es «¿no te importa?»; hoy se diría {kümmert es dich nicht}. {verderben} aquí es «perecer»; hoy se dice {umkommen}.') },
  ],
  examples: [
    { text: 'Und er war hinten auf dem Schiff und schlief auf einem Kissen.', gloss: T('Y él estaba en la parte de atrás del barco y dormía sobre una almohada.') },
    { text: 'Und er stand auf und bedrohte den Wind', gloss: T('Y él se levantó y amenazó al viento.') },
    { text: 'Und der Wind legte sich, und es ward eine große Stille.', gloss: T('Y el viento se calmó, y se hizo un gran silencio.') },
    { text: 'Wer ist der? denn Wind und Meer sind ihm gehorsam.', gloss: T('¿Quién es este? Pues viento y mar le obedecen.') },
  ],
  tables: [
    { caption: T('Del pasado al infinitivo'), head: [T('En el texto'), T('Infinitivo'), T('Tipo')], rows: [['sprach', 'sprechen', T('fuerte')], ['ließen', 'lassen', T('fuerte')], ['erhob sich', 'sich erheben', T('fuerte')], ['warf', 'werfen', T('fuerte')], ['weckten auf', 'aufwecken', T('débil, separable')], ['bedrohte', 'bedrohen', T('débil')], ['legte sich', 'sich legen', T('débil')]] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Por qué {auf einem Kissen} está en dativo?'), options: [T('Dice adónde iba'), T('{auf} pide dativo en cualquier frase'), T('Dice dónde dormía')], answer: 2, explanation: T('Con {auf}, el lugar pide dativo y el destino pide acusativo.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa con {kein}: «Wie, daß ihr ___ Glauben habt?» («¿Cómo es que no tenéis fe?»).'), answer: 'keinen', hint: T('{der Glaube} es masculino y aquí es objeto directo.'), explanation: T('El acusativo masculino lleva {-en}, y {Glaube} también gana {-n}.') },
    { kind: 'choose', prompt: T('¿A quién dice Jesús {Schweig und verstumme!}?'), options: [T('a los discípulos'), T('al pueblo'), T('al mar')], answer: 2, explanation: T('El texto dice {sprach zu dem Meer}, y el imperativo está en singular.') },
    { kind: 'match', prompt: T('Une el pasado con el infinitivo.'), pairs: [{ a: 'er schlief', b: 'schlafen' }, { a: 'er warf', b: 'werfen' }, { a: 'er sprach', b: 'sprechen' }, { a: 'er stand auf', b: 'aufstehen' }], answer: [0, 1, 2, 3], explanation: T('Saber las tres formas de base permite hallar cada uno de ellos en el diccionario.') },
  ],
};
