import { C, T, V } from '../shared.mts';

export default {
  id: 8,
  title: T('El adjetivo'),
  subtitle: T('bon, bonne; un nouveau ciel, une nouvelle terre'),
  section: T('Adjetivos y adverbios'),
  bibleRef: ['JHN.10.11', 'REV.21.1', 'LUK.2.10', 'MAT.11.30'],
  body: C(`El adjetivo concuerda con el nombre en género y número. El femenino en general añade {-e}, y el plural, {-s}: {grand}, {grande}, {grands}, {grandes}.

## Femeninos que cambian más

Si el masculino ya termina en {-e}, no cambia: {juste} «justo, justa».

{-eux} da {-euse}: {heureux}, {heureuse} «feliz». {-f} da {-ve}: {vif}, {vive} «vivo, viva». {-el} y {bon} doblan la consonante: {éternel}, {éternelle}; {bon}, {bonne}.

Otros se aprenden uno a uno: {blanc}, {blanche} «blanco»; {doux}, {douce} «manso, suave»; {beau}, {belle} «bello»; {nouveau}, {nouvelle} «nuevo»; {vieux}, {vieille} «viejo».

## El lugar

La mayoría va después del nombre: {la vie éternelle}. Algunos, cortos y muy usados, van antes: {bon}, {grand}, {petit} «pequeño», {beau}, {jeune} «joven», {vieux}, {nouveau}, {mauvais} «malo».

## Ante vocal

{beau}, {nouveau} y {vieux} tienen otra forma masculina ante vocal o {h} muda: {un bel arbre}, {un nouvel homme}, {un vieil ami}.`),
  vocab: [
    V('grand', 'grand', 'grande'),
    V('petit', 'petit', 'pequeño'),
    V('juste', 'juste', 'justo'),
    V('heureux', 'heureux', 'feliz'),
    V('vif', 'vif', 'vivo'),
    V('éternel', 'éternel', 'eterno'),
    V('blanc', 'blanc', 'blanco'),
    V('doux', 'doux', 'manso, suave'),
    V('nouveau', 'nouveau', 'nuevo'),
    V('vieux', 'vieux', 'viejo'),
    V('joug', 'joug', 'yugo'),
  ],
  rules: [
    { n: '1', text: T('Femenino: + {-e}. Plural: + {-s}, salvo si ya hay {-s} o {-x}; {-eau} añade {-x}: {beaux}.') },
    { n: '2', text: T('{-eux} da {-euse}; {-f} da {-ve}; {-el} da {-elle}.') },
    { n: '3', text: T('Después del nombre, en general; antes, los cortos y comunes como {bon} y {grand}.') },
  ],
  notes: [
    { label: T('nouvelle, el nombre'), text: T('{une nouvelle} es también un nombre: «una noticia». El ángel de Lucas 2 anuncia {une bonne nouvelle} «una buena noticia».') },
  ],
  examples: [
    { text: 'Je suis le bon berger', gloss: T('Yo soy el buen pastor.') },
    { text: 'je vis un nouveau ciel et une nouvelle terre', gloss: T('Vi un nuevo cielo y una nueva tierra.') },
    { text: 'mon joug est doux', gloss: T('Mi yugo es suave.') },
  ],
  tables: [
    { caption: T('Formas del adjetivo'), head: [T('Masculino'), T('Femenino'), T('Plural masc.'), T('Plural fem.')], rows: [['grand', 'grande', 'grands', 'grandes'], ['juste', 'juste', 'justes', 'justes'], ['heureux', 'heureuse', 'heureux', 'heureuses'], ['vif', 'vive', 'vifs', 'vives'], ['éternel', 'éternelle', 'éternels', 'éternelles'], ['beau, bel', 'belle', 'beaux', 'belles'], ['nouveau, nouvel', 'nouvelle', 'nouveaux', 'nouvelles'], ['vieux, vieil', 'vieille', 'vieux', 'vieilles']] },
  ],
  exercise: { kind: 'choose', prompt: T('El femenino de {blanc} es:'), options: [T('blance'), T('blancque'), T('blanche')], answer: 2, explanation: T('{blanc} es irregular: {blanche}.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa: «une ___ nouvelle» («una buena noticia»).'), answer: 'bonne', hint: T('Femenino de {bon}.'), explanation: T('{nouvelle} es femenino, y {bon} dobla la {n} en femenino.') },
    { kind: 'choose', prompt: T('¿Cuál es correcto?'), options: [T('un nouveau homme'), T('une nouvelle homme'), T('un nouvel homme')], answer: 2, explanation: T('{homme} es masculino y empieza con {h} muda, así que {nouveau} pasa a {nouvel}.') },
    { kind: 'match', prompt: T('Une el masculino con el femenino.'), pairs: [{ a: 'heureux', b: 'heureuse' }, { a: 'vif', b: 'vive' }, { a: 'doux', b: 'douce' }, { a: 'vieux', b: 'vieille' }], answer: [0, 1, 2, 3], explanation: T('Solo los dos primeros siguen una regla de terminación; {doux} y {vieux} son irregulares.') },
  ],
};
