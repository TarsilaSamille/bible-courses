import { C, T, V } from '../shared.mts';

export default {
  id: 33,
  title: T('Preguntar'),
  subtitle: T('Qui cherches-tu? Où est cet homme?'),
  section: T('Indefinidos y preguntas'),
  bibleRef: ['JHN.20.15', 'JHN.9.12', 'MAT.16.15', 'JHN.21.16'],
  body: C(`El francés tiene tres maneras de preguntar, de la más simple a la más cuidada.

## Tres modos

Solo con la voz, en la conversación: {tu viens?} «¿vienes?». Con {est-ce que} delante, sin cambiar nada más: {est-ce que tu viens?}. Con inversión, en la escritura y en el habla cuidada: {viens-tu?}. La Segond usa mucho la inversión.

## La inversión

El pronombre va después del verbo, con guion. Entre dos vocales entra una {-t-}: {parle-t-il?}, {a-t-elle?}. Si el sujeto es un nombre, se queda delante y un pronombre lo repite: {Pierre vient-il?}. Tras palabras como {où}, el propio nombre puede ir después del verbo, sin guion: {où est cet homme?}.

## Las palabras

{qui} «quién», {que} «qué», {où} «dónde», {quand} «cuándo», {comment} «cómo», {pourquoi} «por qué», {combien} «cuánto, cuántos». Después viene {est-ce que} o la inversión: {où est-ce que tu vas?}, {où vas-tu?}. Si {qui} es el sujeto, el verbo viene enseguida: {qui parle?} «¿quién habla?».

Tras preposición, {que} pasa a {quoi}: {de quoi parles-tu?} «¿de qué hablas?».

## Cuál

{quel} concuerda: {quel livre}, {quelle voix}, {quels}, {quelles}. También va con {être}: {quel est ton nom?} «¿cuál es tu nombre?».`),
  vocab: [
    V('comment', 'comment', 'cómo'),
    V('pourquoi', 'pourquoi', 'por qué'),
    V('combien', 'combien', 'cuánto, cuántos'),
    V('quoi', 'quoi', 'qué'),
    V('quel', 'quel', 'cuál, qué'),
    V('parce que', 'parce que', 'porque'),
    V('question', 'question', 'pregunta'),
    V('réponse', 'réponse', 'respuesta'),
    V('oui', 'oui', 'sí'),
    V('non', 'non', 'no'),
  ],
  rules: [
    { n: '1', text: T('Voz, {est-ce que} o inversión: uno solo cada vez.') },
    { n: '2', text: T('Verbo terminado en vocal + {il}, {elle}, {on}: se pone {-t-}.') },
    { n: '3', text: T('{quel} concuerda con el nombre; {quoi} va tras preposición.') },
  ],
  notes: [
    { label: T('Sí después de un no'), text: T('Para responder «sí» a una pregunta negativa se usa {si}, no {oui}: {tu ne viens pas?}, {si, je viens}.') },
  ],
  examples: [
    { text: 'Femme, pourquoi pleures-tu? Qui cherches-tu?', gloss: T('Mujer, ¿por qué lloras? ¿A quién buscas?') },
    { text: 'Où est cet homme?', gloss: T('¿Dónde está ese hombre?') },
    { text: 'qui dites-vous que je suis?', gloss: T('¿Quién decís que soy yo?') },
    { text: 'Simon, fils de Jonas, m’aimes-tu?', gloss: T('Simón, hijo de Jonás, ¿me amas?') },
  ],
  tables: [
    { caption: T('La misma pregunta'), head: [T('Modo'), T('Sí o no'), T('Con palabra')], rows: [[T('voz'), 'Tu viens?', 'Tu vas où?'], ['est-ce que', 'Est-ce que tu viens?', 'Où est-ce que tu vas?'], [T('inversión'), 'Viens-tu?', 'Où vas-tu?']] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Qué pregunta está bien formada?'), options: [T('Où est-ce que tu vas?'), T('Où est-ce que vas-tu?'), T('Où tu vas-tu?')], answer: 0, explanation: T('Con {est-ce que}, el orden queda normal. No se junta con la inversión.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa: «Marie, ___ pleures-tu?» («María, ¿por qué lloras?»).'), answer: 'pourquoi', hint: T('Pregunta por la causa.'), explanation: T('{pourquoi} pregunta la causa, y la respuesta empieza muchas veces con {parce que}.') },
    { kind: 'choose', prompt: T('«¿Él habla?», con inversión, es:'), options: [T('Parle-t-il?'), T('Parle-il?'), T('Parles-il?')], answer: 0, explanation: T('El verbo termina en vocal y el pronombre empieza con vocal: entra la {-t-}.') },
    { kind: 'match', prompt: T('Une la pregunta con la respuesta.'), pairs: [{ a: 'Où est-il?', b: 'À Jérusalem' }, { a: 'Quand vient-il?', b: 'Demain' }, { a: 'Qui parle?', b: 'Pierre' }, { a: 'Combien de fils a-t-il?', b: 'Deux' }], answer: [0, 1, 2, 3], explanation: T('{où} pide lugar, {quand} tiempo, {qui} persona y {combien} cantidad.') },
  ],
};
