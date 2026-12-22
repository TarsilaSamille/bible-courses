import { C, T, V } from '../shared.mts';

export default {
  id: 11,
  title: T('El imperativo'),
  subtitle: T('prega! preghi! non temere!'),
  section: T('Los tiempos del verbo'),
  bibleRef: ['LUK.1.30', 'MAT.6.9-11', 'MRK.4.39'],
  body: C(`Para dar órdenes, el italiano tiene formas propias solo para «tú». Lo demás viene del presente o del {congiuntivo}.

## tu

Los verbos en {-are} terminan en {-a}: {ascolta!} «¡escucha!», {parla!}. Los otros terminan en {-i}: {credi!}, {dormi!}, {finisci!}.

## noi y voi

Son iguales al presente: {preghiamo!} «¡oremos!», {ascoltate!} «¡escuchad!». Excepciones con «vosotros»: {siate!} «¡sed!», {abbiate!} «¡tened!».

## Lei, el trato formal

Se usa el {congiuntivo}: {ascolti!} «¡escuche!», {venga!} «¡venga!», {dorma!} «¡duerma!».

## La prohibición

Con «tú», es {non} + infinitivo: {non temere!} «¡no temas!». Con «vosotros», {non} + presente: {non temete!}. Con {Lei}, {non} + {congiuntivo}: {non tema!}.

## Los cortos

{di’} «di», {fa’} «haz», {da’} «da», {va’} «ve», {sta’} «quédate». Otros irregulares: {abbi} «ten», {sii} «sé», {sappi} «has de saber».`),
  vocab: [
    V('temere', 'temere', 'temer'),
    V('tacere', 'tacere', 'callar'),
    V('cercare', 'cercare', 'buscar'),
    V('bussare', 'bussare', 'llamar a la puerta'),
    V('abbi', 'avere', '¡ten!'),
    V('sii', 'essere', '¡sé!'),
    V('sappi', 'sapere', '¡has de saber!'),
    V('grazia', 'grazia', 'gracia'),
    V('trovare', 'trovare', 'encontrar'),
    V('andate', 'andare', '¡id!'),
  ],
  rules: [
    { n: '1', text: T('«Tú»: {-a} en los verbos en {-are}, {-i} en los otros.') },
    { n: '2', text: T('Prohibir a «tú»: {non} + infinitivo.') },
    { n: '3', text: T('{Lei} formal: {congiuntivo}.') },
  ],
  notes: [
    { label: T('Dónde va el pronombre'), text: T('En la orden afirmativa con «tú», «nosotros» y «vosotros» se une: {ascoltami!}, {ascoltatemi!}. Con {Lei} va antes: {mi ascolti!}. Con los cortos el sonido se dobla: {dimmi!}, {fammi!}, {dammi!}. En la prohibición con «tú» también puede ir antes: {non ci esporre}.') },
  ],
  examples: [
    { text: 'Non temere, Maria', gloss: T('No temas, María.') },
    { text: 'cercate e troverete; bussate e vi sarà aperto', gloss: T('Buscad y encontraréis; llamad y se os abrirá.') },
    { text: 'Dimmi la verità.', gloss: T('Dime la verdad.') },
  ],
  tables: [
    { caption: T('El imperativo'), head: [T('Persona'), 'parlare', 'credere', 'dormire', 'finire'], rows: [['tu', 'parla', 'credi', 'dormi', 'finisci'], ['Lei', 'parli', 'creda', 'dorma', 'finisca'], ['noi', 'parliamo', 'crediamo', 'dormiamo', 'finiamo'], ['voi', 'parlate', 'credete', 'dormite', 'finite']] },
  ],
  exercise: { kind: 'choose', prompt: T('«¡No temas!», a un amigo, es:'), options: [T('Non temi!'), T('Non teme!'), T('Non temere!')], answer: 2, explanation: T('La prohibición con «tú» usa el infinitivo.') },
  exercises: [
    { kind: 'fill', prompt: T('Une {di’} + {mi} en una sola palabra: ___'), answer: 'dimmi', hint: T('El sonido del pronombre se dobla.'), explanation: T('Con {di’}, {fa’}, {da’}, {sta’} y {va’}, la consonante del pronombre se dobla, menos en {gli}: {digli}.') },
    { kind: 'choose', prompt: T('A un desconocido, con respeto, dices:'), options: [T('Ascolta!'), T('Ascoltare!'), T('Ascolti!')], answer: 2, explanation: T('{Lei} usa el {congiuntivo}: en los verbos en {-are}, final {-i}.') },
    { kind: 'match', prompt: T('Une el infinitivo con el imperativo de «tú».'), pairs: [{ a: 'avere', b: 'abbi' }, { a: 'essere', b: 'sii' }, { a: 'sapere', b: 'sappi' }, { a: 'fare', b: 'fa’' }], answer: [0, 1, 2, 3], explanation: T('Los tres primeros vienen del {congiuntivo}; {fa’} es una forma recortada.') },
  ],
};
