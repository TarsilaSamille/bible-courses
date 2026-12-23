import { C, T, V } from '../shared.mts';

export default {
  id: 8,
  title: T('El imperativo'),
  subtitle: T('pede, peça, pedi; não temas'),
  section: T('Los modos del verbo'),
  bibleRef: ['MAT.7.7', 'MRK.4.39', 'JHN.21.16', 'LUK.1.30'],
  body: C(`El imperativo da una orden o un consejo, o hace una petición. La forma depende de quién escucha.

## tu y vós

Se quita la {-s} del presente. {tu amas}, {ama!} «¡ama!»; {tu recebes}, {recebe!} «¡recibe!». {vós amais}, {amai!} «¡amad!»; {vós recebeis}, {recebei!}; {vós pedis}, {pedi!} «¡pedid!». Así habla la Biblia Almeida: {buscai} «buscad», {batei} «llamad a la puerta».

## você y vocês

Se usa el presente de subjuntivo: {ame!}, {amem!}; {receba!}, {recebam!}; {peça!}, {peçam!}. Para «nosotros» también: {oremos!} «oremos».

## Los irregulares

{ser}: {sê}, {sede}. {ir}: {vai}, {ide}. {vir}: {vem}, {vinde}. {ter}: {tem}, {tende}. {fazer} y {dizer} tienen {faze} o {faz}, {dize} o {diz}.

## La prohibición

Con {não}, todas las personas usan el subjuntivo, como en español: {não temas} para {tu}, {não temais} para {vós}, {não tema} para {você}.

## En el Brasil de hoy

A un grupo se le dice {falem} «hablen», no {falai}. En la conversación muchos dicen {fala!} incluso a quien tratan de {você}. En la escritura cuidada, {você} pide {fale}.`),
  vocab: [
    V('buscai', 'buscar', 'buscad'),
    V('batei', 'bater', 'llamad (a la puerta)'),
    V('encontrar', 'encontrar', 'encontrar'),
    V('temer', 'temer', 'temer'),
    V('cala-te', 'calar', 'cállate'),
    V('aquieta-te', 'aquietar', 'aquiétate'),
    V('apascenta', 'apascentar', 'apacienta'),
    V('ovelhas', 'ovelha', 'ovejas'),
    V('vinde', 'vir', 'venid'),
    V('ide', 'ir', 'id'),
  ],
  rules: [
    { n: '1', text: T('{tu} y {vós}: el presente sin {-s}.') },
    { n: '2', text: T('{você}, {vocês} y {nós}: subjuntivo.') },
    { n: '3', text: T('Tras {não}, subjuntivo para todos.') },
  ],
  notes: [
    { label: T('Pedi'), text: T('En Mateo 7.7, {Pedi} es una orden a {vós}: «pedid». La misma forma es también «yo pedí». El contexto y los vecinos {buscai} y {batei} muestran la orden.') },
  ],
  examples: [
    { text: 'buscai e encontrareis', gloss: T('Buscad y hallaréis.') },
    { text: 'Cala-te, aquieta-te.', gloss: T('Calla, sosiégate.') },
    { text: 'Apascenta as minhas ovelhas.', gloss: T('Apacienta mis ovejas.') },
    { text: 'Maria, não temas', gloss: T('María, no temas.') },
  ],
  tables: [
    { caption: T('Mandar y prohibir con falar'), head: [T('A quién'), T('Orden'), T('Prohibición')], rows: [['tu', 'fala', 'não fales'], ['você', 'fale', 'não fale'], ['nós', 'falemos', 'não falemos'], ['vós', 'falai', 'não faleis'], ['vocês', 'falem', 'não falem']] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Cómo se manda hablar a un grupo en el Brasil de hoy?'), options: [T('falai'), T('fala'), T('falem')], answer: 2, explanation: T('{falem} es la forma de {vocês}. {falai} es de {vós}, viva en la Biblia.') },
  exercises: [
    { kind: 'fill', prompt: T('Dilo a varios, con {vós}: «___ os vossos inimigos» (amar: «amad a vuestros enemigos»).'), answer: 'amai', hint: T('Es el presente sin la {-s}.'), explanation: T('Se quita la {-s} de {amais}.') },
    { kind: 'choose', prompt: T('¿Cuál es la prohibición para {vós}?'), options: [T('não temeis'), T('não temei'), T('não temais')], answer: 2, explanation: T('Con {não} se usa el subjuntivo: {temais}. {temeis} es el presente que afirma.') },
    { kind: 'match', prompt: T('Une la forma antigua con la de {vocês}.'), pairs: [{ a: 'vinde', b: 'venham' }, { a: 'ide', b: 'vão' }, { a: 'pedi', b: 'peçam' }, { a: 'buscai', b: 'busquem' }], answer: [0, 1, 2, 3], explanation: T('A la izquierda está {vós}, a la derecha {vocês}, para el mismo grupo.') },
  ],
};
