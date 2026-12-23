import { C, T, V } from '../shared.mts';

export default {
  id: 15,
  title: T('El pasado: passé composé'),
  subtitle: T('j’ai parlé, elle est venue'),
  section: T('Los verbos'),
  bibleRef: ['JHN.20.29', 'JHN.1.11', 'LUK.15.18', 'JHN.3.16'],
  body: C(`Este es el pasado de la conversación. Tiene dos partes: {avoir} o {être} en presente, más el participio. {j’ai parlé} es «hablé» o «he hablado».

## El participio

{-er} da {-é}: {parlé}. {-ir} da muchas veces {-i}: {fini}. {-re} da muchas veces {-u}: {rendu}. Varios son irregulares: {fait} «hecho», {dit} «dicho», {vu} «visto», {eu} «tenido», {été} «sido», {pris} «tomado», {mis} «puesto», {écrit} «escrito».

## avoir o être

La mayoría usa {avoir}. Usan {être} algunos verbos de movimiento y cambio, como {aller}, {venir}, {arriver}, {partir}, {entrer}, {sortir}, {monter}, {descendre}, {tomber}, {rester}, {naître}, {mourir} y {devenir}. También los reflexivos.

## La concordancia

Con {être}, el participio concuerda con el sujeto: {elle est venue}, {ils sont venus}. Con {avoir}, solo concuerda con un objeto directo que vaya antes: {la lettre que j’ai écrite} «la carta que escribí».

## La negación

Rodea al auxiliar: {je n’ai pas vu} «no vi, no he visto».`),
  vocab: [
    V('arriver', 'arriver', 'llegar; ocurrir'),
    V('partir', 'partir', 'partir, irse'),
    V('entrer', 'entrer', 'entrar'),
    V('sortir', 'sortir', 'salir'),
    V('naître', 'naître', 'nacer'),
    V('mourir', 'mourir', 'morir'),
    V('rester', 'rester', 'quedarse'),
    V('devenir', 'devenir', 'llegar a ser'),
    V('voir', 'voir', 'ver'),
    V('écrire', 'écrire', 'escribir'),
    V('pécher', 'pécher', 'pecar'),
    V('lettre', 'lettre', 'carta; letra'),
  ],
  rules: [
    { n: '1', text: T('{avoir} o {être} en presente + participio.') },
    { n: '2', text: T('Con {être}: concuerda con el sujeto.') },
    { n: '3', text: T('Con {avoir}: concuerda solo con el objeto directo puesto antes.') },
  ],
  notes: [
    { label: T('Dos auxiliares para el mismo verbo'), text: T('{monter}, {descendre}, {sortir} y algunos otros usan {avoir} cuando tienen objeto directo: {elle est montée} «ella subió», pero {elle a monté la table} «ella subió la mesa».') },
  ],
  examples: [
    { text: 'Parce que tu m’as vu, tu as cru', gloss: T('Porque me has visto, has creído.') },
    { text: 'Elle est venue chez les siens', gloss: T('Ella vino a los suyos.') },
    { text: 'j’ai péché contre le ciel et contre toi', gloss: T('He pecado contra el cielo y contra ti.') },
    { text: 'il a donné son Fils unique', gloss: T('Él dio a su Hijo único.') },
  ],
  tables: [
    { caption: T('Participios'), head: [T('Infinitivo'), T('Participio'), T('Con «yo»')], rows: [['parler', 'parlé', 'j’ai parlé'], ['finir', 'fini', 'j’ai fini'], ['voir', 'vu', 'j’ai vu'], ['faire', 'fait', 'j’ai fait'], ['venir', 'venu', 'je suis venu'], ['naître', 'né', 'je suis né'], ['mourir', 'mort', '(il est mort)']] },
  ],
  exercise: { kind: 'choose', prompt: T('Completa: «Marie ___ arrivée» («María llegó»).'), options: [T('est'), T('a'), T('sont')], answer: 0, explanation: T('{arriver} usa {être}, y la {-e} de {arrivée} concuerda con {Marie}.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa: «Elles sont ___» (venir, participio).'), answer: 'venues', hint: T('Femenino y plural.'), explanation: T('Con {être}, el participio concuerda con {elles}: {-e} y {-s}.') },
    { kind: 'choose', prompt: T('«No he visto» es:'), options: [T('Je n’ai pas vu'), T('Je n’ai vu pas'), T('Je ne suis pas vu')], answer: 0, explanation: T('La negación rodea al auxiliar, y {voir} usa {avoir}.') },
    { kind: 'match', prompt: T('Une el verbo con el participio.'), pairs: [{ a: 'faire', b: 'fait' }, { a: 'voir', b: 'vu' }, { a: 'écrire', b: 'écrit' }, { a: 'mettre', b: 'mis' }], answer: [0, 1, 2, 3], explanation: T('Son participios irregulares y muy usados.') },
  ],
};
