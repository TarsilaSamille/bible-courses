import { C, T, V } from '../shared.mts';

export default {
  id: 4,
  title: T('El acento de la palabra'),
  subtitle: T('мука́ и му́ка, слова́ и сло́ва'),
  section: T('La escritura y los sonidos'),
  bibleRef: ['MAT.24.35', 'PSA.22.3'],
  body: C(`El acento ruso es la sílaba dicha con más fuerza. Puede caer en cualquier sílaba, y los libros corrientes no lo marcan. Aquí el signo ´ aparece solo para mostrar dónde está.

## El acento distingue palabras

{за́мок} (zámok) es «castillo»; {замо́к} (zamók) es «candado». {му́ка} (múka) es «tormento»; {мука́} (muká) es «harina». {уже́} (uzhé) es «ya»; {у́же} (úzhe) es «más estrecho». Al leer, la frase lo resuelve.

## El acento se mueve

Cuando la palabra cambia de forma, el acento puede cambiar de lugar: {рука́} (ruká) «mano», {ру́ки} (rúki) «manos»; {душа́} (dushá) «alma», {ду́шу} (dúshu) como objeto de la frase. Con {слово} (slovo) la diferencia es solo esa: {сло́ва} (slóva) «de la palabra», {слова́} (slová) «palabras».

## La letra {ё}

{Ё} lleva casi siempre el acento. Muchos libros, y también la Biblia Sinodal, la traducción rusa clásica, imprimen {е} en lugar de {ё}: {ее} es {её} (yeyo) «de ella», {еще} es {ещё} (yeshchyo) «todavía», {моё} (moyo) aparece como {мое} «mi».

Al aprender una palabra nueva, escúchala y guarda el acento junto con ella.`),
  vocab: [
    V('замок', 'замок', 'castillo; candado'),
    V('мука', 'мука', 'harina; tormento'),
    V('уже', 'уже', 'ya'),
    V('ещё', 'ещё', 'todavía'),
    V('её', 'её', 'de ella'),
    V('небо', 'небо', 'cielo'),
    V('нога', 'нога', 'pie, pierna'),
    V('голова', 'голова', 'cabeza'),
    V('сердце', 'сердце', 'corazón'),
    V('и', 'и', 'y'),
  ],
  rules: [
    { n: '1', text: T('El acento puede caer en cualquier sílaba y los libros corrientes no lo marcan.') },
    { n: '2', text: T('Puede cambiar de lugar de una forma a otra: {рука́}, {ру́ки}.') },
    { n: '3', text: T('Donde el libro imprime {е}, la palabra puede tener {ё}: {ее} es {её}.') },
  ],
  notes: [
    { label: T('Acento y vocal débil'), text: T('El acento decide qué vocales suenan claras. En {во́ды} «aguas» la {о} es clara; en {вода́} «agua» suena como una a débil.') },
  ],
  examples: [
    { text: 'слова Мои не прейдут', translit: 'slova Moi ne preydut', gloss: T('Mis palabras no pasarán.') },
    { text: 'подкрепляет душу мою', translit: 'podkreplyayet dushu moyu', gloss: T('Fortalece mi alma.') },
    { text: 'Она уже там.', translit: 'Ona uzhe tam.', gloss: T('Ella ya está allí.') },
  ],
  tables: [
    { caption: T('El acento que se mueve'), head: ['Singular', 'Plural', T('Sentido')], rows: [['рука́', 'ру́ки', T('mano')], ['нога́', 'но́ги', T('pie')], ['голова́', 'го́ловы', T('cabeza')], ['сло́во', 'слова́', T('palabra')], ['мо́ре', 'моря́', T('mar')]] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Qué significa {замо́к}, con el acento en la {о}?'), options: [T('castillo'), T('candado'), T('rincón')], answer: 1, explanation: T('«Castillo» es {за́мок}, con el acento en la primera sílaba.') },
  exercises: [
    { kind: 'fill', prompt: T('La Biblia imprime {еще} «todavía». Escribe la palabra con la letra ё: ___'), answer: 'ещё', hint: T('{Ё} lleva el acento, y aquí el acento está al final.'), explanation: T('La {е} final esconde una {ё}, que lleva el acento.') },
    { kind: 'choose', prompt: T('{слова́}, con el acento al final, es:'), options: [T('«de la palabra»'), T('«palabras»'), T('«gloria»')], answer: 1, explanation: T('«De la palabra» es {сло́ва}, con el acento al comienzo.') },
    { kind: 'match', prompt: T('Une la palabra con su sentido, mirando el acento.'), pairs: [{ a: 'му́ка', b: T('tormento') }, { a: 'мука́', b: T('harina') }, { a: 'уже́', b: T('ya') }, { a: 'у́же', b: T('más estrecho') }], answer: [0, 1, 2, 3], explanation: T('Las letras son iguales; solo cambia la sílaba fuerte.') },
  ],
};
