import { C, T, V } from '../shared.mts';

export default {
  id: 7,
  title: T('Verbos contractos'),
  subtitle: T('ἀγαπῶ, ποιῶ, πληρῶ'),
  section: T('El verbo'),
  bibleRef: ['JHN.3.35', '1JN.4.19', 'JHN.21.15-17', 'MRK.2.7'],
  body: C(`Algunos verbos tienen una vocal al final de la raíz: {ἀγαπάω} (agapaō) «amar», {ποιέω} (poieō) «hacer», {πληρόω} (plēroō) «llenar, cumplir». En el presente, esa vocal se funde con la del final.

## El diccionario y el texto

El diccionario trae la forma abierta, {ἀγαπάω}. En el texto encuentras la fundida, {ἀγαπῶ} (agapō) «amo». El circunflejo es una buena pista de fusión.

## Verbos en {-άω}

{α} con sonido de «o» da {ω}: {ἀγαπῶμεν}. {α} con sonido de «e» da {α}: {ἀγαπᾶτε}. La iota va debajo: {ἀγαπᾷ} (agapa) «ama».

## Verbos en {-έω}

Son los más numerosos. {ε} + {ε} da {ει}: {ποιεῖτε}. {ε} + {ο} da {ου}: {ποιοῦμεν}. Ante vocal larga o diptongo la {ε} desaparece: {ποιῶ}, {ποιεῖ}.

## Verbos en {-όω}

{ο} + {ε} y {ο} + {ο} dan {ου}: {πληροῦτε}, {πληροῦμεν}. Con {ει} da {οι}: {πληροῖ} (plēroi) «cumple».`),
  vocab: [
    V('ἀγαπάω', 'ἀγαπάω', 'amar'),
    V('ποιέω', 'ποιέω', 'hacer'),
    V('πληρόω', 'πληρόω', 'llenar, cumplir'),
    V('λαλέω', 'λαλέω', 'hablar'),
    V('φιλέω', 'φιλέω', 'amar, querer'),
    V('ζητέω', 'ζητέω', 'buscar'),
    V('καλέω', 'καλέω', 'llamar'),
    V('ζάω', 'ζάω', 'vivir'),
    V('ὅτι', 'ὅτι', 'porque, que'),
    V('πατήρ', 'πατήρ', 'padre'),
  ],
  rules: [
    { n: '1', text: T('{ε} + {ε} da {ει}; {ε} + {ο} da {ου}.') },
    { n: '2', text: T('{α} + {ε} da {α}; {α} + {ο} da {ω}.') },
    { n: '3', text: T('{ο} + {ε} da {ου}; {ο} + {ει} da {οι}.') },
  ],
  notes: [
    { label: T('Dos verbos para amar'), text: T('En Juan 21, Jesús pregunta con {ἀγαπᾷς} (agapas) y Pedro responde con {φιλῶ} (philō); la tercera vez Jesús también usa {φιλεῖς} (phileis). Los estudiosos discuten si allí hay diferencia de sentido. Juan usa los dos verbos para el amor del Padre al Hijo.') },
  ],
  examples: [
    { text: 'ὁ πατὴρ ἀγαπᾷ τὸν υἱόν', translit: 'ho patēr agapa ton hyion', gloss: T('El Padre ama al Hijo.') },
    { text: 'τί οὗτος οὕτως λαλεῖ;', translit: 'ti houtos houtōs lalei?', gloss: T('¿Por qué habla este así?') },
    { text: 'σὺ γινώσκεις ὅτι φιλῶ σε', translit: 'sy ginōskeis hoti philō se', gloss: T('Tú sabes que te amo.') },
  ],
  tables: [
    { caption: T('El presente de los contractos'), head: [T('Persona'), 'ἀγαπάω', 'ποιέω', 'πληρόω'], rows: [[T('yo'), 'ἀγαπῶ', 'ποιῶ', 'πληρῶ'], [T('tú'), 'ἀγαπᾷς', 'ποιεῖς', 'πληροῖς'], [T('él, ella'), 'ἀγαπᾷ', 'ποιεῖ', 'πληροῖ'], [T('nosotros'), 'ἀγαπῶμεν', 'ποιοῦμεν', 'πληροῦμεν'], [T('vosotros'), 'ἀγαπᾶτε', 'ποιεῖτε', 'πληροῦτε'], [T('ellos, ellas'), 'ἀγαπῶσι(ν)', 'ποιοῦσι(ν)', 'πληροῦσι(ν)']] },
  ],
  exercise: { kind: 'choose', prompt: T('¿De qué verbo del diccionario viene {λαλοῦμεν}?'), options: [T('λαλάω'), T('λαλέω'), T('λάλω')], answer: 1, explanation: T('{ου} en «nosotros» resulta aquí de {ε} + {ο}. Un verbo en {-άω} daría {-ῶμεν}, y uno sin contracción, {-ομεν}.') },
  exercises: [
    { kind: 'fill', prompt: T('Pon {ποιέω} en la forma de «vosotros», presente: ___'), answer: 'ποιεῖτε', hint: T('Se encuentran dos vocales iguales: {ε} + {ε}.'), explanation: T('{ποιέ} + {ετε}: {ε} + {ε} da {ει}, con circunflejo.') },
    { kind: 'choose', prompt: T('«Tú amas» es:'), options: [T('ἀγαπῶ'), T('ἀγαπᾷς'), T('ἀγαπᾶτε')], answer: 1, explanation: T('La {ς} final marca «tú», y la iota de {-εις} va debajo de la {α}.') },
    { kind: 'match', prompt: T('Une la forma abierta con la fundida.'), pairs: [{ a: 'ἀγαπάομεν', b: 'ἀγαπῶμεν' }, { a: 'ποιέομεν', b: 'ποιοῦμεν' }, { a: 'ἀγαπάετε', b: 'ἀγαπᾶτε' }, { a: 'πληρόει', b: 'πληροῖ' }], answer: [0, 1, 2, 3], explanation: T('{αο} da {ω}, {εο} da {ου}, {αε} da {α}, {οει} da {οι}.') },
  ],
};
