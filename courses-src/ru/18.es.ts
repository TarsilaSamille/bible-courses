import { C, T, V } from '../shared.mts';

export default {
  id: 18,
  title: T('Cómo se forman los pares'),
  subtitle: T('делать — сделать, прощать — простить'),
  section: T('El verbo: presente y aspecto'),
  bibleRef: ['MAT.6.12', 'JHN.14.27', 'JHN.4.14'],
  body: C(`Un verbo imperfectivo y su perfectivo forman un par. Hay tres caminos principales.

## Con prefijo

El perfectivo gana una sílaba o letra delante: {делать}, {сделать} «hacer»; {писать}, {написать} «escribir»; {читать}, {прочитать} «leer». No hay manera de adivinar qué prefijo.

## Con otro sufijo

El cambio está en medio de la palabra: {прощать}, {простить} «perdonar»; {получать}, {получить} «recibir»; {спасать}, {спасти} «salvar»; {давать}, {дать} «dar». A menudo el imperfectivo es el más largo.

## Con otra raíz

Algunos pares juntan palabras distintas: {говорить}, {сказать} «decir»; {брать}, {взять} «tomar, coger».

## Verbos sin par

Los verbos de estado suelen tener solo el imperfectivo: {знать} «saber», {иметь} «tener». Unos pocos sirven para los dos aspectos, como {велеть} «mandar».

## El par en la Biblia

En el Padrenuestro, {прости} «perdona» es perfectivo, una petición de acto completo; {прощаем} «perdonamos» es imperfectivo, lo que se hace habitualmente.`),
  vocab: [
    V('прощать', 'прощать', 'perdonar (imperfectivo)'),
    V('простить', 'простить', 'perdonar (perfectivo)'),
    V('спасти', 'спасти', 'salvar (perfectivo)'),
    V('дать', 'дать', 'dar (perfectivo)'),
    V('брать', 'брать', 'tomar (imperfectivo)'),
    V('взять', 'взять', 'tomar (perfectivo)'),
    V('получить', 'получить', 'recibir (perfectivo)'),
    V('долг', 'долг', 'deuda; deber'),
    V('должник', 'должник', 'deudor'),
    V('пить', 'пить', 'beber'),
  ],
  rules: [
    { n: '1', text: T('Aprende el verbo en par: {делать}, {сделать}.') },
    { n: '2', text: T('Tres caminos: prefijo, sufijo, otra raíz.') },
    { n: '3', text: T('Los verbos de estado, como {знать} e {иметь}, suelen quedar solo en imperfectivo.') },
  ],
  notes: [
    { label: T('Las formas de {дать}'), text: T('{дать} es irregular y, por ser perfectivo, habla del futuro: {я дам} «daré», {ты дашь}, {он даст}, {мы дадим}, {вы дадите}, {они дадут}.') },
  ],
  examples: [
    { text: 'и прости нам долги наши, как и мы прощаем должникам нашим', translit: 'i prosti nam dolgi nashi, kak i mɨ proshchayem dolzhnikam nashim', gloss: T('Y perdónanos nuestras deudas, como también nosotros perdonamos a nuestros deudores.') },
    { text: 'не так, как мир дает, Я даю вам', translit: 'ne tak, kak mir dayet, Ya dayu vam', gloss: T('No como el mundo da os la doy yo.') },
    { text: 'воду, которую Я дам ему', translit: 'vodu, kotoruyu Ya dam yemu', gloss: T('El agua que yo le daré.') },
  ],
  tables: [
    { caption: T('Pares frecuentes'), head: [T('Imperfectivo'), T('Perfectivo'), T('Sentido')], rows: [['делать', 'сделать', T('hacer')], ['писать', 'написать', T('escribir')], ['прощать', 'простить', T('perdonar')], ['давать', 'дать', T('dar')], ['спасать', 'спасти', T('salvar')], ['говорить', 'сказать', T('decir')], ['брать', 'взять', T('tomar')]] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Cuál de estos verbos es perfectivo?'), options: [T('дать'), T('давать'), T('брать')], answer: 0, explanation: T('{дать} es el perfectivo de {давать}; el de {брать} es {взять}.') },
  exercises: [
    { kind: 'fill', prompt: T('Escribe el perfectivo de {делать}: ___'), answer: 'сделать', hint: T('El prefijo es una sola consonante.'), explanation: T('{делать} forma el par con el prefijo {с-}.') },
    { kind: 'choose', prompt: T('¿Por qué {мы прощаем} habla de un hábito?'), options: [T('Es imperfectivo, en presente'), T('Es perfectivo, en futuro'), T('Es un infinitivo')], answer: 0, explanation: T('{прощать} es el miembro imperfectivo del par; con él el presente es posible.') },
    { kind: 'match', prompt: T('Une el imperfectivo con el perfectivo.'), pairs: [{ a: 'говорить', b: 'сказать' }, { a: 'брать', b: 'взять' }, { a: 'прощать', b: 'простить' }, { a: 'читать', b: 'прочитать' }], answer: [0, 1, 2, 3], explanation: T('Los dos primeros pares usan otra raíz, el tercero otro sufijo, el último un prefijo.') },
  ],
};
