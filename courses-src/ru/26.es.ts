import { C, T, V } from '../shared.mts';

export default {
  id: 26,
  title: T('Las preposiciones y sus casos'),
  subtitle: T('из дома, с горы, над водою, за нас'),
  section: T('La frase y la traducción'),
  bibleRef: ['JHN.16.28', 'GEN.1.2', 'ROM.8.31', '1CO.15.3'],
  body: C(`Cada preposición pide un caso, y algunas cambian de sentido según el caso.

## Dónde, adónde, de dónde

Las preposiciones van en tríos. Dentro: {в доме} «en la casa», {в дом} «a la casa», {из дома} «de la casa». Encima: {на горе} «en el monte», {на гору} «al monte», {с горы} «del monte». Junto a alguien: {у отца} «en casa del padre», {к отцу} «hasta el padre», {от отца} «de parte del padre».

El {с} que quiere decir «de encima de» pide genitivo; el que quiere decir «con» pide instrumental.

## Posición

{над} «sobre, por encima de», {под} «debajo de», {перед} «delante de» y {между} «entre» piden el instrumental: {над водой} «por encima del agua».

## {за}

Con instrumental, {за} es «detrás de»: {за домом} «detrás de la casa». Con acusativo puede ser «por, a favor de»: {за нас} «por nosotros».

## Otras útiles

Genitivo: {для} «para, en favor de», {после} «después de», {против} «contra». Dativo: {по} «según, por». Acusativo: {про} «sobre, acerca de», más propio del habla diaria. Prepositivo: {при} «junto a, en tiempos de».`),
  vocab: [
    V('из', 'из', 'de dentro de'),
    V('до', 'до', 'hasta'),
    V('для', 'для', 'para, en favor de'),
    V('после', 'после', 'después de'),
    V('против', 'против', 'contra'),
    V('над', 'над', 'por encima de'),
    V('под', 'под', 'debajo de'),
    V('за', 'за', 'detrás de; por'),
    V('по', 'по', 'según, por'),
    V('про', 'про', 'sobre, acerca de'),
    V('гора', 'гора', 'monte'),
    V('грех', 'грех', 'pecado'),
  ],
  rules: [
    { n: '1', text: T('Tríos: {в}, {в}, {из}; {на}, {на}, {с}; {у}, {к}, {от}.') },
    { n: '2', text: T('Posición con {над}, {под}, {перед}, {между}: instrumental.') },
    { n: '3', text: T('{за} + instrumental: «detrás de». {за} + acusativo: «por».') },
  ],
  notes: [
    { label: T('«Sobre» de dos modos'), text: T('{о Боге} y {про Бога} quieren decir casi lo mismo. El caso es distinto: prepositivo tras {о}, acusativo tras {про}.') },
  ],
  examples: [
    { text: 'Я исшел от Отца и пришел в мир', translit: 'Ya isshel ot Ottsa i prishel v mir', gloss: T('Salí del Padre y vine al mundo.') },
    { text: 'Дух Божий носился над водою', translit: 'Dukh Bozhiy nosilsya nad vodoyu', gloss: T('El Espíritu de Dios se movía sobre el agua.') },
    { text: 'Если Бог за нас, кто против нас?', translit: 'Yesli Bog za nas, kto protiv nas?', gloss: T('Si Dios está por nosotros, ¿quién está contra nosotros?') },
    { text: 'Христос умер за грехи наши', translit: 'Khristos umer za grekhi nashi', gloss: T('Cristo murió por nuestros pecados.') },
  ],
  tables: [
    { caption: T('Dónde, adónde, de dónde'), head: [T('Relación'), T('¿Dónde?'), T('¿Adónde?'), T('¿De dónde?')], rows: [[T('dentro'), 'в доме', 'в дом', 'из дома'], [T('encima'), 'на горе', 'на гору', 'с горы'], [T('junto a alguien'), 'у отца', 'к отцу', 'от отца']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Él bajó del monte» se dice «Он сошёл ___».'), options: [T('из горы'), T('на гору'), T('с горы')], answer: 2, explanation: T('El par de {на} para el origen es {с} con genitivo. {из горы} sería «de dentro del monte».') },
  exercises: [
    { kind: 'fill', prompt: T('Completa con {дом}: «Он вышел из ___» («Él salió de la casa»).'), answer: ['дома', 'дому'], hint: T('{из} pide el genitivo.'), explanation: T('El genitivo masculino termina en {-а}: {из дома}. Existe también una variante más rara, {из дому}.') },
    { kind: 'choose', prompt: T('{за домом} quiere decir:'), options: [T('a favor de la casa'), T('dentro de la casa'), T('detrás de la casa')], answer: 2, explanation: T('{домом} es instrumental: con él, {за} indica posición.') },
    { kind: 'match', prompt: T('Une la preposición con su caso.'), pairs: [{ a: 'для', b: T('genitivo') }, { a: 'к', b: T('dativo') }, { a: 'про', b: T('acusativo') }, { a: 'над', b: 'instrumental' }], answer: [0, 1, 2, 3], explanation: T('Guarda cada preposición con un ejemplo: {для нас}, {к отцу}, {про Бога}, {над водой}.') },
  ],
};
