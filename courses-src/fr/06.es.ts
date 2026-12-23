import { C, T, V } from '../shared.mts';

export default {
  id: 6,
  title: T('El género por la terminación'),
  subtitle: T('la vérité, le commandement'),
  section: T('El nombre'),
  bibleRef: ['JHN.13.34', '1CO.13.13', 'JHN.10.16'],
  body: C(`Cuando el nombre habla de cosas, el género no tiene lógica visible. Pero el final de la palabra da buenas pistas.

## Finales femeninos

{-tion} y {-sion}: {la nation} «la nación». {-té}: {la vérité}. {-ance} y {-ence}: {l’espérance} «la esperanza». {-esse}: {la sagesse} «la sabiduría». {-ure}: {la nourriture} «el alimento».

## Finales masculinos

{-ment}: {le commandement} «el mandamiento». {-age}: {le village} «la aldea». {-eau}: {le troupeau} «el rebaño». {-ier}: {le sentier}.

## Las excepciones

Son pistas, no leyes. {le silence} es masculino. {l’eau}, {l’image} y {la page} son femeninos.

## El final en -e no decide

Hay muchos masculinos en {-e}: {le livre} «el libro», {le temple} «el templo». Y femeninos: {la table} «la mesa».

## No confíes en el español

{la mer} «el mar» y {la dent} «el diente» son femeninos en francés. {l’arbre} «el árbol» es masculino, como en español. Aprende cada nombre con {un} o {une}, que muestran el género incluso ante vocal: {un arbre}, {une image}.`),
  vocab: [
    V('nation', 'nation', 'nación'),
    V('espérance', 'espérance', 'esperanza'),
    V('sagesse', 'sagesse', 'sabiduría'),
    V('commandement', 'commandement', 'mandamiento'),
    V('village', 'village', 'aldea'),
    V('troupeau', 'troupeau', 'rebaño'),
    V('livre', 'livre', 'libro'),
    V('table', 'table', 'mesa'),
    V('arbre', 'arbre', 'árbol'),
    V('dent', 'dent', 'diente'),
    V('charité', 'charité', 'caridad, amor'),
  ],
  rules: [
    { n: '1', text: T('Femeninos en general: {-tion}, {-sion}, {-té}, {-ance}, {-ence}, {-esse}, {-ure}.') },
    { n: '2', text: T('Masculinos en general: {-ment}, {-age}, {-eau}, {-ier}.') },
    { n: '3', text: T('Ante vocal, {l’} esconde el género: aprende con {un} o {une}.') },
  ],
  notes: [
    { label: T('Nombres en -eur'), text: T('Los que hablan de sentimientos o cualidades suelen ser femeninos: {la douleur} «el dolor», {la peur} «el miedo». Pero {le bonheur} «la felicidad» y {l’honneur} «el honor» son masculinos.') },
  ],
  examples: [
    { text: 'la foi, l’espérance, la charité', gloss: T('La fe, la esperanza, el amor.') },
    { text: 'Je vous donne un commandement nouveau', gloss: T('Os doy un mandamiento nuevo.') },
    { text: 'il y aura un seul troupeau, un seul berger', gloss: T('Habrá un solo rebaño, un solo pastor.') },
  ],
  tables: [
    { caption: T('Pistas de género'), head: [T('Final'), T('Género'), T('Ejemplo')], rows: [['-tion', T('femenino'), 'la nation'], ['-té', T('femenino'), 'la vérité'], ['-ance, -ence', T('femenino'), 'l’espérance'], ['-ment', T('masculino'), 'le commandement'], ['-age', T('masculino'), 'le village'], ['-eau', T('masculino'), 'le troupeau']] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Cuál de estos nombres es femenino?'), options: [T('nation'), T('village'), T('commandement')], answer: 0, explanation: T('{-tion} es final femenino; {-age} y {-ment} son en general masculinos.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa con «un» o «una» en francés: «___ troupeau».'), answer: 'un', hint: T('Mira el final {-eau}.'), explanation: T('{troupeau} es masculino, como la mayoría de los nombres en {-eau}.') },
    { kind: 'choose', prompt: T('¿Cuál de estos nombres se aparta de la pista y es masculino?'), options: [T('silence'), T('espérance'), T('patience')], answer: 0, explanation: T('{-ance} y {-ence} son finales femeninos en general, pero se dice {le silence}.') },
    { kind: 'match', prompt: T('Une el nombre con su sentido.'), pairs: [{ a: 'l’espérance', b: T('la esperanza') }, { a: 'la dent', b: T('el diente') }, { a: 'le troupeau', b: T('el rebaño') }, { a: 'la sagesse', b: T('la sabiduría') }], answer: [0, 1, 2, 3], explanation: T('El género viene con la palabra francesa, no con la traducción: {la dent} es femenino.') },
  ],
};
