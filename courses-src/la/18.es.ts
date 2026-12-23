import { C, T, V } from '../shared.mts';

export default {
  id: 18,
  title: T('Participios y el ablativo absoluto'),
  subtitle: T('amans, amatus; clauso ostio'),
  section: T('Participios, gerundio y condición'),
  bibleRef: ['JHN.19.30', 'MAT.6.6', 'MAT.17.5'],
  body: C(`El participio es un verbo en forma de adjetivo. Tiene tiempo y voz, como el verbo, y concuerda con un nombre, como el adjetivo.

## Tres participios

El presente es activo: {amans, amantis} «que ama, amando». El perfecto es pasivo: {amatus} «amado». El futuro es activo: {amaturus} «que va a amar».

## En los deponentes

Su perfecto tiene sentido activo: {locutus} «habiendo hablado», {secutus} «habiendo seguido».

## El participio en la frase

{Petrus videns dixit} es «Pedro, viendo, dijo». El participio concuerda con {Petrus}, sujeto de la frase.

## El ablativo absoluto

A veces el participio acompaña a un nombre que está fuera del resto de la frase. Entonces nombre y participio van los dos en ablativo: {clauso ostio} «cerrada la puerta», «después de cerrar la puerta». Con el participio presente, la acción es simultánea: {Petro loquente} «mientras Pedro hablaba».

## Cómo traducir

Prueba «después de que», «mientras» o «habiendo». No se dice quién cerró la puerta; el contexto lo informa.`),
  vocab: [
    V('amans', 'amo', 'que ama, amando'),
    V('videns', 'video', 'viendo'),
    V('dicens', 'dico', 'diciendo'),
    V('locutus', 'loquor', 'habiendo hablado'),
    V('clausus', 'claudo', 'cerrado'),
    V('ostium', 'ostium', 'puerta, entrada (n.)'),
    V('caput', 'caput', 'cabeza (n., gen. capitis)'),
    V('inclino', 'inclino', 'inclinar'),
    V('trado', 'trado', 'entregar (inf. tradere)'),
    V('adhuc', 'adhuc', 'todavía'),
  ],
  rules: [
    { n: '1', text: T('Participio presente: activo. Perfecto: pasivo, menos en los deponentes.') },
    { n: '2', text: T('Ablativo absoluto: nombre + participio, los dos en ablativo.') },
    { n: '3', text: T('Con el perfecto, la acción es anterior; con el presente, simultánea.') },
  ],
  notes: [
    { label: T('Cómo se declina amans'), text: T('{amans} sigue la tercera declinación: {amantem}, {amanti}, {amantes}. En el ablativo absoluto el singular termina en {-e}: {loquente}.') },
  ],
  examples: [
    { text: 'Et inclinato capite tradidit spiritum.', gloss: T('E, inclinada la cabeza, entregó el espíritu.') },
    { text: 'et clauso ostio, ora Patrem tuum', gloss: T('Y, cerrada la puerta, ora a tu Padre.') },
    { text: 'Adhuc eo loquente, ecce nubes lucida obumbravit eos.', gloss: T('Mientras él todavía hablaba, he aquí que una nube luminosa los cubrió.') },
  ],
  tables: [
    { caption: T('Los participios'), head: [T('Verbo'), T('Presente activo'), T('Perfecto'), T('Futuro activo')], rows: [['amo', 'amans, amantis', 'amatus', 'amaturus'], ['habeo', 'habens, habentis', 'habitus', 'habiturus'], ['mitto', 'mittens, mittentis', 'missus', 'missurus'], ['audio', 'audiens, audientis', 'auditus', 'auditurus'], ['loquor', 'loquens, loquentis', 'locutus', 'locuturus']] },
  ],
  exercise: { kind: 'choose', prompt: T('{Verbo audito, servus venit}. ¿Qué sucedió primero?'), options: [T('la palabra fue oída'), T('el siervo vino'), T('las dos cosas a la vez')], answer: 0, explanation: T('{audito} es participio perfecto, y el perfecto muestra una acción anterior.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa: «Petro ___» («mientras Pedro hablaba»; usa {loquor}).'), answer: 'loquente', hint: T('Participio presente, en el mismo caso que {Petro}.'), explanation: T('La acción simultánea pide participio presente, y en el ablativo absoluto termina en {-e}.') },
    { kind: 'choose', prompt: T('¿Cuál de estos grupos puede ser un ablativo absoluto?'), options: [T('clauso ostio'), T('clausum ostium'), T('clausa ostia')], answer: 0, explanation: T('Solo {clauso ostio} tiene nombre y participio en ablativo. Los otros son nominativo o acusativo.') },
    { kind: 'match', prompt: T('Une el participio con su sentido.'), pairs: [{ a: 'amans', b: T('que ama') }, { a: 'amatus', b: T('amado') }, { a: 'amaturus', b: T('que va a amar') }, { a: 'locutus', b: T('habiendo hablado') }], answer: [0, 1, 2, 3], explanation: T('{locutus} es de un deponente, por eso es activo; {amatus} es pasivo.') },
  ],
};
