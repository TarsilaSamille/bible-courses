import { C, T, V } from '../shared.mts';

export default {
  id: 3,
  title: T('Sustantivo, artículo y adjetivo'),
  subtitle: T('a luz verdadeira, o bom Pastor'),
  section: T('Las palabras y sus clases'),
  bibleRef: ['JHN.1.9', 'JHN.10.11', 'MAT.5.3-5'],
  body: C(`Estas tres clases van juntas: el sustantivo da el nombre, el artículo lo presenta y el adjetivo lo caracteriza.

## El sustantivo

Nombra seres, cosas, cualidades y acciones: {pastor} «pastor», {luz} «luz», {bondade} «bondad», {choro} «llanto». El común sirve para toda la especie: {homem} «hombre». El propio nombra a un solo ser y lleva mayúscula: {João} «Juan».

## El artículo

El definido señala algo conocido: {o}, {a}, {os}, {as} «el, la, los, las». El indefinido presenta algo aún no identificado: {um}, {uma}, {uns}, {umas} «un, una, unos, unas».

## El adjetivo

Dice cómo es el ser y concuerda con el sustantivo: {a luz verdadeira} «la luz verdadera», {as boas obras} «las buenas obras». En general va después. Con algunos, la posición cambia el sentido, como en español: {um grande homem} es notable; {um homem grande} es de gran tamaño.

## El artículo transforma

Con artículo, otra clase puede volverse sustantivo. En {os mansos herdarão a terra} «los mansos heredarán la tierra», el adjetivo {mansos} nombra personas.`),
  vocab: [
    V('substantivo', 'substantivo', 'sustantivo'),
    V('artigo', 'artigo', 'artículo'),
    V('adjetivo', 'adjetivo', 'adjetivo'),
    V('luz', 'luz', 'luz'),
    V('verdadeira', 'verdadeiro', 'verdadera'),
    V('mansos', 'manso', 'mansos'),
    V('herdar', 'herdar', 'heredar'),
    V('profeta', 'profeta', 'profeta'),
    V('obras', 'obra', 'obras'),
  ],
  rules: [
    { n: '1', text: T('El artículo y el adjetivo toman el género y el número del sustantivo.') },
    { n: '2', text: T('{o}, {a}, {os}, {as}: definido. {um}, {uma}, {uns}, {umas}: indefinido.') },
    { n: '3', text: T('El artículo puede convertir otra palabra en sustantivo.') },
  ],
  notes: [
    { label: T('Masculinos en {-a}'), text: T('{profeta} «profeta», {problema} «problema» y {dia} «día» terminan en {-a}, pero son masculinos: {os maiores profetas} «los mayores profetas», {um problema}. La mujer que profetiza es {a profetisa}.') },
  ],
  examples: [
    { text: 'Ali estava a luz verdadeira', gloss: T('Allí estaba la luz verdadera. «Luz» es sustantivo femenino; «a» y «verdadeira» concuerdan con él.') },
    { text: 'Eu sou o bom Pastor', gloss: T('Yo soy el buen Pastor. El adjetivo «bom» va antes del sustantivo.') },
    { text: 'Bem-aventurados os pobres de espírito', gloss: T('Bienaventurados los pobres de espíritu. «Pobres», con el artículo «os», funciona como sustantivo.') },
  ],
  tables: [
    { caption: T('El artículo'), head: [T('Uso'), T('Definido'), T('Indefinido')], rows: [[T('masculino singular'), 'o homem', 'um homem'], [T('femenino singular'), 'a palavra', 'uma palavra'], [T('masculino plural'), 'os homens', 'uns homens'], [T('femenino plural'), 'as palavras', 'umas palavras']] },
  ],
  exercise: { kind: 'choose', prompt: T('En {a luz verdadeira}, ¿qué palabra es el adjetivo?'), options: [T('verdadeira'), T('luz'), T('a')], answer: 0, explanation: T('{verdadeira} dice cómo es la luz. {luz} es el sustantivo, y {a} es el artículo.') },
  exercises: [
    { kind: 'fill', prompt: T('Pon el artículo definido: «Ouvimos ___ profetas» («Oímos a los profetas»).'), answer: 'os', hint: T('{profeta} termina en {-a}, pero es masculino.'), explanation: T('{profetas} es masculino plural, y el artículo concuerda con él.') },
    { kind: 'choose', prompt: T('En {os mansos herdarão a terra}, {mansos} funciona como:'), options: [T('sustantivo'), T('artículo'), T('verbo')], answer: 0, explanation: T('El artículo {os} hace del adjetivo un nombre de personas.') },
    { kind: 'match', prompt: T('Une la palabra con su clase.'), pairs: [{ a: 'João', b: T('sustantivo propio') }, { a: 'pastor', b: T('sustantivo común') }, { a: 'uma', b: T('artículo indefinido') }, { a: 'verdadeira', b: T('adjetivo') }], answer: [0, 1, 2, 3], explanation: T('El propio nombra a un solo ser; el común sirve para toda la especie.') },
  ],
};
