import { C, T, V } from '../shared.mts';

export default {
  id: 18,
  title: T('Casos especiales de concordancia'),
  subtitle: T('havia trevas, faz dois anos, são três horas'),
  section: T('La flexión y la concordancia'),
  bibleRef: ['GEN.1.2', 'JHN.14.2', 'MRK.4.36'],
  body: C(`En algunos casos el verbo no sigue la regla simple, porque no hay sujeto o porque es difícil de ver.

## {haver} y {fazer}

En el sentido de existir, {haver} no tiene sujeto y queda en singular: {havia muitos barcos} «había muchos barcos». {existir} tiene sujeto y concuerda: {existiam muitos barcos} «existían muchos barcos». {fazer}, para el tiempo pasado, también queda en singular: {faz dois anos} «hace dos años».

## {ser} en las horas

Concuerda con el número: {é uma hora} «es la una», {são três horas} «son las tres».

## El pronombre {se}

Con verbo transitivo directo forma pasiva, y el verbo concuerda: {abriram-se as portas} «se abrieron las puertas». Con verbo que pide preposición, el sujeto es indeterminado, y el verbo queda en singular: {precisa-se de obreiros} «se necesitan obreros». En español ese verbo no lleva preposición y concuerda.

## La mayoría

{a maioria dos homens creu} «la mayoría de los hombres creyó» concuerda con {maioria}; {a maioria dos homens creram} concuerda con {homens}. Las dos se aceptan.

## En el nombre

{é proibida a entrada} «está prohibida la entrada», con artículo, concuerda. {é proibido entrada}, sin artículo, no varía.`),
  vocab: [
    V('existir', 'existir', 'existir'),
    V('impessoal', 'impessoal', 'impersonal'),
    V('maioria', 'maioria', 'mayoría'),
    V('barco', 'barco', 'barco'),
    V('obreiros', 'obreiro', 'obreros'),
    V('abismo', 'abismo', 'abismo'),
    V('moradas', 'morada', 'moradas'),
    V('porta', 'porta', 'puerta'),
  ],
  rules: [
    { n: '1', text: T('{haver} con el sentido de existir: tercera persona del singular.') },
    { n: '2', text: T('{se} con transitivo directo: el verbo concuerda con el sujeto pasivo.') },
    { n: '3', text: T('{se} con verbo con preposición: verbo en singular.') },
  ],
  notes: [
    { label: T('El auxiliar también queda en singular'), text: T('En la perífrasis con {haver} existencial, el auxiliar no va en plural: {deve haver muitas moradas} «debe de haber muchas moradas», {pode haver dúvidas} «puede haber dudas». Con {existir}, sí: {devem existir muitas moradas}.') },
  ],
  examples: [
    { text: 'havia trevas sobre a face do abismo', gloss: T('Había tinieblas sobre la faz del abismo. «Trevas» es objeto directo de «havia», no sujeto.') },
    { text: 'Na casa de meu Pai há muitas moradas', gloss: T('En la casa de mi Padre hay muchas moradas. Nombre en plural, «há» en singular.') },
    { text: 'havia também com ele outros barquinhos', gloss: T('Había también con él otras barquitas. «Outros barquinhos» es plural, y «havia» queda en singular.') },
  ],
  tables: [
    { caption: T('¿Singular o plural?'), head: [T('Ejemplo'), T('Por qué')], rows: [['Havia dois reis.', T('haver impersonal')], ['Existiam dois reis.', T('sujeto: dois reis')], ['Faz dez anos.', T('tiempo pasado, sin sujeto')], ['São dez horas.', T('ser concuerda con la hora')], ['Abriram-se as portas.', T('sujeto: as portas')], ['Precisa-se de obreiros.', T('sujeto indeterminado')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Completa: «___ dois reis naquela terra» («Había dos reyes en aquella tierra»).'), options: [T('Havia'), T('Haviam'), T('Existia')], answer: 0, explanation: T('{haver} con sentido de existir queda en singular. {existir} pediría el plural.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa con {fazer} en presente: «___ dez anos que ele voltou» («Hace diez años que volvió»).'), answer: 'Faz', hint: T('El verbo no tiene sujeto.'), explanation: T('Para el tiempo pasado, {fazer} es impersonal y queda en singular.') },
    { kind: 'choose', prompt: T('¿Cuál sigue la norma escrita?'), options: [T('Abriram-se as portas.'), T('Abriu-se as portas.'), T('Se abriram as portas.')], answer: 0, explanation: T('{as portas} es el sujeto de la pasiva con {se}, y el pronombre no abre el período.') },
    { kind: 'match', prompt: T('Une la frase con la razón de la concordancia.'), pairs: [{ a: 'Havia muitos discípulos.', b: T('verbo sin sujeto, en singular') }, { a: 'Existiam muitos discípulos.', b: T('verbo que concuerda con el sujeto que va después') }, { a: 'Precisa-se de obreiros.', b: T('sujeto indeterminado con «se»') }, { a: 'São três horas.', b: T('verbo que concuerda con la hora') }], answer: [0, 1, 2, 3], explanation: T('{haver} y {existir} tienen el mismo sentido, pero construcciones distintas.') },
  ],
};
