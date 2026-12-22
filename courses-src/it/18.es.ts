import { C, T, V } from '../shared.mts';

export default {
  id: 18,
  title: T('Plurales irregulares'),
  subtitle: T('uomini, uova, città, amici'),
  section: T('La frase y el nombre'),
  bibleRef: ['JHN.1.4', 'REV.21.4', 'MAT.28.20'],
  body: C(`Algunos plurales no siguen la vocal final. Son pocos y muy usados.

## Los que no cambian

Nombres con acento al final, de una sola sílaba y palabras extranjeras: {la città}, {le città} «las ciudades»; {il re}, {i re}; {il bar}, {i bar}.

## Masculino en singular, femenino en plural

{l’uovo}, {le uova} «huevos»; {il braccio}, {le braccia} «brazos»; {il dito}, {le dita} «dedos»; {il ginocchio}, {le ginocchia} «rodillas»; {il paio}, {le paia} «pares». El plural es en {-a} y pide artículo femenino.

## Los únicos

{l’uomo}, {gli uomini} «hombres»; {il dio}, {gli dèi} «dioses»; {il bue}, {i buoi} «bueyes».

## c y g

{-ca} y {-ga} ganan h para guardar el sonido: {amica}, {amiche}. {-co} varía: {amico}, {amici}, pero {fuoco}, {fuochi} «fuegos». {-io} suele quedar en una sola i: {figlio}, {figli}; {occhio}, {occhi} «ojos».`),
  vocab: [
    V('uomo', 'uomo', 'hombre'),
    V('città', 'città', 'ciudad'),
    V('uovo', 'uovo', 'huevo'),
    V('braccio', 'braccio', 'brazo'),
    V('dito', 'dito', 'dedo'),
    V('ginocchio', 'ginocchio', 'rodilla'),
    V('occhio', 'occhio', 'ojo'),
    V('fuoco', 'fuoco', 'fuego'),
    V('amica', 'amica', 'amiga'),
    V('bue', 'bue', 'buey'),
  ],
  rules: [
    { n: '1', text: T('Acento al final: plural igual.') },
    { n: '2', text: T('{-ca}, {-ga} → {-che}, {-ghe}.') },
    { n: '3', text: T('{le uova}, {le braccia}, {le dita}: femenino solo en plural.') },
  ],
  notes: [
    { label: T('I bracci'), text: T('A veces hay dos plurales: {le braccia} del cuerpo, {i bracci} de una cruz o de un río.') },
  ],
  examples: [
    { text: 'e la vita era la luce degli uomini', gloss: T('Y la vida era la luz de los hombres.') },
    { text: 'ogni lacrima dai loro occhi', gloss: T('toda lágrima de sus ojos') },
    { text: 'Le città sono grandi.', gloss: T('Las ciudades son grandes.') },
  ],
  tables: [
    { caption: T('Plurales para memorizar'), head: ['Singular', 'Plural', T('Sentido')], rows: [['l’uomo', 'gli uomini', T('hombres')], ['l’uovo', 'le uova', T('huevos')], ['il dito', 'le dita', T('dedos')], ['il ginocchio', 'le ginocchia', T('rodillas')], ['la città', 'le città', T('ciudades')]] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Cuál es el plural de {l’uovo}?'), options: [T('le uova'), T('gli uovi'), T('le uove')], answer: 0, explanation: T('Cambia de género y termina en {-a}.') },
  exercises: [
    { kind: 'fill', prompt: T('Plural de {l’uomo}: «gli ___».'), answer: 'uomini', hint: T('Gana una sílaba.'), explanation: T('{uomo}, {uomini} es un plural único, heredado del latín.') },
    { kind: 'choose', prompt: T('¿Por qué {amiche} tiene h?'), options: [T('para mantener el sonido duro de la c'), T('porque es masculino'), T('para marcar el plural')], answer: 0, explanation: T('Sin la h, {ce} sonaría «che».') },
    { kind: 'match', prompt: T('Une el singular con el plural.'), pairs: [{ a: 'il re', b: 'i re' }, { a: 'il fuoco', b: 'i fuochi' }, { a: 'l’amico', b: 'gli amici' }, { a: 'il braccio', b: 'le braccia' }], answer: [0, 1, 2, 3], explanation: T('{re} no cambia; {fuoco} guarda el sonido; {amico} no.') },
  ],
};
