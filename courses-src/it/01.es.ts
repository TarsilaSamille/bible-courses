import { C, T, V } from '../shared.mts';

export default {
  id: 1,
  title: T('Artículos y nombres'),
  subtitle: T('il libro, la casa, l’amore'),
  section: T('El nombre y el verbo'),
  bibleRef: ['JHN.1.1', 'JHN.14.6'],
  body: C(`Todo nombre italiano es masculino o femenino, y el artículo muestra cuál. {il libro} «el libro» es masculino; {la casa} «la casa» es femenino.

## Las terminaciones

En general, el nombre en {-o} es masculino y el nombre en {-a} es femenino. En {-e} puede ser cualquiera: {il pane} «el pan» es masculino, {la luce} «la luz» es femenino. Apréndelos con su artículo.

## El plural

La {-o} pasa a {-i}: {i libri}. La {-a} pasa a {-e}: {le case}. La {-e} pasa a {-i}: {le luci}. El italiano no pone {-s} en el plural.

## Ante vocal

{il}, {lo} y {la} cambian según el sonido que sigue. Ante vocal se usa {l’}: {l’amore} «el amor», masculino, y {l’acqua} «el agua», femenino. Ante s + consonante y ante z, el masculino usa {lo}: {lo spirito} «el espíritu».`),
  vocab: [
    V('libro', 'libro', 'libro'),
    V('casa', 'casa', 'casa'),
    V('pane', 'pane', 'pan'),
    V('luce', 'luce', 'luz'),
    V('amore', 'amore', 'amor'),
    V('acqua', 'acqua', 'agua'),
    V('spirito', 'spirito', 'espíritu'),
    V('parola', 'parola', 'palabra'),
    V('vita', 'vita', 'vida'),
    V('via', 'via', 'camino'),
  ],
  rules: [
    { n: '1', text: T('Nombre en {-o}: masculino. En {-a}: femenino. En {-e}: mira el artículo.') },
    { n: '2', text: T('Plural: {-o} → {-i}, {-a} → {-e}, {-e} → {-i}.') },
    { n: '3', text: T('Ante vocal, {l’} sirve para los dos géneros en singular.') },
  ],
  notes: [
    { label: T('Excepciones útiles'), text: T('{la mano} «la mano» es femenino y termina en {-o}. {il problema} es masculino y termina en {-a}.') },
  ],
  examples: [
    { text: 'Io sono la via, la verità e la vita', gloss: T('Yo soy el camino, la verdad y la vida.') },
    { text: 'La luce splende nelle tenebre', gloss: T('La luz brilla en las tinieblas.') },
    { text: 'Il libro è nella casa.', gloss: T('El libro está en la casa.') },
  ],
  tables: [
    { caption: T('El artículo definido'), head: [T('Uso'), 'Singular', 'Plural'], rows: [[T('masculino'), 'il libro', 'i libri'], [T('masculino, s + consonante o z'), 'lo spirito', 'gli spiriti'], [T('masculino, vocal'), 'l’uomo', 'gli uomini'], [T('femenino'), 'la casa', 'le case'], [T('femenino, vocal'), 'l’acqua', 'le acque']] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Cuál es el plural de {la casa}?'), options: [T('la case'), T('le case'), T('i casi')], answer: 1, explanation: T('El artículo y el nombre cambian juntos: {la} pasa a {le}, y {-a} pasa a {-e}.') },
  exercises: [
    { kind: 'fill', prompt: T('Pon el artículo: «___ spirito» («el espíritu»).'), answer: 'lo', hint: T('Empieza con s + consonante.'), explanation: T('Ante s + consonante, el artículo masculino es {lo}.') },
    { kind: 'choose', prompt: T('{l’amore} es:'), options: [T('femenino'), T('masculino'), T('plural')], answer: 1, explanation: T('{l’} no muestra el género. {amore} es masculino: {un amore}.') },
    { kind: 'match', prompt: T('Une el singular con el plural.'), pairs: [{ a: 'il libro', b: 'i libri' }, { a: 'la luce', b: 'le luci' }, { a: 'lo spirito', b: 'gli spiriti' }, { a: 'la parola', b: 'le parole' }], answer: [0, 1, 2, 3], explanation: T('El plural se hace cambiando la vocal final, y el artículo acompaña.') },
  ],
};
