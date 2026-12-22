import { C, T, V } from '../shared.mts';

export default {
  id: 10,
  title: T('El futuro y el condizionale'),
  subtitle: T('parlerò, parlerei'),
  section: T('Los tiempos del verbo'),
  bibleRef: ['JHN.8.32', 'REV.21.4', 'LUK.15.18'],
  body: C(`Los dos salen de la misma raíz, casi el infinitivo. Solo cambia el final.

## El futuro

{-ò}, {-ai}, {-à}, {-emo}, {-ete}, {-anno}. Los verbos en {-are} cambian la {a} por {e}: {parlerò} «hablaré», {leggerò}, {dormirò}. El acento en {-ò} y {-à} es obligatorio.

## El condizionale

{-ei}, {-esti}, {-ebbe}, {-emmo}, {-este}, {-ebbero}: {parlerei} «hablaría». Sirve para lo que dependería de algo y para pedir con cortesía: {vorrei} «quisiera».

## Raíces cortas

{sarò} «seré», {avrò} «tendré», {andrò} «iré», {farò} «haré», {verrò} «vendré», {vedrò} «veré», {potrò}, {dovrò}, {vorrò}. En el condizionale la raíz es la misma: {sarei}, {avrei}, {andrei}.

## Una letra importa

{parleremo} «hablaremos» tiene una {m}; {parleremmo} «hablaríamos» tiene dos. {farò} es «haré»; {farei} es «yo haría».`),
  vocab: [
    V('conoscerete', 'conoscere', 'conoceréis'),
    V('farà', 'fare', 'hará'),
    V('libero', 'libero', 'libre'),
    V('asciugare', 'asciugare', 'enjugar'),
    V('lacrima', 'lacrima', 'lágrima'),
    V('morte', 'morte', 'muerte'),
    V('alzarsi', 'alzare', 'levantarse'),
    V('vorrei', 'volere', 'quisiera'),
    V('domani', 'domani', 'mañana'),
  ],
  rules: [
    { n: '1', text: T('Futuro: {-ò}, {-ai}, {-à}, {-emo}, {-ete}, {-anno}.') },
    { n: '2', text: T('Condizionale: {-ei}, {-esti}, {-ebbe}, {-emmo}, {-este}, {-ebbero}.') },
    { n: '3', text: T('«Habría dicho» = condizionale del auxiliar + participio: {avrei detto}, {sarei andato}.') },
  ],
  notes: [
    { label: T('Futuro de suposición'), text: T('Como en español, {sarà} puede ser «será, debe de ser»: {sarà vero?} «¿será verdad?».') },
  ],
  examples: [
    { text: 'conoscerete la verità e la verità vi farà liberi', gloss: T('Conoceréis la verdad, y la verdad os hará libres.') },
    { text: 'Egli asciugherà ogni lacrima dai loro occhi', gloss: T('Él enjugará toda lágrima de sus ojos.') },
    { text: 'Vorrei leggere il Vangelo.', gloss: T('Quisiera leer el Evangelio.') },
  ],
  tables: [
    { caption: T('Futuro y condizionale'), head: [T('Persona'), T('Futuro'), 'Condizionale'], rows: [['io', 'parlerò', 'parlerei'], ['tu', 'parlerai', 'parleresti'], ['lui, lei', 'parlerà', 'parlerebbe'], ['noi', 'parleremo', 'parleremmo'], ['voi', 'parlerete', 'parlereste'], ['loro', 'parleranno', 'parlerebbero']] },
  ],
  exercise: { kind: 'choose', prompt: T('{farei} es:'), options: [T('haré'), T('yo haría'), T('yo hacía')], answer: 1, explanation: T('El futuro es {farò}.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa: «Dio ___ con noi» (essere, futuro).'), answer: 'sarà', hint: T('La raíz es sar-, con acento al final.'), explanation: T('{essere} tiene raíz corta en futuro: {sarò}, {sarai}, {sarà}.') },
    { kind: 'choose', prompt: T('«Hablaríamos» se escribe:'), options: [T('parleremo'), T('parleremmo'), T('parlaremmo')], answer: 1, explanation: T('Con dos m es condizionale. Y la {a} del infinitivo pasa a {e}.') },
    { kind: 'match', prompt: T('Une el infinitivo con el futuro.'), pairs: [{ a: 'venire', b: 'verrò' }, { a: 'vedere', b: 'vedrò' }, { a: 'avere', b: 'avrò' }, { a: 'andare', b: 'andrò' }], answer: [0, 1, 2, 3], explanation: T('Todos pierden una vocal; {venire} además cambia la n por r.') },
  ],
};
