import { C, T, V } from '../shared.mts';

export default {
  id: 3,
  title: T('El presente simple'),
  subtitle: T('I know, he knows, they do not know'),
  section: T('El verbo'),
  bibleRef: ['JHN.10.27', 'MAT.6.28', '1CO.13.4'],
  body: C(`El presente simple habla de lo que pasa en general, de lo que se repite y de lo que es verdad: {we pray every day} «oramos todos los días».

## Una sola terminación

La forma base sirve para {I}, {you}, {we} y {they}. Con {he}, {she} e {it} se añade {-s}: {I know}, {he knows} «él conoce».

Tras {s}, {x}, {ch}, {sh} y {o} se usa {-es}: {he teaches} «él enseña», {he goes} «él va». Consonante + {y} pasa a {-ies}: {cry}, {he cries} «él clama».

## Negar

Se usa {do not} o {does not} + forma base: {they do not hear} «ellos no oyen», {he does not hear} «él no oye». La {-s} ya está en {does}, y {hear} va sin ella. Forma corta: {don't}, {doesn't}.

## Preguntar

{do} o {does} va antes del sujeto: {Do you know him?} «¿Lo conoces?», {Does he know you?} «¿Él te conoce?».

## En la KJV

El final {-eth} equivale a la {-s} de hoy: {he believeth} es {he believes}. Con {thou}, el final es {-est}: {thou knowest} es {you know}. La negación podía ir sin {do}: {they toil not} es {they do not toil}.`),
  vocab: [
    V('know', 'know', 'conocer, saber'),
    V('hear', 'hear', 'oír'),
    V('believe', 'believe', 'creer'),
    V('follow', 'follow', 'seguir'),
    V('pray', 'pray', 'orar'),
    V('teach', 'teach', 'enseñar'),
    V('cry', 'cry', 'clamar, llorar'),
    V('toil', 'toil', 'trabajar duro'),
    V('grow', 'grow', 'crecer'),
    V('voice', 'voice', 'voz'),
  ],
  rules: [
    { n: '1', text: T('{he, she, it} + verbo con {-s} o {-es}.') },
    { n: '2', text: T('Negación y pregunta: {do} o {does} + forma base.') },
    { n: '3', text: T('{be} no usa {do}: {he is not}, {is he?}.') },
  ],
  notes: [
    { label: T('El sonido de -s'), text: T('Tras {p}, {t}, {k} y {f} suena como «s»: {speaks}. Tras vocal y otros sonidos sonoros vibra, como en {is}: {knows}, {hears}. En {teaches} forma una sílaba más.') },
  ],
  examples: [
    { text: 'My sheep hear my voice, and I know them, and they follow me', gloss: T('Mis ovejas oyen mi voz, y yo las conozco, y me siguen.') },
    { text: 'they toil not, neither do they spin', gloss: T('No trabajan ni hilan.') },
    { text: 'Charity suffereth long, and is kind', gloss: T('El amor es paciente y es bondadoso.') },
    { text: 'He does not know the way.', gloss: T('Él no conoce el camino.') },
  ],
  tables: [
    { caption: T('El verbo know'), head: [T('Sujeto'), T('Afirmación'), T('Negación'), T('Pregunta')], rows: [['I', 'I know', 'I do not know', 'do I know?'], ['you', 'you know', 'you do not know', 'do you know?'], ['he, she, it', 'he knows', 'he does not know', 'does he know?'], ['we', 'we know', 'we do not know', 'do we know?'], ['they', 'they know', 'they do not know', 'do they know?']] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Qué frase es correcta?'), options: [T('He does not hear.'), T('He does not hears.'), T('He do not hear.')], answer: 0, explanation: T('La {-s} aparece una sola vez, en {does}; el verbo principal queda en la forma base.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa con {teach} en presente: «She ___ the children» («Ella enseña a los niños»).'), answer: 'teaches', hint: T('El verbo termina en ch y el sujeto es «ella».'), explanation: T('Tras {ch}, la terminación de {he, she, it} es {-es}.') },
    { kind: 'choose', prompt: T('{he believeth}, en la KJV, es hoy:'), options: [T('he believes'), T('he believed'), T('he is believed')], answer: 0, explanation: T('{-eth} marca el presente de {he, she, it}, como la {-s} actual.') },
    { kind: 'match', prompt: T('Une el sujeto con el verbo.'), pairs: [{ a: 'I', b: 'am here' }, { a: 'John', b: 'goes home' }, { a: 'the children', b: 'go home' }], answer: [0, 1, 2], explanation: T('{John} es {he} y pide {goes}; {the children} es {they} y pide {go}; {am} solo combina con {I}.') },
  ],
};
