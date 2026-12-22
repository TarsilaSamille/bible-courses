import { C, T, V } from '../shared.mts';

export default {
  id: 7,
  title: T('Lectura: el Padrenuestro'),
  subtitle: T('Bapa kami yang di sorga'),
  section: T('Lecturas'),
  bibleRef: ['MAT.6.9-13'],
  body: C(`La oración empieza con {Bapa kami yang di sorga}: «Padre nuestro que estás en el cielo». {kami} es el «nuestro» que no incluye a Dios, y {yang} es nuestro «que».

## Tres peticiones con -lah

{dikuduskanlah nama-Mu} «santificado sea tu nombre». {datanglah Kerajaan-Mu} «venga tu reino». {jadilah kehendak-Mu} «hágase tu voluntad». En todas, {-lah} convierte la palabra en petición solemne, y esa palabra va delante.

## El -Mu con mayúscula

{-mu} unido al nombre es «tu». La mayúscula en {-Mu} muestra que el dueño es Dios: {nama-Mu} «tu nombre», {Kerajaan-Mu} «tu reino».

## Pan y perdón

{Berikanlah kami} «danos» viene de {beri} «dar». {pada hari ini} es «en este día», «hoy». {makanan} es «comida», de {makan} «comer». Después, {ampunilah kami akan kesalahan kami}: «perdónanos nuestras faltas». Aquí {akan} no es futuro: es una preposición, «en cuanto a», «de».`),
  vocab: [
    V('Bapa', 'bapa', 'Padre'),
    V('sorga', 'sorga', 'cielo (morada de Dios)'),
    V('nama', 'nama', 'nombre'),
    V('kerajaan', 'raja', 'reino'),
    V('kehendak', 'kehendak', 'voluntad'),
    V('beri', 'beri', 'dar'),
    V('makanan', 'makan', 'comida'),
    V('ampunilah', 'ampun', '¡perdona!'),
    V('kesalahan', 'salah', 'falta, error'),
    V('hari', 'hari', 'día'),
  ],
  rules: [
    { n: '1', text: T('Verbo + {-lah} al comienzo de la frase es petición u orden solemne.') },
    { n: '2', text: T('{-mu} es «tu»; {-Mu} con mayúscula se refiere a Dios.') },
    { n: '3', text: T('{akan} ante un verbo es futuro; ante un nombre es «de», «en cuanto a».') },
  ],
  notes: [
    { label: T('langit y sorga'), text: T('{langit} es el cielo que se ve; {sorga} es la morada de Dios. Hoy también se escribe {surga}.') },
  ],
  examples: [
    { text: 'Bapa kami yang di sorga', gloss: T('Padre nuestro que estás en el cielo') },
    { text: 'datanglah Kerajaan-Mu', gloss: T('Venga tu reino.') },
    { text: 'lepaskanlah kami dari pada yang jahat', gloss: T('Líbranos del mal.') },
  ],
  tables: [
    { caption: T('Peticiones del Padrenuestro'), head: [T('Indonesio'), T('Raíz'), T('Sentido')], rows: [['dikuduskanlah', T('kudus (santo)'), T('sea santificado')], ['berikanlah', T('beri (dar)'), T('da')], ['ampunilah', T('ampun (perdón)'), T('perdona')]] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Por qué la oración usa {kami} y no {kita}?'), options: [T('porque es más cortés'), T('porque quien escucha es Dios'), T('porque es singular')], answer: 1, explanation: T('{kami} deja fuera a quien escucha, y quien escucha la oración es Dios.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa: «datanglah ___-Mu» («venga tu reino»).'), answer: 'Kerajaan', hint: T('Viene de raja, «rey».'), explanation: T('{kerajaan} es «reino», formado de {raja} «rey».') },
    { kind: 'choose', prompt: T('En {akan kesalahan kami}, {akan} significa:'), options: [T('va a (futuro)'), T('en cuanto a'), T('no')], answer: 1, explanation: T('Le sigue un nombre, {kesalahan}, y no un verbo. Por eso no es futuro.') },
    { kind: 'match', prompt: T('Une la palabra con su raíz.'), pairs: [{ a: 'makanan', b: 'makan' }, { a: 'kerajaan', b: 'raja' }, { a: 'kesalahan', b: 'salah' }, { a: 'berikanlah', b: 'beri' }], answer: [0, 1, 2, 3], explanation: T('Al quitar prefijos y sufijos aparece la raíz, que es lo que trae el diccionario.') },
  ],
};
