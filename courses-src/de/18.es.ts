import { C, T, V } from '../shared.mts';

export default {
  id: 18,
  title: T('El presente'),
  subtitle: T('ich glaube, du glaubst, er glaubt'),
  section: T('Los verbos'),
  bibleRef: ['JHN.1.5', '1CO.13.7', 'PSA.121.3'],
  body: C(`El infinitivo, la forma del diccionario, termina casi siempre en {-en}: {glauben} «creer». Se quita {-en} y se pone la terminación de la persona.

## Las terminaciones

{ich glaube}, {du glaubst}, {er glaubt}, {wir glauben}, {ihr glaubt}, {sie glauben}. El tratamiento formal {Sie} «usted, ustedes» usa la forma de «ellos»: {Sie glauben}.

## Verbos que cambian la vocal

Solo con {du} y {er}, muchos verbos cambian la vocal. De {e} a {i}: {geben}, {du gibst}, {er gibt}; {sprechen} «hablar», {er spricht}. De {e} a {ie}: {sehen}, {er sieht}; {lesen}, {er liest}. De {a} a {ä}: {schlafen} «dormir», {er schläft}.

## Una e de apoyo

La raíz en {-t} o {-d} pide una {e} para poder pronunciarse: {arbeiten} «trabajar», {er arbeitet}; {finden} «encontrar», {er findet}.

## Un presente para todo

{Er liest} vale «él lee» y «él está leyendo». El alemán no tiene una forma propia para la acción en curso, y el presente puede hablar también del futuro próximo.`),
  vocab: [
    V('glauben', 'glauben', 'creer'),
    V('sprechen', 'sprechen', 'hablar'),
    V('schlafen', 'schlafen', 'dormir'),
    V('arbeiten', 'arbeiten', 'trabajar'),
    V('finden', 'finden', 'encontrar'),
    V('scheinen', 'scheinen', 'brillar; parecer'),
    V('hoffen', 'hoffen', 'esperar (tener esperanza)'),
    V('leben', 'leben', 'vivir'),
    V('beten', 'beten', 'orar'),
    V('alles', 'alles', 'todo'),
  ],
  rules: [
    { n: '1', text: T('Terminaciones: {-e}, {-st}, {-t}, {-en}, {-t}, {-en}.') },
    { n: '2', text: T('El cambio de vocal ocurre solo con {du} y {er}, {sie}, {es}.') },
    { n: '3', text: T('Raíz en {-t} o {-d}: {er arbeitet}, {er findet}.') },
  ],
  notes: [
    { label: T('El -et antiguo'), text: T('La Biblia de 1912 a veces guarda una {e} que hoy cayó: {sie glaubet} es el actual {sie glaubt}, {er führet} es {er führt} «él guía». El sentido es el mismo.') },
  ],
  examples: [
    { text: 'Und das Licht scheint in der Finsternis', gloss: T('Y la luz brilla en las tinieblas.') },
    { text: 'sie glaubet alles, sie hoffet alles', gloss: T('Todo lo cree, todo lo espera (el amor).') },
    { text: 'der dich behütet schläft nicht', gloss: T('El que te guarda no duerme.') },
    { text: 'Er liest und betet jeden Tag.', gloss: T('Él lee y ora todos los días.') },
  ],
  tables: [
    { caption: T('El presente'), head: [T('Persona'), 'glauben', 'geben', 'schlafen', 'arbeiten'], rows: [['ich', 'glaube', 'gebe', 'schlafe', 'arbeite'], ['du', 'glaubst', 'gibst', 'schläfst', 'arbeitest'], ['er, sie, es', 'glaubt', 'gibt', 'schläft', 'arbeitet'], ['wir', 'glauben', 'geben', 'schlafen', 'arbeiten'], ['ihr', 'glaubt', 'gebt', 'schlaft', 'arbeitet'], ['sie, Sie', 'glauben', 'geben', 'schlafen', 'arbeiten']] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Cuál es el presente de {geben} con {er}?'), options: [T('er gibt'), T('er gebt'), T('er gibst')], answer: 0, explanation: T('La {e} pasa a {i}, y la terminación de {er} es {-t}.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa con {scheinen}: «Das Licht ___ in der Finsternis» («La luz brilla en las tinieblas»).'), answer: 'scheint', hint: T('Presente, tercera persona del singular.'), explanation: T('{das Licht} vale como {es}: raíz {schein-} más {-t}.') },
    { kind: 'choose', prompt: T('¿Cómo se dice «él está leyendo»?'), options: [T('Er liest.'), T('Er ist liest.'), T('Er lest.')], answer: 0, explanation: T('El presente simple cubre la acción en curso, y {lesen} cambia {e} por {ie}.') },
    { kind: 'match', prompt: T('Une el pronombre con la forma de {sprechen}.'), pairs: [{ a: 'ich', b: 'spreche' }, { a: 'du', b: 'sprichst' }, { a: 'er', b: 'spricht' }, { a: 'ihr', b: 'sprecht' }], answer: [0, 1, 2, 3], explanation: T('La vocal cambia con {du} y {er}, pero no con {ihr}.') },
  ],
};
