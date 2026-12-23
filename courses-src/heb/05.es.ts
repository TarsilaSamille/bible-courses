import { C, T, V } from '../shared.mts';

export default {
  id: 5,
  title: T('Los pronombres y el qatal'),
  subtitle: T('אֲנִי כָּתַבְתִּי'),
  section: T('Nombres, adjetivos y pronombres'),
  bibleRef: ['GEN.3.10', 'GEN.4.9', 'PSA.23.4'],
  body: C(`El verbo hebreo nace de una raíz, en general de tres consonantes: {כתב} lleva la idea de «escribir». El diccionario da la forma de «él» en el qatal: {כָּתַב} (katav) «él escribió».

## El qatal

El qatal, llamado también perfecto, presenta la acción como un todo. Muchas veces se traduce por el pasado. La persona se indica con un final: {כָּתַבְתִּי} (katavti) «escribí», {כָּתַבְתָּ} (katavta) «escribiste», dicho a un hombre, {כָּתַבְתְּ} (katavt), dicho a una mujer.

## Él y ella

«Él» no tiene final: {כָּתַב}. «Ella» termina en {־ָה}: {כָּתְבָה} (kateva). «Ellos» y «ellas» tienen la misma forma, en {־וּ}: {כָּתְבוּ} (katevu).

## Los pronombres

{אֲנִי} (ani) o {אָנֹכִי} (anokhi) es «yo». Para «tú» están {אַתָּה} (atta), masculino, y {אַתְּ} (att), femenino. {הוּא} (hu) es «él», {הִיא} (hi) es «ella». Como el final del verbo ya muestra la persona, el pronombre aparece para destacar o en frases sin verbo: {אֲנִי יְהוָה} (ani Adonai) «yo soy el Señor».

## No siempre pasado

Con verbos de estado o de saber, el qatal puede valer por el presente: {יָדַעְתִּי} (yadaʿti) «supe» o «sé».`),
  vocab: [
    V('כָּתַב', 'כָּתַב', 'escribir'),
    V('שָׁמַע', 'שָׁמַע', 'oír'),
    V('יָדַע', 'יָדַע', 'saber, conocer'),
    V('שָׁמַר', 'שָׁמַר', 'guardar'),
    V('אָמַר', 'אָמַר', 'decir'),
    V('בָּרָא', 'בָּרָא', 'crear'),
    V('אֲנִי', 'אֲנִי', 'yo'),
    V('אַתָּה', 'אַתָּה', 'tú (masculino)'),
    V('הוּא', 'הוּא', 'él'),
    V('הִיא', 'הִיא', 'ella'),
  ],
  rules: [
    { n: '1', text: T('En el qatal, la persona va al final del verbo.') },
    { n: '2', text: T('La forma de «él», sin final, es la que está en el diccionario.') },
    { n: '3', text: T('«Tú» tiene una forma para hombre y otra para mujer.') },
  ],
  notes: [
    { label: T('Dos palabras para «yo»'), text: T('{אֲנִי} y {אָנֹכִי} quieren decir lo mismo. Las dos aparecen en la Biblia.') },
  ],
  examples: [
    { text: 'אֶת־קֹלְךָ שָׁמַעְתִּי', translit: 'et qolekha shamaʿti', gloss: T('Oí tu voz.') },
    { text: 'לֹא יָדַעְתִּי', translit: 'lo yadaʿti', gloss: T('No sé.') },
    { text: 'כִּי־אַתָּה עִמָּדִי', translit: 'ki atta ʿimmadi', gloss: T('Porque tú estás conmigo.') },
  ],
  tables: [
    { caption: T('Pronombres y qatal de «escribir»'), head: [T('Persona'), T('Pronombre'), 'Qatal'], rows: [[T('yo'), 'אֲנִי', 'כָּתַבְתִּי'], [T('tú, masc.'), 'אַתָּה', 'כָּתַבְתָּ'], [T('tú, fem.'), 'אַתְּ', 'כָּתַבְתְּ'], [T('él'), 'הוּא', 'כָּתַב'], [T('ella'), 'הִיא', 'כָּתְבָה'], [T('nosotros'), 'אֲנַחְנוּ', 'כָּתַבְנוּ'], [T('vosotros'), 'אַתֶּם', 'כְּתַבְתֶּם'], [T('vosotras'), 'אַתֵּן', 'כְּתַבְתֶּן'], [T('ellos'), 'הֵם', 'כָּתְבוּ'], [T('ellas'), 'הֵנָּה', 'כָּתְבוּ']] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Quién escribió en {כָּתְבָה}?'), options: [T('él'), T('yo'), T('ella')], answer: 2, explanation: T('El final {־ָה} en el qatal marca «ella».') },
  exercises: [
    { kind: 'fill', prompt: T('Pon {שָׁמַע} «oír» en la forma de «yo», en el qatal: ___'), answer: 'שָׁמַעְתִּי', hint: T('Usa el final que está en «escribí».'), explanation: T('El final de «yo» es {־תִּי}.') },
    { kind: 'choose', prompt: T('Un hombre habla con una mujer. ¿Qué «tú» usa?'), options: [T('אַתָּה'), T('אַתֶּם'), T('אַתְּ')], answer: 2, explanation: T('Cuenta el género de la persona con quien se habla: {אַתְּ} es femenino singular.') },
    { kind: 'match', prompt: T('Une el verbo con la persona.'), pairs: [{ a: 'שָׁמַרְתִּי', b: T('yo') }, { a: 'שָׁמַר', b: T('él') }, { a: 'שָׁמַרְנוּ', b: T('nosotros') }, { a: 'שָׁמְרוּ', b: T('ellos, ellas') }], answer: [0, 1, 2, 3], explanation: T('Los finales son {־תִּי}, ninguno, {־נוּ} y {־וּ}.') },
  ],
};
