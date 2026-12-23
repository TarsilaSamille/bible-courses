import { C, T, V } from '../shared.mts';

export default {
  id: 13,
  title: T('Contar lo que alguien dijo'),
  subtitle: T('he said that he was alive; you know him, don\'t you?'),
  section: T('La oración'),
  bibleRef: ['LUK.24.23', 'JHN.20.18', 'MAT.16.13-15'],
  body: C(`Cuando contamos lo que alguien dijo con {said} «dijo», el tiempo suele retroceder un paso.

## El paso atrás

El presente pasa a pasado: {I know} queda {he said that he knew} «dijo que sabía». {will} pasa a {would}: {I will come} queda {he said he would come} «dijo que vendría». Pasado y perfecto pasan a {had} + participio: {I have seen} queda {he said he had seen}. {can} pasa a {could}.

{that} puede salir. Y si el hecho sigue siendo verdad, también se acepta el presente: {he said that God is good}.

## say y tell

{tell} pide a la persona justo después: {he told me} «él me dijo». {say} va sin ella, o con {to}: {he said to me}.

## Preguntas y órdenes

La pregunta contada pierde {do} y vuelve al orden común: {he asked where I lived} «preguntó dónde vivía yo». La pregunta de sí o no usa {if}. La orden usa {to}: {he told them to follow} «les dijo que siguieran».

## La pregunta al final

Donde decimos «¿verdad?», el inglés repite el auxiliar con el signo cambiado: {you know him, don't you?}, {he isn't here, is he?}. La frase afirmativa pide final negativo; la negativa pide final afirmativo.`),
  vocab: [
    V('tell', 'tell', 'decir a alguien, contar'),
    V('told', 'tell', 'dijo, contó'),
    V('asked', 'ask', 'preguntó, pidió'),
    V('answer', 'answer', 'responder'),
    V('could', 'could', 'podía, podría'),
    V('knew', 'know', 'sabía, conocía'),
    V('vision', 'vision', 'visión'),
    V('alive', 'alive', 'vivo'),
    V('disciple', 'disciple', 'discípulo'),
    V('whether', 'whether', 'si (duda)'),
  ],
  rules: [
    { n: '1', text: T('Con {said}: presente → pasado, {will} → {would}, {have} → {had}.') },
    { n: '2', text: T('{tell} + persona; {say} sin persona o con {to}.') },
    { n: '3', text: T('Pregunta final: mismo auxiliar, signo contrario.') },
  ],
  notes: [
    { label: T('El habla directa en la KJV'), text: T('La KJV no usa comillas. Una mayúscula muestra dónde empieza el habla: {he saith unto them, But whom say ye that I am?}. {saith} es la forma antigua de {says}.') },
  ],
  examples: [
    { text: 'a vision of angels, which said that he was alive', gloss: T('Una visión de ángeles, que dijeron que él estaba vivo.') },
    { text: 'told the disciples that she had seen the Lord', gloss: T('Contó a los discípulos que había visto al Señor.') },
    { text: 'he asked his disciples, saying, Whom do men say that I the Son of man am?', gloss: T('Preguntó a sus discípulos: ¿quién dicen los hombres que soy yo, el Hijo del hombre?') },
    { text: 'She told me that she would pray.', gloss: T('Ella me dijo que oraría.') },
  ],
  tables: [
    { caption: T('De lo dicho a lo contado'), head: [T('Palabras'), T('Contado')], rows: [['I know.', 'He said he knew.'], ['I am here.', 'He said he was there.'], ['I will come.', 'He said he would come.'], ['I have finished.', 'He said he had finished.'], ['Follow me!', 'He told them to follow him.']] },
  ],
  exercise: { kind: 'choose', prompt: T('{I come from God}, contado después de {he said}, queda:'), options: [T('he said he would come from God'), T('he said he came from God'), T('he said he come from God')], answer: 1, explanation: T('El presente retrocede al pasado simple. {would come} vendría de {will come}.') },
  exercises: [
    { kind: 'fill', prompt: T('Cuenta las palabras {I will come}: «He said he ___ come» («Dijo que vendría»).'), answer: 'would', hint: T('El auxiliar del futuro retrocede un paso.'), explanation: T('Después de {said}, {will} pasa a {would}.') },
    { kind: 'choose', prompt: T('¿Qué frase es correcta?'), options: [T('He said me the truth.'), T('He told me the truth.'), T('He told to me the truth.')], answer: 1, explanation: T('{tell} lleva a la persona justo después, sin {to}.') },
    { kind: 'match', prompt: T('Une la frase con su pregunta final.'), pairs: [{ a: 'You are ready,', b: 'aren\'t you?' }, { a: 'You aren\'t ready,', b: 'are you?' }, { a: 'You came,', b: 'didn\'t you?' }, { a: 'You will come,', b: 'won\'t you?' }], answer: [0, 1, 2, 3], explanation: T('El final repite el auxiliar con el signo contrario; {came} es pasado y pide {did}.') },
  ],
};
