import { C, T, V } from '../shared.mts';

export default {
  id: 31,
  title: T('Lectura: la tempestad, Marcos 4:35-41'),
  subtitle: T('Peace, be still; there was a great calm'),
  section: T('Lecturas'),
  bibleRef: ['MRK.4.35-41'],
  body: C(`Esta escena corta reúne casi todo lo que hemos visto. Lee primero en la KJV y después mira los puntos siguientes.

## Versículos 35 y 36

{when the even was come}: {even} es «tarde, anochecer», y {was come} es perfecto con {be}, hoy {had come}. {he saith} es un presente usado para narrar. {Let us pass over} es una invitación: «pasemos». {had sent away} es perfecto pasado: primero despidieron a la multitud, después partieron.

## Versículos 37 y 38

{there arose a great storm}: {there} abre la frase, y el sujeto {a great storm} va después del verbo. {arose} es el pasado de {arise}. {asleep} es adjetivo, «dormido». {carest thou not that we perish?} es hoy {don't you care that we are perishing?}.

## Versículo 39

{Peace, be still} habla al mar con {be} en la forma base: es una orden. {ceased} «cesó» es regular. {a great calm} lleva {a} porque es algo nuevo en la historia.

## Versículos 40 y 41

{Why are ye so fearful?} ya tiene el orden de hoy: {be} antes del sujeto. {What manner of man is this} es «qué clase de hombre es este». Fíjate en {the wind and the sea obey him}: dos sujetos, verbo en plural, y {obey} sin preposición.`),
  vocab: [
    V('storm', 'storm', 'tempestad'),
    V('wind', 'wind', 'viento'),
    V('wave', 'wave', 'ola'),
    V('sea', 'sea', 'mar'),
    V('ship', 'ship', 'barco, nave'),
    V('asleep', 'asleep', 'dormido'),
    V('perish', 'perish', 'perecer'),
    V('arose', 'arise', 'se levantó, surgió'),
    V('rebuke', 'rebuke', 'reprender'),
    V('calm', 'calm', 'calma, bonanza'),
    V('fearful', 'fearful', 'temeroso'),
    V('still', 'still', 'quieto'),
  ],
  rules: [
    { n: '1', text: T('{was come} en la KJV es hoy {had come}.') },
    { n: '2', text: T('{there} + verbo + sujeto presenta algo nuevo en la escena.') },
    { n: '3', text: T('Dos sujetos unidos por {and} piden verbo en plural: {the wind and the sea obey}.') },
  ],
  notes: [
    { label: T('Dos sentidos de still'), text: T('En {be still}, {still} es adjetivo: «quieto». En {he is still here}, es adverbio: «todavía». El contexto decide.') },
  ],
  examples: [
    { text: 'And there arose a great storm of wind, and the waves beat into the ship', gloss: T('Y se levantó una gran tempestad de viento, y las olas entraban en la barca.') },
    { text: 'Master, carest thou not that we perish?', gloss: T('Maestro, ¿no te importa que perezcamos?') },
    { text: 'And the wind ceased, and there was a great calm', gloss: T('Y cesó el viento, y hubo gran bonanza.') },
    { text: 'What manner of man is this, that even the wind and the sea obey him?', gloss: T('¿Qué clase de hombre es este, que aun el viento y el mar le obedecen?') },
  ],
  tables: [
    { caption: T('De la KJV al inglés de hoy'), head: ['KJV', T('Hoy')], rows: [['when the even was come', 'when evening had come'], ['he saith unto them', 'he says to them'], ['carest thou not?', 'don\'t you care?'], ['why are ye so fearful?', 'why are you so afraid?'], ['ye have no faith', 'you have no faith']] },
  ],
  exercise: { kind: 'choose', prompt: T('En {there arose a great storm}, el sujeto es:'), options: [T('there'), T('a great storm'), T('arose')], answer: 1, explanation: T('{there} solo abre la frase; lo que surgió fue la tempestad.') },
  exercises: [
    { kind: 'fill', prompt: T('Escríbelo con el verbo de hoy: «he ___ to them» (KJV: {he saith unto them}).'), answer: 'says', hint: T('Mantén el presente, con la terminación actual.'), explanation: T('{saith} es el presente antiguo de {say} para {he}; hoy es {says}.') },
    { kind: 'choose', prompt: T('En {Peace, be still}, la palabra {still} es:'), options: [T('«todavía»'), T('«quieto»'), T('«aun así»')], answer: 1, explanation: T('Después de {be}, en la orden al mar, {still} es adjetivo.') },
    { kind: 'match', prompt: T('Une la forma con su nombre.'), pairs: [{ a: 'had sent away', b: T('perfecto pasado') }, { a: 'ceased', b: T('pasado simple') }, { a: 'be still', b: T('orden') }, { a: 'they obey', b: T('presente') }], answer: [0, 1, 2, 3], explanation: T('{had} + participio mira hacia antes; {-ed} cuenta el hecho; la forma base sin sujeto manda; {obey}, con sujeto plural, es presente.') },
  ],
};
