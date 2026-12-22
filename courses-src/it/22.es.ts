import { C, T, V } from '../shared.mts';

export default {
  id: 22,
  title: T('El adverbio: cómo se forma'),
  subtitle: T('lentamente, bene, male'),
  section: T('El adverbio'),
  bibleRef: ['JHN.8.31', 'JHN.21.15', '1CO.13.12'],
  body: C(`El adverbio dice cómo, cuándo o cuánto. No cambia con el género ni con el número.

## -mente

Se une al femenino del adjetivo: {lento} → {lentamente} «lentamente», {vero} → {veramente} «verdaderamente». El adjetivo en {-e} recibe {-mente} directo: {dolce} → {dolcemente}. Si termina en {-le} o {-re} tras vocal, la {e} cae: {facile} → {facilmente}, {regolare} → {regolarmente}.

## Los que tienen forma propia

{buono} «bueno» → {bene} «bien». {cattivo} «malo» → {male} «mal». {migliore} «mejor» (adjetivo) → {meglio} «mejor» (adverbio). {peggiore} «peor» → {peggio}.

## bene o buono

{buono} describe un nombre: {un buon pastore}. {bene} describe un verbo: {canta bene}. {buono} se acorta como el artículo {un}: {buon giorno}.

## Comparar

{più lentamente di} «más despacio que», {meno} «menos», {così … come} «tan … como».`),
  vocab: [
    V('bene', 'bene', 'bien'),
    V('male', 'male', 'mal'),
    V('meglio', 'meglio', 'mejor (adverbio)'),
    V('peggio', 'peggio', 'peor (adverbio)'),
    V('veramente', 'veramente', 'verdaderamente'),
    V('lentamente', 'lentamente', 'lentamente'),
    V('facilmente', 'facilmente', 'fácilmente'),
    V('più', 'più', 'más'),
    V('meno', 'meno', 'menos'),
    V('buono', 'buono', 'bueno'),
  ],
  rules: [
    { n: '1', text: T('Femenino del adjetivo + {-mente}.') },
    { n: '2', text: T('{-le} y {-re} pierden la {e}: {facilmente}.') },
    { n: '3', text: T('{buono} con nombre, {bene} con verbo.') },
  ],
  notes: [
    { label: T('Adjetivo como adverbio'), text: T('Algunos adjetivos sirven de adverbio sin cambiar: {parlare piano} «hablar bajo», {parlare forte} «hablar alto».') },
  ],
  examples: [
    { text: 'siete veramente miei discepoli', gloss: T('Sois verdaderamente mis discípulos.') },
    { text: 'ma allora conoscerò pienamente', gloss: T('Pero entonces conoceré plenamente.') },
    { text: 'Maria canta bene, ma Anna canta meglio.', gloss: T('María canta bien, pero Ana canta mejor.') },
  ],
  tables: [
    { caption: T('Adjetivo y adverbio'), head: [T('Adjetivo'), T('Adverbio'), T('Sentido')], rows: [['buono', 'bene', T('bien')], ['cattivo', 'male', T('mal')], ['migliore', 'meglio', T('mejor')], ['vero', 'veramente', T('verdaderamente')], ['facile', 'facilmente', T('fácilmente')]] },
  ],
  exercise: { kind: 'choose', prompt: T('«Él habla bien» es:'), options: [T('Parla buono'), T('Parla bene'), T('Parla buona')], answer: 1, explanation: T('Quien describe al verbo es el adverbio {bene}.') },
  exercises: [
    { kind: 'fill', prompt: T('Forma el adverbio de {vero}: ___'), answer: 'veramente', hint: T('Parte del femenino.'), explanation: T('{vero} → {vera} → {veramente}.') },
    { kind: 'choose', prompt: T('El adverbio de {facile} es:'), options: [T('facilemente'), T('facilmente'), T('facilamente')], answer: 1, explanation: T('El final {-le} tras vocal pierde la {e}.') },
    { kind: 'match', prompt: T('Une el adjetivo con el adverbio.'), pairs: [{ a: 'buono', b: 'bene' }, { a: 'cattivo', b: 'male' }, { a: 'migliore', b: 'meglio' }, { a: 'peggiore', b: 'peggio' }], answer: [0, 1, 2, 3], explanation: T('Los cuatro son irregulares y muy usados.') },
  ],
};
