import { C, T, V } from '../shared.mts';

export default {
  id: 30,
  title: T('Los relativos'),
  subtitle: T('qui, que, dont, où'),
  section: T('Los pronombres'),
  bibleRef: ['JHN.4.14', 'JHN.1.15', 'LUK.15.13', 'JHN.15.3'],
  body: C(`El relativo une dos frases y evita repetir el nombre. La elección entre {qui} y {que} depende de su papel en la segunda frase, no de que sea persona o cosa.

## qui y que

{qui} es el sujeto, y el verbo viene enseguida: {l’homme qui parle} «el hombre que habla». {que} es el objeto directo, y detrás viene otro sujeto: {l’homme que je vois} «el hombre que veo».

{que} pasa a {qu’} ante vocal; {qui} nunca pierde la {i}. En español, los dos son «que».

## dont

Sustituye a {de} + nombre: {l’homme dont je parle} «el hombre de quien hablo», {la femme dont le fils est malade} «la mujer cuyo hijo está enfermo».

## où

Sirve para lugar y también para tiempo: {le pays où il habite} «el país donde vive», {le jour où il est né} «el día en que nació».

## Con otras preposiciones

Persona: preposición + {qui}: {l’ami avec qui je parle}. Cosa: {lequel}, {laquelle}: {la maison dans laquelle il entre}.

## Lo que

{ce qui} es sujeto, {ce que} es objeto: {je crois ce que tu dis} «creo lo que dices».`),
  vocab: [
    V('qui', 'qui', 'que, quien (sujeto)'),
    V('que', 'que', 'que (objeto)'),
    V('dont', 'dont', 'de que, de quien, cuyo'),
    V('lequel', 'lequel', 'el cual'),
    V('pays', 'pays', 'país, tierra'),
    V('éloigné', 'éloigné', 'lejano'),
    V('annoncer', 'annoncer', 'anunciar'),
    V('malade', 'malade', 'enfermo'),
    V('bien', 'bien', 'bien; bienes'),
    V('comprendre', 'comprendre', 'comprender'),
  ],
  rules: [
    { n: '1', text: T('{qui} + verbo; {que} + sujeto + verbo.') },
    { n: '2', text: T('{dont} guarda un {de} escondido.') },
    { n: '3', text: T('{où} para lugar y tiempo.') },
  ],
  notes: [
    { label: T('La concordancia con que'), text: T('Como {que} es un objeto directo antes del verbo, el participio con {avoir} concuerda: {la parole que je vous ai annoncée} (Juan 15.3) lleva {-e} por {parole}.') },
  ],
  examples: [
    { text: 'celui qui boira de l’eau que je lui donnerai n’aura jamais soif', gloss: T('El que beba del agua que yo le daré nunca tendrá sed.') },
    { text: 'C’est celui dont j’ai dit', gloss: T('Es aquel de quien dije.') },
    { text: 'un pays éloigné, où il dissipa son bien', gloss: T('Un país lejano, donde malgastó sus bienes.') },
  ],
  tables: [
    { caption: T('Elegir el relativo'), head: [T('Papel'), T('Forma'), T('Ejemplo')], rows: [[T('sujeto'), 'qui', 'le berger qui parle'], [T('objeto directo'), 'que', 'le berger que je vois'], [T('con de'), 'dont', 'le berger dont je parle'], [T('lugar, tiempo'), 'où', 'le pays où il va'], [T('preposición + persona'), 'à qui, avec qui', 'le berger à qui je parle']] },
  ],
  exercise: { kind: 'choose', prompt: T('Completa: «l’homme ___ parle» («el hombre que habla»).'), options: [T('qui'), T('que'), T('dont')], answer: 0, explanation: T('El verbo viene enseguida, sin otro sujeto: el relativo es el sujeto.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa: «le jour ___ il viendra» («el día en que él venga»).'), answer: 'où', hint: T('Es la misma palabra que se usa para lugar.'), explanation: T('Para tiempo también se usa {où}, con acento. {ou} sin acento es «o».') },
    { kind: 'choose', prompt: T('«El hombre de quien hablo» es:'), options: [T('l’homme dont je parle'), T('l’homme que je parle'), T('l’homme où je parle')], answer: 0, explanation: T('Se dice {parler de quelqu’un}, y {dont} contiene ese {de}.') },
    { kind: 'match', prompt: T('Une el relativo con su papel.'), pairs: [{ a: 'qui', b: T('sujeto') }, { a: 'que', b: T('objeto directo') }, { a: 'dont', b: T('complemento con {de}') }, { a: 'où', b: T('lugar o tiempo') }], answer: [0, 1, 2, 3], explanation: T('Pregunta qué hace el relativo en la segunda frase, y la forma aparece.') },
  ],
};
