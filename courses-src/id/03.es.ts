import { C, T, V } from '../shared.mts';

export default {
  id: 3,
  title: T('Verbos de cada día'),
  subtitle: T('makan, minum, pergi, datang, tidur'),
  section: T('El verbo'),
  bibleRef: ['JHN.11.35', 'MRK.4.39'],
  body: C(`Algunos verbos se usan en su forma simple, sin prefijo: {makan} «comer», {minum} «beber», {pergi} «ir», {datang} «venir», {tidur} «dormir», {duduk} «sentarse», {tahu} «saber», {mau} «querer».

## Una sola forma

{saya makan} es «como», «comí» o «estoy comiendo». {dia makan} es «él come» o «ella comió». Para aclarar el tiempo se añade una palabra: {kemarin} «ayer», {sekarang} «ahora», {besok} «mañana».

## Dos verbos seguidos

{mau}, {bisa} «poder» y {harus} «deber» van antes del otro verbo, sin nada en medio: {saya mau minum} «quiero beber», {dia harus pergi} «él tiene que ir».

## Dar órdenes

El verbo simple ya sirve de orden. El sufijo {-lah} la suaviza y la hace más solemne: {datanglah} «ven». Es la forma preferida de la Biblia.`),
  vocab: [
    V('makan', 'makan', 'comer'),
    V('minum', 'minum', 'beber'),
    V('pergi', 'pergi', 'ir'),
    V('datang', 'datang', 'venir'),
    V('tidur', 'tidur', 'dormir'),
    V('duduk', 'duduk', 'sentarse'),
    V('tahu', 'tahu', 'saber'),
    V('mau', 'mau', 'querer'),
    V('bisa', 'bisa', 'poder'),
    V('harus', 'harus', 'deber'),
    V('kemarin', 'kemarin', 'ayer'),
    V('sekarang', 'sekarang', 'ahora'),
    V('besok', 'besok', 'mañana'),
  ],
  rules: [
    { n: '1', text: T('El verbo tiene una sola forma para todas las personas y tiempos.') },
    { n: '2', text: T('{mau}, {bisa} y {harus} van justo antes del verbo principal.') },
    { n: '3', text: T('Verbo + {-lah} es una orden o invitación solemne.') },
  ],
  notes: [
    { label: T('-lah también destaca'), text: T('Fuera de las órdenes, {-lah} pone el foco en la palabra: {menangislah Yesus} es «Jesús lloró», con peso en el verbo. No marca pasado.') },
  ],
  examples: [
    { text: 'Maka menangislah Yesus.', gloss: T('Y Jesús lloró.') },
    { text: 'Diam! Tenanglah!', gloss: T('¡Calla! ¡Cálmate!') },
    { text: 'Saya mau makan sekarang.', gloss: T('Quiero comer ahora.') },
    { text: 'Dia tidur kemarin.', gloss: T('Él durmió ayer.') },
  ],
  tables: [
    { caption: T('Antes del verbo'), head: [T('Palabra'), T('Ejemplo'), T('Sentido')], rows: [['mau', 'saya mau tidur', T('quiero dormir')], ['bisa', 'saya bisa datang', T('puedo venir')], ['harus', 'saya harus pergi', T('tengo que ir')]] },
  ],
  exercise: { kind: 'choose', prompt: T('«Dia makan kemarin» significa:'), options: [T('él comió ayer'), T('él come ahora'), T('él comerá mañana')], answer: 0, explanation: T('El pasado viene de {kemarin}; el verbo {makan} no cambia.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa con «deber»: «Kamu ___ pergi» («tienes que ir»).'), answer: 'harus', hint: T('Va antes del verbo principal.'), explanation: T('{harus} va directamente antes de {pergi}, sin otra palabra.') },
    { kind: 'choose', prompt: T('¿Qué hace {-lah} en {Tenanglah!}?'), options: [T('hace la orden más solemne'), T('marca el pasado'), T('niega el verbo')], answer: 0, explanation: T('{-lah} suaviza la orden y la hace más solemne. No indica pasado.') },
    { kind: 'match', prompt: T('Une el verbo con su sentido.'), pairs: [{ a: 'datang', b: T('venir') }, { a: 'pergi', b: T('ir') }, { a: 'duduk', b: T('sentarse') }, { a: 'tahu', b: T('saber') }], answer: [0, 1, 2, 3], explanation: T('{datang} y {pergi} son opuestos: uno llega, el otro se va.') },
  ],
};
