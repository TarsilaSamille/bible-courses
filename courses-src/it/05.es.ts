import { C, T, V } from '../shared.mts';

export default {
  id: 5,
  title: T('El pasado: passato prossimo'),
  subtitle: T('ho parlato, sono venuto'),
  section: T('El pasado y la lectura'),
  bibleRef: ['JHN.1.10-12', 'JHN.20.29', 'JHN.1.14'],
  body: C(`El pasado más usado tiene dos partes: {avere} o {essere} en presente, más el participio. {ho parlato} es «hablé» o «he hablado».

## El participio

{-are} da {-ato}: {parlato}. {-ere} da {-uto}: {creduto}. {-ire} da {-ito}: {dormito}. Varios son irregulares: {fatto} «hecho», {detto} «dicho», {scritto} «escrito», {visto} «visto», {venuto} «venido».

## avere o essere

La mayoría usa {avere}. Usan {essere} los verbos de ir, venir, nacer, morir, quedarse y llegar a ser, y todos los reflexivos: {sono andato}, {è nato}, {è diventato}.

## La concordancia

Con {essere}, el participio concuerda con el sujeto: {Maria è venuta}, {i discepoli sono venuti}. Con {avere} queda en {-o}, a no ser que vaya antes {lo}, {la}, {li} o {le}: {l’ho vista} «la vi».

## El otro pasado

La Biblia usa también el {passato remoto}, de una sola palabra: {disse} «dijo», {venne} «vino». Narra hechos lejanos. {disse} y {ha detto} no son el mismo tiempo.`),
  vocab: [
    V('creduto', 'credere', 'creído'),
    V('detto', 'dire', 'dicho'),
    V('fatto', 'fare', 'hecho'),
    V('scritto', 'scrivere', 'escrito'),
    V('visto', 'vedere', 'visto'),
    V('venuto', 'venire', 'venido'),
    V('nato', 'nascere', 'nacido'),
    V('diventato', 'diventare', 'llegado a ser'),
    V('ricevuto', 'ricevere', 'recibido'),
    V('abitare', 'abitare', 'habitar'),
  ],
  rules: [
    { n: '1', text: T('Pasado = {avere} o {essere} en presente + participio.') },
    { n: '2', text: T('Con {essere}, el participio concuerda con el sujeto.') },
    { n: '3', text: T('Ir, venir, nacer, morir, quedarse, llegar a ser y reflexivos: {essere}.') },
  ],
  notes: [
    { label: T('Partire'), text: T('«Partí» es {sono partito}, con {essere}, porque es un verbo de ir, como {andare}.') },
  ],
  examples: [
    { text: 'È venuto in casa sua e i suoi non l’hanno ricevuto', gloss: T('Vino a lo suyo, y los suyos no lo recibieron.') },
    { text: 'Perché mi hai visto, tu hai creduto', gloss: T('Porque me has visto, has creído.') },
    { text: 'E la Parola è diventata carne', gloss: T('Y la Palabra se hizo carne.') },
  ],
  tables: [
    { caption: T('avere o essere'), head: [T('Verbo'), T('Auxiliar'), T('Ejemplo')], rows: [['parlare', 'avere', 'ho parlato'], ['vedere', 'avere', 'ho visto'], ['andare', 'essere', 'sono andato, sono andata'], ['nascere', 'essere', 'è nato, è nata'], ['alzarsi', 'essere', 'si è alzato, si è alzata']] },
  ],
  exercise: { kind: 'choose', prompt: T('Una mujer dice «vine». ¿Qué forma usa?'), options: [T('ho venuto'), T('sono venuto'), T('sono venuta')], answer: 2, explanation: T('{venire} usa {essere}, y el participio concuerda con quien habla: {-a}.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa: «Gesù ha ___ la verità» (dire).'), answer: 'detto', hint: T('Participio irregular.'), explanation: T('El participio de {dire} es {detto}, con dos t.') },
    { kind: 'choose', prompt: T('¿Cuál de estas es {passato remoto}, y no {passato prossimo}?'), options: [T('è venuto'), T('ha detto'), T('venne')], answer: 2, explanation: T('El {passato remoto} es una sola palabra. Las otras llevan auxiliar.') },
    { kind: 'match', prompt: T('Une el infinitivo con el participio.'), pairs: [{ a: 'fare', b: 'fatto' }, { a: 'scrivere', b: 'scritto' }, { a: 'vedere', b: 'visto' }, { a: 'credere', b: 'creduto' }], answer: [0, 1, 2, 3], explanation: T('Solo {creduto} es regular; los otros tres se memorizan.') },
  ],
};
