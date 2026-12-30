import { C, T, V } from '../shared.mts';

export default {
  id: 10,
  title: T('Seres vivos y cosas'),
  subtitle: T('люблю Бога, вижу свет'),
  section: T('Los casos'),
  bibleRef: ['MAT.22.37', 'MAT.5.44', 'GEN.1.4'],
  body: C(`En acusativo, el ruso separa lo vivo de lo que no lo es. El español hace algo parecido con la preposición «a»: «veo la luz», pero «veo al padre».

## Masculino singular

Cosa: el acusativo es igual al nominativo. {я вижу свет} (ya vizhu svet) «veo la luz». Persona o animal: es igual al genitivo. {я люблю Бога} (ya lyublyu Boga) «amo a Dios», {я вижу отца} (ya vizhu ottsa) «veo al padre».

## Plural

En plural la regla vale para los tres géneros: {я вижу книги} (ya vizhu knigi) «veo los libros», pero {я вижу учеников} (ya vizhu uchenikov) «veo a los discípulos» y {я вижу сестёр} (ya vizhu sestyor) «veo a las hermanas».

El femenino singular en {-а} queda fuera de esta división: {сестру} (sestru) «hermana» y {воду} (vodu) «agua» tienen el mismo final {-у}.

## El genitivo plural

Es el más variado. Los masculinos duros tienen {-ов}: {законов} (zakonov) «de las leyes». Muchas palabras blandas, y las terminadas en {ж}, {ш}, {щ}, {ч} tienen {-ей}: {царей} (tsarey) «de los reyes». Los femeninos en {-а} y los neutros en {-о} pierden la vocal: {книг} (knig) «de los libros», {слов} (slov) «de las palabras».

## Los otros casos

Son iguales para los tres géneros: dativo {-ам}, instrumental {-ами}, prepositivo {-ах}.`),
  vocab: [
    V('видеть', 'видеть', 'ver'),
    V('сестра', 'сестра', 'hermana'),
    V('возлюби', 'возлюбить', '¡ama! (solemne)'),
    V('всякий', 'всякий', 'todo, cualquier'),
    V('увидел', 'увидеть', 'vio'),
    V('хороший', 'хороший', 'bueno'),
    V('твой', 'твой', 'tu'),
    V('ваш', 'ваш', 'vuestro'),
    V('любите', 'любить', '¡amad!'),
  ],
  rules: [
    { n: '1', text: T('Masculino singular vivo: acusativo igual al genitivo. Cosa: igual al nominativo.') },
    { n: '2', text: T('En plural, la misma división vale para los tres géneros.') },
    { n: '3', text: T('Dativo, instrumental y prepositivo plural: {-ам}, {-ами}, {-ах}.') },
  ],
  notes: [
    { label: T('Gente y pueblo'), text: T('{люди} (lyudi) «personas» cuenta como vivo: {я вижу людей} (ya vizhu lyudey). {народ} (narod) «pueblo» designa un grupo y cuenta como cosa: {я вижу народ} (ya vizhu narod).') },
  ],
  examples: [
    { text: 'возлюби Господа Бога твоего', translit: 'vozlyubi Gospoda Boga tvoyego', gloss: T('Ama al Señor tu Dios.') },
    { text: 'любите врагов ваших', translit: 'lyubite vragov vashikh', gloss: T('Amad a vuestros enemigos.') },
    { text: 'И увидел Бог свет, что он хорош', translit: 'I uvidel Bog svet, chto on khorosh', gloss: T('Y vio Dios la luz, que era buena.') },
  ],
  tables: [
    { caption: T('El plural en los seis casos'), head: [T('Caso'), T('Cosa'), T('Persona'), T('Femenino'), T('Neutro')], rows: [[T('nominativo'), 'законы', 'ученики', 'книги', 'слова'], [T('genitivo'), 'законов', 'учеников', 'книг', 'слов'], [T('dativo'), 'законам', 'ученикам', 'книгам', 'словам'], [T('acusativo'), 'законы', 'учеников', 'книги', 'слова'], ['instrumental', 'законами', 'учениками', 'книгами', 'словами'], [T('prepositivo'), 'законах', 'учениках', 'книгах', 'словах']] },
  ],
  exercise: { kind: 'choose', prompt: T('Elige el acusativo de {ученики} en «Я вижу ___».'), options: [T('ученики'), T('учеников'), T('ученикам')], answer: 1, explanation: T('Los discípulos son personas: el acusativo plural es igual al genitivo.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa con {брат} en singular: «Он любит ___» («Él ama a su hermano»).'), answer: 'брата', hint: T('Un hermano es un ser vivo.'), explanation: T('El acusativo masculino de un ser vivo es igual al genitivo: {-а}.') },
    { kind: 'choose', prompt: T('¿En qué frase el objeto es igual al nominativo?'), options: [T('Я вижу сына.'), T('Я вижу дом.'), T('Я вижу воду.')], answer: 1, explanation: T('{дом} es cosa y masculino: no cambia en acusativo.') },
    { kind: 'match', prompt: T('Une el nombre con su genitivo plural.'), pairs: [{ a: 'закон', b: 'законов' }, { a: 'царь', b: 'царей' }, { a: 'книга', b: 'книг' }, { a: 'человек', b: 'людей' }], answer: [0, 1, 2, 3], explanation: T('Dura: {-ов}; blanda: {-ей}; femenino en {-а}: sin vocal. {человек} usa el plural {люди}.') },
  ],
};
