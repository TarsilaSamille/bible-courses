import { C, T, V } from '../shared.mts';

export default {
  id: 2,
  title: T('La frase simple y el orden'),
  subtitle: T('sujeto, verbo, objeto; adalah'),
  section: T('La frase'),
  bibleRef: ['GEN.1.1', 'GEN.1.4', 'MAT.5.14'],
  body: C(`El orden normal es como en español: sujeto, verbo, objeto. {Allah menciptakan langit} es «Dios creó el cielo».

## Lo que no existe

No hay artículo, género ni conjugación. {buku} puede ser «libro», «un libro» o «el libro»; decide el contexto. El verbo queda igual para todas las personas y todos los tiempos.

## Frases sin verbo «ser»

Con un adjetivo no se pone nada en medio: {terang itu baik} es, palabra por palabra, «luz esa buena», es decir, «la luz es buena». Entre dos nombres se puede poner {adalah} «es»: {Yesus adalah Tuhan} «Jesús es el Señor». En la conversación {adalah} suele omitirse.

## Primero el nombre, después lo que lo describe

El adjetivo, el dueño y el demostrativo van después del nombre: {rumah besar} «casa grande», {rumah saya} «mi casa», {rumah ini} «esta casa», {rumah itu} «aquella casa». {itu} también hace el papel de nuestro artículo «el» cuando la cosa ya es conocida.`),
  vocab: [
    V('Allah', 'allah', 'Dios'),
    V('menciptakan', 'cipta', 'crear'),
    V('langit', 'langit', 'cielo'),
    V('bumi', 'bumi', 'tierra'),
    V('terang', 'terang', 'luz'),
    V('baik', 'baik', 'bueno'),
    V('adalah', 'adalah', 'es (entre nombres)'),
    V('rumah', 'rumah', 'casa'),
    V('besar', 'besar', 'grande'),
    V('ini', 'ini', 'este, esto'),
    V('itu', 'itu', 'ese, aquel; el'),
    V('buku', 'buku', 'libro'),
  ],
  rules: [
    { n: '1', text: T('Orden: sujeto, verbo, objeto.') },
    { n: '2', text: T('Lo que describe va después: nombre + adjetivo + {ini} o {itu}.') },
    { n: '3', text: T('{adalah} une dos nombres; no se usa ante un adjetivo.') },
  ],
  notes: [
    { label: T('Allah y Tuhan'), text: T('Las Biblias indonesias usan {Allah} para «Dios» y {Tuhan} para «Señor». Ambas son palabras corrientes entre los cristianos del país.') },
  ],
  examples: [
    { text: 'Pada mulanya Allah menciptakan langit dan bumi.', gloss: T('En el principio creó Dios los cielos y la tierra.') },
    { text: 'Allah melihat bahwa terang itu baik', gloss: T('Vio Dios que la luz era buena.') },
    { text: 'Rumah saya besar.', gloss: T('Mi casa es grande.') },
  ],
  tables: [
    { caption: T('Después del nombre'), head: [T('Indonesio'), T('Sentido')], rows: [['rumah besar', T('casa grande')], ['rumah saya', T('mi casa')], ['rumah ini', T('esta casa')], ['rumah besar itu', T('aquella casa grande')]] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Cómo se dice «este libro»?'), options: [T('ini buku'), T('buku adalah ini'), T('buku ini')], answer: 2, explanation: T('El demostrativo va después del nombre. {ini buku} es una frase: «esto es un libro».') },
  exercises: [
    { kind: 'fill', prompt: T('Completa: «Allah ___ langit dan bumi» («Dios creó los cielos y la tierra»).'), answer: 'menciptakan', hint: T('Es el verbo de Génesis 1:1.'), explanation: T('El verbo va entre el sujeto y el objeto y no lleva marca de pasado.') },
    { kind: 'choose', prompt: T('¿Qué frase no lleva {adalah}?'), options: [T('«Jesús es el Señor»'), T('«David es rey»'), T('«La casa es grande»')], answer: 2, explanation: T('«Grande» es adjetivo: {rumah itu besar}. {adalah} solo une nombre con nombre.') },
    { kind: 'match', prompt: T('Une la palabra con su sentido.'), pairs: [{ a: 'langit', b: T('cielo') }, { a: 'bumi', b: T('tierra') }, { a: 'terang', b: T('luz') }, { a: 'rumah', b: T('casa') }], answer: [0, 1, 2, 3], explanation: T('Las tres primeras aparecen en Génesis 1.') },
  ],
};
