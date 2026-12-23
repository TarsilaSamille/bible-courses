import { C, T, V } from '../shared.mts';

export default {
  id: 21,
  title: T('Perfecto medio-pasivo y futuro pasivo'),
  subtitle: T('λέλυται, κέκριται; δοθήσεται'),
  section: T('El verbo'),
  bibleRef: ['MAT.7.7', 'MAT.5.7', 'JHN.3.18', '1CO.15.4'],
  body: C(`Faltan dos piezas del cuadro de las voces.

## El perfecto medio-pasivo

Tiene reduplicación, pero no {κ}, y los finales se unen directamente a la raíz: {λέλυμαι}, {λέλυσαι}, {λέλυται}, {λελύμεθα}, {λέλυσθε}, {λέλυνται}. {κέκριται} es «está juzgado», de {κρίνω}.

Si la raíz termina en consonante, esta se adapta al final: {γράφω} tiene {γέγραμμαι}, pero {γέγραπται} «está escrito».

## El futuro pasivo

Une el {-θη-} del aoristo pasivo, la {σ} del futuro y los finales medios: {λυθήσομαι}, {λυθήσῃ}, {λυθήσεται}. No hay aumento: {ἐλύθην} «fui soltado», {λυθήσομαι} «seré soltado».

{δίδωμι} da {δοθήσεται} «será dado»; {σώζω} da {σωθήσεται} «será salvado»; {ἐλεέω} «tener misericordia» da {ἐλεηθήσονται} «recibirán misericordia».

## ¿Medio o pasivo?

En el presente, el imperfecto y el perfecto, las dos voces tienen la misma forma. {λύεται} puede ser «es soltado» o «suelta para sí». El contexto decide. En el aoristo y el futuro se separan.`),
  vocab: [
    V('ἐλεέω', 'ἐλεέω', 'tener misericordia'),
    V('κρούω', 'κρούω', 'llamar a la puerta'),
    V('ἀνοίγω', 'ἀνοίγω', 'abrir'),
    V('ἤδη', 'ἤδη', 'ya'),
    V('τρίτος', 'τρίτος', 'tercero'),
    V('δοθήσεται', 'δίδωμι', 'será dado'),
    V('κέκριται', 'κρίνω', 'está juzgado'),
    V('ἐγήγερται', 'ἐγείρω', 'ha sido resucitado'),
    V('σωθήσεται', 'σώζω', 'será salvado'),
  ],
  rules: [
    { n: '1', text: T('Perfecto medio-pasivo: reduplicación + raíz + {-μαι}, {-σαι}, {-ται}.') },
    { n: '2', text: T('Futuro pasivo: raíz + {-θησ-} + {-ομαι}, sin aumento.') },
    { n: '3', text: T('Medio y pasivo solo tienen formas separadas en el aoristo y el futuro.') },
  ],
  notes: [
    { label: T('Pasiva sin agente'), text: T('En Mateo 7:7, {δοθήσεται ὑμῖν} no dice quién dará. Muchos lectores entienden que es Dios, y el versículo 11 habla del Padre que da. La gramática solo muestra que la acción se recibe.') },
  ],
  examples: [
    { text: 'Αἰτεῖτε, καὶ δοθήσεται ὑμῖν', translit: 'aiteite, kai dothēsetai hymin', gloss: T('Pedid, y se os dará.') },
    { text: 'αὐτοὶ ἐλεηθήσονται', translit: 'autoi eleēthēsontai', gloss: T('Ellos recibirán misericordia.') },
    { text: 'ὁ μὴ πιστεύων ἤδη κέκριται', translit: 'ho mē pisteuōn ēdē kekritai', gloss: T('El que no cree ya está juzgado.') },
    { text: 'ἐγήγερται τῇ ἡμέρᾳ τῇ τρίτῃ', translit: 'egēgertai tē hēmera tē tritē', gloss: T('Resucitó al tercer día.') },
  ],
  tables: [
    { caption: T('Dos formas pasivas de λύω'), head: [T('Persona'), T('Perfecto medio-pasivo'), T('Futuro pasivo')], rows: [[T('yo'), 'λέλυμαι', 'λυθήσομαι'], [T('tú'), 'λέλυσαι', 'λυθήσῃ'], [T('él, ella'), 'λέλυται', 'λυθήσεται'], [T('nosotros'), 'λελύμεθα', 'λυθησόμεθα'], [T('vosotros'), 'λέλυσθε', 'λυθήσεσθε'], [T('ellos, ellas'), 'λέλυνται', 'λυθήσονται']] },
  ],
  exercise: { kind: 'choose', prompt: T('{σωθήσεται} quiere decir:'), options: [T('será salvado'), T('fue salvado'), T('salvará')], answer: 0, explanation: T('{-θησ-} es la señal del futuro pasivo. «Fue salvado» es {ἐσώθη}, y «salvará» es {σώσει}.') },
  exercises: [
    { kind: 'fill', prompt: T('Pon {λύω} en perfecto medio-pasivo, «él»: ___'), answer: 'λέλυται', hint: T('Reduplicación, raíz y un final con {τ}, sin {κ}.'), explanation: T('{λε} + {λυ} + {ται}: «está suelto».') },
    { kind: 'choose', prompt: T('¿Qué forma puede ser media o pasiva?'), options: [T('λύεται'), T('λυθήσεται'), T('λύσεται')], answer: 0, explanation: T('En el presente las dos voces son iguales. {λύσεται} es futuro medio y {λυθήσεται} es futuro pasivo.') },
    { kind: 'match', prompt: T('Une la forma con su descripción.'), pairs: [{ a: 'ἐλύθη', b: T('aoristo pasivo') }, { a: 'λυθήσεται', b: T('futuro pasivo') }, { a: 'λέλυται', b: T('perfecto medio-pasivo') }, { a: 'λέλυκεν', b: T('perfecto activo') }], answer: [0, 1, 2, 3], explanation: T('El aumento marca el aoristo, {-θησ-} el futuro pasivo, la reduplicación los dos perfectos, y la {κ} el activo.') },
  ],
};
