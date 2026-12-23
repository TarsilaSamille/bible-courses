import { C, T, V } from '../shared.mts';

export default {
  id: 23,
  title: T('El sentido de las palabras'),
  subtitle: T('luz e trevas, cela e sela'),
  section: T('El sentido y las oraciones subordinadas'),
  bibleRef: ['LUK.15.12', 'LUK.1.35', 'JHN.1.5'],
  body: C(`La semántica estudia el sentido. Las palabras se relacionan por lo que significan y también por el sonido.

## Por el sentido

Los sinónimos tienen un sentido próximo: {alegria} «alegría», {júbilo} «júbilo». Los antónimos tienen sentidos opuestos: {luz} «luz», {trevas} «tinieblas». Un nombre general incluye a los particulares: {animal} «animal» incluye {ovelha} «oveja».

## Por el sonido y la escritura

Los homónimos suenan igual y tienen sentidos distintos. {são} puede ser verbo, «son», o significar «san» o «sano». {cela} «celda» y {sela} «silla de montar» suenan igual, pero se escriben de otro modo. Los parónimos son solo parecidos: {comprimento} es «longitud», {cumprimento} es «saludo».

## Una palabra, varios sentidos

Eso es polisemia. {casa} es un edificio, pero en {casa de Davi} «casa de David» es una familia.

## La ambigüedad

Una frase es ambigua cuando admite dos lecturas. En {Pedro viu o irmão no seu barco} «Pedro vio a su hermano en su barca», ¿de quién es la barca? Para resolverlo, di {no barco do irmão} «en la barca del hermano».`),
  vocab: [
    V('sinônimo', 'sinônimo', 'sinónimo'),
    V('antônimo', 'antônimo', 'antónimo'),
    V('júbilo', 'júbilo', 'júbilo'),
    V('alegria', 'alegria', 'alegría'),
    V('fazenda', 'fazenda', 'hacienda, bienes'),
    V('virtude', 'virtude', 'poder; hoy, virtud'),
    V('varão', 'varão', 'varón'),
    V('ovelha', 'ovelha', 'oveja'),
    V('cumprimento', 'cumprimento', 'saludo; cumplimiento'),
  ],
  rules: [
    { n: '1', text: T('El sinónimo acerca, el antónimo opone.') },
    { n: '2', text: T('El homónimo suena igual; el parónimo suena parecido.') },
    { n: '3', text: T('En un texto antiguo, comprueba si el sentido de la palabra cambió.') },
  ],
  notes: [
    { label: T('Sentido propio y figurado'), text: T('El sentido propio es el básico: {a porta da casa} «la puerta de la casa». El figurado nace del contexto: {a porta da salvação} «la puerta de la salvación». La escuela llama al primero denotación y al segundo connotación.') },
  ],
  examples: [
    { text: 'dá-me a parte da fazenda que me pertence', gloss: T('Dame la parte de la hacienda que me pertenece. Aquí «fazenda» son los bienes de la familia, no una finca.') },
    { text: 'a virtude do Altíssimo te cobrirá com a sua sombra', gloss: T('El poder del Altísimo te cubrirá con su sombra. «Virtude» tiene aquí el sentido antiguo de poder.') },
    { text: 'a luz resplandece nas trevas', gloss: T('La luz resplandece en las tinieblas. «Luz» y «trevas» son antónimos.') },
  ],
  tables: [
    { caption: T('Relaciones entre palabras'), head: [T('Relación'), T('Ejemplo')], rows: [[T('sinónimos'), 'alegria, júbilo'], [T('antónimos'), 'luz, trevas'], [T('homónimos'), 'cela, sela'], [T('parónimos'), 'comprimento, cumprimento'], [T('general y particular'), 'animal, ovelha']] },
  ],
  exercise: { kind: 'choose', prompt: T('En Lucas 15.12, el hijo pide su parte de la {fazenda}. ¿Qué es?'), options: [T('una tela'), T('el gobierno de la casa'), T('los bienes de la familia')], answer: 2, explanation: T('Es el sentido antiguo, de posesiones. Hoy la palabra recuerda una finca rural.') },
  exercises: [
    { kind: 'fill', prompt: T('En Juan 1.5, el antónimo de {luz} es ___.'), answer: 'trevas', hint: T('Suele usarse en plural.'), explanation: T('El versículo opone las dos palabras: {a luz resplandece nas trevas}.') },
    { kind: 'choose', prompt: T('¿Qué frase es ambigua?'), options: [T('Ana falou com Rute sobre a filha de Rute.'), T('Ana falou com Rute sobre a colheita do trigo.'), T('Ana falou com Rute sobre a sua filha.')], answer: 2, explanation: T('{sua} «su» puede indicar a Ana o a Rute, y la frase no dice a cuál.') },
    { kind: 'match', prompt: T('Une el par con la relación.'), pairs: [{ a: 'noite e dia', b: T('antónimos') }, { a: 'alegria e júbilo', b: T('sinónimos') }, { a: 'cela e sela', b: T('homónimos') }, { a: 'cumprimento e comprimento', b: T('parónimos') }], answer: [0, 1, 2, 3], explanation: T('Las dos primeras relaciones son de sentido; las dos últimas, de sonido y escritura.') },
  ],
};
