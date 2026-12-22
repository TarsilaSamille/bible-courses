import { C, T, V } from '../shared.mts';

export default {
  id: 13,
  title: T('Pronombres relativos'),
  subtitle: T('che, cui, il quale, chi'),
  section: T('Los pronombres y la pasiva'),
  bibleRef: ['JHN.1.9', 'JHN.1.6', 'MAT.7.8'],
  body: C(`El relativo une dos frases por una palabra en común.

## che

Es el más usado y no cambia: {la luce che splende} «la luz que brilla». Puede ser sujeto, como ahí, u objeto: en {l’uomo che vedo} «el hombre que veo», quien ve soy yo, y {che} es lo visto.

## cui

Tras preposición, {che} deja paso a {cui}: {la casa in cui abito} «la casa en que vivo», {l’amico con cui parlo} «el amigo con quien hablo». Con artículo y sin preposición es «cuyo»: {un uomo il cui nome era Giovanni}. El artículo concuerda con la cosa poseída.

## il quale

{il quale}, {la quale}, {i quali}, {le quali} es más formal y muestra género y número. Es común en la Biblia.

## chi y quello che

{chi} es «quien, el que», con verbo en singular: {chi cerca trova} «quien busca halla». Para cosas, {quello che} o {ciò che}: «lo que». {dove} es «donde».`),
  vocab: [
    V('che', 'che', 'que'),
    V('cui', 'cui', 'que, quien (con preposición)'),
    V('quale', 'quale', 'cual'),
    V('chi', 'chi', 'quien'),
    V('ciò', 'ciò', 'eso, aquello'),
    V('dove', 'dove', 'donde'),
    V('illuminare', 'illuminare', 'iluminar'),
    V('mandare', 'mandare', 'enviar'),
    V('amico', 'amico', 'amigo'),
  ],
  rules: [
    { n: '1', text: T('Sin preposición: {che}. Con preposición: {cui}.') },
    { n: '2', text: T('«Cuyo»: artículo + {cui} + nombre.') },
    { n: '3', text: T('{chi} = «el que», siempre con verbo en singular.') },
  ],
  notes: [
    { label: T('No se omite'), text: T('El relativo es obligatorio en italiano: {l’uomo che vedo}.') },
  ],
  examples: [
    { text: 'La vera luce che illumina ogni uomo', gloss: T('La luz verdadera que alumbra a todo hombre') },
    { text: 'Vi fu un uomo mandato da Dio, il cui nome era Giovanni.', gloss: T('Hubo un hombre enviado de Dios, cuyo nombre era Juan.') },
    { text: 'chi cerca trova', gloss: T('El que busca halla.') },
  ],
  tables: [
    { caption: T('Elegir el relativo'), head: [T('Papel'), T('Relativo'), T('Ejemplo')], rows: [[T('sujeto'), 'che', 'la luce che splende'], [T('objeto'), 'che', 'l’uomo che vedo'], [T('con preposición'), 'cui', 'la casa in cui abito'], [T('posesión'), 'il cui, la cui', 'un uomo il cui nome…']] },
  ],
  exercise: { kind: 'choose', prompt: T('«El libro del que hablo» es:'), options: [T('il libro di che parlo'), T('il libro di cui parlo'), T('il libro che parlo')], answer: 1, explanation: T('{parlare di} pide preposición, y tras ella va {cui}.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa: «Dio, ___ ama il mondo, è buono».'), answer: 'che', hint: T('Sujeto, sin preposición; tres letras.'), explanation: T('Dios es quien ama, y no hay preposición.') },
    { kind: 'choose', prompt: T('En {l’uomo che vedo}, {che} es:'), options: [T('sujeto de {vedo}'), T('objeto de {vedo}'), T('adjetivo de {uomo}')], answer: 1, explanation: T('El sujeto es «yo», escondido en {vedo}.') },
    { kind: 'match', prompt: T('Une el relativo con su sentido.'), pairs: [{ a: 'chi', b: T('el que') }, { a: 'ciò che', b: T('lo que') }, { a: 'il cui', b: T('cuyo') }, { a: 'in cui', b: T('en que') }], answer: [0, 1, 2, 3], explanation: T('Los dos últimos usan {cui}: uno para posesión, otro con preposición.') },
  ],
};
