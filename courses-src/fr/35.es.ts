import { C, T, V } from '../shared.mts';

export default {
  id: 35,
  title: T('Lectura: Juan 1.1-5 y 14'),
  subtitle: T('Jn 1.1-5, 14'),
  section: T('Lecturas'),
  bibleRef: ['JHN.1.1-5', 'JHN.1.14'],
  body: C(`El comienzo de Juan tiene frases cortas y pocas palabras, que vuelven una y otra vez. Es una buena lectura para ver el imperfecto y la pasiva.

## En el principio (v. 1-2)

{Au commencement était la Parole}: el verbo va antes del sujeto, para empezar por el tiempo. {était} es imperfecto: describe lo que ya era, sin decir cuándo empezó.

{Elle était au commencement avec Dieu}. El pronombre es {elle}, porque {parole} es femenino en francés.

## Todo fue hecho (v. 3)

{Toutes choses ont été faites par elle}: pasiva en {passé composé}, con el agente {par elle}. {faites} concuerda con {choses}, femenino plural. Después, {rien … n’a été fait}: con {rien}, el verbo lleva {n’}, y {fait} queda en masculino singular.

## La luz (v. 4-5)

{La lumière luit dans les ténèbres}: {luit}, de {luire}, es presente: la luz sigue brillando. {ne l’ont point reçue}: {l’} es {la lumière}, por eso {reçue} lleva {-e}.

## La Palabra hecha carne (v. 14)

{la parole a été faite chair, et elle a habité parmi nous}. {pleine de grâce et de vérité} concuerda con {elle}. {nous avons contemplé sa gloire}: ahora hablan testigos, con «nosotros».`),
  vocab: [
    V('luire', 'luire', 'brillar'),
    V('ténèbres', 'ténèbres', 'tinieblas'),
    V('reçu', 'recevoir', 'recibido'),
    V('chair', 'chair', 'carne'),
    V('plein', 'plein', 'lleno'),
    V('contempler', 'contempler', 'contemplar'),
    V('fils', 'fils', 'hijo'),
    V('unique', 'unique', 'único'),
    V('habiter', 'habiter', 'habitar'),
    V('point', 'point', 'no (con ne)'),
  ],
  rules: [
    { n: '1', text: T('{était} describe; {a été fait} cuenta un hecho en pasiva.') },
    { n: '2', text: T('El pronombre sigue el género de la palabra francesa: {la parole}, {elle}.') },
    { n: '3', text: T('{l’} ante {avoir}: el participio concuerda con la palabra que sustituye.') },
  ],
  notes: [
    { label: T('Palabra y Verbo'), text: T('La Segond traduce «la Palabra» por {la Parole}, femenino. Otras traducciones francesas dicen {le Verbe}, masculino, y entonces el pronombre es {il}. El género viene de la palabra elegida.') },
  ],
  examples: [
    { text: 'et la Parole était avec Dieu, et la Parole était Dieu', gloss: T('Y la Palabra estaba con Dios, y la Palabra era Dios.') },
    { text: 'rien de ce qui a été fait n’a été fait sans elle', gloss: T('Nada de lo que fue hecho fue hecho sin ella.') },
    { text: 'La lumière luit dans les ténèbres, et les ténèbres ne l’ont point reçue', gloss: T('La luz brilla en las tinieblas, y las tinieblas no la recibieron.') },
    { text: 'et nous avons contemplé sa gloire', gloss: T('Y hemos contemplado su gloria.') },
  ],
  tables: [
    { caption: T('Los tiempos del texto'), head: [T('Forma'), T('Tiempo'), T('Versículo')], rows: [['était', T('imperfecto'), '1, 2, 4'], ['ont été faites', T('passé composé, pasiva'), '3'], ['luit', T('presente'), '5'], ['ont reçue', 'passé composé', '5'], ['a habité', 'passé composé', '14']] },
  ],
  exercise: { kind: 'choose', prompt: T('En {ne l’ont point reçue}, ¿por qué {reçue} lleva {-e}?'), options: [T('{les ténèbres} es femenino'), T('el verbo es pasivo'), T('{l’} sustituye a {la lumière}')], answer: 2, explanation: T('Con {avoir}, el participio concuerda con el objeto directo que va antes, no con el sujeto.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa: «La lumière luit dans les ___» («en las tinieblas»).'), answer: 'ténèbres', hint: T('Se usa en plural, y es lo contrario de {lumière}.'), explanation: T('Como «tinieblas» en español, {ténèbres} se usa en general en plural.') },
    { kind: 'choose', prompt: T('¿Qué tiempo es {était} en el versículo 1?'), options: [T('presente'), T('passé simple'), T('imperfecto')], answer: 2, explanation: T('Es de {être}. El {passé simple} sería {fut}, y el presente, {est}.') },
    { kind: 'match', prompt: T('Une el comienzo con el final, como en el texto.'), pairs: [{ a: 'Au commencement', b: 'était la Parole' }, { a: 'et la vie', b: 'était la lumière des hommes' }, { a: 'pleine', b: 'de grâce et de vérité' }], answer: [0, 1, 2], explanation: T('En los versículos 1, 4 y 14, cada parte se completa de una sola de estas maneras en el texto.') },
  ],
};
