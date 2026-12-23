import { C, T, V } from '../shared.mts';

export default {
  id: 37,
  title: T('Lectura: el Padrenuestro'),
  subtitle: T('Unser Vater in dem Himmel!'),
  section: T('Lecturas'),
  bibleRef: ['MAT.6.9-13'],
  body: C(`La oración tiene dos grupos de peticiones, y el verbo cambia de uno a otro.

## Tres deseos

{Dein Name werde geheiligt}, {Dein Reich komme}, {Dein Wille geschehe}. Las formas {werde}, {komme} y {geschehe} son el {Konjunktiv I}, el modo del deseo solemne: «sea», «venga», «suceda». El hecho sería {dein Reich kommt}. {werde geheiligt} es también pasiva: {werden} más el participio de {heiligen} «santificar».

## Cuatro peticiones directas

{gib}, {vergib}, {führe}, {erlöse} son imperativos con {du}. {gib} y {vergib} cambian la {e} por {i}.

## uns, a veces dativo, a veces acusativo

En {gib uns} y {vergib uns}, {uns} es «a nosotros», dativo; el objeto directo es {Brot} y {Schuld}. En {führe uns} y {erlöse uns}, {uns} es el objeto directo.

## Detalles

{unser täglich Brot} va sin terminación en el adjetivo; hoy, {unser tägliches Brot}. {unseren Schuldigern} es dativo plural, porque {vergeben} pone a la persona en dativo. {in Versuchung} responde a {wohin?}, acusativo.`),
  vocab: [
    V('heiligen', 'heiligen', 'santificar'),
    V('geschehen', 'geschehen', 'suceder'),
    V('täglich', 'täglich', 'diario'),
    V('die Schuld', 'Schuld', 'culpa, deuda'),
    V('der Schuldiger', 'Schuldiger', 'deudor (antiguo)'),
    V('die Versuchung', 'Versuchung', 'tentación'),
    V('das Übel', 'Übel', 'mal'),
    V('die Kraft', 'Kraft', 'fuerza, poder'),
    V('die Ewigkeit', 'Ewigkeit', 'eternidad'),
  ],
  rules: [
    { n: '1', text: T('{Konjunktiv I} expresa deseo solemne: {komme}, {werde}, {geschehe}.') },
    { n: '2', text: T('{geben} y {vergeben}: persona en dativo, cosa en acusativo.') },
    { n: '3', text: T('{führen} y {erlösen}: persona en acusativo.') },
  ],
  notes: [
    { label: T('Vater unser'), text: T('En alemán la oración se llama {das Vaterunser}. El nombre guarda el orden antiguo {Vater unser}, con el posesivo detrás; el texto de 1912 en Mateo empieza por {Unser Vater}.') },
  ],
  examples: [
    { text: 'Unser Vater in dem Himmel! Dein Name werde geheiligt.', gloss: T('¡Padre nuestro en el cielo! Santificado sea tu nombre.') },
    { text: 'Dein Wille geschehe auf Erden wie im Himmel.', gloss: T('Hágase tu voluntad en la tierra como en el cielo.') },
    { text: 'Und vergib uns unsere Schuld, wie wir unseren Schuldigern vergeben.', gloss: T('Y perdónanos nuestra deuda, como nosotros perdonamos a nuestros deudores.') },
    { text: 'Und führe uns nicht in Versuchung, sondern erlöse uns von dem Übel.', gloss: T('Y no nos lleves a la tentación, sino líbranos del mal.') },
  ],
  tables: [
    { caption: T('Los verbos de la oración'), head: [T('Forma'), T('Infinitivo'), T('Modo')], rows: [['werde (geheiligt)', 'werden', 'Konjunktiv I'], ['komme', 'kommen', 'Konjunktiv I'], ['geschehe', 'geschehen', 'Konjunktiv I'], ['gib', 'geben', T('imperativo')], ['vergib', 'vergeben', T('imperativo')], ['führe', 'führen', T('imperativo')], ['erlöse', 'erlösen', T('imperativo')]] },
  ],
  exercise: { kind: 'choose', prompt: T('{Dein Reich komme} expresa:'), options: [T('un hecho presente'), T('un deseo'), T('un pasado')], answer: 1, explanation: T('{komme} es {Konjunktiv I}; el hecho sería {kommt}.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa con {vergeben}: «Und ___ uns unsere Schuld» («Y perdónanos nuestra deuda»).'), answer: 'vergib', hint: T('Imperativo con {du}; la vocal cambia.'), explanation: T('Sigue a {geben}, {gib}: la {e} pasa a {i}.') },
    { kind: 'choose', prompt: T('En {erlöse uns}, ¿en qué caso está {uns}?'), options: [T('dativo'), T('acusativo'), T('genitivo')], answer: 1, explanation: T('{uns} es el objeto directo de {erlösen}. La forma es igual a la del dativo; decide el verbo.') },
    { kind: 'match', prompt: T('Une la petición con la palabra que la completa en la oración.'), pairs: [{ a: 'gib uns heute', b: 'Brot' }, { a: 'vergib uns', b: 'Schuld' }, { a: 'führe uns nicht in', b: 'Versuchung' }, { a: 'erlöse uns von dem', b: 'Übel' }], answer: [0, 1, 2, 3], explanation: T('{Brot} y {Schuld} son objetos directos; los otros dos nombres van tras preposición.') },
  ],
};
