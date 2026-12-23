import { C, T, V } from '../shared.mts';

export default {
  id: 15,
  title: T('Demostrativos y el relativo'),
  subtitle: T('hic, iste, ille, ipse; qui, quæ, quod'),
  section: T('Pronombres y frases unidas'),
  bibleRef: ['MAT.26.26', 'JHN.1.9', 'JHN.4.18'],
  body: C(`Demostrativo es la palabra que señala. Relativo es la palabra que une una segunda frase a un nombre.

## Señalar

{hic}, {hæc}, {hoc} es «este», cerca de quien habla. {ille}, {illa}, {illud} es «aquel». {iste} es «ese», cerca de quien oye, y en la Vulgata muchas veces vale solo «este». {ipse} da énfasis: {ipse venit} «él mismo vino».

## Sin nombre

Solos, pasan a ser «él, esto»: {ille dixit} «él dijo», {hæc dixit} «dijo estas cosas».

## El relativo

{qui} (masculino), {quæ} (femenino), {quod} (neutro) es «que, quien, el cual».

## La regla

El relativo toma el género y el número del nombre al que se refiere. El caso depende de su papel en su propia frase. En {servus quem video} «el siervo que veo», {quem} es masculino singular por {servus}, y acusativo porque es el objeto de {video}.

## De quien

{cujus} es «cuyo, de quien», y {cui} es «a quien», en los tres géneros.`),
  vocab: [
    V('hic', 'hic', 'este'),
    V('iste', 'iste', 'ese, este'),
    V('ille', 'ille', 'aquel, él'),
    V('ipse', 'ipse', 'él mismo, el propio'),
    V('qui', 'qui', 'que, quien'),
    V('quem', 'qui', 'que, a quien (acusativo)'),
    V('cujus', 'qui', 'cuyo, de quien'),
    V('bibo', 'bibo', 'beber (inf. bibere)'),
    V('illumino', 'illumino', 'iluminar'),
    V('vir', 'vir', 'varón, marido (m., gen. viri)'),
  ],
  rules: [
    { n: '1', text: T('{hic} cerca, {ille} lejos, {ipse} con énfasis.') },
    { n: '2', text: T('Relativo: género y número del nombre retomado, caso de su propia frase.') },
    { n: '3', text: T('Muchos pronombres hacen el genitivo en {-jus} o {-ius} y el dativo en {-i}: {hujus}, {illius}, {cujus}; {illi}, {cui}.') },
  ],
  notes: [
    { label: T('Hic, este o aquí'), text: T('{hic} puede ser también el adverbio «aquí», escrito igual. En {Hic est Filius meus} es «este»; en {non est hic} es «aquí».') },
  ],
  examples: [
    { text: 'hoc est corpus meum', gloss: T('Esto es mi cuerpo.') },
    { text: 'Erat lux vera, quæ illuminat omnem hominem', gloss: T('Era la luz verdadera, que ilumina a todo hombre.') },
    { text: 'et nunc, quem habes, non est tuus vir', gloss: T('Y el que tienes ahora no es tu marido.') },
  ],
  tables: [
    { caption: T('Hic e ille en singular'), head: [T('Caso'), 'hic m.', 'hic f.', 'hic n.', 'ille m.', 'ille f.', 'ille n.'], rows: [[T('Nominativo'), 'hic', 'hæc', 'hoc', 'ille', 'illa', 'illud'], [T('Genitivo'), 'hujus', 'hujus', 'hujus', 'illius', 'illius', 'illius'], [T('Dativo'), 'huic', 'huic', 'huic', 'illi', 'illi', 'illi'], [T('Acusativo'), 'hunc', 'hanc', 'hoc', 'illum', 'illam', 'illud'], [T('Ablativo'), 'hoc', 'hac', 'hoc', 'illo', 'illa', 'illo']] },
    { caption: T('El relativo'), head: [T('Caso'), 'Sing. m.', 'Sing. f.', 'Sing. n.', 'Plur. m.', 'Plur. f.', 'Plur. n.'], rows: [[T('Nominativo'), 'qui', 'quæ', 'quod', 'qui', 'quæ', 'quæ'], [T('Genitivo'), 'cujus', 'cujus', 'cujus', 'quorum', 'quarum', 'quorum'], [T('Dativo'), 'cui', 'cui', 'cui', 'quibus', 'quibus', 'quibus'], [T('Acusativo'), 'quem', 'quam', 'quod', 'quos', 'quas', 'quæ'], [T('Ablativo'), 'quo', 'qua', 'quo', 'quibus', 'quibus', 'quibus']] },
  ],
  exercise: { kind: 'choose', prompt: T('En {lux quæ illuminat}, ¿por qué {quæ} y no {quam}?'), options: [T('es el sujeto de {illuminat}'), T('es el objeto de {illuminat}'), T('{lux} es neutro')], answer: 0, explanation: T('Es la luz la que ilumina, y el sujeto va en nominativo. {lux} es femenino, de ahí {quæ}.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa: «aqua ___ bibo» («el agua que bebo»).'), answer: 'quam', hint: T('Femenino singular, y es el objeto directo de {bibo}.'), explanation: T('{aqua} da el femenino singular, y {bibo} pide acusativo.') },
    { kind: 'choose', prompt: T('«Este hombre» es:'), options: [T('hic homo'), T('hoc homo'), T('hæc homo')], answer: 0, explanation: T('{homo} es masculino, y el masculino es {hic}.') },
    { kind: 'match', prompt: T('Une el pronombre con su sentido.'), pairs: [{ a: 'hic', b: T('este') }, { a: 'ille', b: T('aquel') }, { a: 'ipse', b: T('él mismo') }, { a: 'cujus', b: T('cuyo') }], answer: [0, 1, 2, 3], explanation: T('{hic} e {ille} señalan, {ipse} destaca, y {cujus} es el genitivo del relativo.') },
  ],
};
