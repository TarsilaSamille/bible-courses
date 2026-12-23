import { C, T, V } from '../shared.mts';

export default {
  id: 8,
  title: T('El pasado: imperfecto y aoristo'),
  subtitle: T('ἔλυον, ἔλυσα'),
  section: T('El verbo'),
  bibleRef: ['JHN.3.16', 'MRK.2.13', 'LUK.17.27', 'ROM.4.3'],
  body: C(`El griego tiene dos pasados muy usados. Los dos llevan una señal delante, el aumento.

## El aumento

Ante consonante es una {ε-}: {λύω} (lyō) «suelto», {ἔλυον} (elyon) «soltaba». Si el verbo empieza por vocal, esta se alarga: {ἀκούω}, {ἤκουον} (ēkouon) «oía».

## El imperfecto

Usa la raíz del presente: {ἔλυον}, {ἔλυες}, {ἔλυεν}. Muestra la acción en curso o repetida en el pasado: {ἐδίδασκεν} (edidasken) «enseñaba».

## El aoristo

Pone una {σ} y finales con {α}: {ἔλυσα}, {ἔλυσας}, {ἔλυσεν}. Presenta la acción como un todo, sin mirarla por dentro: {ἐπίστευσεν} (episteusen) «creyó». No dice si fue rápida o larga, única o repetida.

## La {σ} y las consonantes

{π}, {β}, {φ} + {σ} dan {ψ}: {γράφω}, {ἔγραψα} (egrapsa). {κ}, {γ}, {χ} + {σ} dan {ξ}: {διώκω}, {ἐδίωξα} (ediōxa). {τ}, {δ}, {θ} y muchas veces {ζ} caen: {βαπτίζω}, {ἐβάπτισα} (ebaptisa).

## Los contractos

La vocal se alarga ante la {σ}: {ἀγαπάω}, {ἠγάπησα} (ēgapēsa); {ποιέω}, {ἐποίησα} (epoiēsa).`),
  vocab: [
    V('λύω', 'λύω', 'soltar, desatar'),
    V('διδάσκω', 'διδάσκω', 'enseñar'),
    V('διώκω', 'διώκω', 'perseguir'),
    V('βαπτίζω', 'βαπτίζω', 'bautizar'),
    V('ἐσθίω', 'ἐσθίω', 'comer'),
    V('πίνω', 'πίνω', 'beber'),
    V('κηρύσσω', 'κηρύσσω', 'proclamar'),
    V('ὄχλος', 'ὄχλος', 'multitud'),
    V('γάρ', 'γάρ', 'pues'),
    V('δέ', 'δέ', 'pero, y'),
  ],
  rules: [
    { n: '1', text: T('Imperfecto: aumento + raíz del presente. Acción en curso o repetida.') },
    { n: '2', text: T('Aoristo: aumento + {σ} + finales con {α}. Acción vista como un todo.') },
    { n: '3', text: T('El verbo que empieza por {α} o {ε} suele tener aumento en {η}: {ἀγαπάω}, {ἠγάπησα}.') },
  ],
  notes: [
    { label: T('{Ἔλυον} tiene dos sujetos'), text: T('En el imperfecto, «yo» y «ellos» tienen la misma forma: {ἔλυον}. En el aoristo se separan: {ἔλυσα} «solté», {ἔλυσαν} «soltaron».') },
  ],
  examples: [
    { text: 'ἠγάπησεν ὁ θεὸς τὸν κόσμον', translit: 'ēgapēsen ho theos ton kosmon', gloss: T('Dios amó al mundo.') },
    { text: 'καὶ ἐδίδασκεν αὐτούς', translit: 'kai edidasken autous', gloss: T('Y les enseñaba.') },
    { text: 'ἤσθιον, ἔπινον', translit: 'ēsthion, epinon', gloss: T('Comían, bebían.') },
    { text: 'ἐπίστευσεν δὲ Ἀβραὰμ τῷ θεῷ', translit: 'episteusen de Abraam tō theō', gloss: T('Y Abraham creyó a Dios.') },
  ],
  tables: [
    { caption: T('λύω en el pasado'), head: [T('Persona'), T('Imperfecto'), T('Aoristo')], rows: [[T('yo'), 'ἔλυον', 'ἔλυσα'], [T('tú'), 'ἔλυες', 'ἔλυσας'], [T('él, ella'), 'ἔλυε(ν)', 'ἔλυσε(ν)'], [T('nosotros'), 'ἐλύομεν', 'ἐλύσαμεν'], [T('vosotros'), 'ἐλύετε', 'ἐλύσατε'], [T('ellos, ellas'), 'ἔλυον', 'ἔλυσαν']] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Qué dice el aoristo sobre la acción?'), options: [T('Que fue rápida.'), T('Que todavía no ha acabado.'), T('La presenta como un todo.')], answer: 2, explanation: T('La duración y la repetición vienen del contexto; el aoristo no las informa.') },
  exercises: [
    { kind: 'fill', prompt: T('Pon {βαπτίζω} en aoristo, «yo»: ___'), answer: 'ἐβάπτισα', hint: T('Aumento delante; la {ζ} cae ante la {σ}.'), explanation: T('Aumento {ἐ-}, caída de la {ζ} y final {-σα}: «bauticé».') },
    { kind: 'choose', prompt: T('{ἐλύομεν} es:'), options: [T('aoristo, «nosotros»'), T('presente, «nosotros»'), T('imperfecto, «nosotros»')], answer: 2, explanation: T('Tiene aumento, así que no es presente; no tiene {σα}, así que no es aoristo.') },
    { kind: 'match', prompt: T('Une el presente con el aoristo.'), pairs: [{ a: 'γράφω', b: 'ἔγραψα' }, { a: 'ἀκούω', b: 'ἤκουσα' }, { a: 'διώκω', b: 'ἐδίωξα' }, { a: 'ποιέω', b: 'ἐποίησα' }], answer: [0, 1, 2, 3], explanation: T('{φσ} da {ψ}, {κσ} da {ξ}, y la vocal del contracto se alarga.') },
  ],
};
