import { C, T, V } from '../shared.mts';

export default {
  id: 26,
  title: T('El futuro'),
  subtitle: T('ich werde bleiben; morgen komme ich'),
  section: T('Los verbos'),
  bibleRef: ['PSA.23.6', 'LUK.23.43', 'REV.21.3'],
  body: C(`El futuro se forma con {werden} en presente y el infinitivo al final: {Er wird bei ihnen wohnen} «él habitará con ellos».

## El presente basta

Si una palabra ya indica el tiempo, el alemán se queda con el presente: {Morgen komme ich} «mañana vengo». {werden} aparece más en promesas, predicciones y textos solemnes, y por eso es frecuente en la Biblia.

## Una suposición

{werden} con {wohl} «probablemente» puede hablar del presente: {Er wird wohl schlafen} «estará durmiendo».

## Tres usos de werden

Solo, es «volverse, llegar a ser»: {Es wird Nacht}. Con infinitivo, es futuro: {Es wird regnen} «va a llover». Con participio, es pasiva, tema de la próxima lección. Mira el final de la frase para saber cuál es.

## wollen no es futuro

{Ich will gehen} es «quiero ir»: habla de la voluntad, no del tiempo. En la Biblia de 1912, sin embargo, {ich will} aparece en promesas, donde la voluntad de quien habla ya garantiza lo que vendrá: {ich will euch erquicken} «yo os daré alivio».`),
  vocab: [
    V('regnen', 'regnen', 'llover'),
    V('wohl', 'wohl', 'probablemente; bien'),
    V('erquicken', 'erquicken', 'reanimar, dar alivio'),
    V('das Paradies', 'Paradies', 'paraíso'),
    V('immerdar', 'immerdar', 'para siempre (antiguo)'),
    V('das Volk', 'Volk', 'pueblo'),
    V('die Träne', 'Träne', 'lágrima'),
    V('der Tod', 'Tod', 'muerte'),
    V('versprechen', 'versprechen', 'prometer'),
  ],
  rules: [
    { n: '1', text: T('Futuro: {werden} en segundo lugar + infinitivo al final.') },
    { n: '2', text: T('Con {morgen}, {bald} y palabras así, el presente suele bastar.') },
    { n: '3', text: T('{ich will} es «quiero»; {ich werde} forma el futuro.') },
  ],
  notes: [
    { label: T('mir wird nichts mangeln'), text: T('En el Salmo 23:1, el sujeto es {nichts} «nada», y {mir} es dativo: «a mí nada me faltará». {wird} concuerda con {nichts}.') },
  ],
  examples: [
    { text: 'und ich werde bleiben im Hause des HERRN immerdar', gloss: T('Y permaneceré en la casa del Señor para siempre.') },
    { text: 'Heute wirst du mit mir im Paradiese sein.', gloss: T('Hoy estarás conmigo en el paraíso.') },
    { text: 'und er wird bei ihnen wohnen, und sie werden sein Volk sein', gloss: T('Y él habitará con ellos, y ellos serán su pueblo.') },
    { text: 'Morgen regnet es.', gloss: T('Mañana llueve.') },
  ],
  tables: [
    { caption: T('Tres usos de werden'), head: [T('Con'), T('Ejemplo'), T('Sentido')], rows: [[T('nombre o adjetivo'), 'Es wird Nacht.', T('anochece')], [T('infinitivo'), 'Er wird kommen.', T('él vendrá')], [T('participio'), 'Er wird geliebt.', T('él es amado')]] },
  ],
  exercise: { kind: 'choose', prompt: T('«Él vendrá mañana» es:'), options: [T('Er wird morgen kommt.'), T('Er werdet morgen kommen.'), T('Er wird morgen kommen.')], answer: 2, explanation: T('{er wird} más el infinitivo {kommen} al final.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa con {werden}: «Du ___ mit mir im Paradies sein» («Tú estarás conmigo en el paraíso»).'), answer: 'wirst', hint: T('Presente con {du}; la vocal cambia.'), explanation: T('{du wirst} más {sein} al final forma el futuro.') },
    { kind: 'choose', prompt: T('«Ich will gehen» hoy quiere decir:'), options: [T('Iré mañana'), T('Tengo que ir'), T('Quiero ir')], answer: 2, explanation: T('{will} viene de {wollen} «querer». El futuro sería {ich werde gehen}.') },
    { kind: 'match', prompt: T('Une la frase con lo que expresa el verbo.'), pairs: [{ a: 'Es wird Nacht.', b: T('cambio') }, { a: 'Es wird regnen.', b: T('futuro') }, { a: 'Er wird wohl schlafen.', b: T('suposición') }, { a: 'Er will schlafen.', b: T('voluntad') }], answer: [0, 1, 2, 3], explanation: T('{wohl} convierte la predicción en una suposición sobre ahora.') },
  ],
};
