import { C, T, V } from '../shared.mts';

export default {
  id: 17,
  title: T('El futuro y el condicional'),
  subtitle: T('faltará, vendré, daría'),
  section: T('Los verbos'),
  bibleRef: ['PSA.23.1', 'MAT.22.39', 'JHN.4.10'],
  body: C(`Los dos tiempos usan el infinitivo entero como base, para las tres familias.

## El futuro

Infinitivo + {-é}, {-ás}, {-á}, {-emos}, {-éis}, {-án}: {hablaré}, {creerás}, {vivirán}. Solo «nosotros» va sin tilde: {hablaremos}.

## El condicional

Infinitivo + {-ía}, {-ías}, {-ía}, {-íamos}, {-íais}, {-ían}: {hablaría}.

## Las bases que cambian

Son las mismas en los dos tiempos: {tendré}, {vendré}, {pondré}, {saldré}, {podré}, {sabré}, {haré}, {diré}, {querré}, {habrá}.

## Para qué sirven

El futuro anuncia, promete y, en la ley bíblica, manda: {amarás}. También expresa una suposición sobre el presente: {¿quién será?}. El condicional dice lo que ocurriría: {te daría agua}. Sirve además para pedir algo con cortesía.

## El pronombre

Con estos tiempos el pronombre va delante del verbo: {te daré}. En la conversación, el futuro se sustituye a menudo por {ir a} + infinitivo.`),
  vocab: [
    V('faltar', 'faltar', 'no haber lo necesario'),
    V('prójimo', 'prójimo', 'cualquier otra persona'),
    V('mismo', 'mismo', 'igual, no otro'),
    V('preparar', 'preparar', 'dejar listo'),
    V('resucitar', 'resucitar', 'volver a la vida'),
    V('mañana', 'mañana', 'en el día siguiente a hoy'),
    V('quién', 'quién', 'qué persona'),
    V('responder', 'responder', 'contestar'),
    V('ley', 'ley', 'norma que obliga'),
    V('reino', 'reino', 'territorio de un rey'),
  ],
  rules: [
    { n: '1', text: T('Infinitivo + {-é}, {-ás}, {-á}, {-emos}, {-éis}, {-án}.') },
    { n: '2', text: T('Infinitivo + {-ía}, {-ías}, {-ía}, {-íamos}, {-íais}, {-ían}.') },
    { n: '3', text: T('Misma base en los dos: {tendré}, {tendría}; {haré}, {haría}.') },
  ],
  notes: [
    { label: T('El futuro que manda'), text: T('En los mandamientos el futuro es una orden: {No matarás}. La forma es de futuro, la fuerza es de ley.') },
  ],
  examples: [
    { text: 'nada me faltará', gloss: T('Tendré todo lo que necesito.') },
    { text: 'Amarás a tu prójimo como a ti mismo.', gloss: T('Quiere a los demás tanto como te quieres tú.') },
    { text: 'tú le pedirías, y él te daría agua viva', gloss: T('Le rogarías, y recibirías de él un agua que da vida.') },
  ],
  tables: [
    { caption: T('Futuro y condicional'), head: [T('Persona'), 'amar', 'tener', T('amar (condicional)')], rows: [['yo', 'amaré', 'tendré', 'amaría'], ['tú', 'amarás', 'tendrás', 'amarías'], ['él, ella, usted', 'amará', 'tendrá', 'amaría'], ['nosotros', 'amaremos', 'tendremos', 'amaríamos'], ['vosotros', 'amaréis', 'tendréis', 'amaríais'], ['ellos, ustedes', 'amarán', 'tendrán', 'amarían']] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Cuál es el futuro de {yo} de {venir}?'), options: [T('veniré'), T('vendría'), T('vendré')], answer: 2, explanation: T('La base de {venir} es {vendr-}. {vendría} es el condicional.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa: «Ellos ___ en paz» ({vivir}, futuro).'), answer: 'vivirán', hint: T('Infinitivo entero y el final de «ellos».'), explanation: T('El futuro de «ellos» es {-án}, con tilde.') },
    { kind: 'choose', prompt: T('{Te daría agua} indica:'), options: [T('algo que ocurrirá con seguridad'), T('algo que ocurrió ayer'), T('algo que ocurriría con una condición')], answer: 2, explanation: T('{-ía} sobre el infinitivo es el condicional: depende de una condición.') },
    { kind: 'match', prompt: T('Une el infinitivo con su futuro.'), pairs: [{ a: 'poder', b: 'podré' }, { a: 'hacer', b: 'haré' }, { a: 'decir', b: 'diré' }, { a: 'salir', b: 'saldré' }], answer: [0, 1, 2, 3], explanation: T('Los finales son regulares; solo la base se acorta o gana {d}.') },
  ],
};
