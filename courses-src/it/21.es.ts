import { C, T, V } from '../shared.mts';

export default {
  id: 21,
  title: T('Posesivos, demostrativos e indefinidos'),
  subtitle: T('il mio, questo, quel, nessuno'),
  section: T('El artículo y los pronombres'),
  bibleRef: ['MAT.22.37-39', 'MAT.6.10'],
  body: C(`Estas palabras señalan: de quién es, cuál es, si es alguno o ninguno.

## Posesivos

{il mio}, {il tuo}, {il suo}, {il nostro}, {il vostro}, {il loro}. Concuerdan con la cosa, no con el dueño: {la sua casa} es «la casa de él» o «de ella». {loro} no cambia nunca: {la loro casa}.

## Este y aquel

{questo} es «este»: {questo libro}, {questa casa}. {quello} es «aquel, ese» y, ante el nombre, imita al artículo: {quel libro}, {quello spirito}, {quell’uomo}, {quei libri}, {quegli uomini}.

## Alguien y nadie

{qualcuno} «alguien», {qualcosa} «algo», {nessuno} «nadie», {niente} y {nulla} «nada», {ognuno} «cada uno», {tutti} «todos».

## La doble negación

Tras el verbo, {nessuno} y {niente} piden {non}: {non vedo nessuno}. Antes del verbo, no: {nessuno viene}.`),
  vocab: [
    V('tuo', 'tuo', 'tu'),
    V('suo', 'suo', 'su'),
    V('nostro', 'nostro', 'nuestro'),
    V('questo', 'questo', 'este'),
    V('quello', 'quello', 'aquel'),
    V('qualcuno', 'qualcuno', 'alguien'),
    V('qualcosa', 'qualcosa', 'algo'),
    V('niente', 'niente', 'nada'),
    V('tutto', 'tutto', 'todo'),
    V('prossimo', 'prossimo', 'prójimo; próximo'),
  ],
  rules: [
    { n: '1', text: T('El posesivo concuerda con la cosa poseída.') },
    { n: '2', text: T('{quel}, {quello}, {quell’}, {quei}, {quegli} siguen al artículo {il}, {lo}, {l’}, {i}, {gli}.') },
    { n: '3', text: T('Verbo + {nessuno} o {niente}: necesita {non}.') },
  ],
  notes: [
    { label: T('suo y Suo'), text: T('En el trato formal, {il Suo} es «de usted». Muchos lo escriben con mayúscula para no confundir.') },
  ],
  examples: [
    { text: 'con tutto il tuo cuore, con tutta la tua anima e con tutta la tua mente', gloss: T('con todo tu corazón, con toda tu alma y con toda tu mente') },
    { text: 'Ama il tuo prossimo come te stesso', gloss: T('Ama a tu prójimo como a ti mismo.') },
    { text: 'Non ho visto nessuno in quella casa.', gloss: T('No vi a nadie en aquella casa.') },
  ],
  tables: [
    { caption: T('Posesivos'), head: [T('Dueño'), 'il', 'la', 'i', 'le'], rows: [['io', 'mio', 'mia', 'miei', 'mie'], ['tu', 'tuo', 'tua', 'tuoi', 'tue'], ['lui, lei', 'suo', 'sua', 'suoi', 'sue'], ['noi', 'nostro', 'nostra', 'nostri', 'nostre'], ['voi', 'vostro', 'vostra', 'vostri', 'vostre'], ['loro', 'loro', 'loro', 'loro', 'loro']] },
  ],
  exercise: { kind: 'choose', prompt: T('{la sua casa}, hablando de Pablo, es:'), options: [T('la casa de él'), T('la casa de ellos'), T('la casa de ella, sin duda')], answer: 0, explanation: T('{sua} es femenino por {casa}. El dueño puede ser hombre o mujer.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa con «aquellos»: «___ uomini» (como el artículo {gli}).'), answer: 'quegli', hint: T('que- + artículo'), explanation: T('Ante el nombre, {quello} imita al artículo: {gli uomini}, {quegli uomini}.') },
    { kind: 'choose', prompt: T('¿Qué frase es correcta?'), options: [T('Non vedo niente'), T('Vedo niente'), T('Niente non vedo')], answer: 0, explanation: T('Tras el verbo, {niente} pide {non}. Antes del verbo no se pone.') },
    { kind: 'match', prompt: T('Une los contrarios.'), pairs: [{ a: 'qualcuno', b: 'nessuno' }, { a: 'qualcosa', b: 'niente' }, { a: 'questo', b: 'quello' }], answer: [0, 1, 2], explanation: T('Los dos primeros pares oponen alguno y ninguno; el último, cerca y lejos.') },
  ],
};
