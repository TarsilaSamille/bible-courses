import { C, T, V } from '../shared.mts';

export default {
  id: 17,
  title: T('El sustantivo: casos especiales'),
  subtitle: T('il poeta, la mano, il re'),
  section: T('La frase y el nombre'),
  bibleRef: ['MAT.6.13', 'LUK.1.32'],
  body: C(`La regla {-o} masculino y {-a} femenino tiene tres grupos que se escapan.

## Masculinos en -a

Vienen casi todos del griego: {il problema}, {il tema}, {il profeta} «el profeta», {il poeta}. El plural es en {-i}: {i problemi}, {i profeti}.

## Femeninos en -o

Son pocos: {la mano} «la mano», plural {le mani}. Y formas cortas como {la foto} y {la radio}, que no cambian: {le foto}.

## Nombres en -ista

Sirven para los dos géneros: {il pianista}, {la pianista}. En plural se separan: {i pianisti}, {le pianiste}.

## El femenino de las personas

{-o} pasa a {-a}: {il figlio}, {la figlia}. {-tore} pasa a {-trice}: {il pittore}, {la pittrice}. Algunos llevan {-essa}: {il profeta}, {la profetessa}.

## Finales que ayudan

{-zione} y {-tà} son siempre femeninos: {la benedizione} «la bendición», {la verità}. {-ore} suele ser masculino: {il Signore} «el Señor», {l’amore}.`),
  vocab: [
    V('profeta', 'profeta', 'profeta'),
    V('mano', 'mano', 'mano'),
    V('problema', 'problema', 'problema'),
    V('tentazione', 'tentazione', 'tentación'),
    V('benedizione', 'benedizione', 'bendición'),
    V('signore', 'signore', 'señor'),
    V('figlia', 'figlia', 'hija'),
    V('re', 're', 'rey'),
    V('trono', 'trono', 'trono'),
    V('potenza', 'potenza', 'poder'),
  ],
  rules: [
    { n: '1', text: T('Los masculinos en {-a} hacen plural en {-i}.') },
    { n: '2', text: T('{-zione} y {-tà}: femeninos.') },
    { n: '3', text: T('{la mano}, {le mani}: femenino en {-o}.') },
  ],
  notes: [
    { label: T('Géneros que no coinciden'), text: T('Algunos cambian respecto al español: {il fiore} «la flor» es masculino, {il latte} «la leche» también, y {la domenica} «el domingo» es femenino.') },
  ],
  examples: [
    { text: 'e non ci esporre alla tentazione', gloss: T('Y no nos expongas a la tentación.') },
    { text: 'il Signore Dio gli darà il trono di Davide', gloss: T('El Señor Dios le dará el trono de David.') },
    { text: 'Le mani del profeta sono grandi.', gloss: T('Las manos del profeta son grandes.') },
  ],
  tables: [
    { caption: T('El final y el género'), head: [T('Final'), T('Género'), T('Ejemplo')], rows: [['-zione', T('femenino'), 'la tentazione'], ['-tà', T('femenino'), 'la verità'], ['-ore', T('casi siempre masculino'), 'il dolore'], [T('-ma (griego)'), T('masculino'), 'il problema']] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Cuál es el plural de {il profeta}?'), options: [T('le profete'), T('i profeta'), T('i profeti')], answer: 2, explanation: T('Es masculino, a pesar de la {-a}, y hace plural en {-i}.') },
  exercises: [
    { kind: 'fill', prompt: T('Pon el artículo definido: «___ mano».'), answer: 'la', hint: T('Termina en -o, pero no es masculino.'), explanation: T('{mano} es femenino: {la mano}, {le mani}.') },
    { kind: 'choose', prompt: T('¿Cuál de estos es femenino?'), options: [T('problema'), T('dolore'), T('benedizione')], answer: 2, explanation: T('Todo nombre en {-zione} es femenino.') },
    { kind: 'match', prompt: T('Une el masculino con el femenino.'), pairs: [{ a: 'il figlio', b: 'la figlia' }, { a: 'il pittore', b: 'la pittrice' }, { a: 'il profeta', b: 'la profetessa' }, { a: 'il pianista', b: 'la pianista' }], answer: [0, 1, 2, 3], explanation: T('El artículo es la pista más segura del género.') },
  ],
};
