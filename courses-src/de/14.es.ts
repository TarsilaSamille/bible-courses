import { C, T, V } from '../shared.mts';

export default {
  id: 14,
  title: T('Las terminaciones del adjetivo'),
  subtitle: T('der gute Hirte, ein neues Herz'),
  section: T('Adjetivos y adverbios'),
  bibleRef: ['REV.21.1', 'LUK.1.35', 'JHN.15.1'],
  body: C(`Tras {sein}, el adjetivo no cambia: {Der Mann ist gut}, {die Frau ist gut}, {die Kinder sind gut}. Antes del nombre gana una terminación.

## La idea

Alguien tiene que mostrar el género y el caso. Si el artículo ya lo muestra, el adjetivo descansa en {-e} o {-en}. Si el artículo no lo muestra, el adjetivo hace el trabajo.

## Tras der, die, das

En el sujeto singular, {-e}: {der gute Hirte} «el buen pastor», {die neue Erde} «la nueva tierra», {das neue Herz} «el nuevo corazón». El femenino y el neutro quedan igual en el objeto directo. En todo lo demás, {-en}: {den guten Hirten}, {die guten Hirten}.

## Tras ein, mein, kein

{ein} no muestra si es masculino o neutro. Por eso lo muestra el adjetivo: {ein guter Hirte}, {ein neues Herz}. Lo demás es igual: {eine neue Erde}, {einen neuen Himmel}.

## Sin artículo

El adjetivo toma la terminación del artículo que falta: {das} da {-es} en {lebendiges Wasser} «agua viva», {der} da {-er} en {guter Wein} «buen vino».`),
  vocab: [
    V('heilig', 'heilig', 'santo'),
    V('lebendig', 'lebendig', 'vivo'),
    V('recht', 'recht', 'correcto, verdadero'),
    V('alt', 'alt', 'viejo'),
    V('jung', 'jung', 'joven'),
    V('klein', 'klein', 'pequeño'),
    V('der Geist', 'Geist', 'espíritu'),
    V('wahr', 'wahr', 'verdadero'),
    V('erste', 'erste', 'primero'),
    V('rein', 'rein', 'puro, limpio'),
  ],
  rules: [
    { n: '1', text: T('Tras {sein}, el adjetivo queda sin terminación.') },
    { n: '2', text: T('Tras el artículo definido: {-e} en el sujeto singular y en el objeto directo femenino y neutro; {-en} en todo lo demás.') },
    { n: '3', text: T('Tras {ein}, en el sujeto: {-er} masculino, {-es} neutro, {-e} femenino.') },
  ],
  notes: [
    { label: T('Plural'), text: T('Con artículo definido o posesivo, el plural usa {-en}: {die guten Werke}, {meine guten Werke}. Sin artículo usa {-e}: {gute Werke} «buenas obras».') },
  ],
  examples: [
    { text: 'Und ich sah einen neuen Himmel und eine neue Erde', gloss: T('Y vi un cielo nuevo y una tierra nueva.') },
    { text: 'Der heilige Geist wird über dich kommen', gloss: T('El Espíritu Santo vendrá sobre ti.') },
    { text: 'Ich bin der rechte Weinstock', gloss: T('Yo soy la vid verdadera.') },
    { text: 'Ein kleines Kind schläft.', gloss: T('Un niño pequeño duerme.') },
  ],
  tables: [
    { caption: T('Tras der y tras ein'), head: [T('Papel'), 'Masc.', 'Fem.', T('Neutro'), 'Plural'], rows: [[T('sujeto, con der'), 'der neue', 'die neue', 'das neue', 'die neuen'], [T('sujeto, con ein'), 'ein neuer', 'eine neue', 'ein neues', 'keine neuen'], [T('objeto directo, con der'), 'den neuen', 'die neue', 'das neue', 'die neuen'], [T('objeto directo, con ein'), 'einen neuen', 'eine neue', 'ein neues', 'keine neuen'], [T('dativo, con der'), 'dem neuen', 'der neuen', 'dem neuen', 'den neuen'], [T('dativo, con ein'), 'einem neuen', 'einer neuen', 'einem neuen', 'keinen neuen']] },
    { caption: T('Sin artículo'), head: [T('Papel'), 'Masc.', 'Fem.', T('Neutro'), 'Plural'], rows: [[T('sujeto'), 'guter Wein', 'reine Liebe', 'reines Wasser', 'gute Werke'], [T('objeto directo'), 'guten Wein', 'reine Liebe', 'reines Wasser', 'gute Werke'], [T('dativo'), 'gutem Wein', 'reiner Liebe', 'reinem Wasser', 'guten Werken']] },
  ],
  exercise: { kind: 'choose', prompt: T('«El buen pastor», como sujeto, es:'), options: [T('der guter Hirte'), T('der guten Hirte'), T('der gute Hirte')], answer: 2, explanation: T('{der} ya muestra el masculino, así que el adjetivo queda en {-e}.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa con {neu}: «Ich sehe einen ___ Himmel» («Veo un cielo nuevo»).'), answer: 'neuen', hint: T('Objeto directo masculino.'), explanation: T('En el objeto directo masculino, el adjetivo termina en {-en}.') },
    { kind: 'choose', prompt: T('«Un niño pequeño» es:'), options: [T('ein kleine Kind'), T('ein kleiner Kind'), T('ein kleines Kind')], answer: 2, explanation: T('{ein} no muestra que {Kind} es neutro; lo muestra la {-es} del adjetivo.') },
    { kind: 'match', prompt: T('Une el comienzo con el nombre que encaja.'), pairs: [{ a: 'ein neuer', b: 'Tag' }, { a: 'eine neue', b: 'Erde' }, { a: 'ein neues', b: 'Herz' }, { a: 'die neuen', b: 'Kinder' }], answer: [0, 1, 2, 3], explanation: T('{-er} es masculino, {-e} femenino, {-es} neutro, y {die} con {-en} es plural.') },
  ],
};
