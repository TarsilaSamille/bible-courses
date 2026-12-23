import { C, T, V } from '../shared.mts';

export default {
  id: 15,
  title: T('El presente: dos conjugaciones'),
  subtitle: T('читаю, читаешь; говорю, говоришь'),
  section: T('El verbo: presente y aspecto'),
  bibleRef: ['JHN.21.16', 'MAT.7.8', '1CO.13.5'],
  body: C(`El infinitivo ruso suele terminar en {-ть}: {читать} «leer», {говорить} «hablar». En presente, el final dice la persona, y hay dos modelos.

## Primera conjugación

La vocal es {е}: {я читаю}, {ты читаешь}, {он читает}, {мы читаем}, {вы читаете}, {они читают}. Con el acento en el final, {е} pasa a {ё}: {он живёт} «él vive», {он даёт} «él da».

## Segunda conjugación

La vocal es {и}: {я говорю}, {ты говоришь}, {он говорит}, {мы говорим}, {вы говорите}, {они говорят}. «Ellos» tiene {-ят} o {-ат}, y no {-ют}.

## La consonante que cambia

En la segunda, algunos verbos cambian la consonante solo en «yo»: {любить}, {я люблю}, {ты любишь}; {видеть}, {я вижу}, {ты видишь}; {просить} «pedir», {я прошу}, {ты просишь}. En la primera, {писать} «escribir» cambia en todas las personas: {я пишу}, {ты пишешь}.

## Un solo presente

{я читаю} vale por «leo» y por «estoy leyendo». El pronombre suele aparecer, pero puede faltar cuando el final basta.`),
  vocab: [
    V('говорить', 'говорить', 'hablar, decir'),
    V('писать', 'писать', 'escribir'),
    V('просить', 'просить', 'pedir'),
    V('искать', 'искать', 'buscar'),
    V('получать', 'получать', 'recibir'),
    V('слышать', 'слышать', 'oír'),
    V('делать', 'делать', 'hacer'),
    V('понимать', 'понимать', 'entender'),
    V('думать', 'думать', 'pensar'),
    V('так', 'так', 'así; sí (antiguo)'),
  ],
  rules: [
    { n: '1', text: T('Primera: {-ешь}, {-ет}, {-ем}, {-ете}, {-ют} o {-ут}.') },
    { n: '2', text: T('Segunda: {-ишь}, {-ит}, {-им}, {-ите}, {-ят} o {-ат}.') },
    { n: '3', text: T('«Yo» termina en {-ю} o {-у} en las dos.') },
  ],
  notes: [
    { label: T('El infinitivo no basta'), text: T('Muchos verbos en {-ить} son de la segunda, pero el infinitivo puede engañar: {жить} «vivir» hace {живу}, {живёшь}. Memoriza cada verbo con «yo» y «tú».') },
  ],
  examples: [
    { text: 'Ты знаешь, что я люблю Тебя', translit: 'Tɨ znayesh’, chto ya lyublyu Tebya', gloss: T('Tú sabes que te amo.') },
    { text: 'всякий просящий получает, и ищущий находит', translit: 'vsyakiy prosyashchiy poluchayet, i ishchushchiy nakhodit', gloss: T('Todo el que pide recibe, y el que busca encuentra.') },
    { text: 'не ищет своего', translit: 'ne ishchet svoyego', gloss: T('No busca lo suyo.') },
  ],
  tables: [
    { caption: T('El presente'), head: [T('Persona'), 'читать', 'жить', 'говорить', 'любить'], rows: [['я', 'читаю', 'живу', 'говорю', 'люблю'], ['ты', 'читаешь', 'живёшь', 'говоришь', 'любишь'], ['он, она', 'читает', 'живёт', 'говорит', 'любит'], ['мы', 'читаем', 'живём', 'говорим', 'любим'], ['вы', 'читаете', 'живёте', 'говорите', 'любите'], ['они', 'читают', 'живут', 'говорят', 'любят']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Leemos» es:'), options: [T('мы читаем'), T('мы читаете'), T('мы читают')], answer: 0, explanation: T('«Nosotros» termina en {-ем} en la primera conjugación.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa con {говорить}: «они ___» («ellos hablan»).'), answer: 'говорят', hint: T('Segunda conjugación.'), explanation: T('En la segunda, «ellos» termina en {-ят}.') },
    { kind: 'choose', prompt: T('«Yo veo» es:'), options: [T('я вижу'), T('я видю'), T('я видит')], answer: 0, explanation: T('{видеть} cambia {д} por {ж} solo en «yo».') },
    { kind: 'match', prompt: T('Une el verbo con la persona.'), pairs: [{ a: 'знаю', b: 'я' }, { a: 'знаешь', b: 'ты' }, { a: 'знает', b: 'он' }, { a: 'знают', b: 'они' }], answer: [0, 1, 2, 3], explanation: T('El final del verbo muestra quién actúa.') },
  ],
};
