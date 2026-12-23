import { C, T, V } from '../shared.mts';

export default {
  id: 10,
  title: T('El adverbio'),
  subtitle: T('vraiment, vite, très, beaucoup'),
  section: T('Adjetivos y adverbios'),
  bibleRef: ['JHN.8.31', 'LUK.15.22', 'JHN.8.36', 'LUK.2.14'],
  body: C(`El adverbio dice cómo, cuánto o dónde. No cambia de género ni de número.

## Formarlos con -ment

Se parte en general del femenino: {doux}, {douce}, {doucement} «suavemente»; {heureux}, {heureuse}, {heureusement} «felizmente, por suerte». Es como nuestro «-mente».

Si el masculino termina en vocal, se parte de él: {vrai} «verdadero», {vraiment} «verdaderamente».

Los adjetivos en {-ant} y {-ent} dan en general {-amment} y {-emment}: {constant}, {constamment}; {patient}, {patiemment}. Los dos finales suenan igual.

## Formas propias

{bien} «bien», {mal} «mal», {vite} «deprisa», {ensemble} «juntos».

## Cuánto

{très} «muy» va antes de adjetivo o adverbio: {très grand}, {très bien}. {beaucoup} «mucho» acompaña al verbo: {il travaille beaucoup} «él trabaja mucho». Es la misma diferencia que entre «muy» y «mucho».

{trop} «demasiado», {assez} «bastante», {peu} «poco». Con nombre se pone {de}: {trop de vent} «demasiado viento».

## El lugar

En general, justo después del verbo conjugado: {elle parle bien} «ella habla bien».`),
  vocab: [
    V('vrai', 'vrai', 'verdadero'),
    V('vraiment', 'vraiment', 'verdaderamente'),
    V('doucement', 'doucement', 'suavemente, despacio'),
    V('bien', 'bien', 'bien'),
    V('vite', 'vite', 'deprisa'),
    V('ensemble', 'ensemble', 'juntos'),
    V('très', 'très', 'muy'),
    V('trop', 'trop', 'demasiado'),
    V('assez', 'assez', 'bastante'),
    V('peu', 'peu', 'poco'),
    V('libre', 'libre', 'libre'),
  ],
  rules: [
    { n: '1', text: T('Femenino + {-ment}; si el masculino termina en vocal, masculino + {-ment}.') },
    { n: '2', text: T('{très} + adjetivo o adverbio; verbo + {beaucoup}.') },
    { n: '3', text: T('{beaucoup}, {trop}, {assez}, {peu} + {de} + nombre.') },
  ],
  notes: [
    { label: T('vite no es adjetivo'), text: T('{vite} acompaña al verbo: {il court vite} «él corre deprisa». Para el nombre se usa {rapide}: {un cheval rapide} «un caballo rápido».') },
  ],
  examples: [
    { text: 'vous êtes vraiment mes disciples', gloss: T('Sois verdaderamente mis discípulos.') },
    { text: 'Apportez vite la plus belle robe', gloss: T('Traed deprisa el vestido más hermoso.') },
    { text: 'vous serez réellement libres', gloss: T('Seréis realmente libres.') },
    { text: 'Gloire à Dieu dans les lieux très hauts', gloss: T('Gloria a Dios en los lugares altísimos.') },
  ],
  tables: [
    { caption: T('Del adjetivo al adverbio'), head: [T('Masculino'), T('Femenino'), T('Adverbio')], rows: [['doux', 'douce', 'doucement'], ['heureux', 'heureuse', 'heureusement'], ['vrai', 'vraie', 'vraiment'], ['constant', 'constante', 'constamment'], ['patient', 'patiente', 'patiemment']] },
  ],
  exercise: { kind: 'choose', prompt: T('El adverbio de {doux} es:'), options: [T('douxment'), T('doucement'), T('douement')], answer: 1, explanation: T('Se parte del femenino {douce} y se añade {-ment}.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa: «Elle parle ___ bien» («ella habla muy bien»).'), answer: 'très', hint: T('{bien} es adverbio.'), explanation: T('Ante adverbio se usa {très}; {beaucoup} acompaña a los verbos.') },
    { kind: 'choose', prompt: T('«Él trabaja mucho» es:'), options: [T('Il travaille très'), T('Il travaille beaucoup'), T('Il travaille beaucoup de')], answer: 1, explanation: T('Con verbo, «mucho» es {beaucoup}. {très} pide adjetivo o adverbio.') },
    { kind: 'match', prompt: T('Une el adverbio con su sentido.'), pairs: [{ a: 'vite', b: T('deprisa') }, { a: 'trop', b: T('demasiado') }, { a: 'peu', b: T('poco') }, { a: 'ensemble', b: T('juntos') }], answer: [0, 1, 2, 3], explanation: T('Son formas propias, sin {-ment}, y no cambian.') },
  ],
};
