import { C, T, V } from '../shared.mts';

export default {
  id: 26,
  title: T('Tipos de sujeto y de predicado'),
  subtitle: T('Bateram à porta. Houve luz.'),
  section: T('La oración y sus términos'),
  bibleRef: ['GEN.1.3', 'JHN.3.14', 'MAT.26.41'],
  body: C(`Además del sujeto simple, del compuesto y del oculto, hay casos en que no se sabe quién es el sujeto o en que no existe.

## El sujeto indeterminado

Alguien actúa, pero no se dice quién. Se usa la tercera persona del plural sin referencia, {bateram à porta} «llamaron a la puerta», o {se} con verbo que no tiene objeto directo: {vive-se bem aqui} «se vive bien aquí», {precisa-se de ajuda} «se necesita ayuda».

## La oración sin sujeto

El verbo es impersonal. Es el caso de los fenómenos de la naturaleza, {choveu} «llovió»; de {haver} con el sentido de existir, {houve luz} «hubo luz»; y de {fazer} con tiempo, {faz dez anos} «hace diez años».

## Una oración como sujeto

En {convém orar} «conviene orar», ¿qué conviene? {orar}: la oración entera es el sujeto.

## Los tres predicados

El nominal tiene verbo copulativo, y su núcleo es el predicativo: {a carne é fraca} «la carne es débil». El verbal tiene por núcleo un verbo de acción o hecho: {Jesus chorou} «Jesús lloró». El verbo-nominal tiene los dos núcleos: {ela voltou alegre} «ella volvió alegre», es decir, volvió y estaba alegre.`),
  vocab: [
    V('indeterminado', 'indeterminado', 'indeterminado'),
    V('convém', 'convir', 'conviene'),
    V('importa', 'importar', 'importa, es necesario'),
    V('chover', 'chover', 'llover'),
    V('voltar', 'voltar', 'volver'),
    V('alegre', 'alegre', 'alegre'),
    V('levantado', 'levantar', 'levantado'),
    V('pronto', 'pronto', 'pronto, dispuesto'),
  ],
  rules: [
    { n: '1', text: T('Indeterminado: alguien actúa, pero no se dice quién. Inexistente: nadie actúa.') },
    { n: '2', text: T('Predicado nominal: verbo copulativo más predicativo.') },
    { n: '3', text: T('Verbo-nominal: acción y característica en el mismo predicado.') },
  ],
  notes: [
    { label: T('Oculto no es indeterminado'), text: T('En {os pastores vieram e viram o menino} «los pastores vinieron y vieron al niño», el sujeto de {viram} es oculto, porque el texto ya dijo quiénes son. Si nada en el texto indica quién actuó, el sujeto es indeterminado.') },
  ],
  examples: [
    { text: 'E houve luz.', gloss: T('Y hubo luz. Oración sin sujeto; «luz» es objeto directo de «houve».') },
    { text: 'importa que o Filho do Homem seja levantado', gloss: T('Es necesario que el Hijo del Hombre sea levantado. ¿Qué importa? La oración «que o Filho do Homem seja levantado» es el sujeto.') },
    { text: 'o espírito está pronto, mas a carne é fraca', gloss: T('El espíritu está pronto, pero la carne es débil. Dos predicados nominales: «está pronto» y «é fraca».') },
  ],
  tables: [
    { caption: T('Tipos de sujeto'), head: [T('Tipo'), T('Ejemplo'), T('Señal')], rows: [[T('simple'), 'A luz veio.', T('un núcleo')], [T('compuesto'), 'O céu e a terra passarão.', T('dos núcleos')], [T('oculto'), 'Pequei.', T('la terminación muestra la persona')], [T('indeterminado'), 'Bateram à porta.', T('no se dice quién')], [T('inexistente'), 'Choveu muito.', T('verbo impersonal')]] },
  ],
  exercise: { kind: 'choose', prompt: T('En {choveu muito} «llovió mucho», el sujeto es:'), options: [T('indeterminado'), T('oculto'), T('inexistente')], answer: 2, explanation: T('Fenómeno de la naturaleza: nadie realiza el acto, y el verbo es impersonal.') },
  exercises: [
    { kind: 'fill', prompt: T('Indetermina el sujeto con el presente de {viver}: «___-se bem nesta terra» («Se vive bien en esta tierra»).'), answer: 'Vive', hint: T('El verbo queda en tercera persona del singular.'), explanation: T('Sin objeto directo, {se} hace indeterminado el sujeto, y el verbo no va en plural.') },
    { kind: 'choose', prompt: T('El predicado de {os discípulos voltaram alegres} «los discípulos volvieron alegres» es:'), options: [T('verbal'), T('nominal'), T('verbo-nominal')], answer: 2, explanation: T('Tiene dos núcleos: la acción {voltaram} y el predicativo {alegres}.') },
    { kind: 'match', prompt: T('Une la oración con el tipo de sujeto.'), pairs: [{ a: 'Bateram à porta.', b: T('indeterminado') }, { a: 'Houve festa.', b: T('inexistente') }, { a: 'Cremos em Deus.', b: T('oculto') }, { a: 'O pai e o filho voltaram.', b: T('compuesto') }], answer: [0, 1, 2, 3], explanation: T('Pregunta si hay alguien que actúa y si el texto o el verbo muestra quién es.') },
  ],
};
