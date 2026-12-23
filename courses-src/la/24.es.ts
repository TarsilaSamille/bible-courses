import { C, T, V } from '../shared.mts';

export default {
  id: 24,
  title: T('Mandar, pedir y prohibir'),
  subtitle: T('audi! audite! noli timere!'),
  section: T('Los tiempos del verbo y los modos'),
  bibleRef: ['PSA.21.2', 'LUK.2.10', 'JHN.4.7', 'EXO.20.13'],
  body: C(`El imperativo da una orden o hace una petición. El vocativo dice a quién se habla.

## Las formas

Para «tú», se quita {-re} del infinitivo: {amare}, {ama}; {audire}, {audi}; {mittere}, {mitte}. Para «vosotros» se añade {-te}: {amate}, {audite}. En la tercera conjugación la {e} pasa a {i}: {mittite}.

## Los cortos

Cuatro verbos pierden la vocal final con «tú»: {dic} «di», {duc} «conduce», {fac} «haz», {fer} «lleva». El verbo {sum} hace {esto} «sé» y {estote} «sed».

## Los deponentes

La forma de «tú» parece un infinitivo: {sequere me} «sígueme». La de «vosotros» es {sequimini}.

## Prohibir

El modo más común es {noli}, a uno, o {nolite}, a varios, con infinitivo: {noli timere} «no temas». También se usa {ne} con el presente de subjuntivo o con una forma en {-eris}: {ne timeas}, {ne discesseris} «no te alejes».

## Los mandamientos

Usan {non} con el futuro: {non occides} «no matarás».`),
  vocab: [
    V('noli', 'nolo', 'no (+ infinitivo), a uno'),
    V('nolite', 'nolo', 'no (+ infinitivo), a varios'),
    V('estote', 'sum', 'sed'),
    V('duco', 'duco', 'conducir (inf. ducere)'),
    V('fero', 'fero', 'llevar (inf. ferre)'),
    V('occido', 'occido', 'matar (inf. occidere)'),
    V('derelinquo', 'derelinquo', 'abandonar (perf. dereliqui)'),
    V('discedo', 'discedo', 'alejarse (perf. discessi)'),
    V('quare', 'quare', 'por qué'),
    V('auxilium', 'auxilium', 'ayuda, auxilio (n.)'),
  ],
  rules: [
    { n: '1', text: T('Imperativo de «tú»: infinitivo sin {-re}. De «vosotros»: con {-te}.') },
    { n: '2', text: T('{noli} o {nolite} + infinitivo prohíbe.') },
    { n: '3', text: T('{dic}, {duc}, {fac}, {fer} no tienen vocal final.') },
  ],
  notes: [
    { label: T('El número de los Salmos'), text: T('El salmo que empieza {Deus, Deus meus} es el 21 en la Vulgata y el 22 en la mayoría de las Biblias modernas. En buena parte del libro la diferencia es de un número.') },
  ],
  examples: [
    { text: 'Deus, Deus meus, respice in me: quare me dereliquisti?', gloss: T('Dios, Dios mío, mírame: ¿por qué me has abandonado?') },
    { text: 'Da mihi bibere.', gloss: T('Dame de beber.') },
    { text: 'Nolite timere', gloss: T('No temáis.') },
    { text: 'Non occides.', gloss: T('No matarás.') },
  ],
  tables: [
    { caption: T('El imperativo'), head: [T('Verbo'), T('A uno'), T('A varios'), T('Sentido')], rows: [['amo', 'ama', 'amate', T('amar')], ['habeo', 'habe', 'habete', T('tener')], ['mitto', 'mitte', 'mittite', T('enviar')], ['audio', 'audi', 'audite', T('oír')], ['facio', 'fac', 'facite', T('hacer')], ['dico', 'dic', 'dicite', T('decir')], ['sum', 'es, esto', 'este, estote', T('ser')], ['sequor', 'sequere', 'sequimini', T('seguir')]] },
  ],
  exercise: { kind: 'choose', prompt: T('«¡Venid!» es:'), options: [T('Venite!'), T('Veni!'), T('Venitis!')], answer: 0, explanation: T('El imperativo de «vosotros» termina en {-te}. {venitis} es el presente, «venís».') },
  exercises: [
    { kind: 'fill', prompt: T('Completa, hablando a una persona: «___ timere, Maria» («no temas, María»).'), answer: 'Noli', hint: T('Va antes del infinitivo y es singular.'), explanation: T('Para prohibir a una persona se usa {noli} con infinitivo; a varias, {nolite}.') },
    { kind: 'choose', prompt: T('{Sequere me!} es:'), options: [T('¡Sígueme!'), T('Él me sigue.'), T('Yo sigo.')], answer: 0, explanation: T('{sequor} es deponente, y su forma de orden a «tú» termina en {-re}.') },
    { kind: 'match', prompt: T('Une la orden con su sentido.'), pairs: [{ a: 'dic', b: T('di') }, { a: 'fac', b: T('haz') }, { a: 'audi', b: T('oye') }, { a: 'duc', b: T('conduce') }], answer: [0, 1, 2, 3], explanation: T('{dic}, {fac} y {duc} son formas cortas; {audi} es el infinitivo sin {-re}.') },
  ],
};
