import { C, T, V } from '../shared.mts';

export default {
  id: 31,
  title: T('Lectura final: Marcos 4:35-41'),
  subtitle: T('Taci, càlmati!'),
  section: T('Lecturas y repaso'),
  bibleRef: ['MRK.4.35-41'],
  body: C(`La tempestad calmada reúne lo que enseñó el curso. Abre el texto en la Nuova Riveduta y síguelo.

## La invitación

{Passiamo all’altra riva} «pasemos a la otra orilla»: imperativo con «nosotros», y {all’} es {a} + {l’}.

## La tempestad

{gettava le onde} «echaba las olas», {si riempiva} «se llenaba»: imperfecto, la escena en curso. {Egli stava dormendo}: {stare} + gerundio, el contraste del cuadro.

## La orden

{Taci} viene de {tacere} «callar»; {càlmati} es {calma} + {ti}. Son órdenes con «tú», dichas al mar. El acento de {càlmati} solo ayuda a leer: la fuerza no se mueve cuando el pronombre se une.

## El resultado

{Il vento cessò e si fece gran bonaccia}: {passato remoto}, dos hechos secos. {si fece} viene de {farsi} «volverse».

## La pregunta

{Chi è dunque costui} «¿quién es, pues, este?»: {costui} es «este hombre», y {al quale} «al que» usa {il quale} con {a}.`),
  vocab: [
    V('riva', 'riva', 'orilla'),
    V('barca', 'barca', 'barca'),
    V('onda', 'onda', 'ola'),
    V('gettare', 'gettare', 'echar'),
    V('riempire', 'riempire', 'llenar'),
    V('maestro', 'maestro', 'maestro'),
    V('calmare', 'calmare', 'calmar'),
    V('cessare', 'cessare', 'cesar'),
    V('timore', 'timore', 'temor'),
    V('ubbidire', 'ubbidire', 'obedecer'),
  ],
  rules: [
    { n: '1', text: T('El imperfecto pinta la escena; el {passato remoto} hace avanzar la historia.') },
    { n: '2', text: T('Orden con «tú» + pronombre unido: {càlmati}.') },
    { n: '3', text: T('{ubbidire a}: por eso {al quale}.') },
  ],
  notes: [
    { label: T('Sigue leyendo'), text: T('El siguiente paso es leer un Evangelio entero en italiano. Marcos es el más corto y usa frases directas.') },
  ],
  examples: [
    { text: 'Passiamo all’altra riva', gloss: T('Pasemos a la otra orilla.') },
    { text: 'Il vento cessò e si fece gran bonaccia', gloss: T('El viento cesó y hubo gran calma.') },
    { text: 'persino il vento e il mare ubbidiscono', gloss: T('Hasta el viento y el mar obedecen.') },
  ],
  tables: [
    { caption: T('Tiempos del relato'), head: [T('Forma'), T('Tiempo'), T('Función')], rows: [['si riempiva', 'imperfetto', T('escena')], ['stava dormendo', T('stare + gerundio'), T('en curso')], ['sgridò, cessò', 'passato remoto', T('hecho')], ['taci, càlmati', T('imperativo'), T('orden')]] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Quién recibe la orden {càlmati}?'), options: [T('los discípulos'), T('el mar'), T('la multitud')], answer: 1, explanation: T('El texto dice {disse al mare}, y {ti} es «tú», uno solo.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa: «Egli ___ dormendo» (stare, imperfetto).'), answer: 'stava', hint: T('Acción en curso en el pasado, con «él».'), explanation: T('{stare} en {imperfetto} + gerundio: {stava dormendo} «estaba durmiendo».') },
    { kind: 'choose', prompt: T('¿Por qué {si riempiva} y no {si riempì}?'), options: [T('porque fue en un solo instante'), T('porque la barca se iba llenando'), T('porque es futuro')], answer: 1, explanation: T('El imperfecto muestra la acción en curso, sin final.') },
    { kind: 'match', prompt: T('Une el italiano con su sentido.'), pairs: [{ a: 'onde', b: T('olas') }, { a: 'barca', b: T('barca') }, { a: 'riva', b: T('orilla') }, { a: 'timore', b: T('temor') }], answer: [0, 1, 2, 3], explanation: T('{onde} es el plural de {onda}, femenino en {-a}.') },
  ],
};
