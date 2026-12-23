import { C, T, V } from '../shared.mts';

export default {
  id: 25,
  title: T('Preguntar y responder'),
  subtitle: T('Do you believe? Yes, I do. Who came?'),
  section: T('El verbo'),
  bibleRef: ['JHN.21.17', 'JHN.9.35', 'JHN.11.26-27'],
  body: C(`La pregunta inglesa pide un auxiliar antes del sujeto. La respuesta corta usa el mismo auxiliar.

## Ya hay un auxiliar

Cambia de lugar con el sujeto: {he is here} queda {Is he here?}; {they have come} queda {Have they come?}; {you can see} queda {Can you see?}.

## No hay auxiliar

Entra {do}, {does} o {did}: {Do you believe?} «¿Crees?», {Did he answer?} «¿Él respondió?». La palabra de pregunta va antes de todo: {Where do you live?}, {Why did he weep?} «¿Por qué lloró?».

## Cuando se pregunta por el sujeto

Si {who} o {what} es el sujeto, no entra {do}: {Who came?} «¿Quién vino?». Compara: {Who did you see?} «¿A quién viste?», donde {who} es el objeto.

## La respuesta corta

{Yes, I do.} {No, he didn't.} {Yes, they have.} Un simple «sí» puede sonar seco. En inglés se repite el auxiliar, no el verbo principal.

## do para dar fuerza

{do} en la afirmación refuerza: {I do believe} «yo sí creo».

## En la KJV

El verbo principal podía ir directamente al frente: {Lovest thou me?} es {Do you love me?}. Las dos construcciones conviven en el texto.`),
  vocab: [
    V('who', 'who', 'quién'),
    V('what', 'what', 'qué'),
    V('where', 'where', 'dónde'),
    V('when', 'when', 'cuándo'),
    V('why', 'why', 'por qué'),
    V('how', 'how', 'cómo'),
    V('live', 'live', 'vivir'),
    V('yes', 'yes', 'sí'),
    V('no', 'no', 'no'),
    V('grieve', 'grieve', 'entristecer'),
  ],
  rules: [
    { n: '1', text: T('Pregunta: auxiliar + sujeto + verbo.') },
    { n: '2', text: T('{Who came?}: cuando {who} es el sujeto, sin {do}.') },
    { n: '3', text: T('Respuesta corta: {yes} o {no} + sujeto + auxiliar.') },
  ],
  notes: [
    { label: T('Las dos formas en la KJV'), text: T('En Juan 9:35 ya aparece el auxiliar: {Dost thou believe on the Son of God?}, con {dost}, forma de {do} para {thou}. En Juan 11:26 falta: {Believest thou this?}.') },
  ],
  examples: [
    { text: 'Simon, son of Jonas, lovest thou me?', gloss: T('Simón, hijo de Jonás, ¿me amas?') },
    { text: 'Dost thou believe on the Son of God?', gloss: T('¿Crees tú en el Hijo de Dios?') },
    { text: 'Believest thou this?', gloss: T('¿Crees esto?') },
    { text: 'Did they hear him? Yes, they did.', gloss: T('¿Lo oyeron? Sí, lo oyeron.') },
  ],
  tables: [
    { caption: T('Pregunta y respuesta corta'), head: [T('Pregunta'), T('Respuesta: sí'), T('Respuesta: no')], rows: [['Do you know him?', 'Yes, I do.', 'No, I don\'t.'], ['Does she live here?', 'Yes, she does.', 'No, she doesn\'t.'], ['Did he come?', 'Yes, he did.', 'No, he didn\'t.'], ['Is he here?', 'Yes, he is.', 'No, he isn\'t.'], ['Have they gone?', 'Yes, they have.', 'No, they haven\'t.']] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Qué pregunta es correcta en el inglés de hoy?'), options: [T('Where lives he now?'), T('Where does he live?'), T('Where does he lives?')], answer: 1, explanation: T('En el inglés de hoy entra {does}, y {live} queda en la forma base.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa: «Why ___ he weep?» («¿Por qué lloró?»).'), answer: 'did', hint: T('Auxiliar del pasado simple.'), explanation: T('{weep} está en la forma base, y el pasado aparece en {did}.') },
    { kind: 'choose', prompt: T('En {Who called you?}, {who} es:'), options: [T('quien fue llamado'), T('quien llamó'), T('el lugar de la llamada')], answer: 1, explanation: T('Sin {did}, {who} es el sujeto y {you} es el objeto.') },
    { kind: 'match', prompt: T('Une la pregunta con su respuesta corta.'), pairs: [{ a: 'Is he ill?', b: 'Yes, he is.' }, { a: 'Has he eaten?', b: 'Yes, he has.' }, { a: 'Can he walk?', b: 'Yes, he can.' }, { a: 'Does he work?', b: 'Yes, he does.' }], answer: [0, 1, 2, 3], explanation: T('La respuesta repite el auxiliar que abre la pregunta.') },
  ],
};
