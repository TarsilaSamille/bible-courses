import { C, T, V } from '../shared.mts';

export default {
  id: 6,
  title: T('Sujeto y predicado'),
  subtitle: T('Jesus chorou. Disse Deus.'),
  section: T('La oración y sus términos'),
  bibleRef: ['JHN.11.35', 'GEN.1.1', 'PSA.23.6'],
  body: C(`Una oración se organiza en torno a un verbo. Sus dos términos esenciales son el sujeto y el predicado.

## El sujeto

Es el término con el que concuerda el verbo. Busca el verbo y pregunta quién o qué: en {a luz resplandece nas trevas} «la luz resplandece en las tinieblas», ¿qué resplandece? {a luz}. El resto, {resplandece nas trevas}, es el predicado: lo que se declara.

## El núcleo

Es la palabra principal del sujeto. En {a tua palavra permanece} «tu palabra permanece», el núcleo es {palavra}. Con un núcleo, el sujeto es simple; con dos o más, compuesto: {a bondade e a misericórdia} «la bondad y la misericordia».

## El sujeto después del verbo

El orden puede cambiar, como en español. En {criou Deus os céus} «creó Dios los cielos», quien creó fue {Deus}: es el sujeto, aunque vaya después.

## El sujeto oculto

A veces la terminación del verbo ya dice quién es. En {pequei} «pequé», solo puede ser {eu}. En español se llama también sujeto tácito.`),
  vocab: [
    V('oração', 'oração', 'oración'),
    V('sujeito', 'sujeito', 'sujeto'),
    V('predicado', 'predicado', 'predicado'),
    V('núcleo', 'núcleo', 'núcleo'),
    V('chorar', 'chorar', 'llorar'),
    V('criou', 'criar', 'creó'),
    V('bondade', 'bondade', 'bondad'),
    V('misericórdia', 'misericórdia', 'misericordia'),
    V('pequei', 'pecar', 'pequé'),
  ],
  rules: [
    { n: '1', text: T('El sujeto es el término con el que concuerda el verbo, esté antes o después.') },
    { n: '2', text: T('Un núcleo: sujeto simple. Dos o más: sujeto compuesto.') },
    { n: '3', text: T('Sujeto oculto: no aparece, pero la terminación del verbo lo muestra.') },
  ],
  notes: [
    { label: T('Lo que no vale como regla'), text: T('El sujeto no siempre realiza la acción. En {o mundo foi feito por ele} «el mundo fue hecho por él», el sujeto es {o mundo}, que recibe la acción. Lo que decide es la concordancia con el verbo.') },
  ],
  examples: [
    { text: 'Jesus chorou', gloss: T('Jesús lloró. Sujeto: «Jesus». Predicado: «chorou».') },
    { text: 'No princípio, criou Deus os céus e a terra', gloss: T('En el principio creó Dios los cielos y la tierra. Sujeto: «Deus», después del verbo. El resto es el predicado.') },
    { text: 'a bondade e a misericórdia me seguirão', gloss: T('La bondad y la misericordia me seguirán. Sujeto compuesto, con dos núcleos: «bondade» y «misericórdia».') },
  ],
  tables: [
    { caption: T('Encuentra el sujeto'), head: [T('Oración'), T('Sujeto'), T('Tipo')], rows: [['Jesus chorou.', 'Jesus', T('simple')], ['Disse Deus: Haja luz.', 'Deus', T('simple, después del verbo')], ['O céu e a terra passarão.', 'o céu e a terra', T('compuesto')], ['Pequei contra o céu.', '(eu)', T('oculto')]] },
  ],
  exercise: { kind: 'choose', prompt: T('En {perto está o Senhor} «cerca está el Señor», ¿cuál es el sujeto?'), options: [T('o Senhor'), T('perto'), T('está')], answer: 0, explanation: T('¿Quién está cerca? {o Senhor}. Va después del verbo, pero el verbo concuerda con él.') },
  exercises: [
    { kind: 'fill', prompt: T('El sujeto oculto de {cremos em Deus} «creemos en Dios» es el pronombre ___.'), answer: 'nós', hint: T('Mira la terminación {-mos}.'), explanation: T('La desinencia {-mos} es de la primera persona del plural.') },
    { kind: 'choose', prompt: T('El sujeto de {a fé e o amor permanecem} «la fe y el amor permanecen» es:'), options: [T('compuesto'), T('simple'), T('oculto')], answer: 0, explanation: T('Hay dos núcleos, {fé} y {amor}, y el verbo va en plural.') },
    { kind: 'match', prompt: T('Une la oración con su sujeto.'), pairs: [{ a: 'Disse Deus.', b: 'Deus' }, { a: 'Chegaram os pastores.', b: 'os pastores' }, { a: 'Creio na promessa.', b: T('eu, oculto') }, { a: 'Vieste cedo.', b: T('tu, oculto') }], answer: [0, 1, 2, 3], explanation: T('En las dos últimas, solo la terminación del verbo muestra la persona.') },
  ],
};
