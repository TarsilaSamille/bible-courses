import { C, T, V } from '../shared.mts';

export default {
  id: 29,
  title: T('Los verbos reflexivos'),
  subtitle: T('se lever, se souvenir, aimez-vous'),
  section: T('Los pronombres'),
  bibleRef: ['PHP.4.4', 'JHN.13.34', 'LUK.15.20', 'JHN.9.11'],
  body: C(`En el verbo reflexivo, el pronombre repite el sujeto: {je me lave} «yo me lavo».

## Los pronombres

{je me}, {tu te}, {il se}, {nous nous}, {vous vous}, {ils se}. Ante vocal: {m’}, {t’}, {s’}. {se lever} «levantarse»: {je me lève}, {tu te lèves}, {il se lève}, {nous nous levons}, {vous vous levez}, {ils se lèvent}.

## Tres sentidos

A sí mismo: {il se lave}. El uno al otro: {ils s’aiment} «ellos se aman». Y verbos en que el pronombre solo forma parte de la palabra: {se souvenir} «acordarse», {s’en aller} «irse».

No todos coinciden con el español: {se promener} es «pasear».

## En el pasado

El auxiliar es {être}: {il s’est levé}, {elle s’est levée}. Si sigue un objeto directo, no hay concordancia: {elle s’est lavé les mains} «ella se lavó las manos».

## En la orden

{lève-toi!}, {levez-vous!}. En la prohibición: {ne te lève pas!}.`),
  vocab: [
    V('se laver', 'laver', 'lavarse'),
    V('se lever', 'lever', 'levantarse'),
    V('s’asseoir', 'asseoir', 'sentarse'),
    V('s’appeler', 'appeler', 'llamarse'),
    V('se réjouir', 'réjouir', 'alegrarse'),
    V('s’inquiéter', 'inquiéter', 'preocuparse'),
    V('se promener', 'promener', 'pasear'),
    V('s’en aller', 'aller', 'irse'),
    V('se taire', 'taire', 'callarse'),
    V('tôt', 'tôt', 'temprano'),
  ],
  rules: [
    { n: '1', text: T('El pronombre repite la persona del sujeto: {je me}, {tu te}, {il se}.') },
    { n: '2', text: T('En el {passé composé}, los reflexivos usan {être}.') },
    { n: '3', text: T('Orden: {lève-toi!}. Prohibición: {ne te lève pas!}.') },
  ],
  notes: [
    { label: T('Unos a otros'), text: T('Para dejar claro que la acción es recíproca se añade {les uns les autres}: {aimez-vous les uns les autres}. Sin eso, {aimez-vous} podría ser «amaos a vosotros mismos».') },
  ],
  examples: [
    { text: 'Réjouissez-vous toujours dans le Seigneur', gloss: T('Alegraos siempre en el Señor.') },
    { text: 'Aimez-vous les uns les autres', gloss: T('Amaos unos a otros.') },
    { text: 'Et il se leva, et alla vers son père', gloss: T('Y él se levantó y fue hacia su padre.') },
    { text: 'je me suis lavé, et j’ai recouvré la vue', gloss: T('Me lavé y recobré la vista.') },
  ],
  tables: [
    { caption: T('se lever'), head: [T('Persona'), T('Presente'), 'Passé composé'], rows: [['je', 'me lève', 'me suis levé'], ['tu', 'te lèves', 't’es levé'], ['il', 'se lève', 's’est levé'], ['elle', 'se lève', 's’est levée'], ['nous', 'nous levons', 'nous sommes levés'], ['vous', 'vous levez', 'vous êtes levés'], ['ils', 'se lèvent', 'se sont levés']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Ella se levantó» es:'), options: [T('Elle s’a levé'), T('Elle se lève'), T('Elle s’est levée')], answer: 2, explanation: T('El reflexivo usa {être}, y el participio concuerda con {elle}. {elle se lève} es presente.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa: «Tu ___ lèves tôt» («te levantas temprano»).'), answer: 'te', hint: T('El pronombre repite la persona de {tu}.'), explanation: T('Cada sujeto tiene su pronombre: {je me}, {tu te}, {il se}.') },
    { kind: 'choose', prompt: T('La prohibición de {lève-toi!} es:'), options: [T('Ne lève-toi pas!'), T('Ne toi lève pas!'), T('Ne te lève pas!')], answer: 2, explanation: T('En la prohibición, el pronombre vuelve delante del verbo, en la forma {te}.') },
    { kind: 'match', prompt: T('Une el verbo con su sentido.'), pairs: [{ a: 's’asseoir', b: T('sentarse') }, { a: 'se taire', b: T('callarse') }, { a: 's’appeler', b: T('llamarse') }, { a: 's’inquiéter', b: T('preocuparse') }], answer: [0, 1, 2, 3], explanation: T('En el infinitivo del diccionario aparece {se}; en la frase cambia con la persona.') },
  ],
};
