import { C, T, V } from '../shared.mts';

export default {
  id: 31,
  title: T('Lectura: la carta de Santiago'),
  subtitle: T('hendaklah, janganlah, iman dan perbuatan'),
  section: T('Lecturas'),
  bibleRef: ['JAS.1.2-3', 'JAS.1.19', 'JAS.1.22', 'JAS.2.17'],
  body: C(`Santiago da consejos, y por eso reúne todas las formas de mandar.

## Invitación con -lah

{anggaplah sebagai suatu kebahagiaan} «consideradlo motivo de alegría». {anggap} es «considerar», sin {meN-} porque es orden. {berbagai-bagai} «de varias clases» es una forma repetida.

## hendaklah

En 1:19, {hendaklah} es «que sea, debe»: cada uno debe ser {cepat untuk mendengar} «pronto para oír» y {lambat untuk berkata-kata} «lento para hablar». {untuk} une el adjetivo con el verbo.

## Hacer, y no solo oír

En 1:22 el consejo es {hendaklah kamu menjadi pelaku firman} «sed hacedores de la palabra». {pelaku} es «quien hace», de {laku}, con {pe-}. La oposición viene con {hanya} «solo».

## Fe y obras

{iman} es «fe» y {perbuatan} es «obra», de {buat} «hacer», con {per-…-an}. El curso termina donde Santiago insiste: saber la regla es bueno, usarla es mejor. Abre un capítulo en la Terjemahan Baru y lee.`),
  vocab: [
    V('anggaplah', 'anggap', '¡considerad!'),
    V('kebahagiaan', 'bahagia', 'felicidad, alegría'),
    V('pencobaan', 'coba', 'prueba, tentación'),
    V('ketekunan', 'tekun', 'perseverancia'),
    V('lambat', 'lambat', 'lento'),
    V('pelaku', 'laku', 'quien hace, hacedor'),
    V('perbuatan', 'buat', 'obra, acción'),
    V('ujian', 'uji', 'prueba'),
    V('menghasilkan', 'hasil', 'producir'),
  ],
  rules: [
    { n: '1', text: T('Orden con objeto: raíz + {-lah}, sin {meN-}.') },
    { n: '2', text: T('{hendaklah} aconseja; {janganlah} prohíbe.') },
    { n: '3', text: T('Adjetivo + {untuk} + verbo: «pronto para oír».') },
  ],
  notes: [
    { label: T('Sigue leyendo'), text: T('Elige textos de frases cortas, como Juan, 1 Juan y los Salmos. Busca en el diccionario la raíz de cada palabra nueva.') },
  ],
  examples: [
    { text: 'ujian terhadap imanmu itu menghasilkan ketekunan', gloss: T('La prueba de vuestra fe produce perseverancia.') },
    { text: 'anggaplah sebagai suatu kebahagiaan', gloss: T('Consideradlo motivo de alegría.') },
    { text: 'Hendaklah kita saling mengasihi.', gloss: T('Amémonos unos a otros.') },
  ],
  tables: [
    { caption: T('Formas de mandar en Santiago'), head: [T('Forma'), T('Fuerza'), T('Ejemplo')], rows: [['-lah', T('orden o invitación'), 'anggaplah'], ['hendaklah', T('consejo'), 'hendaklah cepat untuk mendengar'], ['janganlah', T('prohibición'), 'janganlah bersumpah']] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Por qué se dice {anggaplah} y no la forma con {meN-}?'), options: [T('porque es pasado'), T('porque es una orden con objeto'), T('porque es un nombre')], answer: 1, explanation: T('En la orden con objeto, el verbo pierde {meN-}.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa con la forma en -lah de Santiago 1:19: «setiap orang ___ cepat untuk mendengar» («cada uno debe ser pronto para oír»).'), answer: 'hendaklah', hint: T('«Que sea, debe».'), explanation: T('{hendaklah} aconseja con seriedad, sin el tono seco de la orden.') },
    { kind: 'choose', prompt: T('{perbuatan} es:'), options: [T('quien hace'), T('obra, lo que se hace'), T('fe')], answer: 1, explanation: T('{per-…-an} da la acción o el resultado. Quien hace es {pelaku}.') },
    { kind: 'match', prompt: T('Une el nombre con su raíz.'), pairs: [{ a: 'pencobaan', b: 'coba' }, { a: 'ketekunan', b: 'tekun' }, { a: 'perbuatan', b: 'buat' }, { a: 'kebahagiaan', b: 'bahagia' }], answer: [0, 1, 2, 3], explanation: T('Reconocer el molde es el camino más corto al diccionario.') },
  ],
};
