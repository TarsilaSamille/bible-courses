import { C, T, V } from '../shared.mts';

export default {
  id: 15,
  title: T('Contar y medir'),
  subtitle: T('muito pão, muitos pães, um copo de água'),
  section: T('El artículo y el número'),
  bibleRef: ['LUK.15.17', 'MRK.6.43', 'JHN.14.2', 'JHN.1.14'],
  body: C(`Hay cosas que se cuentan, como {peixe} «pez», y cosas que se miden, como {água} y {graça} «gracia».

## Una palabra, dos usos

{pão} puede ser la sustancia o la pieza. En {abundância de pão} «abundancia de pan» es el alimento en general. En {cinco pães} «cinco panes» son unidades. El portugués no pone artículo en el primer caso: {comer pão} «comer pan», {beber água} «beber agua».

## Medida + de

Para medir se usa un nombre de cantidad con {de}: {um copo de água} «un vaso de agua», {um pedaço de pão} «un pedazo de pan», {doze cestos cheios de pedaços} «doce cestos llenos de pedazos». El mismo {de} sigue a {cheio}: {cheio de graça} «lleno de gracia».

## muito, pouco, quanto

Ante nombre, concuerdan: {muita água} «mucha agua», {muitos peixes} «muchos peces», {pouca fé} «poca fe», {Quantos pães tendes?} «¿cuántos panes tenéis?». {um pouco de} no cambia: {um pouco de água} «un poco de agua».

## todo

En Brasil, {todo homem} es «todo hombre, cualquiera», y {toda a terra}, con artículo, es «la tierra entera». {todos os dias} es «todos los días».

## há

Para decir que algo existe se usa {haver} en singular, aun con plural, como «hay»: {há muitas moradas} «hay muchas moradas», {havia dois barcos} «había dos barcos». En el habla de Brasil, {ter} hace ese papel: {tem muita gente aqui} «hay mucha gente aquí».`),
  vocab: [
    V('muito', 'muito', 'mucho'),
    V('pouco', 'pouco', 'poco'),
    V('quanto', 'quanto', 'cuánto'),
    V('cheio', 'cheio', 'lleno'),
    V('copo', 'copo', 'vaso'),
    V('pedaço', 'pedaço', 'pedazo'),
    V('cesto', 'cesto', 'cesto'),
    V('abundância', 'abundância', 'abundancia'),
    V('morada', 'morada', 'morada'),
    V('haver', 'haver', 'haber'),
    V('graça', 'graça', 'gracia'),
  ],
  rules: [
    { n: '1', text: T('{muito}, {pouco} y {quanto} concuerdan con el nombre que sigue.') },
    { n: '2', text: T('Cantidad + {de} + nombre sin artículo: {um copo de água}.') },
    { n: '3', text: T('{haver} «existir» queda en singular: {há}, {havia}, {houve}.') },
  ],
  notes: [
    { label: T('Todo homem en la Almeida'), text: T('Juan 1.9 dice que la luz {alumia a todo homem} «alumbra a todo hombre»: a cada persona, y no «al hombre entero». Pero la Almeida también usa el artículo con el sentido de «cada», como se hace en Portugal: {toda a palavra}, en Mateo 4.4, es «cada palabra».') },
  ],
  examples: [
    { text: 'Quantos trabalhadores de meu pai têm abundância de pão', gloss: T('Cuántos trabajadores de mi padre tienen abundancia de pan.') },
    { text: 'doze cestos cheios de pedaços de pão', gloss: T('Doce cestos llenos de pedazos de pan.') },
    { text: 'Na casa de meu Pai há muitas moradas', gloss: T('En la casa de mi Padre hay muchas moradas.') },
    { text: 'cheio de graça e de verdade', gloss: T('Lleno de gracia y de verdad.') },
  ],
  tables: [
    { caption: T('Contar o medir'), head: [T('Medir'), T('Contar')], rows: [['muito pão', 'muitos pães'], ['pouca água', 'poucas ovelhas'], ['quanta graça!', 'quantos cestos?'], ['um pouco de sal', 'um grão de sal'], ['um copo de água', 'dois copos']] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Qué frase es correcta?'), options: [T('Havia muitas ovelhas no campo.'), T('Haviam muitas ovelhas no campo.'), T('Havia muito ovelhas no campo.')], answer: 0, explanation: T('{haver} «existir» queda en singular, y {muitas} concuerda con {ovelhas}.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa: «Ele tinha ___ fé» (pouco: «tenía poca fe»).'), answer: 'pouca', hint: T('{fé} es femenino.'), explanation: T('Ante nombre, {pouco} concuerda: {pouca fé}.') },
    { kind: 'choose', prompt: T('En Brasil, {toda a cidade} quiere decir:'), options: [T('la ciudad entera'), T('cada ciudad'), T('muchas ciudades')], answer: 0, explanation: T('Con artículo, {todo} en singular es «entero». Sin artículo, {toda cidade} es «cada ciudad».') },
    { kind: 'match', prompt: T('Une la medida con lo que se mide.'), pairs: [{ a: 'um copo', b: T('de agua') }, { a: 'um pedaço', b: T('de pan') }, { a: 'um rebanho', b: T('de ovejas') }, { a: 'uma hora', b: T('de espera') }], answer: [0, 1, 2, 3], explanation: T('Tras la medida va {de} y el nombre sin artículo.') },
  ],
};
