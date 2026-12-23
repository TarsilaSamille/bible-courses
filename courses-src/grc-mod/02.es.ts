import { C, T, V } from '../shared.mts';

export default {
  id: 2,
  title: T('El artículo y los tres géneros'),
  subtitle: T('ο λόγος, η αγάπη, το φως'),
  section: T('El nombre y el artículo'),
  bibleRef: ['1JN.4.8'],
  body: C(`Todo nombre griego tiene género: masculino, femenino o neutro. El artículo «el, la» cambia con él: {ο} (o), {η} (i), {το} (to).

## Masculino: ο

{ο λόγος} (o lóghos) «la palabra», {ο πατέρας} (o patéras) «el padre», {ο μαθητής} (o mathitís) «el discípulo». El nombre suele terminar en {-ος}, {-ας} o {-ης}.

## Femenino: η

{η γυναίκα} (i yinéka) «la mujer», {η αγάπη} (i aghápi) «el amor». Suele terminar en {-α} o {-η}.

## Neutro: το

{το βιβλίο} (to vivlío) «el libro», {το παιδί} (to pedhí) «el niño», {το όνομα} (to ónoma) «el nombre». Suele terminar en {-ο}, {-ι} o {-μα}.

El género es de la palabra, no de la cosa: «niño» es neutro, y «amor», masculino en español, es femenino en griego.

## Nombres de personas

El griego pone artículo ante el nombre propio: {ο Πέτρος} (o pétros) «Pedro», {η Μαρία} (i maría) «María», {ο Θεός} (o theós) «Dios».

## Una frase entera

{είναι} (íne) quiere decir «es»: {Ο Πέτρος είναι μαθητής} «Pedro es discípulo».`),
  vocab: [
    V('πατέρας', 'πατέρας', 'padre (patéras)'),
    V('μητέρα', 'μητέρα', 'madre (mitéra)'),
    V('γυναίκα', 'γυναίκα', 'mujer (yinéka)'),
    V('άνθρωπος', 'άνθρωπος', 'ser humano, hombre (ánthropos)'),
    V('μαθητής', 'μαθητής', 'discípulo, alumno (mathitís)'),
    V('αγάπη', 'αγάπη', 'amor (aghápi)'),
    V('παιδί', 'παιδί', 'niño (pedhí)'),
    V('όνομα', 'όνομα', 'nombre (ónoma)'),
    V('ζωή', 'ζωή', 'vida (zoí)'),
    V('είναι', 'είμαι', 'es (íne)'),
  ],
  rules: [
    { n: '1', text: T('Masculino {ο}, femenino {η}, neutro {το}.') },
    { n: '2', text: T('El final del nombre da una buena pista del género: {-ος}, {-ας}, {-ης}; {-α}, {-η}; {-ο}, {-ι}, {-μα}.') },
    { n: '3', text: T('El nombre propio lleva artículo: {ο Πέτρος}, {η Μαρία}.') },
  ],
  notes: [
    { label: T('Pistas que engañan'), text: T('{το φως} es neutro aunque termina en {-ς}. {η οδός} (i odhós) «la calle» es femenino aunque termina en {-ος}. Por eso conviene aprender el nombre junto con el artículo.') },
  ],
  examples: [
    { text: 'Ο Θεός είναι αγάπη.', translit: 'o theós íne aghápi', gloss: T('Dios es amor.') },
    { text: 'ὁ θεὸς ἀγάπη ἐστίν', translit: 'o theós aghápi estín', gloss: T('Griego antiguo: Dios es amor.') },
    { text: 'Η Μαρία είναι η μητέρα.', translit: 'i maría íne i mitéra', gloss: T('María es la madre.') },
  ],
  tables: [
    { caption: T('Artículo y final del nombre'), head: [T('Género'), T('Artículo'), T('Ejemplos')], rows: [[T('masculino'), 'ο', 'λόγος, πατέρας, μαθητής'], [T('femenino'), 'η', 'γυναίκα, αγάπη'], [T('neutro'), 'το', 'βιβλίο, παιδί, όνομα']] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Qué artículo va con {παιδί}?'), options: [T('ο'), T('η'), T('το')], answer: 2, explanation: T('El nombre en {-ι} es neutro: {το παιδί}.') },
  exercises: [
    { kind: 'fill', prompt: T('Pon el artículo: «___ γυναίκα» («la mujer»).'), answer: 'η', hint: T('Nombre femenino en {-α}.'), explanation: T('El artículo femenino es {η}, leído i.') },
    { kind: 'choose', prompt: T('¿Cómo se dice «Pedro es discípulo»?'), options: [T('Πέτρος είναι ο μαθητής.'), T('Η Πέτρος είναι μαθητής.'), T('Ο Πέτρος είναι μαθητής.')], answer: 2, explanation: T('El nombre de varón lleva {ο}, y «discípulo» va sin artículo porque solo dice qué es.') },
    { kind: 'match', prompt: T('Une el nombre con su género.'), pairs: [{ a: 'πατέρας', b: T('masculino') }, { a: 'αγάπη', b: T('femenino') }, { a: 'βιβλίο', b: T('neutro') }], answer: [0, 1, 2], explanation: T('{-ας} es final masculino, {-η} femenino y {-ο} neutro.') },
  ],
};
