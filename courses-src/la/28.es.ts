import { C, T, V } from '../shared.mts';

export default {
  id: 28,
  title: T('El subjuntivo completo'),
  subtitle: T('amem, amarem, amaverim, amavissem'),
  section: T('Los tiempos del verbo y los modos'),
  bibleRef: ['JHN.13.12', 'JHN.17.3', 'PSA.21.25', 'JHN.11.32'],
  body: C(`El subjuntivo tiene cuatro tiempos. Ya conoces tres. Falta el perfecto, y con él se completa el cuadro.

## Los dos de la base del presente

El presente cambia la vocal: {amem}, {habeam}, {mittam}, {audiam}. El imperfecto es el infinitivo con el final de la persona: {amarem}, {haberem}, {mitterem}, {audirem}.

## Los dos de la base del perfecto

El perfecto añade {-erim}: {amaverim}, {fecerim}. El pluscuamperfecto añade {-issem}: {amavissem}, {fecissem}.

## En la pasiva

Presente e imperfecto usan los finales pasivos: {amer}, {ametur}; {amarer}, {amaretur}. Los otros dos usan el participio: {amatus sim}, {amatus essem}.

## Perfecto y futuro perfecto

Se parecen mucho: {fecerit} puede ser los dos. Solo «yo» los separa: {fecerim} es subjuntivo, {fecero} es futuro perfecto. {si} y la promesa de algo que vendrá indican el futuro.

## Cuándo aparece el perfecto

En preguntas dependientes, {scio quid feceris} «sé qué hiciste», y en prohibiciones con {ne}, {ne discesseris} «no te alejes».`),
  vocab: [
    V('fecerim', 'facio', 'que yo haya hecho'),
    V('venisset', 'venio', 'hubiera venido'),
    V('cognosco', 'cognosco', 'conocer (perf. cognovi)'),
    V('solus', 'solus', 'solo, único'),
    V('exaudio', 'exaudio', 'oír, atender'),
    V('clamarem', 'clamo', 'clamara, clamaba'),
    V('lavo', 'lavo', 'lavar (perf. lavi)'),
    V('pes', 'pes', 'pie (m., gen. pedis)'),
    V('surgo', 'surgo', 'levantarse (perf. surrexi)'),
  ],
  rules: [
    { n: '1', text: T('Imperfecto: infinitivo presente + {-m}, {-s}, {-t}.') },
    { n: '2', text: T('Perfecto: base del perfecto + {-erim}.') },
    { n: '3', text: T('Pluscuamperfecto: base del perfecto + {-issem}.') },
  ],
  notes: [
    { label: T('Cum y los dos pasados'), text: T('{cum clamarem} es «cuando yo clamaba», al mismo tiempo. {cum venisset} es «cuando hubo venido, después de venir», antes. El tiempo del subjuntivo muestra el orden de los hechos.') },
  ],
  examples: [
    { text: 'Scitis quid fecerim vobis?', gloss: T('¿Sabéis lo que os he hecho?') },
    { text: 'ut cognoscant te, solum Deum verum', gloss: T('Que te conozcan a ti, el único Dios verdadero.') },
    { text: 'et cum clamarem ad eum, exaudivit me', gloss: T('Y cuando yo clamaba a él, me escuchó.') },
    { text: 'Maria ergo, cum venisset ubi erat Jesus', gloss: T('María, entonces, cuando llegó adonde estaba Jesús.') },
  ],
  tables: [
    { caption: T('El subjuntivo activo, «él»'), head: [T('Tiempo'), 'amo', 'habeo', 'mitto', 'audio', 'sum'], rows: [[T('Presente'), 'amet', 'habeat', 'mittat', 'audiat', 'sit'], [T('Imperfecto'), 'amaret', 'haberet', 'mitteret', 'audiret', 'esset'], [T('Perfecto'), 'amaverit', 'habuerit', 'miserit', 'audiverit', 'fuerit'], [T('Pluscuamperfecto'), 'amavisset', 'habuisset', 'misisset', 'audivisset', 'fuisset']] },
    { caption: T('El subjuntivo pasivo de amo'), head: [T('Persona'), T('Presente'), T('Imperfecto'), T('Perfecto'), T('Pluscuamperfecto')], rows: [[T('yo'), 'amer', 'amarer', 'amatus sim', 'amatus essem'], [T('tú'), 'ameris', 'amareris', 'amatus sis', 'amatus esses'], [T('él'), 'ametur', 'amaretur', 'amatus sit', 'amatus esset'], [T('nosotros'), 'amemur', 'amaremur', 'amati simus', 'amati essemus'], [T('vosotros'), 'amemini', 'amaremini', 'amati sitis', 'amati essetis'], [T('ellos'), 'amentur', 'amarentur', 'amati sint', 'amati essent']] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Cuál de estas formas es el perfecto de subjuntivo?'), options: [T('fecero'), T('fecerim'), T('feceram')], answer: 1, explanation: T('{fecero} es futuro perfecto y {feceram} es pluscuamperfecto de indicativo. La marca del subjuntivo aquí es {-erim}.') },
  exercises: [
    { kind: 'fill', prompt: T('Escribe el imperfecto de subjuntivo de {mitto}, «yo»: ___'), answer: 'mitterem', hint: T('Parte del infinitivo presente.'), explanation: T('El infinitivo es {mittere}, y «yo» añade {-m}.') },
    { kind: 'choose', prompt: T('{venisset} es:'), options: [T('imperfecto de subjuntivo'), T('pluscuamperfecto de subjuntivo'), T('perfecto de subjuntivo')], answer: 1, explanation: T('{-isse-} sobre la base del perfecto marca este tiempo. El imperfecto sería {veniret}.') },
    { kind: 'match', prompt: T('Une la forma con el tiempo del subjuntivo.'), pairs: [{ a: 'amem', b: T('presente') }, { a: 'amarem', b: T('imperfecto') }, { a: 'amaverim', b: T('perfecto') }, { a: 'amavissem', b: T('pluscuamperfecto') }], answer: [0, 1, 2, 3], explanation: T('Los dos primeros parten del presente, y los dos últimos de la base {amav-}.') },
  ],
};
