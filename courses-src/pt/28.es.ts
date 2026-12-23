import { C, T, V } from '../shared.mts';

export default {
  id: 28,
  title: T('El orden de las palabras'),
  subtitle: T('Perto está o Senhor'),
  section: T('La frase'),
  bibleRef: ['GEN.1.1', 'JHN.14.6', 'PHP.4.5', 'MAT.6.11'],
  body: C(`El orden más común es sujeto, verbo, objeto: {O pastor guia as ovelhas} «el pastor guía las ovejas». El final del verbo permite otros órdenes, y la Biblia los usa mucho.

## Verbo antes del sujeto

Es frecuente con verbos de decir y de aparecer: {Disse-lhe Jesus} «le dijo Jesús», {veio um homem} «vino un hombre», {subiam as ondas} «subían las olas». En la narración también: {criou Deus os céus} «creó Dios los cielos». Para hallar el sujeto, pregunta quién actúa y mira con quién concuerda el verbo.

## Empezar por lo que importa

Lugar, tiempo o cualidad pueden abrir la frase: {Perto está o Senhor} «cerca está el Señor». El objeto también: {O pão nosso de cada dia dá-nos hoje} «el pan nuestro de cada día dánoslo hoy». El comienzo gana relieve.

## El final

La información nueva suele quedar al final. {O livro está na mesa} responde a «¿dónde está el libro?». {Na mesa está o livro} responde a «¿qué hay en la mesa?».

## é que, foi quem

Para destacar una parte, la lengua usa {ser}: {Foi Pedro quem falou} «fue Pedro quien habló». En la pregunta, {é que} refuerza: {Onde é que ele está?} «¿dónde está?».

## La coma

No se pone coma entre el sujeto y el verbo, aunque el sujeto sea largo.`),
  vocab: [
    V('perto', 'perto', 'cerca'),
    V('criar', 'criar', 'crear'),
    V('terra', 'terra', 'tierra'),
    V('guiar', 'guiar', 'guiar'),
    V('onda', 'onda', 'ola'),
    V('subir', 'subir', 'subir'),
    V('cair', 'cair', 'caer'),
    V('responder', 'responder', 'responder'),
    V('perguntar', 'perguntar', 'preguntar'),
    V('ficar', 'ficar', 'quedarse'),
  ],
  rules: [
    { n: '1', text: T('Orden común: sujeto, verbo, objeto.') },
    { n: '2', text: T('El verbo concuerda con el sujeto, esté donde esté.') },
    { n: '3', text: T('{Foi} … {quem} destaca a una persona.') },
  ],
  notes: [
    { label: T('El sujeto al final'), text: T('Con el sujeto al final es fácil olvidar el plural. La norma pide {Vieram dois homens} «vinieron dos hombres», y no {Veio dois homens}, aunque lo segundo se oiga en el habla.') },
  ],
  examples: [
    { text: 'No princípio, criou Deus os céus e a terra.', gloss: T('En el principio creó Dios los cielos y la tierra.') },
    { text: 'Perto está o Senhor.', gloss: T('Cerca está el Señor.') },
    { text: 'Disse-lhe Jesus: Eu sou o caminho', gloss: T('Le dijo Jesús: Yo soy el camino.') },
  ],
  tables: [
    { caption: T('La misma idea, otro énfasis'), head: [T('Frase'), T('Qué se destaca')], rows: [['Deus criou a terra.', T('orden común')], ['No princípio, criou Deus a terra.', T('el tiempo')], ['Foi Deus quem criou a terra.', T('quién actuó')], ['Foi a terra que Deus criou.', T('qué fue creado')]] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Cuál es el sujeto de {Chamou o rei os servos}?'), options: [T('os servos'), T('o rei'), T('chamou')], answer: 1, explanation: T('{Chamou} está en singular y concuerda con {o rei}.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa con {vir} en perfecto: «Ontem ___ três homens».'), answer: 'vieram', hint: T('El sujeto está al final.'), explanation: T('El verbo concuerda con {três homens}, aunque vaya antes.') },
    { kind: 'choose', prompt: T('¿Qué frase destaca quién actuó?'), options: [T('Foi ontem que Maria viu Jesus.'), T('Foi Maria quem viu Jesus.'), T('Maria viu Jesus ontem.')], answer: 1, explanation: T('{Foi} pone de relieve lo que viene enseguida: {Maria}.') },
    { kind: 'match', prompt: T('Une la pregunta con la respuesta natural.'), pairs: [{ a: 'Onde está o rei?', b: 'O rei está no templo.' }, { a: 'Quem chegou?', b: 'Chegou o pastor.' }, { a: 'Quando veio o rei?', b: 'O rei veio ontem.' }], answer: [0, 1, 2], explanation: T('La información pedida suele quedar al final de la respuesta.') },
  ],
};
