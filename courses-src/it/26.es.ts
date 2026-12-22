import { C, T, V } from '../shared.mts';

export default {
  id: 26,
  title: T('Las conjunciones'),
  subtitle: T('ma, perché, benché, se'),
  section: T('Números, conjunciones y gerundio'),
  bibleRef: ['JHN.3.16-17', 'JHN.11.25'],
  body: C(`Unen palabras y frases. Algunas piden {congiuntivo}.

## Unir y oponer

{e} «y», {o} «o», {ma} «pero», {però} «sin embargo», {quindi} y {dunque} «por tanto». Ante la misma vocal, {e} suele pasar a {ed}: {ed essi}.

## perché tiene tres usos

Pregunta: {perché piangi?} «¿por qué lloras?». Respuesta: {perché ho paura} «porque tengo miedo». Y «para que», con {congiuntivo}: {perché il mondo sia salvato}.

## Las que piden congiuntivo

{benché} y {sebbene} «aunque», {affinché} «para que», {prima che} «antes de que», {a meno che} «a no ser que»: {benché sia tardi} «aunque sea tarde».

## Tiempo y causa con indicativo

{quando} «cuando», {mentre} «mientras», {dopo che} «después de que», {poiché} «ya que», {anche se} «aunque, incluso si».

## Si

Condición real: {se vieni, ti vedo}. Condición imaginada: {se venissi, ti vedrei} «si vinieras, te vería», con {congiuntivo} imperfecto y {condizionale}.`),
  vocab: [
    V('e', 'e', 'y'),
    V('ma', 'ma', 'pero'),
    V('però', 'però', 'sin embargo'),
    V('dunque', 'dunque', 'por tanto'),
    V('perché', 'perché', 'porque; por qué; para que'),
    V('benché', 'benché', 'aunque'),
    V('poiché', 'poiché', 'ya que, pues'),
    V('se', 'se', 'si'),
    V('salvare', 'salvare', 'salvar'),
    V('giudicare', 'giudicare', 'juzgar'),
  ],
  rules: [
    { n: '1', text: T('{benché}, {affinché}, {prima che} + {congiuntivo}.') },
    { n: '2', text: T('{anche se} suele ir con indicativo.') },
    { n: '3', text: T('{perché} + {congiuntivo} = «para que»; + indicativo = «porque».') },
  ],
  notes: [
    { label: T('El acento de perché'), text: T('{perché}, {poiché} y {né} llevan acento agudo. {è} y {cioè} llevan grave.') },
  ],
  examples: [
    { text: 'ma perché il mondo sia salvato per mezzo di lui', gloss: T('sino para que el mundo sea salvo por él') },
    { text: 'chi crede in me, anche se muore, vivrà', gloss: T('El que cree en mí, aunque muera, vivirá.') },
    { text: 'Benché sia stanco, prega.', gloss: T('Aunque está cansado, ora.') },
  ],
  tables: [
    { caption: T('Conjunción y modo'), head: [T('Conjunción'), T('Sentido'), T('Modo')], rows: [['benché', T('aunque'), 'congiuntivo'], ['affinché', T('para que'), 'congiuntivo'], ['anche se', T('aunque'), T('indicativo')], ['poiché', T('ya que'), T('indicativo')]] },
  ],
  exercise: { kind: 'choose', prompt: T('En {perché il mondo sia salvato}, {perché} es:'), options: [T('porque'), T('¿por qué?'), T('para que')], answer: 2, explanation: T('El {congiuntivo} {sia} muestra la finalidad.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa: «Benché ___ tardi, prega» (essere).'), answer: 'sia', hint: T('{congiuntivo} presente.'), explanation: T('{benché} siempre pide {congiuntivo}.') },
    { kind: 'choose', prompt: T('«Si vinieras, te vería» es:'), options: [T('Se vieni, ti vedo'), T('Se verresti, ti vedrei'), T('Se venissi, ti vedrei')], answer: 2, explanation: T('La condición imaginada usa {congiuntivo} imperfecto tras {se}, nunca {condizionale}.') },
    { kind: 'match', prompt: T('Une la conjunción con su sentido.'), pairs: [{ a: 'ma', b: T('pero') }, { a: 'dunque', b: T('por tanto') }, { a: 'prima che', b: T('antes de que') }, { a: 'mentre', b: T('mientras') }], answer: [0, 1, 2, 3], explanation: T('De las cuatro, solo {prima che} pide {congiuntivo}.') },
  ],
};
