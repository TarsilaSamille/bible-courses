import { C, T, V } from '../shared.mts';

export default {
  id: 25,
  title: T('Las frases con «si»'),
  subtitle: T('εἰ, ἐάν, ἄν'),
  section: T('La frase'),
  bibleRef: ['MAT.4.3', 'JHN.8.31', 'JHN.11.21', 'JHN.5.46'],
  body: C(`El griego tiene dos palabras para «si» y tres modelos principales.

## {εἰ} con indicativo

{εἰ υἱὸς εἶ τοῦ θεοῦ} «si eres Hijo de Dios». Quien habla toma la condición como punto de partida del argumento. Eso no quiere decir que sea verdadera, ni que se deba traducir por «ya que».

## {ἐάν} con subjuntivo

{ἐάν} «si» apunta a algo abierto, que puede pasar: {ἐὰν ὑμεῖς μείνητε} «si vosotros permanecéis». El otro verbo puede estar en presente, en futuro o en imperativo.

## {εἰ} con pasado, y {ἄν}

Es la condición contraria al hecho. {εἰ} va con un pasado de indicativo, y la otra parte tiene por lo general {ἄν}, que no se traduce por sí solo: {εἰ ἦς ὧδε, οὐκ ἂν ἀπέθανεν} «si hubieras estado aquí, no habría muerto». El imperfecto habla muchas veces del presente, y el aoristo, del pasado.

## A no ser

{εἰ μή} es «a no ser, excepto», y {ἐὰν μή}, «si no, a menos que».`),
  vocab: [
    V('εἰ', 'εἰ', 'si'),
    V('ἄν', 'ἄν', 'partícula de condición'),
    V('ἀληθῶς', 'ἀληθῶς', 'verdaderamente'),
    V('ἀδελφός', 'ἀδελφός', 'hermano'),
    V('λίθος', 'λίθος', 'piedra'),
    V('Μωϋσῆς', 'Μωϋσῆς', 'Moisés'),
    V('ἐμός', 'ἐμός', 'mío'),
    V('μείνητε', 'μένω', 'permanezcáis'),
    V('ἀπέθανεν', 'ἀποθνῄσκω', 'murió'),
  ],
  rules: [
    { n: '1', text: T('{εἰ} + indicativo: condición tomada como base del argumento.') },
    { n: '2', text: T('{ἐάν} + subjuntivo: condición abierta.') },
    { n: '3', text: T('{εἰ} + pasado, con {ἄν} en la otra parte: contrario al hecho.') },
  ],
  notes: [
    { label: T('La palabra {ἐάν}'), text: T('{ἐάν} nació de la unión de {εἰ} con {ἄν}. A veces {ἄν} o {ἐάν} aparece junto a «quien»: {ὃς ἄν} con subjuntivo es «quienquiera que».') },
  ],
  examples: [
    { text: 'εἰ υἱὸς εἶ τοῦ θεοῦ, εἰπὲ ἵνα οἱ λίθοι οὗτοι ἄρτοι γένωνται', translit: 'ei hyios ei tou theou, eipe hina hoi lithoi houtoi artoi genōntai', gloss: T('Si eres Hijo de Dios, di que estas piedras se vuelvan panes.') },
    { text: 'ἐὰν ὑμεῖς μείνητε ἐν τῷ λόγῳ τῷ ἐμῷ, ἀληθῶς μαθηταί μού ἐστε', translit: 'ean hymeis meinēte en tō logō tō emō, alēthōs mathētai mou este', gloss: T('Si permanecéis en mi palabra, sois verdaderamente mis discípulos.') },
    { text: 'κύριε, εἰ ἦς ὧδε, οὐκ ἂν ἀπέθανεν ὁ ἀδελφός μου', translit: 'kyrie, ei ēs hōde, ouk an apethanen ho adelphos mou', gloss: T('Señor, si hubieras estado aquí, mi hermano no habría muerto.') },
    { text: 'εἰ γὰρ ἐπιστεύετε Μωϋσεῖ, ἐπιστεύετε ἂν ἐμοί', translit: 'ei gar episteuete Mōysei, episteuete an emoi', gloss: T('Pues si creyerais a Moisés, me creeríais a mí.') },
  ],
  tables: [
    { caption: T('Tres modelos'), head: [T('Con «si»'), T('Otra parte'), T('Sentido')], rows: [[T('εἰ + indicativo'), T('varios tiempos y modos'), T('base del argumento')], [T('ἐάν + subjuntivo'), T('presente, futuro, imperativo'), T('condición abierta')], [T('εἰ + pasado de indicativo'), T('pasado de indicativo, por lo general con ἄν'), T('contrario al hecho')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Marta dice {εἰ ἦς ὧδε, οὐκ ἂν ἀπέθανεν}. ¿Qué supone la frase?'), options: [T('Que Jesús estaba allí.'), T('Que Jesús no estaba allí.'), T('Que el hermano no murió.')], answer: 1, explanation: T('{εἰ} con pasado y {ἄν} en la otra parte hablan de lo que no ocurrió.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa con la palabra para «si» que pide subjuntivo: «___ μείνητε».'), answer: ['ἐάν', 'ἐὰν'], hint: T('Tiene tres letras.'), explanation: T('{μείνητε} es subjuntivo, con {η}; la condición abierta empieza por {ἐάν}.') },
    { kind: 'choose', prompt: T('¿Qué dice {εἰ υἱὸς εἶ τοῦ θεοῦ} sobre la verdad de la condición?'), options: [T('Afirma que es falsa.'), T('La toma como base, sin probar nada.'), T('Dice que es futura.')], answer: 1, explanation: T('{εἰ} con indicativo presente pone la condición como punto de partida; el contexto dice lo demás.') },
    { kind: 'match', prompt: T('Une la expresión con su sentido.'), pairs: [{ a: 'ἐὰν πιστεύσῃς', b: T('si llegas a creer') }, { a: 'εἰ πιστεύεις', b: T('si crees') }, { a: 'ὃς ἂν πιστεύσῃ', b: T('quienquiera que crea') }, { a: 'εἰ μή', b: T('excepto') }], answer: [0, 1, 2, 3], explanation: T('{ἐάν} y {ἄν} acompañan al subjuntivo; {εἰ} acompaña aquí al indicativo.') },
  ],
};
