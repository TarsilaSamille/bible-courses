import { C, T, V } from '../shared.mts';

export default {
  id: 25,
  title: T('Los verbos dar y poder'),
  subtitle: T('dou, dá, dê, dei; posso, pôde, puder'),
  section: T('El verbo: forma y tiempo'),
  bibleRef: ['JHN.10.11', 'JHN.15.5', 'MRK.6.37', 'PHP.4.13'],
  body: C(`Dos verbos cortos, irregulares y llenos de usos.

## dar

Presente: {dou}, {dás}, {dá}, {damos}, {dais}, {dão}. Perfecto: {dei}, {deste}, {deu}, {demos}, {destes}, {deram}. Subjuntivo: {dê}, {deem}. Orden a {vós}: {dai} «dad».

## El acento distingue

{dá} «da» es verbo, {da} «de la» es {de} + {a}. {dê} «dé» es verbo, {de} es preposición.

## Lo que se da

Quien recibe va con {a} o {lhe}: {deu pão aos pobres} «dio pan a los pobres», {deu-lhes pão} «les dio pan». Hay expresiones fijas: {dar fruto}, {dar graças} «dar gracias», {dar à luz} «dar a luz».

## poder

{posso} «puedo», {podes}, {pode}, {podemos}, {podeis}, {podem}. Después va el infinitivo, sin preposición: {ninguém pode servir a dois senhores} «nadie puede servir a dos señores». Dice capacidad o permiso.

## pode y pôde

{pode} es presente, «puede». {pôde}, con sonido cerrado, es pasado, «pudo». El acento es obligatorio.

## poder y puder

{poder} es el infinitivo. {puder} es futuro de subjuntivo, sacado de {puderam}: {quando eu puder} «cuando pueda». Como nombre, {o poder} es «el poder», la fuerza.`),
  vocab: [
    V('dar', 'dar', 'dar'),
    V('poder', 'poder', 'poder'),
    V('pôde', 'poder', 'pudo'),
    V('puder', 'poder', 'pueda (en el futuro)'),
    V('fruto', 'fruto', 'fruto'),
    V('comer', 'comer', 'comer'),
    V('servir', 'servir', 'servir'),
    V('senhor', 'senhor', 'señor'),
    V('pobre', 'pobre', 'pobre'),
    V('ouvidos', 'ouvido', 'oídos'),
  ],
  rules: [
    { n: '1', text: T('{dar} algo {a} alguien: {deu-lhe pão}.') },
    { n: '2', text: T('{poder} + infinitivo, sin preposición.') },
    { n: '3', text: T('{pode} hoy, {pôde} ayer.') },
  ],
  notes: [
    { label: T('Dar ouvidos'), text: T('{dar ouvidos a} es «prestar oídos, hacer caso»: {não deis ouvidos à mentira} «no prestéis oídos a la mentira». {deis} es {vós} en subjuntivo, usado en la prohibición.') },
  ],
  examples: [
    { text: 'o bom Pastor dá a sua vida pelas ovelhas', gloss: T('El buen pastor da su vida por las ovejas.') },
    { text: 'sem mim nada podereis fazer', gloss: T('Sin mí nada podréis hacer.') },
    { text: 'Dai-lhes vós de comer.', gloss: T('Dadles vosotros de comer.') },
    { text: 'Posso todas as coisas naquele que me fortalece.', gloss: T('Todo lo puedo en aquel que me fortalece.') },
  ],
  tables: [
    { caption: T('dar y poder con «él»'), head: [T('Tiempo'), 'dar', 'poder'], rows: [[T('presente'), 'dá', 'pode'], [T('perfecto'), 'deu', 'pôde'], [T('imperfecto'), 'dava', 'podia'], [T('futuro'), 'dará', 'poderá'], [T('presente de subjuntivo'), 'dê', 'possa'], [T('futuro de subjuntivo'), 'der', 'puder'], [T('imperfecto de subjuntivo'), 'desse', 'pudesse']] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Qué frase habla del pasado?'), options: [T('Ele pode ver o rei.'), T('Ele pôde ver o rei.'), T('Ele poderá ver o rei.')], answer: 1, explanation: T('{pôde}, con acento circunflejo, es el perfecto.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa: «Quando eu ___, irei» (poder: «cuando pueda, iré»).'), answer: 'puder', hint: T('Tiempo futuro tras {quando}.'), explanation: T('Es el futuro de subjuntivo, sacado de {puderam}.') },
    { kind: 'choose', prompt: T('En {Que Deus te dê paz}, {dê} es:'), options: [T('preposición'), T('verbo en subjuntivo'), T('verbo en pasado')], answer: 1, explanation: T('El acento y el deseo con {que} muestran el verbo {dar}.') },
    { kind: 'match', prompt: T('Une la expresión con su sentido.'), pairs: [{ a: 'dar à luz', b: T('tener un hijo') }, { a: 'dar graças', b: T('agradecer') }, { a: 'dar fruto', b: T('producir') }, { a: 'dar ouvidos', b: T('hacer caso') }], answer: [0, 1, 2, 3], explanation: T('Con esos nombres {dar} forma un sentido nuevo, que se aprende entero.') },
  ],
};
