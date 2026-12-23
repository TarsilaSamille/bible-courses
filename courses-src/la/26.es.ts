import { C, T, V } from '../shared.mts';

export default {
  id: 26,
  title: T('El adverbio'),
  subtitle: T('bene, vere, fortiter, hodie'),
  section: T('Adverbios y partículas'),
  bibleRef: ['JHN.4.17', 'MAT.27.54', 'PHP.4.4', 'REV.22.20'],
  body: C(`El adverbio dice cómo, cuándo o dónde sucede algo. No tiene género, número ni caso, y por eso no concuerda con nada.

## Del adjetivo al adverbio

Los adjetivos en {-us}, {-a}, {-um} suelen cambiar el final por {-e}: {verus}, {vere} «verdaderamente»; {sanctus}, {sancte}. Los de la tercera usan {-iter}, o {-er} después de {-nt-}: {fortis}, {fortiter} «con fuerza»; {sapiens}, {sapienter} «sabiamente».

## Los irregulares

{bonus} hace {bene} «bien», {malus} hace {male} «mal», {facilis} hace {facile} «fácilmente», {multus} hace {multum} «mucho».

## Más y muy

El comparativo del adverbio es el neutro del adjetivo: {fortius} «con más fuerza», {melius} «mejor». El superlativo termina en {-e}: {fortissime}.

## Tiempo

{hodie} «hoy», {heri} «ayer», {cras} «mañana», {nunc} «ahora», {semper} «siempre», {cito} «pronto, deprisa».

## Lugar

El latín separa tres preguntas: {ubi} «dónde», {quo} «adónde», {unde} «de dónde». Las respuestas siguen: {hic} «aquí», {huc} «hacia acá», {hinc} «de aquí».`),
  vocab: [
    V('bene', 'bene', 'bien'),
    V('male', 'male', 'mal'),
    V('vere', 'vere', 'verdaderamente'),
    V('semper', 'semper', 'siempre'),
    V('cito', 'cito', 'pronto, deprisa'),
    V('heri', 'heri', 'ayer'),
    V('cras', 'cras', 'mañana'),
    V('ubi', 'ubi', 'dónde, donde'),
    V('unde', 'unde', 'de dónde'),
    V('huc', 'huc', 'hacia acá'),
    V('valde', 'valde', 'muy, mucho'),
    V('sapiens', 'sapiens', 'sabio (gen. sapientis)'),
  ],
  rules: [
    { n: '1', text: T('Adjetivo de la 1.ª y 2.ª: adverbio en {-e}. De la 3.ª: en {-iter} o {-nter}.') },
    { n: '2', text: T('Comparativo del adverbio: {-ius}. Superlativo: {-issime}.') },
    { n: '3', text: T('{ubi} dónde, {quo} adónde, {unde} de dónde.') },
  ],
  notes: [
    { label: T('Adverbio o adjetivo'), text: T('{melius} puede ser «mejor» como adjetivo neutro ({verbum melius} «palabra mejor») o como adverbio ({melius facit} «lo hace mejor»). Mira si acompaña a un nombre o a un verbo.') },
  ],
  examples: [
    { text: 'Bene dixisti, quia non habeo virum', gloss: T('Bien dijiste: no tengo marido.') },
    { text: 'Vere Filius Dei erat iste.', gloss: T('Verdaderamente este era Hijo de Dios.') },
    { text: 'Gaudete in Domino semper', gloss: T('Alegraos siempre en el Señor.') },
    { text: 'Etiam venio cito', gloss: T('Sí, vengo pronto.') },
  ],
  tables: [
    { caption: T('Del adjetivo al adverbio'), head: [T('Adjetivo'), T('Adverbio'), T('Comparativo'), T('Superlativo')], rows: [['verus', 'vere', 'verius', 'verissime'], ['fortis', 'fortiter', 'fortius', 'fortissime'], ['sapiens', 'sapienter', 'sapientius', 'sapientissime'], ['bonus', 'bene', 'melius', 'optime'], ['malus', 'male', 'pejus', 'pessime'], ['multus', 'multum', 'plus', 'plurimum']] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Cuál es el adverbio de {fortis}?'), options: [T('fortis'), T('fortem'), T('fortiter')], answer: 2, explanation: T('Los adjetivos de la tercera declinación forman el adverbio con {-iter}. {fortem} es acusativo.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa: «Servus ___ fecit» («el siervo lo hizo mal»; de {malus}).'), answer: 'male', hint: T('Es adverbio y no cambia con el sujeto.'), explanation: T('El adverbio de {malus} es {male}, así como el de {bonus} es {bene}.') },
    { kind: 'choose', prompt: T('«¿Adónde vas?» es:'), options: [T('Ubi vadis?'), T('Unde vadis?'), T('Quo vadis?')], answer: 2, explanation: T('El movimiento a un lugar pide {quo}. {ubi} es «dónde», en reposo, y {unde} es «de dónde».') },
    { kind: 'match', prompt: T('Une el adverbio con su sentido.'), pairs: [{ a: 'heri', b: T('ayer') }, { a: 'hodie', b: T('hoy') }, { a: 'cras', b: T('mañana') }, { a: 'semper', b: T('siempre') }], answer: [0, 1, 2, 3], explanation: T('Son adverbios de tiempo y tienen una sola forma.') },
  ],
};
