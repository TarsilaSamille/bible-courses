import { C, T, V } from '../shared.mts';

export default {
  id: 31,
  section: T('Lectura'),
  title: T('La carta de Santiago'),
  subtitle: T('consejos, órdenes y prohibiciones: -lah, hendaklah y jangan'),
  body: C(`## Una carta de consejos

{Yakobus} (Santiago) está hecha casi toda de consejos prácticos: cómo enfrentar las pruebas, cómo hablar, cómo tratar a los pobres, cómo mostrar la fe con obras. Por eso la TB usa en ella, más que en ninguna otra carta, las formas indonesias de pedir, ordenar y prohibir. Esta lección lee el capítulo 1 con esas formas en la mano.

## Tres maneras de pedir

El indonesio tiene tres escalones para decirle a alguien qué hacer:

- **El verbo con {-lah}**: el sufijo {-lah} convierte el verbo en una orden clara. Santiago abre con {anggaplah} «tened por» (v. 2), luego {biarkanlah} «dejad» (v. 4) e {ingatlah} «acordaos» (v. 19).
- **{hendaklah} + verbo**: un consejo firme, más formal, como «conviene que». En {hendaklah ia memintakannya kepada Allah} (v. 5), quien tiene falta de sabiduría «pídala a Dios». En {hendaklah kamu menjadi pelaku firman} (v. 22), «sed hacedores de la palabra».
- **{jangan} o {janganlah}**: la prohibición, «no». {janganlah sesat} (v. 16) es «no os engañéis».

El verbo en sí no cambia: quien lleva la orden es {-lah}, {hendaklah} o {jangan}.

## Condición y finalidad

Los consejos van atados a condiciones y propósitos, y la TB los marca con palabras propias:

- {apabila} y {jika} «si, cuando»: {apabila kamu jatuh ke dalam berbagai-bagai pencobaan} (v. 2). {jika} es más corto y común; {apabila} suena más formal.
- {supaya} «para que»: la paciencia debe dar fruto {supaya kamu menjadi sempurna} (v. 4).
- {sebab} «porque»: {sebab kamu tahu} (v. 3).

## Sustantivos hechos de verbos y adjetivos

Santiago habla de cualidades y de personas que actúan. Para eso el indonesio forma sustantivos con afijos:

- **{ke-…-an}** forma un sustantivo abstracto: {bahagia} «feliz» → {kebahagiaan} «felicidad» (v. 2); {tekun} «perseverante» → {ketekunan} «perseverancia» (v. 3); {kurang} «menos» → {kekurangan} «falta» (v. 4-5).
- **{pe-}** forma «quien hace»: {pelaku} «quien practica» y {pendengar} «quien oye» (v. 22). El versículo opone los dos: {pelaku firman dan bukan hanya pendengar saja}.
- **{pe-…-an}** forma el resultado o el proceso: {pencobaan} «prueba» (v. 2).

## yang kukasihi

{saudara-saudara yang kukasihi} (v. 16 y 19) es «hermanos a quienes amo». {ku-} es «yo» pegado delante del verbo, en una construcción pasiva: «que por mí son amados». El español prefiere la activa; el indonesio, en una oración con {yang}, prefiere esta forma.

## La regla de lectura

Cuando un versículo de Santiago parezca solo una frase suelta, busque primero {-lah}, {hendaklah} o {jangan}: ahí está el consejo. Después busque {jika}, {apabila} y {supaya}: ahí están la condición y el motivo.`),
  vocab: [
    V('anggaplah', 'anggap', 'tened por (orden)'),
    V('ingatlah', 'ingat', 'acordaos (orden)'),
    V('hendaklah', 'hendak', 'conviene que, debe (consejo)'),
    V('jangan', 'jangan', 'no (prohibición)'),
    V('apabila', 'apabila', 'si, cuando'),
    V('jika', 'jika', 'si'),
    V('supaya', 'supaya', 'para que'),
    V('sebab', 'sebab', 'porque'),
    V('kebahagiaan', 'bahagia', 'felicidad'),
    V('ketekunan', 'tekun', 'perseverancia'),
    V('kekurangan', 'kurang', 'falta'),
    V('pencobaan', 'coba', 'prueba'),
    V('pelaku', 'laku', 'hacedor'),
    V('pendengar', 'dengar', 'oyente'),
    V('hikmat', 'hikmat', 'sabiduría'),
    V('iman', 'iman', 'fe'),
    V('perbuatan', 'buat', 'obra, acción'),
    V('saudara', 'saudara', 'hermano'),
  ],
  rules: [
    {
      n: '1',
      text: T('{-lah} en el verbo forma una orden: {ingat} «acordarse» → {ingatlah} «acordaos».'),
    },
    {
      n: '2',
      text: T('{hendaklah} + verbo es un consejo firme y formal: «conviene que, debe».'),
    },
    {
      n: '3',
      text: T('{jangan} (o {janganlah}) antes del verbo es la prohibición: «no».'),
    },
    {
      n: '4',
      text: T('{ke-…-an} forma sustantivo abstracto ({kebahagiaan}); {pe-} forma quien hace ({pelaku}, {pendengar}).'),
    },
    {
      n: '5',
      text: T('En {yang kukasihi}, {ku-} es «yo» delante del verbo: «a quien amo».'),
    },
  ],
  notes: [
    {
      label: T('Ediciones de la TB'),
      text: T('La redacción de la TB puede variar un poco entre ediciones. Si su copia trae otra palabra en un punto aislado, las formas de orden y de consejo estudiadas aquí siguen siendo las mismas.'),
    },
    {
      label: T('Cuidado'),
      text: T('{-lah} también aparece fuera de las órdenes, como énfasis: {itulah} «eso es». En una orden, va pegado al verbo al comienzo de la frase.'),
    },
  ],
  examples: [
    { text: 'Ingatlah hal ini.', gloss: T('Acordaos de esto.') },
    { text: 'Bacalah surat itu.', gloss: T('Lee la carta.') },
    { text: 'Hendaklah kamu berdoa.', gloss: T('Conviene que oréis.') },
    { text: 'Jangan takut.', gloss: T('No tengas miedo.') },
    { text: 'Janganlah sesat.', gloss: T('No os engañéis.') },
    { text: 'Jika hujan, kami tinggal di rumah.', gloss: T('Si llueve, nos quedamos en casa.') },
    { text: 'Ia belajar supaya pandai.', gloss: T('Estudia para ser listo.') },
    { text: 'Ketekunan menghasilkan buah.', gloss: T('La perseverancia da fruto.') },
    { text: 'Ia pelaku firman, bukan hanya pendengar.', gloss: T('Es hacedor de la palabra, no solo oyente.') },
    { text: 'Saudara-saudara yang kukasihi.', gloss: T('Hermanos a quienes amo.') },
  ],
  tables: [
    {
      caption: T('Pedir, aconsejar y prohibir'),
      head: [T('Forma'), T('Fuerza'), T('Ejemplo en Santiago 1')],
      rows: [
        ['verbo + -lah', T('orden'), 'ingatlah (v. 19)'],
        ['hendaklah + verbo', T('consejo firme'), 'hendaklah kamu menjadi (v. 22)'],
        ['jangan / janganlah', T('prohibición'), 'janganlah sesat (v. 16)'],
      ],
    },
    {
      caption: T('Sustantivos con afijo'),
      head: [T('Raíz'), T('Afijo'), T('Sustantivo'), T('Sentido')],
      rows: [
        ['bahagia', 'ke-…-an', 'kebahagiaan', T('felicidad')],
        ['tekun', 'ke-…-an', 'ketekunan', T('perseverancia')],
        ['laku', 'pe-', 'pelaku', T('hacedor')],
        ['dengar', 'pe-', 'pendengar', T('oyente')],
        ['coba', 'pe-…-an', 'pencobaan', T('prueba')],
      ],
    },
  ],
  exercise: {
    kind: 'choose',
    prompt: T('¿Qué forma es una prohibición?'),
    options: [T('janganlah sesat'), T('ingatlah hal ini'), T('hendaklah kamu berdoa'), T('supaya kamu sempurna')],
    answer: 0,
  },
  exercises: [
    {
      kind: 'fill',
      prompt: T('Complete con la orden: «¡Lee!» = Baca___.'),
      answer: 'lah',
      hint: T('El sufijo que convierte el verbo en orden.'),
    },
    {
      kind: 'choose',
      prompt: T('En {pelaku firman}, ¿qué hace el prefijo {pe-}?'),
      options: [T('forma «quien hace»'), T('forma una orden'), T('niega el verbo'), T('marca el pasado')],
      answer: 0,
    },
    {
      kind: 'match',
      prompt: T('Una la palabra con su sentido'),
      pairs: [
        { a: T('{jika}'), b: T('si') },
        { a: T('{supaya}'), b: T('para que') },
        { a: T('{sebab}'), b: T('porque') },
        { a: T('{jangan}'), b: T('no (prohibición)') },
      ],
      answer: [0, 1, 2, 3],
    },
  ],
};
