import { C, T, V } from '../shared.mts';

export default {
  id: 8,
  title: T('El plural'),
  subtitle: T('Tage, Kinder, Frauen, Engel, Autos'),
  section: T('Los sustantivos'),
  bibleRef: ['JHN.10.27', 'JHN.15.5', 'JHN.14.2', 'LUK.15.11'],
  body: C(`El plural alemán tiene cinco modelos. El artículo es {die} en todos, y conviene aprender el plural junto con el nombre.

## Con -e

{der Tag} pasa a {die Tage}. Muchos masculinos ganan diéresis: {der Sohn}, {die Söhne}.

## Con -er

Común en neutros cortos: {das Kind}, {die Kinder}. Si la vocal es {a}, {o}, {u} o {au}, entra la diéresis: {das Haus}, {die Häuser}; {der Mann}, {die Männer}.

## Con -n o -en

Es el modelo de la mayor parte de los femeninos: {die Seele} «el alma», {die Seelen}; {die Frau}, {die Frauen}.

## Sin terminación

Los masculinos y neutros en {-er}, {-el}, {-en} suelen quedar igual: {der Engel} «el ángel», {die Engel}. Algunos solo ganan diéresis: {der Vater}, {die Väter}.

## Con -s

Sobre todo palabras venidas de fuera: {das Auto}, {die Autos}.

## Una n más

Tras {mit} «con» y en las otras formas del dativo, el plural gana {-n}: {mit den Kindern} «con los niños». Los que ya terminan en {-n} o {-s} no cambian.`),
  vocab: [
    V('die Seele', 'Seele', 'alma'),
    V('der Engel', 'Engel', 'ángel'),
    V('das Auto', 'Auto', 'coche'),
    V('das Schaf', 'Schaf', 'oveja'),
    V('die Rebe', 'Rebe', 'sarmiento'),
    V('die Wohnung', 'Wohnung', 'morada, piso'),
    V('zwei', 'zwei', 'dos'),
    V('hören', 'hören', 'oír'),
    V('mit', 'mit', 'con'),
  ],
  rules: [
    { n: '1', text: T('El artículo del plural es {die} para los tres géneros.') },
    { n: '2', text: T('La mayor parte de los femeninos hace el plural en {-n} o {-en}.') },
    { n: '3', text: T('En el dativo plural entra {-n}: {mit den Kindern}.') },
  ],
  notes: [
    { label: T('Dos plurales de Wort'), text: T('{die Worte} son palabras dichas, un discurso: {meine Worte} «mis palabras». {die Wörter} son palabras sueltas, como las de un diccionario.') },
  ],
  examples: [
    { text: 'Denn meine Schafe hören meine Stimme', gloss: T('Porque mis ovejas oyen mi voz.') },
    { text: 'Ich bin der Weinstock, ihr seid die Reben.', gloss: T('Yo soy la vid, vosotros sois los sarmientos.') },
    { text: 'In meines Vaters Hause sind viele Wohnungen.', gloss: T('En la casa de mi Padre hay muchas moradas.') },
    { text: 'Die Kinder hören die Mutter.', gloss: T('Los niños oyen a la madre.') },
  ],
  tables: [
    { caption: T('Los cinco modelos'), head: [T('Modelo'), 'Singular', 'Plural'], rows: [['-e', 'der Tag, der Sohn', 'die Tage, die Söhne'], ['-er', 'das Kind, das Haus', 'die Kinder, die Häuser'], ['-n, -en', 'die Seele, die Frau', 'die Seelen, die Frauen'], [T('sin terminación'), 'der Engel, der Vater', 'die Engel, die Väter'], ['-s', 'das Auto', 'die Autos']] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Cuál es el plural de {das Haus}?'), options: [T('die Hausen'), T('die Hauses'), T('die Häuser')], answer: 2, explanation: T('Neutro corto: {-er} y diéresis en la vocal.') },
  exercises: [
    { kind: 'fill', prompt: T('Pon {Sohn} en plural: «Ein Mensch hatte zwei ___» («Un hombre tenía dos hijos»).'), answer: 'Söhne', hint: T('Modelo de {der Tag}, más la diéresis.'), explanation: T('{der Sohn} gana {-e} y la {o} pasa a {ö}.') },
    { kind: 'choose', prompt: T('¿Cuál es el plural de {der Engel}?'), options: [T('die Engels'), T('die Engele'), T('die Engel')], answer: 2, explanation: T('Los masculinos en {-el} suelen quedar igual; el artículo muestra el plural.') },
    { kind: 'match', prompt: T('Une el nombre con la terminación del plural.'), pairs: [{ a: 'der Tag', b: '-e' }, { a: 'das Kind', b: '-er' }, { a: 'die Frau', b: '-en' }, { a: 'das Auto', b: '-s' }], answer: [0, 1, 2, 3], explanation: T('{Tage}, {Kinder}, {Frauen}, {Autos}: un ejemplo de cada modelo con terminación.') },
  ],
};
