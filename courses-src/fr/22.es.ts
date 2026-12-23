import { C, T, V } from '../shared.mts';

export default {
  id: 22,
  title: T('La voz pasiva'),
  subtitle: T('il est aimé, elles ont été faites'),
  section: T('Los verbos'),
  bibleRef: ['JHN.1.3', 'MAT.28.18', 'JHN.3.17', 'MAT.5.14-15'],
  body: C(`En la pasiva, el sujeto no actúa: recibe la acción. {Dieu crée le monde} es activa; {le monde est créé par Dieu} «el mundo es creado por Dios» es pasiva.

## La forma

{être} + participio, que concuerda con el sujeto: {la porte est ouverte} «la puerta es abierta», {ils sont appelés} «son llamados».

El tiempo está en {être}: {il était aimé} «era amado», {il a été aimé} «fue amado, ha sido amado», {il sera aimé} «será amado». {été} no cambia.

## Por quién

Quien actúa va con {par}. Con verbos de sentimiento, también con {de}: {il est aimé de tous} «es amado por todos».

## No confundir

{elle est venue} no es pasiva: es el pasado de {venir}, con el auxiliar {être}. Para que haya pasiva, el verbo debe aceptar un objeto directo en la activa.

## Otra salida: on

Si no se dice quién actúa, el francés prefiere muchas veces {on} con verbo activo: {on a ouvert la porte} «abrieron la puerta, la puerta fue abierta». {on} lleva el verbo en tercera persona del singular.`),
  vocab: [
    V('par', 'par', 'por'),
    V('on', 'on', 'se, uno, la gente'),
    V('appeler', 'appeler', 'llamar'),
    V('porte', 'porte', 'puerta'),
    V('pouvoir', 'pouvoir', 'poder, autoridad'),
    V('bâtir', 'bâtir', 'construir'),
    V('lampe', 'lampe', 'lámpara'),
    V('allumer', 'allumer', 'encender'),
    V('juger', 'juger', 'juzgar'),
    V('sans', 'sans', 'sin'),
  ],
  rules: [
    { n: '1', text: T('{être} en el tiempo deseado + participio concordado.') },
    { n: '2', text: T('Quien actúa: {par}; con sentimientos, también {de}.') },
    { n: '3', text: T('{on} + verbo en singular evita la pasiva.') },
  ],
  notes: [
    { label: T('l’on'), text: T('La escritura cuidada a veces pone {l’} ante {on}, sin cambiar el sentido. Mateo 7.7 dice {l’on vous donnera} «se os dará».') },
  ],
  examples: [
    { text: 'Toutes choses ont été faites par elle', gloss: T('Todas las cosas fueron hechas por ella.') },
    { text: 'Tout pouvoir m’a été donné dans le ciel et sur la terre', gloss: T('Todo poder me ha sido dado en el cielo y en la tierra.') },
    { text: 'pour que le monde soit sauvé par lui', gloss: T('Para que el mundo sea salvado por él.') },
    { text: 'on n’allume pas une lampe pour la mettre sous le boisseau', gloss: T('No se enciende una lámpara para ponerla debajo de una vasija.') },
  ],
  tables: [
    { caption: T('El tiempo de la pasiva'), head: [T('Tiempo'), T('Activa'), T('Pasiva')], rows: [[T('presente'), 'Dieu aime le monde', 'le monde est aimé'], [T('imperfecto'), 'Dieu aimait le monde', 'le monde était aimé'], ['passé composé', 'Dieu a aimé le monde', 'le monde a été aimé'], [T('futuro'), 'Dieu aimera le monde', 'le monde sera aimé']] },
  ],
  exercise: { kind: 'choose', prompt: T('«La puerta fue abierta por María» es:'), options: [T('La porte a ouvert par Marie'), T('La porte a été ouverte par Marie'), T('La porte est été ouverte par Marie')], answer: 1, explanation: T('En el {passé composé}, {être} usa {avoir}: {a été}, y el participio concuerda con {porte}.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa: «Elles sont ___ par Dieu» (aimer, participio).'), answer: 'aimées', hint: T('Mira el género y el número del sujeto.'), explanation: T('En la pasiva el participio concuerda con el sujeto, aquí femenino plural.') },
    { kind: 'choose', prompt: T('¿Cuál de estas frases no es pasiva?'), options: [T('Elle est aimée'), T('Elle est venue'), T('Elle est appelée')], answer: 1, explanation: T('{venir} no acepta objeto directo: {elle est venue} es «ella vino».') },
    { kind: 'match', prompt: T('Une la pasiva con su sentido.'), pairs: [{ a: 'il est aimé', b: T('es amado') }, { a: 'il était aimé', b: T('era amado') }, { a: 'il a été aimé', b: T('ha sido amado') }, { a: 'il sera aimé', b: T('será amado') }], answer: [0, 1, 2, 3], explanation: T('Solo {être} cambia de tiempo; el participio queda igual.') },
  ],
};
