import { C, T, V } from '../shared.mts';

export default {
  id: 6,
  title: T('Pronombres y demostrativos'),
  subtitle: T('我 · 你 · 他 · 这 · 那'),
  section: T('Pronombres y preguntas'),
  bibleRef: ['JHN.8.12', 'JHN.1.2', 'MAT.5.13'],
  body: C(`Los pronombres son pocos y no cambian de forma. {我} (wǒ) sirve para «yo» y para «me»; {他} (tā) sirve para «él» y «lo».

## Las personas

{我} (wǒ) «yo», {你} (nǐ) «tú», {他} (tā) «él», {她} (tā) «ella», {它} (tā) «ello» (cosa o animal). Los tres últimos suenan igual y solo se distinguen en la escritura. {您} (nín) es el «usted» del habla moderna.

## El plural

Se añade {们} (men): {我们} (wǒmen) «nosotros», {你们} (nǐmen) «vosotros, ustedes», {他们} (tāmen) «ellos». Después de un nombre, {们} (men) va con personas, no con cosas, y no se usa junto a un número: {两个人} (liǎng gè rén), sin {们} (men).

## Este y aquel

{这} (zhè) es «este» y {那} (nà) es «aquel». Van antes del clasificador, y el clasificador antes del nombre: {这个人} (zhège rén) «esta persona», {那本书} (nà běn shū) «aquel libro». Con {些} (xiē) pasa a plural: {这些人} (zhèxiē rén) «estas personas».

En la Biblia el clasificador puede faltar: {这道} (zhè dào) «esta Palabra», {那光} (nà guāng) «aquella luz».

## Aquí y allí

{这里} (zhèlǐ) es «aquí» y {那里} (nàlǐ) es «allí».`),
  vocab: [
    V('我', '我', 'yo, me (wǒ)'),
    V('你', '你', 'tú (nǐ)'),
    V('他', '他', 'él, lo (tā)'),
    V('她', '她', 'ella, la (tā)'),
    V('我们', '我们', 'nosotros (wǒmen)'),
    V('你们', '你们', 'vosotros, ustedes (nǐmen)'),
    V('他们', '他们', 'ellos (tāmen)'),
    V('她们', '她们', 'ellas (tāmen)'),
    V('自己', '自己', 'sí mismo (zìjǐ)'),
    V('这', '这', 'este, esta (zhè)'),
    V('那', '那', 'aquel, aquella (nà)'),
    V('这里', '这里', 'aquí (zhèlǐ)'),
    V('光', '光', 'luz (guāng)'),
  ],
  rules: [
    { n: '1', text: T('El pronombre tiene la misma forma como sujeto y como objeto.') },
    { n: '2', text: T('{这} (zhè) o {那} (nà) + clasificador + nombre.') },
    { n: '3', text: T('{们} (men) marca el plural de pronombres y de personas, sin número al lado.') },
  ],
  notes: [
    { label: T('Dios y los animales'), text: T('La Versión Unión en caracteres simplificados usa {他} (tā) también para Dios. Para los animales, esta edición escribe {牠} (tā), que se lee igual.') },
  ],
  examples: [
    { text: '这道太初与神同在。', translit: 'Zhè Dào tàichū yǔ Shén tóng zài.', gloss: T('Esta Palabra, en el principio, estaba con Dios.') },
    { text: '我是世界的光。', translit: 'Wǒ shì shìjiè de guāng.', gloss: T('Yo soy la luz del mundo.') },
    { text: '你们是世上的盐。', translit: 'Nǐmen shì shìshàng de yán.', gloss: T('Vosotros sois la sal de la tierra.') },
    { text: '我爱这本书。', translit: 'Wǒ ài zhè běn shū.', gloss: T('Amo este libro.') },
  ],
  tables: [
    { caption: T('Pronombres personales'), head: [T('Persona'), 'Singular', 'Plural'], rows: [[T('1.ª'), '我 (wǒ)', '我们 (wǒmen)'], [T('2.ª'), '你 (nǐ)', '你们 (nǐmen)'], [T('3.ª, masculino o mixto'), '他 (tā)', '他们 (tāmen)'], [T('3.ª, femenino'), '她 (tā)', '她们 (tāmen)']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Este libro» es:'), options: [T('这本书 (zhè běn shū)'), T('书这本 (shū zhè běn)'), T('这书本 (zhè shū běn)')], answer: 0, explanation: T('El demostrativo va primero, luego el clasificador, luego el nombre.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa Mateo 5:14 con «vosotros»: «___是世上的光。»'), answer: ['你们', '你們'], hint: T('Dos caracteres; el segundo marca el plural.'), explanation: T('Jesús habla a varias personas, por eso el pronombre lleva {们} (men).') },
    { kind: 'choose', prompt: T('¿Cómo se distinguen {他} (tā) y {她} (tā)?'), options: [T('solo en la escritura'), T('por el tono'), T('por la posición en la frase')], answer: 0, explanation: T('Las dos se leen igual. {她} (tā) tiene {女} (nǚ) «mujer» a la izquierda.') },
    { kind: 'match', prompt: T('Une el pronombre con su sentido.'), pairs: [{ a: '我们 (wǒmen)', b: T('nosotros') }, { a: '他们 (tāmen)', b: T('ellos') }, { a: '这里 (zhèlǐ)', b: T('aquí') }, { a: '自己 (zìjǐ)', b: T('sí mismo') }], answer: [0, 1, 2, 3], explanation: T('{们} (men) aparece en los dos plurales, y {这} (zhè) «este» aparece en «aquí».') },
  ],
};
