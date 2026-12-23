import { C, T, V } from '../shared.mts';

export default {
  id: 24,
  title: T('Las figuras retóricas'),
  subtitle: T('Eu sou a videira, vós, as varas'),
  section: T('El sentido y las oraciones subordinadas'),
  bibleRef: ['PSA.42.1', 'JHN.15.5', 'MRK.4.41'],
  body: C(`Una figura retórica usa la palabra o la frase de modo menos común para dar fuerza a lo que se dice. La Biblia tiene muchas, sobre todo en la poesía.

## Comparar

La comparación, o símil, lleva una palabra que une los dos lados, como {como}: {ele é forte como um leão} «es fuerte como un león». La metáfora dice que una cosa es otra, sin esa palabra: {Eu sou a videira} «Yo soy la vid».

## Cambiar o dar vida

La metonimia usa un nombre por otro con el que tiene relación: {ler Isaías} «leer a Isaías» es leer su libro. La personificación da acción humana a las cosas: {o vento obedece} «el viento obedece».

## Oponer y exagerar

La antítesis acerca opuestos: {a luz e as trevas} «la luz y las tinieblas». La hipérbole exagera: {chorei rios de lágrimas} «lloré ríos de lágrimas».

## Repetir y omitir

La anáfora repite el comienzo: {tudo crê, tudo espera} «todo lo cree, todo lo espera». La elipsis omite lo que se entiende. En {eu sou a videira, vós, as varas} «yo soy la vid, vosotros los sarmientos», falta {sois}; cuando el verbo ya apareció antes, se llama también zeugma.`),
  vocab: [
    V('comparação', 'comparação', 'comparación, símil'),
    V('metáfora', 'metáfora', 'metáfora'),
    V('antítese', 'antítese', 'antítesis'),
    V('hipérbole', 'hipérbole', 'hipérbole'),
    V('videira', 'videira', 'vid'),
    V('varas', 'vara', 'sarmientos'),
    V('cervo', 'cervo', 'ciervo'),
    V('suspira', 'suspirar', 'suspira'),
    V('lágrima', 'lágrima', 'lágrima'),
  ],
  rules: [
    { n: '1', text: T('Con {como}: comparación. Sin él: metáfora.') },
    { n: '2', text: T('La anáfora repite el comienzo; la elipsis omite lo que se entiende.') },
    { n: '3', text: T('Primero di cuál es la figura; después, qué destaca.') },
  ],
  notes: [
    { label: T('Los dos lados de la comparación'), text: T('En {como o cervo brama} «como el ciervo brama», el salmo compara el deseo del alma con la sed del animal. Pregunta siempre qué tienen en común los dos lados: aquí, la falta que se siente.') },
  ],
  examples: [
    { text: 'Como o cervo brama pelas correntes das águas', gloss: T('Como el ciervo brama por las corrientes de las aguas. Comparación: la palabra «como» une los dos lados.') },
    { text: 'Eu sou a videira, vós, as varas', gloss: T('Yo soy la vid, vosotros los sarmientos. Metáfora; en la segunda parte hay elipsis de «sois».') },
    { text: 'até o vento e o mar lhe obedecem', gloss: T('Hasta el viento y el mar le obedecen. Personificación: el viento y el mar actúan como quien oye una orden.') },
  ],
  tables: [
    { caption: T('Algunas figuras'), head: [T('Figura'), T('Qué hace'), T('Ejemplo')], rows: [[T('comparación'), T('acerca con «como»'), 'forte como um leão'], [T('metáfora'), T('dice que uno es otro'), 'Eu sou a porta.'], [T('metonimia'), T('usa un nombre por otro'), 'ler Isaías'], [T('antítesis'), T('acerca opuestos'), 'luz e trevas'], [T('anáfora'), T('repite el comienzo'), 'tudo crê, tudo espera']] },
  ],
  exercise: { kind: 'choose', prompt: T('{Eu sou a porta} «Yo soy la puerta» es:'), options: [T('metáfora'), T('comparación'), T('hipérbole')], answer: 0, explanation: T('Dice que uno es otro, sin {como}.') },
  exercises: [
    { kind: 'fill', prompt: T('En {vós, as varas}, la forma omitida del verbo {ser} es ___.'), answer: 'sois', hint: T('Presente, con el sujeto {vós}.'), explanation: T('Con {eu} el verbo era {sou}; con {vós} la forma cambia.') },
    { kind: 'choose', prompt: T('¿Qué figura hay en {ele é forte como um leão}?'), options: [T('comparación'), T('metáfora'), T('antítesis')], answer: 0, explanation: T('La palabra {como} aparece y une {ele} con {leão}.') },
    { kind: 'match', prompt: T('Une el ejemplo con la figura.'), pairs: [{ a: 'Tudo crê, tudo espera.', b: T('anáfora') }, { a: 'Chorei rios de lágrimas.', b: T('hipérbole') }, { a: 'O mar ouviu a ordem.', b: T('personificación') }, { a: 'Passou da morte para a vida.', b: T('antítesis') }], answer: [0, 1, 2, 3], explanation: T('Repetición, exageración, acción humana dada a una cosa y acercamiento de opuestos.') },
  ],
};
