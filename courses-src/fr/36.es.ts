import { C, T, V } from '../shared.mts';

export default {
  id: 36,
  title: T('Lectura: el Salmo 23'),
  subtitle: T('L’Éternel est mon berger'),
  section: T('Lecturas'),
  bibleRef: ['PSA.23.1-6'],
  body: C(`El salmo está casi todo en presente. Lo que cambia es la persona: primero se habla de Dios, luego se habla con él.

## Hablar de él (v. 1-3)

{L’Éternel est mon berger: je ne manquerai de rien}. {manquer de} es «carecer de», en futuro; {rien} cierra la negación abierta por {ne}.

{Il me fait reposer}: {faire} + infinitivo es «hacer que alguien haga». {Il me dirige}, {Il restaure}, {Il me conduit}: todo en tercera persona. {paisibles} concuerda con {eaux}, en plural.

## Hablar con él (v. 4-5)

En medio del versículo 4, {il} pasa a {tu}: {car tu es avec moi}. {je ne crains aucun mal}: {aucun} tampoco necesita {pas}. {Ta houlette et ton bâton me rassurent}: dos sujetos, verbo en plural. {ta} y {ton} siguen el género de cada nombre.

{Tu oins d’huile ma tête}: {oindre} «ungir» es hoy una palabra rara, del lenguaje religioso.

## Mirar adelante (v. 6)

Vuelve el futuro: {m’accompagneront}, plural por {le bonheur et la grâce}, y {j’habiterai}. El último trozo, {Jusqu’à la fin de mes jours}, cierra el salmo con el tiempo de una vida.`),
  vocab: [
    V('manquer', 'manquer', 'faltar, carecer'),
    V('reposer', 'reposer', 'reposar'),
    V('pâturage', 'pâturage', 'pasto'),
    V('conduire', 'conduire', 'conducir'),
    V('ombre', 'ombre', 'sombra'),
    V('houlette', 'houlette', 'cayado de pastor'),
    V('rassurer', 'rassurer', 'tranquilizar'),
    V('huile', 'huile', 'aceite'),
    V('coupe', 'coupe', 'copa'),
    V('déborder', 'déborder', 'desbordar'),
    V('accompagner', 'accompagner', 'acompañar'),
    V('bonheur', 'bonheur', 'felicidad, bien'),
  ],
  rules: [
    { n: '1', text: T('{ne} … {rien} y {ne} … {aucun}: negación completa, sin {pas}.') },
    { n: '2', text: T('{faire} + infinitivo: hacer que otro actúe.') },
    { n: '3', text: T('Dos sujetos unidos por {et}: verbo en plural.') },
  ],
  notes: [
    { label: T('L’Éternel'), text: T('Donde muchas Biblias dicen «el Señor» o «Jehová», la Segond usa {l’Éternel} para el nombre de Dios en el Antiguo Testamento. Es el adjetivo {éternel} usado como nombre, con artículo y mayúscula.') },
  ],
  examples: [
    { text: 'je ne manquerai de rien', gloss: T('No me faltará nada.') },
    { text: 'Il me fait reposer dans de verts pâturages', gloss: T('Él me hace reposar en verdes pastos.') },
    { text: 'Je ne crains aucun mal, car tu es avec moi', gloss: T('No temo ningún mal, porque tú estás conmigo.') },
    { text: 'Tu oins d’huile ma tête, Et ma coupe déborde', gloss: T('Unges con aceite mi cabeza, y mi copa rebosa.') },
  ],
  tables: [
    { caption: T('Las personas del salmo'), head: [T('Versículos'), T('Dios es'), T('Verbos')], rows: [['1-3', 'il', 'est, fait, dirige, restaure, conduit'], ['4-5', 'tu', 'es, dresses, oins']] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Dónde empieza el salmo a hablar con Dios?'), options: [T('en el versículo 4'), T('en el versículo 2'), T('en el versículo 6')], answer: 0, explanation: T('{car tu es avec moi}: ahí aparece el primer {tu}.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa: «je ne manquerai de ___» («no careceré de nada»).'), answer: 'rien', hint: T('Lo contrario de {quelque chose}.'), explanation: T('{ne} … {rien} forma la negación sin {pas}.') },
    { kind: 'choose', prompt: T('¿Por qué {rassurent} está en plural?'), options: [T('tiene dos sujetos, {houlette} y {bâton}'), T('{me} es plural'), T('{houlette} es plural')], answer: 0, explanation: T('{ta houlette et ton bâton} son dos cosas en singular; juntas piden verbo en plural.') },
    { kind: 'match', prompt: T('Une el verbo con lo que lo completa en el salmo.'), pairs: [{ a: 'Il restaure', b: 'mon âme' }, { a: 'Tu dresses', b: 'une table' }, { a: 'J’habiterai', b: 'dans la maison de l’Éternel' }, { a: 'Je ne crains', b: 'aucun mal' }], answer: [0, 1, 2, 3], explanation: T('El primer verbo es de {il}, el segundo de {tu}, y los dos últimos de {je}.') },
  ],
};
