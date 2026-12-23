import { C, T, V } from '../shared.mts';

export default {
  id: 17,
  title: T('Comparar, y una lectura: Marcos 1:7-8'),
  subtitle: T('ἰσχυρός, ἰσχυρότερος; μέγας, μείζων'),
  section: T('El verbo'),
  bibleRef: ['MRK.1.7-8', 'JHN.14.28', 'MAT.11.11'],
  body: C(`El comparativo dice «más fuerte», «mayor».

## La forma

La regular es {-τερος}: {ἰσχυρός} «fuerte», {ἰσχυρότερος} «más fuerte». {μέγας} «grande» tiene {μείζων} «mayor», {πολύς} «mucho» tiene {πλείων} «más», {ἀγαθός} tiene {κρείττων} «mejor».

## «Que»

El segundo término va en genitivo: {μείζων μου} «mayor que yo». También se usa {ἤ} «que», con el mismo caso en los dos términos.

## La lectura

Juan el Bautista habla en Marcos 1:7: {ἔρχεται ὁ ἰσχυρότερός μου ὀπίσω μου}. El verbo {ἔρχεται} va primero. El sujeto es el comparativo con artículo, «el más fuerte». El primer {μου} es el término de la comparación, «que yo»; el segundo depende de {ὀπίσω} «detrás de».

En el versículo 8 hay dos contrastes. {ἐγώ} se opone a {αὐτός}, y {ἐβάπτισα}, aoristo, se opone a {βαπτίσει}, futuro: la raíz {βαπτι-}, una {σ} y los finales del presente. El medio también cambia: {ὕδατι} «con agua», dativo sin preposición, y {ἐν πνεύματι ἁγίῳ} «en Espíritu Santo».`),
  vocab: [
    V('ἰσχυρός', 'ἰσχυρός', 'fuerte'),
    V('μέγας', 'μέγας', 'grande'),
    V('μείζων', 'μέγας', 'mayor'),
    V('πολύς', 'πολύς', 'mucho'),
    V('μικρός', 'μικρός', 'pequeño'),
    V('ὀπίσω', 'ὀπίσω', 'detrás de'),
    V('ἱκανός', 'ἱκανός', 'digno, capaz'),
    V('ἱμάς', 'ἱμάς', 'correa'),
    V('ὑπόδημα', 'ὑπόδημα', 'sandalia'),
    V('ἤ', 'ἤ', 'o; que'),
  ],
  rules: [
    { n: '1', text: T('Comparativo regular: {-τερος}, {-τέρα}, {-τερον}.') },
    { n: '2', text: T('«Que»: genitivo, o {ἤ} con el mismo caso.') },
    { n: '3', text: T('El dativo sin preposición puede indicar el medio: {ὕδατι} «con agua».') },
  ],
  notes: [
    { label: T('Comparativo con sentido de superlativo'), text: T('En el Nuevo Testamento el comparativo vale a veces por «el más… de todos». En Marcos 9:34 los discípulos discuten {τίς μείζων}, «quién era el mayor».') },
  ],
  examples: [
    { text: 'ἔρχεται ὁ ἰσχυρότερός μου ὀπίσω μου', translit: 'erchetai ho ischyroteros mou opisō mou', gloss: T('Detrás de mí viene el que es más fuerte que yo.') },
    { text: 'οὗ οὐκ εἰμὶ ἱκανὸς κύψας λῦσαι τὸν ἱμάντα τῶν ὑποδημάτων αὐτοῦ', translit: 'hou ouk eimi hikanos kypsas lysai ton himanta tōn hypodēmatōn autou', gloss: T('de quien no soy digno de agacharme a desatar la correa de las sandalias') },
    { text: 'ἐγὼ ἐβάπτισα ὑμᾶς ὕδατι, αὐτὸς δὲ βαπτίσει ὑμᾶς ἐν πνεύματι ἁγίῳ', translit: 'egō ebaptisa hymas hydati, autos de baptisei hymas en pneumati hagiō', gloss: T('Yo os bauticé con agua, pero él os bautizará en Espíritu Santo.') },
    { text: 'ὁ πατὴρ μείζων μού ἐστιν', translit: 'ho patēr meizōn mou estin', gloss: T('El Padre es mayor que yo.') },
  ],
  tables: [
    { caption: T('Comparativos'), head: [T('Adjetivo'), T('Comparativo'), T('Sentido')], rows: [['ἰσχυρός', 'ἰσχυρότερος', T('más fuerte')], ['μικρός', 'μικρότερος', T('más pequeño')], ['μέγας', 'μείζων', T('mayor')], ['πολύς', 'πλείων', T('más')], ['ἀγαθός', 'κρείττων', T('mejor')], ['κακός', 'χείρων', T('peor')]] },
  ],
  exercise: { kind: 'choose', prompt: T('En {ὁ πατὴρ μείζων μού ἐστιν}, ¿por qué {μου} está en genitivo?'), options: [T('Es posesión: «mi».'), T('Es el objeto del verbo.'), T('Es el término de la comparación: «que yo».')], answer: 2, explanation: T('Tras un comparativo, el genitivo solo equivale a «que».') },
  exercises: [
    { kind: 'fill', prompt: T('Forma el comparativo de {μικρός}, en nominativo masculino: ___'), answer: 'μικρότερος', hint: T('Es regular, como el de {ἰσχυρός}.'), explanation: T('Raíz {μικρο-} + {-τερος}: «más pequeño».') },
    { kind: 'choose', prompt: T('En Marcos 1:8, {βαπτίσει} es:'), options: [T('aoristo, «él bautizó»'), T('presente, «él bautiza»'), T('futuro, «él bautizará»')], answer: 2, explanation: T('Tiene {σ} y final {-ει}, sin aumento. El presente sería {βαπτίζει}.') },
    { kind: 'match', prompt: T('Une el adjetivo con su comparativo.'), pairs: [{ a: 'μέγας', b: 'μείζων' }, { a: 'πολύς', b: 'πλείων' }, { a: 'ἀγαθός', b: 'κρείττων' }, { a: 'ἰσχυρός', b: 'ἰσχυρότερος' }], answer: [0, 1, 2, 3], explanation: T('Los tres primeros son irregulares, como «mayor» y «mejor»; el último sigue la regla.') },
  ],
};
