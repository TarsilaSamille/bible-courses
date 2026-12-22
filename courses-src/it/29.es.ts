import { C, T, V } from '../shared.mts';

export default {
  id: 29,
  title: T('Mapa de la gramática'),
  subtitle: T('artigo, nome, adjetivo; pronome, verbo'),
  section: T('Lecturas y repaso'),
  bibleRef: ['PSA.23.1', 'JHN.14.27'],
  body: C(`Una frase italiana tiene dos bloques: el del nombre y el del verbo.

## El bloque del nombre

Artículo + posesivo + adjetivo + nombre + adjetivo: {il mio buon amico}, {la casa grande}. El adjetivo normal va después; {buono}, {bello}, {grande}, {piccolo} y {santo} van muchas veces antes. Todo concuerda.

## El adjetivo

En {-o} tiene cuatro formas: {santo}, {santa}, {santi}, {sante}. En {-e} tiene dos: {grande}, {grandi}. {bello} imita al artículo, como {quello}: {bel libro}, {bell’uomo}, {bei giorni}.

## El bloque del verbo

{non} + pronombres + auxiliar + adverbio corto + participio: {non lo ho mai visto}, que se escribe {non l’ho mai visto}.

## La comparación

{più … di} «más que», {meno … di}, {così … come}. Entre dos adjetivos o verbos, {che}: {più bello che utile}. El máximo: {il più grande} «el más grande», {grandissimo} «grandísimo».`),
  vocab: [
    V('bello', 'bello', 'bello, bonito'),
    V('grande', 'grande', 'grande'),
    V('piccolo', 'piccolo', 'pequeño'),
    V('nuovo', 'nuovo', 'nuevo'),
    V('utile', 'utile', 'útil'),
    V('pace', 'pace', 'paz'),
    V('lasciare', 'lasciare', 'dejar'),
    V('così', 'così', 'así, tan'),
  ],
  rules: [
    { n: '1', text: T('Bloque del nombre: todo concuerda en género y número.') },
    { n: '2', text: T('Bloque del verbo: {non}, pronombres, auxiliar, adverbio, participio.') },
    { n: '3', text: T('«Más que» + nombre o pronombre: {di}. Entre dos adjetivos: {che}.') },
  ],
  notes: [
    { label: T('El lugar cambia el sentido'), text: T('{un grande uomo} es «un gran hombre»; {un uomo grande} es «un hombre grande».') },
  ],
  examples: [
    { text: 'Vi lascio pace; vi do la mia pace.', gloss: T('Os dejo la paz; os doy mi paz.') },
    { text: 'mi ami più di questi?', gloss: T('¿Me amas más que estos?') },
    { text: 'Non l’ho mai visto.', gloss: T('Nunca lo he visto.') },
  ],
  tables: [
    { caption: T('El adjetivo'), head: [T('Tipo'), 'Masc. sing.', 'Fem. sing.', 'Masc. pl.', 'Fem. pl.'], rows: [[T('en -o'), 'santo', 'santa', 'santi', 'sante'], [T('en -e'), 'grande', 'grande', 'grandi', 'grandi']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Las casas grandes» es:'), options: [T('le case grande'), T('le case grande sono'), T('le case grandi')], answer: 2, explanation: T('El adjetivo en {-e} hace plural en {-i} en los dos géneros.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa: «Dio è più grande ___ mondo» (di + il).'), answer: 'del', hint: T('La preposición se une al artículo.'), explanation: T('«Más grande que» ante nombre usa {di}, que aquí pasa a {del}.') },
    { kind: 'choose', prompt: T('{un grande uomo} es, en general:'), options: [T('un hombre alto y ancho'), T('un hombre viejo'), T('un hombre notable')], answer: 2, explanation: T('Antes del nombre {grande} valora; después, describe el tamaño.') },
    { kind: 'match', prompt: T('Une el nombre con la forma de {bello}.'), pairs: [{ a: 'libro', b: 'bel' }, { a: 'uomo', b: 'bell’' }, { a: 'giorni', b: 'bei' }, { a: 'case', b: 'belle' }], answer: [0, 1, 2, 3], explanation: T('{bello} sigue a {il}, {l’}, {i}; en femenino es regular.') },
  ],
};
