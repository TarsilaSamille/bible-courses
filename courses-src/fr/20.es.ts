import { C, T, V } from '../shared.mts';

export default {
  id: 20,
  title: T('El imperativo'),
  subtitle: T('Viens! Soyez patients! Ne crains point!'),
  section: T('Los verbos'),
  bibleRef: ['JHN.5.8', 'ROM.12.12', 'JHN.20.17', 'LUK.15.23'],
  body: C(`El imperativo da una orden, un consejo o hace una petición. Tiene tres personas: {tu}, {nous} y {vous}, y el pronombre no se dice.

## La forma

Es la del presente: {finis!} «¡termina!», {finissons!} «¡terminemos!», {finissez!} «¡terminad!, ¡terminen!».

En los verbos en {-er}, la forma de {tu} pierde la {-s}: {tu parles}, pero {parle!}. Lo mismo con {aller}: {va!} «¡ve!».

## Cuatro irregulares

{être}: {sois}, {soyons}, {soyez}. {avoir}: {aie}, {ayons}, {ayez}. {savoir}: {sache}, {sachons}, {sachez}. {vouloir}: {veuillez} «tenga la bondad de».

## Con pronombre

En la orden afirmativa, el pronombre va después, con guion: {suis-le!} «¡síguelo!», {donne-nous} «danos». {me} y {te} pasan a {moi} y {toi}: {suis-moi!} «¡sígueme!», {lève-toi!} «¡levántate!».

## La prohibición

{ne} … {pas} rodea el verbo, y el pronombre vuelve delante: {ne parle pas!} «¡no hables!», {ne me touche pas!} «¡no me toques!».`),
  vocab: [
    V('toucher', 'toucher', 'tocar'),
    V('craindre', 'craindre', 'temer'),
    V('marcher', 'marcher', 'andar'),
    V('manger', 'manger', 'comer'),
    V('se réjouir', 'réjouir', 'alegrarse'),
    V('lit', 'lit', 'cama, lecho'),
    V('patient', 'patient', 'paciente'),
    V('écouter', 'écouter', 'escuchar'),
    V('ouvrir', 'ouvrir', 'abrir'),
    V('prière', 'prière', 'oración'),
  ],
  rules: [
    { n: '1', text: T('Presente sin pronombre; {-er} y {aller} pierden la {-s} de {tu}.') },
    { n: '2', text: T('Orden afirmativa: verbo + guion + pronombre.') },
    { n: '3', text: T('Prohibición: {ne} + pronombre + verbo + {pas}.') },
  ],
  notes: [
    { label: T('La s que vuelve'), text: T('Ante {y} «allí» y {en} «de eso», la forma de {tu} recupera la {-s}, para facilitar el enlace: {va!}, pero {vas-y!} «¡ve allí!».') },
  ],
  examples: [
    { text: 'prends ton lit, et marche', gloss: T('Toma tu lecho y anda.') },
    { text: 'Soyez patients dans l’affliction', gloss: T('Sed pacientes en la aflicción.') },
    { text: 'Ne me touche pas', gloss: T('No me toques.') },
    { text: 'Mangeons et réjouissons-nous', gloss: T('Comamos y alegrémonos.') },
  ],
  tables: [
    { caption: T('Imperativo'), head: [T('Verbo'), 'tu', 'nous', 'vous'], rows: [['parler', 'parle', 'parlons', 'parlez'], ['finir', 'finis', 'finissons', 'finissez'], ['venir', 'viens', 'venons', 'venez'], ['aller', 'va', 'allons', 'allez'], ['faire', 'fais', 'faisons', 'faites'], ['être', 'sois', 'soyons', 'soyez'], ['avoir', 'aie', 'ayons', 'ayez']] },
  ],
  exercise: { kind: 'choose', prompt: T('«¡Habla!», a alguien a quien se dice {tu}, es:'), options: [T('Parles!'), T('Parlez!'), T('Parle!')], answer: 2, explanation: T('En los verbos en {-er}, la forma de {tu} pierde la {-s} en imperativo.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa: «___ patients!» (être, a varias personas).'), answer: 'soyez', hint: T('Es irregular; «nosotros» es {soyons}.'), explanation: T('{être} no usa {êtes} en imperativo, sino {soyez}.') },
    { kind: 'choose', prompt: T('«¡No me sigas!» es:'), options: [T('Ne suis-moi pas!'), T('Ne suis pas me!'), T('Ne me suis pas!')], answer: 2, explanation: T('En la prohibición, el pronombre va antes del verbo y queda {me}.') },
    { kind: 'match', prompt: T('Une la orden con su sentido.'), pairs: [{ a: 'viens', b: T('ven') }, { a: 'va', b: T('ve') }, { a: 'dis', b: T('di') }, { a: 'fais', b: T('haz') }], answer: [0, 1, 2, 3], explanation: T('Son formas de {tu}, iguales a las del presente, salvo {va}, que pierde la {-s}.') },
  ],
};
