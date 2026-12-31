import { C, T, V } from '../shared.mts';

export default {
  id: 25,
  title: T('Los pronombres personales'),
  subtitle: T('je le vois, je lui parle, avec moi'),
  section: T('Los pronombres'),
  bibleRef: ['JHN.10.27-28', 'JHN.15.4', 'JHN.10.14'],
  body: C(`El pronombre cambia según su papel en la frase: quién actúa, quién recibe, a quién se dirige.

## Objeto directo

{me}, {te}, {le}, {la}, {nous}, {vous}, {les}. Va antes del verbo: {je le vois} «lo veo», {je la connais} «la conozco», {je les aime} «los amo». Ante vocal: {m’}, {t’}, {l’}.

## Objeto indirecto

Con verbos que piden {à} + persona se usa {lui} «le, a él, a ella» y {leur} «les, a ellos, a ellas»: {je parle à Marie}, {je lui parle}. {me}, {te}, {nous} y {vous} no cambian.

## Formas fuertes

Tras preposición, y para destacar: {moi}, {toi}, {lui}, {elle}, {nous}, {vous}, {eux}, {elles}. {avec moi} «conmigo», {pour eux} «para ellos», {moi, je crois} «yo, por mi parte, creo».

## El lugar

El pronombre va antes del auxiliar: {je l’ai vu} «lo vi». Con infinitivo, va antes del infinitivo: {je veux le voir} «quiero verlo». La negación lo rodea todo: {je ne le vois pas}.`),
  vocab: [
    V('le', 'le', 'lo, el'),
    V('lui', 'lui', 'le; él'),
    V('leur', 'leur', 'les; su'),
    V('moi', 'moi', 'mí, yo'),
    V('toi', 'toi', 'ti, tú'),
    V('eux', 'eux', 'ellos'),
    V('suivre', 'suivre', 'seguir'),
    V('demeurer', 'demeurer', 'permanecer'),
    V('connaître', 'connaître', 'conocer'),
    V('même', 'même', 'mismo, hasta'),
  ],
  rules: [
    { n: '1', text: T('Directo: {le}, {la}, {les}. Indirecto: {lui}, {leur}.') },
    { n: '2', text: T('Antes del verbo; con infinitivo, antes del infinitivo.') },
    { n: '3', text: T('Tras preposición: {moi}, {toi}, {lui}, {elle}, {nous}, {vous}, {eux}, {elles}.') },
  ],
  notes: [
    { label: T('lui, dos usos'), text: T('Antes del verbo, {lui} es «a él» o «a ella». Tras preposición, {lui} es solo «él»; «ella» es {elle}: {je lui parle}, pero {avec elle}.') },
  ],
  examples: [
    { text: 'je les connais, et elles me suivent', gloss: T('Yo las conozco, y ellas me siguen.') },
    { text: 'Je leur donne la vie éternelle', gloss: T('Yo les doy la vida eterna.') },
    { text: 'Demeurez en moi, et je demeurerai en vous', gloss: T('Permaneced en mí, y yo permaneceré en vosotros.') },
  ],
  tables: [
    { caption: T('Los pronombres'), head: [T('Sujeto'), T('Directo'), T('Indirecto'), T('Fuerte')], rows: [['je', 'me', 'me', 'moi'], ['tu', 'te', 'te', 'toi'], ['il', 'le', 'lui', 'lui'], ['elle', 'la', 'lui', 'elle'], ['nous', 'nous', 'nous', 'nous'], ['vous', 'vous', 'vous', 'vous'], ['ils', 'les', 'leur', 'eux'], ['elles', 'les', 'leur', 'elles']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Hablo con él» es:'), options: [T('Je le parle'), T('Je lui parle'), T('Je parle il')], answer: 1, explanation: T('Se dice {parler à quelqu’un}, así que el pronombre es el indirecto.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa: «Voici mes brebis. Je ___ connais.» («Aquí están mis ovejas. Yo las conozco.»)'), answer: 'les', hint: T('Objeto directo, plural.'), explanation: T('{connaître} lleva objeto directo, y el plural es igual para los dos géneros.') },
    { kind: 'choose', prompt: T('«Con ellos» es:'), options: [T('avec ils'), T('avec eux'), T('avec leur')], answer: 1, explanation: T('Tras preposición se usa la forma fuerte.') },
    { kind: 'match', prompt: T('Une el sujeto con la forma fuerte.'), pairs: [{ a: 'je', b: 'moi' }, { a: 'tu', b: 'toi' }, { a: 'il', b: 'lui' }, { a: 'ils', b: 'eux' }], answer: [0, 1, 2, 3], explanation: T('En {elle}, {nous}, {vous} y {elles}, la forma fuerte es igual al sujeto.') },
  ],
};
