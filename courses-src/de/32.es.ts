import { C, T, V } from '../shared.mts';

export default {
  id: 32,
  title: T('Los pronombres personales'),
  subtitle: T('du, ihr, Sie; er, sie, es; sich'),
  section: T('Los pronombres'),
  bibleRef: ['JHN.15.9', '1JN.4.19', 'JHN.21.16'],
  body: C(`Aquí se juntan las formas que ya viste y entran tres detalles: el tratamiento, el género de las cosas y {sich}.

## Tres modos de tratar al otro

{du} «tú» para un amigo, un pariente, un niño y Dios. {ihr} «vosotros» para varios de ellos. {Sie}, con mayúscula, «usted» y «ustedes»: {Kommen Sie?}

## er, sie, es para cosas

El pronombre sigue el género de la palabra: {der Tisch} «la mesa» es {er}, {die Tür} es {sie}, {das Buch} es {es}. {Wo ist der Tisch? Er ist hier.}

## ¿Quién es sie?

Lo resuelve el verbo: {sie kommt} «ella viene», {sie kommen} «ellos vienen».

## sich

Cuando la acción vuelve al sujeto, se usan {mich}, {dich}, {uns}, {euch}; y {sich} para «él, ella, ellos» y {Sie}: {Ich freue mich} «me alegro», {Er freut sich} «él se alegra».

## Cosas tras preposición

En general no se dice {mit es}. Se une {da-}: {damit} «con eso», {davon} «de eso», {darauf} «sobre eso». Entra una {r} ante vocal.`),
  vocab: [
    V('du', 'du', 'tú'),
    V('ihr', 'ihr', 'vosotros'),
    V('Sie', 'Sie', 'usted, ustedes'),
    V('sich', 'sich', 'se, a sí'),
    V('der Tisch', 'Tisch', 'mesa'),
    V('waschen', 'waschen', 'lavar'),
    V('setzen', 'setzen', 'sentar, poner'),
    V('zuerst', 'zuerst', 'primero'),
    V('darauf', 'darauf', 'sobre eso'),
  ],
  rules: [
    { n: '1', text: T('Un amigo: {du}. Varios: {ihr}. Formal: {Sie}.') },
    { n: '2', text: T('El pronombre sigue el género de la palabra: {der Tisch} es {er}.') },
    { n: '3', text: T('{sich} sirve a {er}, {sie}, {es}, {sie} plural y {Sie}.') },
  ],
  notes: [
    { label: T('A Dios se le dice du'), text: T('En las oraciones alemanas se dice {du} a Dios: {denn du bist bei mir}. Es la forma de la cercanía, y no una falta de respeto.') },
  ],
  examples: [
    { text: 'Gleichwie mich mein Vater liebt, also liebe ich euch auch.', gloss: T('Como mi Padre me ama, así también yo os amo.') },
    { text: 'denn er hat uns zuerst geliebt', gloss: T('Porque él nos amó primero.') },
    { text: 'du weißt, daß ich dich liebhabe', gloss: T('Tú sabes que te amo.') },
    { text: 'Der Tisch ist alt, aber er ist schön.', gloss: T('La mesa es vieja, pero es bonita.') },
  ],
  tables: [
    { caption: T('Todas las formas'), head: [T('Sujeto'), T('Acusativo'), T('Dativo'), T('Reflexivo (acus.)')], rows: [['ich', 'mich', 'mir', 'mich'], ['du', 'dich', 'dir', 'dich'], ['er', 'ihn', 'ihm', 'sich'], [T('sie (ella)'), 'sie', 'ihr', 'sich'], ['es', 'es', 'ihm', 'sich'], ['wir', 'uns', 'uns', 'uns'], ['ihr', 'euch', 'euch', 'euch'], [T('sie (ellos)'), 'sie', 'ihnen', 'sich'], ['Sie', 'Sie', 'Ihnen', 'sich']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Wo ist der Tisch?» ¿Qué respuesta encaja?'), options: [T('Es ist hier.'), T('Sie ist hier.'), T('Er ist hier.')], answer: 2, explanation: T('{der Tisch} es masculino, y el pronombre es {er}, aun para una cosa.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa: «Das Kind freut ___» («El niño se alegra»).'), answer: 'sich', hint: T('La acción vuelve al sujeto, tercera persona.'), explanation: T('En la tercera persona, el reflexivo es {sich}, en singular y plural.') },
    { kind: 'choose', prompt: T('¿Cómo pedir ayuda a un adulto desconocido?'), options: [T('Kannst du mir helfen?'), T('Könnt ihr mir helfen?'), T('Können Sie mir helfen?')], answer: 2, explanation: T('Con quien no se conoce se usa {Sie}; {du} e {ihr} son familiares.') },
    { kind: 'match', prompt: T('Une la frase con su sentido.'), pairs: [{ a: 'sie kommt', b: T('ella viene') }, { a: 'sie kommen', b: T('ellos vienen') }, { a: 'ihr kommt', b: T('vosotros venís') }, { a: 'er kommt', b: T('él viene') }], answer: [0, 1, 2, 3], explanation: T('La terminación del verbo separa {sie} «ella» de {sie} «ellos».') },
  ],
};
