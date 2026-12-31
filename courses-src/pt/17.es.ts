import { C, T, V } from '../shared.mts';

export default {
  id: 17,
  title: T('Los otros pronombres'),
  subtitle: T('meu, teu, seu; este, aquele; alguém; cujo'),
  section: T('Los pronombres'),
  bibleRef: ['JHN.1.6', 'JHN.14.1', 'LUK.15.24', 'JHN.1.12', '1CO.13.7'],
  body: C(`Hay pronombres que dicen de quién es, cuál es y quién es, sin repetir el nombre.

## Los posesivos

{meu} «mi, mío», {teu} «tu, tuyo», {seu} «su, suyo», {nosso}, {vosso} «vuestro», {seu}. Concuerdan con la cosa poseída, también en género: {meu pai} «mi padre», {minha casa} «mi casa», {vossos filhos} «vuestros hijos». En Brasil el artículo delante es libre, cosa que el español no hace: {minha casa} o {a minha casa}. Portugal suele ponerlo.

## seu o dele

{seu} puede ser «de él», «de ella», «de ellos» o «de usted». Para aclarar se usa {dele}, {dela}, {deles}, {delas} después del nombre: {a casa dela} «la casa de ella».

## este, esse, aquele

En la norma, {este} señala lo cercano a quien habla, {esse} lo cercano a quien escucha, {aquele} lo lejano a los dos. {isto}, {isso}, {aquilo} «esto, eso, aquello» no llevan nombre al lado. Se unen a {de} y {em}: {deste} «de este», {nesse} «en ese». Con {a} solo se unen {aquele}, {aquela} y {aquilo}: {àquele} «a aquel».

## Los indefinidos

{alguém} «alguien» y {ninguém} «nadie» son para personas; {algo} y {nada}, para cosas. {cada} no cambia. {tudo} «todo» va solo: {tudo sofre} «todo lo sufre»; {todo} acompaña a un nombre.

## Los relativos

{que} es el más usado. {quem}, con preposición, es para personas: {de quem eu dizia} «de quien yo decía». {cujo} es «cuyo», y concuerda con lo que sigue: {cujo nome}, {cuja filha} «cuya hija».`),
  vocab: [
    V('meu', 'meu', 'mi, mío'),
    V('vosso', 'vosso', 'vuestro'),
    V('seu', 'seu', 'su, suyo'),
    V('este', 'este', 'este'),
    V('aquele', 'aquele', 'aquel'),
    V('alguém', 'alguém', 'alguien'),
    V('tudo', 'tudo', 'todo'),
    V('cada', 'cada', 'cada'),
    V('cujo', 'cujo', 'cuyo'),
    V('varão', 'varão', 'varón'),
  ],
  rules: [
    { n: '1', text: T('El posesivo concuerda con la cosa poseída, no con el dueño.') },
    { n: '2', text: T('{este} cerca de mí, {esse} cerca de ti, {aquele} lejos de nosotros.') },
    { n: '3', text: T('Tras {cujo} va el nombre, sin artículo.') },
  ],
  notes: [
    { label: T('En el habla'), text: T('En Brasil la conversación mezcla {este} y {esse}, y {cujo} casi no se oye. Para leer la Biblia, la distinción y {cujo} siguen siendo útiles.') },
  ],
  examples: [
    { text: 'Houve um homem enviado de Deus, cujo nome era João.', gloss: T('Hubo un hombre enviado de Dios, cuyo nombre era Juan.') },
    { text: 'Não se turbe o vosso coração', gloss: T('No se turbe vuestro corazón.') },
    { text: 'este meu filho estava morto e reviveu', gloss: T('Este hijo mío estaba muerto y revivió.') },
    { text: 'tudo sofre, tudo crê, tudo espera, tudo suporta', gloss: T('Todo lo sufre, todo lo cree, todo lo espera, todo lo soporta.') },
  ],
  tables: [
    { caption: T('Los posesivos'), head: [T('Dueño'), T('Masculino'), T('Femenino'), 'Plural'], rows: [['eu', 'meu', 'minha', 'meus, minhas'], ['tu', 'teu', 'tua', 'teus, tuas'], ['ele, ela, você', 'seu', 'sua', 'seus, suas'], ['nós', 'nosso', 'nossa', 'nossos, nossas'], ['vós', 'vosso', 'vossa', 'vossos, vossas'], ['eles, elas, vocês', 'seu', 'sua', 'seus, suas']] },
  ],
  exercise: { kind: 'choose', prompt: T('João habla del libro de Maria. ¿Qué frase no deja duda?'), options: [T('João leu o seu livro.'), T('João leu o livro dele.'), T('João leu o livro dela.')], answer: 2, explanation: T('{dela} solo puede ser de una mujer. {seu} podría ser del propio João o de {você}.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa: «uma mulher ___ filha era doente» (posesión: «una mujer cuya hija estaba enferma»).'), answer: 'cuja', hint: T('Haz que concuerde con {filha}.'), explanation: T('{cujo} concuerda con lo poseído, y {filha} es femenino.') },
    { kind: 'choose', prompt: T('¿Qué frase usa bien {tudo} o {todo}?'), options: [T('Deus fez tudo homem.'), T('Deus fez tudos os homens.'), T('Deus fez tudo.')], answer: 2, explanation: T('{tudo} va solo y no cambia. Con nombre se usa {todo}: {todo homem}, {todos os homens}.') },
    { kind: 'match', prompt: T('Une la forma con sus partes.'), pairs: [{ a: 'deste', b: 'de + este' }, { a: 'naquele', b: 'em + aquele' }, { a: 'àquele', b: 'a + aquele' }, { a: 'nisso', b: 'em + isso' }], answer: [0, 1, 2, 3], explanation: T('El demostrativo se une a la preposición, como el artículo.') },
  ],
};
