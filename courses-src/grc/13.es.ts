import { C, T, V } from '../shared.mts';

export default {
  id: 13,
  title: T('Verbos en -μι'),
  subtitle: T('δίδωμι, τίθημι, ἵστημι'),
  section: T('El verbo'),
  bibleRef: ['JHN.14.27', 'JHN.3.16', 'JHN.10.11', 'LUK.24.36'],
  body: C(`Un grupo pequeño y muy usado termina en {-μι}: {δίδωμι} «dar», {τίθημι} «poner», {ἵστημι} «poner en pie».

## El presente

La primera sílaba se repite con {ι}: {δί-δω-μι}, {τί-θη-μι}. En singular los finales son {-μι}, {-ς}, {-σι(ν)}: {δίδωμι}, {δίδως}, {δίδωσιν}. En plural la vocal es breve: {δίδομεν}, {δίδοτε}, {διδόασιν}.

## El aoristo con {κ}

En vez de {σ}, dos de ellos tienen {κ} en singular y, en el Nuevo Testamento, por lo general también en plural: {ἔδωκα} «di», {ἔδωκεν} «dio», {ἔθηκα} «puse», {ἔθηκεν} «puso». La repetición desaparece, porque pertenece al presente.

## Los dos aoristos de {ἵστημι}

{ἔστησα} es «puse en pie», con objeto. {ἔστην} es «me puse en pie», sin objeto: {ἔστη ἐν μέσῳ} «se puso en pie en medio».

## Los compuestos

Con preposición delante surgen verbos muy comunes: {ἀφίημι} «dejar, perdonar», {παραδίδωμι} «entregar», {ἀνίστημι} «levantar».`),
  vocab: [
    V('δίδωμι', 'δίδωμι', 'dar'),
    V('τίθημι', 'τίθημι', 'poner'),
    V('ἵστημι', 'ἵστημι', 'poner en pie, estar en pie'),
    V('ἀφίημι', 'ἀφίημι', 'dejar, perdonar'),
    V('παραδίδωμι', 'παραδίδωμι', 'entregar'),
    V('ἀνίστημι', 'ἀνίστημι', 'levantar, resucitar'),
    V('εἰρήνη', 'εἰρήνη', 'paz'),
    V('ψυχή', 'ψυχή', 'vida, alma'),
    V('πρόβατον', 'πρόβατον', 'oveja'),
    V('ὑπέρ', 'ὑπέρ', 'por, en favor de (con genitivo)'),
  ],
  rules: [
    { n: '1', text: T('Presente singular: {-μι}, {-ς}, {-σι(ν)}, con la primera sílaba repetida.') },
    { n: '2', text: T('Aoristo con {κ}: {ἔδωκα}, {ἔθηκα}.') },
    { n: '3', text: T('{ἔστησα}: puse en pie. {ἔστην}: me puse en pie.') },
  ],
  notes: [
    { label: T('Dos imperativos para guardar'), text: T('{δός} «¡da!» viene de {δίδωμι}, y {ἄφες} «¡deja! ¡perdona!» viene de {ἀφίημι}. Los dos son aoristos y están en el Padrenuestro.') },
  ],
  examples: [
    { text: 'εἰρήνην τὴν ἐμὴν δίδωμι ὑμῖν', translit: 'eirēnēn tēn emēn didōmi hymin', gloss: T('Mi paz os doy.') },
    { text: 'τὸν υἱὸν τὸν μονογενῆ ἔδωκεν', translit: 'ton hyion ton monogenē edōken', gloss: T('Dio al Hijo único.') },
    { text: 'ὁ ποιμὴν ὁ καλὸς τὴν ψυχὴν αὐτοῦ τίθησιν ὑπὲρ τῶν προβάτων', translit: 'ho poimēn ho kalos tēn psychēn autou tithēsin hyper tōn probatōn', gloss: T('El buen pastor da su vida por las ovejas.') },
    { text: 'αὐτὸς ἔστη ἐν μέσῳ αὐτῶν', translit: 'autos estē en mesō autōn', gloss: T('Él mismo se puso en medio de ellos.') },
  ],
  tables: [
    { caption: T('El presente en -μι'), head: [T('Persona'), 'δίδωμι', 'τίθημι', 'ἵστημι'], rows: [[T('yo'), 'δίδωμι', 'τίθημι', 'ἵστημι'], [T('tú'), 'δίδως', 'τίθης', 'ἵστης'], [T('él, ella'), 'δίδωσι(ν)', 'τίθησι(ν)', 'ἵστησι(ν)'], [T('nosotros'), 'δίδομεν', 'τίθεμεν', 'ἵσταμεν'], [T('vosotros'), 'δίδοτε', 'τίθετε', 'ἵστατε'], [T('ellos, ellas'), 'διδόασι(ν)', 'τιθέασι(ν)', 'ἱστᾶσι(ν)']] },
  ],
  exercise: { kind: 'choose', prompt: T('{δίδωσιν} quiere decir:'), options: [T('ellos dan'), T('él da'), T('él dio')], answer: 1, explanation: T('{-σιν} aquí es el final de «él». «Ellos dan» es {διδόασιν}, y «él dio» es {ἔδωκεν}.') },
  exercises: [
    { kind: 'fill', prompt: T('Pon {δίδωμι} en aoristo, «yo»: ___'), answer: 'ἔδωκα', hint: T('Aumento, sin repetición, y {κ} en lugar de {σ}.'), explanation: T('{ἔ} + {δω} + {κα}: «di».') },
    { kind: 'choose', prompt: T('¿Qué forma quiere decir «me puse en pie», sin objeto?'), options: [T('ἔστησα'), T('ἔστην'), T('ἵστημι')], answer: 1, explanation: T('{ἔστησα} pide objeto: «puse a alguien en pie». {ἵστημι} es presente.') },
    { kind: 'match', prompt: T('Une el verbo con su sentido.'), pairs: [{ a: 'ἀφίημι', b: T('perdonar') }, { a: 'παραδίδωμι', b: T('entregar') }, { a: 'τίθημι', b: T('poner') }, { a: 'ἀνίστημι', b: T('levantar') }], answer: [0, 1, 2, 3], explanation: T('La preposición de delante cambia el sentido: {παρα-} con «dar» forma «entregar», {ἀν-} con «poner en pie» forma «levantar».') },
  ],
};
