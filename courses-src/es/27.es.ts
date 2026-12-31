import { C, T, V } from '../shared.mts';

export default {
  id: 27,
  title: T('Los pronombres reflexivos'),
  subtitle: T('me levanto, se llama, amémonos'),
  section: T('Los pronombres'),
  bibleRef: ['LUK.15.18', 'LUK.23.42', 'MRK.1.15', '1JN.4.7'],
  body: C(`El pronombre reflexivo muestra que la acción vuelve a quien la hace: {me lavo}.

## Las formas

{me}, {te}, {se}, {nos}, {os}, {se}. En el diccionario, estos verbos llevan {se} al final: {levantarse}, {llamarse}.

## El lugar

Delante del verbo conjugado: {me levanto}. Al final del infinitivo, del gerundio y de la orden: {quiero levantarme}, {levántate}. El pronombre cambia con la persona, también en el infinitivo.

## El uno al otro

En plural puede ser recíproco: {se aman}. Para que quede claro, se añade {unos a otros}.

## Verbos que piden se

Algunos solo existen así: {arrepentirse}. {acordarse de}, como en {me acuerdo de ti}, es lo mismo que «recordar», que no lleva pronombre ni preposición.

## Con se, otro sentido

{ir} mira al destino; {irse} mira a la partida. {dormir} es el sueño que dura; {dormirse} es el momento en que empieza. {volver} es regresar; {volverse} puede ser girar el cuerpo o cambiar de estado.`),
  vocab: [
    V('levantarse', 'levantarse', 'ponerse de pie'),
    V('llamarse', 'llamarse', 'tener por nombre'),
    V('lavarse', 'lavarse', 'limpiarse con agua'),
    V('arrepentirse', 'arrepentirse', 'sentir pesar por lo hecho y cambiar'),
    V('acordarse', 'acordarse', 'tener en la memoria'),
    V('irse', 'irse', 'marcharse'),
    V('dormirse', 'dormirse', 'empezar a dormir'),
    V('sentarse', 'sentarse', 'ocupar un asiento'),
    V('acercarse', 'acercarse', 'ponerse más cerca'),
    V('evangelio', 'evangelio', 'buena noticia de Jesús'),
  ],
  rules: [
    { n: '1', text: T('{me}, {te}, {se}, {nos}, {os}, {se} siguen a la persona del verbo.') },
    { n: '2', text: T('Delante del verbo conjugado; al final del infinitivo y de la orden.') },
    { n: '3', text: T('{unos a otros} aclara el sentido recíproco.') },
  ],
  notes: [
    { label: T('La letra que cae'), text: T('En la orden de {nosotros}, la {-s} cae ante {nos}: {amemos} + {nos} da {amémonos}. En la de {vosotros} cae la {-d}: {arrepentíos}.') },
  ],
  examples: [
    { text: 'Me levantaré e iré a mi padre', gloss: T('Me pondré en pie y volveré a casa.') },
    { text: 'arrepentíos, y creed en el evangelio', gloss: T('Cambien de vida y confíen en la buena noticia.') },
    { text: 'Amados, amémonos unos a otros', gloss: T('Queridos, que haya cariño entre nosotros.') },
  ],
  tables: [
    { caption: T('levantarse'), head: [T('Persona'), T('Presente'), T('Pretérito')], rows: [['yo', 'me levanto', 'me levanté'], ['tú', 'te levantas', 'te levantaste'], ['él, ella, usted', 'se levanta', 'se levantó'], ['nosotros', 'nos levantamos', 'nos levantamos'], ['vosotros', 'os levantáis', 'os levantasteis'], ['ellos, ustedes', 'se levantan', 'se levantaron']] },
  ],
  exercise: { kind: 'choose', prompt: T('{El niño se durmió} quiere decir que él:'), options: [T('empezó a dormir'), T('dejó de dormir'), T('hizo dormir a otro')], answer: 0, explanation: T('{dormirse} marca el momento en que empieza el sueño.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa: «Yo ___ llamo Juan» (Juan es mi nombre).'), answer: 'me', hint: T('El pronombre es de la misma persona que el verbo.'), explanation: T('Con {yo}, el reflexivo es {me}: {me llamo Juan} es decir el propio nombre.') },
    { kind: 'choose', prompt: T('¿Qué frase es correcta?'), options: [T('Quiero levantarme'), T('Quiero levantarse'), T('Quiero me levanto')], answer: 0, explanation: T('Quien quiere y quien se levanta es «yo», y el pronombre va unido al infinitivo.') },
    { kind: 'match', prompt: T('Une el verbo con su sentido.'), pairs: [{ a: 'ir', b: T('dirigirse a un lugar') }, { a: 'irse', b: T('dejar el lugar') }, { a: 'dormir', b: T('estar en el sueño') }, { a: 'dormirse', b: T('entrar en el sueño') }], answer: [0, 1, 2, 3], explanation: T('El {se} cambia el punto de vista: muestra la partida o el comienzo.') },
  ],
};
