import { C, T, V } from '../shared.mts';

export default {
  id: 20,
  title: T('La mesóclisis y otros casos del pronombre'),
  subtitle: T('dar-se-vos-á, vo-lo, amá-lo'),
  section: T('El régimen, la crasis y los pronombres'),
  bibleRef: ['MAT.7.7', 'JHN.14.2', 'JAS.1.5'],
  body: C(`La Biblia de Almeida guarda formas del pronombre que hoy se leen más de lo que se hablan.

## Armar la mesóclisis

Parte del infinitivo, pon el pronombre y después el final del futuro: {dar} + {lhe} + {ei} forma {dar-lhe-ei} «le daré». Tres verbos pierden una sílaba: {dizer}, {fazer} y {trazer} dan {dir-lhe-ei} «le diré», {far-lhe-ei} «le haré» y {trar-lhe-ei} «le traeré». Si algo atrae el pronombre, la mesóclisis desaparece: {não lhe darei} «no le daré».

## {-lo} y {-no}

Después de {-r}, {-s} o {-z}, la consonante cae, y {o} pasa a {lo}: {amar} + {o} forma {amá-lo} «amarlo». Después de sonido nasal, pasa a {no}: {fizeram-no} «lo hicieron».

## Dos pronombres juntos

{lhe} + {o} forma {lho} «se lo»; {vos} + {o} forma {vo-lo} «os lo»; {me} + {o} forma {mo} «me lo».

## En la perífrasis verbal

Hay más libertad: {quero ver-te}, {quero-te ver}, y en el habla de Brasil {quero te ver} «quiero verte». Al participio no se une el pronombre: {tinha-me dito} «me había dicho», nunca {tinha dito-me}.`),
  vocab: [
    V('dar', 'dar', 'dar'),
    V('dir-te-ei', 'dizer', 'te diré'),
    V('pedi', 'pedir', 'pedid'),
    V('batei', 'bater', 'llamad'),
    V('abrir', 'abrir', 'abrir'),
    V('lugar', 'lugar', 'lugar'),
    V('trazer', 'trazer', 'traer'),
    V('dito', 'dizer', 'dicho'),
  ],
  rules: [
    { n: '1', text: T('Infinitivo + pronombre + final del futuro: {dar-lhe-ei}.') },
    { n: '2', text: T('Después de {-r}, {-s}, {-z}: {-lo}. Después de sonido nasal: {-no}.') },
    { n: '3', text: T('La negación vence a la mesóclisis: {não lhe darei}.') },
  ],
  notes: [
    { label: T('El pronombre antes de la negación'), text: T('En textos antiguos el pronombre puede ir antes de {não}: {vosso Pai vos não perdoará} «vuestro Padre no os perdonará». El orden usual hoy es {não vos perdoará}, con el mismo sentido.') },
  ],
  examples: [
    { text: 'Pedi, e dar-se-vos-á', gloss: T('Pedid, y se os dará. Mesóclisis con dos pronombres: «se» hace la pasiva, y «vos» es objeto indirecto.') },
    { text: 'eu vo-lo teria dito', gloss: T('Yo os lo habría dicho. «Vo-lo» es «vos» más «o»: habría dicho eso a vosotros.') },
    { text: 'e ser-lhe-á dada', gloss: T('Y le será dada. «Lhe» en medio de «será»: la sabiduría le será dada a él.') },
  ],
  tables: [
    { caption: T('El pronombre se adapta'), head: [T('Verbo'), T('Con «o»'), T('Qué cambia')], rows: [['amar', 'amá-lo', T('cae la -r')], ['fazer', 'fazê-lo', T('cae la -r')], ['fez', 'fê-lo', T('cae la -z')], ['amamos', 'amamo-lo', T('cae la -s')], ['fizeram', 'fizeram-no', T('sonido nasal')]] },
  ],
  exercise: { kind: 'choose', prompt: T('{amar} + {o} forma:'), options: [T('amar-o'), T('amá-no'), T('amá-lo')], answer: 2, explanation: T('Después de {-r}, la consonante cae, y el pronombre pasa a {lo}.') },
  exercises: [
    { kind: 'fill', prompt: T('Cambia {o bem} por un pronombre: {Eles fizeram o bem} «Hicieron el bien», «Eles fizeram-___».'), answer: 'no', hint: T('El verbo termina en sonido nasal.'), explanation: T('Después de sonido nasal, {o} gana una {n}.') },
    { kind: 'choose', prompt: T('¿Cuál sigue la norma escrita?'), options: [T('Não dar-lhe-ei a coroa.'), T('Não darei-lhe a coroa.'), T('Não lhe darei a coroa.')], answer: 2, explanation: T('{não} atrae el pronombre antes del verbo, incluso en futuro.') },
    { kind: 'match', prompt: T('Une la forma con los dos pronombres que la componen.'), pairs: [{ a: 'lho', b: 'lhe + o' }, { a: 'vo-lo', b: 'vos + o' }, { a: 'mo', b: 'me + o' }, { a: 'to', b: 'te + o' }], answer: [0, 1, 2, 3], explanation: T('El primer pronombre es el objeto indirecto, y {o} es el directo.') },
  ],
};
