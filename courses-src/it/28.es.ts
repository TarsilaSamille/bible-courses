import { C, T, V } from '../shared.mts';

export default {
  id: 28,
  title: T('Lectura: Romanos 12:1-2'),
  subtitle: T('Vi esorto dunque, fratelli'),
  section: T('Lecturas y repaso'),
  bibleRef: ['ROM.12.1-2', 'ROM.8.31'],
  body: C(`Pablo pasa de la enseñanza al ruego. El texto junta pronombres, órdenes y {congiuntivo}.

## Versículo 1

{Vi esorto dunque}: {vi} «os» antes del verbo, {dunque} «por tanto» porque el ruego sale de lo que ya dijo. {a presentare i vostri corpi} «a presentar vuestros cuerpos»: {esortare a} + infinitivo. {gradito a Dio} «agradable a Dios».

## Versículo 2

{Non conformatevi} es prohibición con «vosotros»: {non} + presente, y el pronombre unido al final. {ma siate trasformati} «sino sed transformados»: {siate} es la orden de {essere} con «vosotros», y el conjunto es pasiva. El cambio se recibe.

{mediante il rinnovamento} «mediante la renovación». {affinché conosciate} «para que conozcáis»: {affinché} con {congiuntivo}. {quale sia la volontà} «cuál es la voluntad»: la pregunta indirecta también usa {congiuntivo}.`),
  vocab: [
    V('esortare', 'esortare', 'exhortar, rogar'),
    V('corpo', 'corpo', 'cuerpo'),
    V('sacrificio', 'sacrificio', 'sacrificio'),
    V('vivente', 'vivente', 'vivo'),
    V('gradito', 'gradito', 'agradable'),
    V('culto', 'culto', 'culto'),
    V('conformare', 'conformare', 'conformar'),
    V('trasformare', 'trasformare', 'transformar'),
    V('rinnovamento', 'rinnovamento', 'renovación'),
    V('mente', 'mente', 'mente'),
  ],
  rules: [
    { n: '1', text: T('{esortare a} + infinitivo.') },
    { n: '2', text: T('{siate} + participio = orden pasiva.') },
    { n: '3', text: T('Pregunta indirecta en texto cuidado: {congiuntivo}.') },
  ],
  notes: [
    { label: T('Mente y -mente'), text: T('{la mente} es un nombre femenino. De él nació el final {-mente} de los adverbios.') },
  ],
  examples: [
    { text: 'Non conformatevi a questo mondo', gloss: T('No os conforméis a este mundo.') },
    { text: 'ma siate trasformati mediante il rinnovamento della vostra mente', gloss: T('Sino sed transformados mediante la renovación de vuestra mente.') },
    { text: 'Se Dio è per noi chi sarà contro di noi?', gloss: T('Si Dios es por nosotros, ¿quién será contra nosotros?') },
  ],
  tables: [
    { caption: T('Los verbos del texto'), head: [T('Forma'), T('Qué es')], rows: [['vi esorto', T('presente con pronombre')], ['non conformatevi', T('prohibición con «vosotros»')], ['siate trasformati', T('orden pasiva')], ['affinché conosciate', T('finalidad, congiuntivo')]] },
  ],
  exercise: { kind: 'choose', prompt: T('{siate trasformati} muestra que el cambio:'), options: [T('ya acabó'), T('se recibe'), T('está prohibido')], answer: 1, explanation: T('Es pasiva: otro transforma, y la persona se deja transformar.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa: «Vi esorto ___ presentare i vostri corpi».'), answer: 'a', hint: T('Preposición de una letra.'), explanation: T('{esortare} pide {a} ante el infinitivo.') },
    { kind: 'choose', prompt: T('{dunque} une el ruego:'), options: [T('con una condición'), T('con lo anterior'), T('con un contraste')], answer: 1, explanation: T('«Por tanto» saca la consecuencia de lo ya dicho.') },
    { kind: 'match', prompt: T('Une el italiano con su sentido.'), pairs: [{ a: 'corpi', b: T('cuerpos') }, { a: 'gradito', b: T('agradable') }, { a: 'mediante', b: T('mediante') }, { a: 'rinnovamento', b: T('renovación') }], answer: [0, 1, 2, 3], explanation: T('{rinnovamento} viene de {nuovo} «nuevo».') },
  ],
};
