import { C, T, V } from '../shared.mts';

export default {
  id: 28,
  title: T('Los demostrativos'),
  subtitle: T('ce, cet, cette, ces; celui qui; c’est'),
  section: T('Los pronombres'),
  bibleRef: ['JHN.11.25', 'MAT.5.6', 'JHN.4.15', 'JHN.9.9'],
  body: C(`Estas palabras señalan algo: «este», «ese», «aquel».

## Antes del nombre

{ce livre} «este libro», {cette maison} «esta casa», {ces livres}. Ante vocal o {h} muda, el masculino es {cet}: {cet homme}, {cet arbre}.

La misma palabra sirve para «este» y «aquel». Para distinguir, se pone {-ci} «aquí» o {-là} «allí» después del nombre: {ce livre-ci}, {ce livre-là}.

## Sin el nombre

{celui} «el, aquel», {celle}, {ceux}, {celles}. No van solos: vienen con {qui} u otro relativo, con {de}, {-ci} o {-là}. {celui qui croit} «el que cree», {celui de Pierre} «el de Pedro».

## Esto y aquello

{ceci} «esto», {cela} «eso, aquello», y {ça} en la conversación.

## c’est o il est

Con artículo y nombre se usa {c’est}: {c’est un berger} «es un pastor». Con adjetivo que habla de una persona o cosa ya conocida, o profesión sin artículo, se usa {il est}: {il est bon}, {il est berger}. De un hecho o situación se dice {c’est}: {c’est vrai}. En plural, la forma cuidada es {ce sont}: {ce sont mes frères}.`),
  vocab: [
    V('ce', 'ce', 'este, ese, aquel'),
    V('cet', 'ce', 'este (ante vocal)'),
    V('cette', 'ce', 'esta'),
    V('ces', 'ce', 'estos, estas'),
    V('celui', 'celui', 'el, aquel'),
    V('ceux', 'celui', 'los, aquellos'),
    V('cela', 'cela', 'eso, aquello'),
    V('résurrection', 'résurrection', 'resurrección'),
    V('soif', 'soif', 'sed'),
    V('ange', 'ange', 'ángel'),
  ],
  rules: [
    { n: '1', text: T('{ce} + consonante, {cet} + vocal, {cette} femenino, {ces} plural.') },
    { n: '2', text: T('{celui}, {celle}, {ceux}, {celles} + {qui}, {que}, {dont}, {de}, {-ci} o {-là}.') },
    { n: '3', text: T('{c’est} + artículo + nombre; {il est} + adjetivo, para persona o cosa conocida.') },
  ],
  notes: [
    { label: T('ces y ses'), text: T('{ces} «estos» y {ses} «sus» suenan igual. La letra las distingue: {c} señala, {s} es de {son}.') },
  ],
  examples: [
    { text: 'Celui qui croit en moi vivra', gloss: T('El que cree en mí vivirá.') },
    { text: 'Heureux ceux qui ont faim et soif de la justice', gloss: T('Felices los que tienen hambre y sed de justicia.') },
    { text: 'donne-moi cette eau', gloss: T('Dame esta agua.') },
    { text: 'Les uns disaient: C’est lui.', gloss: T('Unos decían: Es él.') },
  ],
  tables: [
    { caption: T('Demostrativos'), head: [T('Género y número'), T('Antes del nombre'), T('Sin el nombre')], rows: [[T('masculino'), 'ce, cet', 'celui'], [T('femenino'), 'cette', 'celle'], [T('masculino plural'), 'ces', 'ceux'], [T('femenino plural'), 'ces', 'celles']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Este hombre» es:'), options: [T('ce homme'), T('cet homme'), T('cette homme')], answer: 1, explanation: T('{homme} es masculino y empieza con {h} muda, por eso {cet}.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa: «Dieu aime ___ qui le cherchent» («Dios ama a los que lo buscan»).'), answer: 'ceux', hint: T('Masculino plural de {celui}.'), explanation: T('El verbo {cherchent} está en plural, y «los que» es {ceux qui}.') },
    { kind: 'choose', prompt: T('Completa: «___ un berger» («es un pastor»).'), options: [T('Cet'), T('C’est'), T('Celui')], answer: 1, explanation: T('Ante artículo + nombre se usa {c’est}. {cet} y {celui} no contienen verbo.') },
    { kind: 'match', prompt: T('Une el demostrativo con el nombre.'), pairs: [{ a: 'ce', b: 'berger' }, { a: 'cet', b: 'ange' }, { a: 'cette', b: 'eau' }, { a: 'ces', b: 'hommes' }], answer: [0, 1, 2, 3], explanation: T('{berger} es masculino con consonante, {ange} masculino con vocal, {eau} femenino y {hommes} plural.') },
  ],
};
