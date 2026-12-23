import { C, T, V } from '../shared.mts';

export default {
  id: 14,
  title: T('Plural, género y grado'),
  subtitle: T('corações, irmã, santíssimo'),
  section: T('La flexión y la concordancia'),
  bibleRef: ['PHP.4.7', 'JHN.1.4', 'PSA.23.3'],
  body: C(`El sustantivo y el adjetivo se flexionan en número y en género. El grado indica tamaño o intensidad.

## El plural

Tras vocal se añade {-s}: {casas} «casas». Tras {-r} o {-z} se añade {-es}: {pastores} «pastores», {luzes} «luces». El final {-m} pasa a {-ns}: {homens} «hombres». Los finales {-al}, {-el}, {-ol} cambian {-l} por {-is}: {animais} «animales», {fiéis} «fieles», {sóis} «soles».

## El final {-ão}

Tiene tres plurales: {-ões}, el más común, {corações} «corazones»; {-ães}, {pães} «panes»; {-ãos}, {irmãos} «hermanos», {mãos} «manos». Aprende cada palabra con el suyo.

## El género

Muchos cambian {-o} por {-a}: {filho} «hijo», {filha} «hija». Otros cambian más: {irmão} «hermano», {irmã} «hermana»; {leão} «león», {leoa} «leona»; {profeta} «profeta», {profetisa} «profetisa». Algunos usan otra palabra: {homem} «hombre», {mulher} «mujer».

## El grado

En el sustantivo hay aumentativo, {casarão} «caserón», y diminutivo, {casinha} «casita». En el adjetivo hay comparativo, {mais forte que} «más fuerte que», y superlativo, {santíssimo} o {muito santo} «santísimo, muy santo».`),
  vocab: [
    V('plural', 'plural', 'plural'),
    V('corações', 'coração', 'corazones'),
    V('pães', 'pão', 'panes'),
    V('irmã', 'irmã', 'hermana'),
    V('leoa', 'leoa', 'leona'),
    V('profetisa', 'profetisa', 'profetisa'),
    V('animais', 'animal', 'animales'),
    V('veredas', 'vereda', 'sendas'),
    V('santíssimo', 'santo', 'santísimo'),
  ],
  rules: [
    { n: '1', text: T('{-r}, {-z}: más {-es}. {-m}: {-ns}. {-al}, {-el}, {-ol} tónicos: {-ais}, {-éis}, {-óis}.') },
    { n: '2', text: T('{-ão} da {-ões}, {-ães} o {-ãos}, según la palabra.') },
    { n: '3', text: T('El género de la palabra no depende solo de la terminación: mira el artículo.') },
  ],
  notes: [
    { label: T('Una forma para dos'), text: T('Algunos nombres tienen un solo género, para hombre y mujer: {a criança} «el niño, la niña», {a testemunha} «el testigo, la testigo». Otros cambian solo el artículo: {o mártir}, {a mártir} «el mártir, la mártir». Y {lápis} «lápiz» no cambia en plural: {os lápis}.') },
  ],
  examples: [
    { text: 'guardará os vossos corações e os vossos sentimentos', gloss: T('Guardará vuestros corazones y vuestros sentimientos. «Coração» da «corações»; «sentimento» solo añade «-s».') },
    { text: 'a vida era a luz dos homens', gloss: T('La vida era la luz de los hombres. «Homem» termina en «-m» y da «homens».') },
    { text: 'guia-me pelas veredas da justiça', gloss: T('Me guía por las sendas de la justicia. «Veredas» es femenino plural; «pelas» contiene el artículo «as».') },
  ],
  tables: [
    { caption: T('El plural según el final'), head: [T('Final'), 'Singular', 'Plural'], rows: [[T('vocal'), 'casa', 'casas'], ['-r, -z', 'pastor, luz', 'pastores, luzes'], ['-m', 'homem', 'homens'], ['-al, -el', 'animal, fiel', 'animais, fiéis'], ['-ão, -ões', 'coração', 'corações'], ['-ão, -ães', 'pão', 'pães'], ['-ão, -ãos', 'mão', 'mãos']] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Cuál es el plural de {pão}?'), options: [T('pãos'), T('pões'), T('pães')], answer: 2, explanation: T('{pão} es del grupo menor, con {-ães}, como {cão}, {cães} «perros».') },
  exercises: [
    { kind: 'fill', prompt: T('Pon en plural: a luz, as ___.'), answer: 'luzes', hint: T('El final {-z} recibe {-es}.'), explanation: T('La {z} se mantiene y se añade {-es}.') },
    { kind: 'choose', prompt: T('El plural de {fiel} es:'), options: [T('fieles'), T('fiels'), T('fiéis')], answer: 2, explanation: T('El final {-el} tónico pasa a {-éis}.') },
    { kind: 'match', prompt: T('Une el masculino con el femenino.'), pairs: [{ a: 'irmão', b: 'irmã' }, { a: 'leão', b: 'leoa' }, { a: 'homem', b: 'mulher' }, { a: 'profeta', b: 'profetisa' }], answer: [0, 1, 2, 3], explanation: T('No todo femenino se hace con el simple cambio de {-o} por {-a}.') },
  ],
};
