import { C, T, V } from '../shared.mts';

export default {
  id: 28,
  title: T('Adverbios: {都} (dōu), {只} (zhǐ), {才} (cái), {常常} (chángcháng)'),
  subtitle: T('都 · 也 · 只 · 才 · 又 · 常常'),
  section: T('Adjetivos y adverbios'),
  bibleRef: ['PHP.4.4', '1CO.13.8', 'JHN.20.29', 'MAT.26.37'],
  body: C(`Los adverbios chinos más comunes tienen un lugar fijo: después del sujeto y antes del verbo o adjetivo. En general no van al final de la frase.

## {都} (dōu) y {也} (yě)

{都} (dōu) «todos, ambos» reúne lo anterior: {他们都来} (tāmen dōu lái) «todos ellos vienen». {也} (yě) es «también»: {我也去} (wǒ yě qù) «yo también voy». Juntos, {也} (yě) va primero: {他们也都来} (tāmen yě dōu lái).

## {都} (dōu) con {不} (bù)

El orden cambia el sentido. {他们都不信} (tāmen dōu bù xìn) es «ninguno de ellos cree». {他们不都信} (tāmen bù dōu xìn) es «no todos creen».

## {只} (zhǐ), {才} (cái) y {就} (jiù)

{只} (zhǐ) es «solo». {才} (cái) es «solo entonces»: en Juan 20:29, Tomás vio y {才信} (cái xìn). {就} (jiù) es «enseguida, entonces», lo contrario de la demora de {才} (cái).

## Cuántas veces

{常常} (chángcháng) es «a menudo, siempre», {又} (yòu) es «de nuevo», {永远} (yǒngyuǎn) es «para siempre».

## Cuánto

{很} (hěn), {甚} (shèn) y {极其} (jíqí) «sumamente» van antes del adjetivo; {极其} (jíqí) y {甚} (shèn) son literarios.`),
  vocab: [
    V('都', '都', 'todos, ambos (dōu)'),
    V('也', '也', 'también (yě)'),
    V('只', '只', 'solo, solamente (zhǐ)'),
    V('才', '才', 'solo entonces (cái)'),
    V('又', '又', 'de nuevo (yòu)'),
    V('常常', '常常', 'a menudo, siempre (chángcháng)'),
    V('永远', '永远', 'para siempre (yǒngyuǎn)'),
    V('极其', '极其', 'sumamente (jíqí)'),
    V('喜乐', '喜乐', 'alegría, alegrarse (xǐlè)'),
    V('难过', '难过', 'triste, afligido (nánguò)'),
    V('止息', '止息', 'cesar (zhǐxī)'),
  ],
  rules: [
    { n: '1', text: T('Sujeto + adverbio + verbo.') },
    { n: '2', text: T('{都不} (dōu bù): ninguno. {不都} (bù dōu): no todos.') },
    { n: '3', text: T('Cuando se juntan, el orden es {也} (yě) + {都} (dōu).') },
  ],
  notes: [
    { label: T('Repetir para dar fuerza'), text: T('{常} (cháng) y {常常} (chángcháng) quieren decir casi lo mismo. Otros adverbios nacen de la repetición, como {慢慢} (mànmàn) «despacio» y {快快} (kuàikuài) «rápido».') },
  ],
  examples: [
    { text: '你们要靠主常常喜乐。', translit: 'Nǐmen yào kào Zhǔ chángcháng xǐlè.', gloss: T('Alegraos siempre en el Señor.') },
    { text: '爱是永不止息。', translit: 'Ài shì yǒng bù zhǐxī.', gloss: T('El amor nunca cesa.') },
    { text: '你因看见了我才信；那没有看见就信的有福了。', translit: 'Nǐ yīn kànjiàn le wǒ cái xìn; nà méiyǒu kànjiàn jiù xìn de yǒu fú le.', gloss: T('Tú creíste solo porque me viste; dichosos los que creen sin ver.') },
    { text: '就忧愁起来，极其难过', translit: 'jiù yōuchóu qǐlái, jíqí nánguò', gloss: T('comenzó a entristecerse y se afligió mucho') },
  ],
  tables: [
    { caption: T('El lugar del adverbio'), head: [T('Sujeto'), T('Adverbio'), T('Verbo'), T('Sentido')], rows: [['他们 (tāmen)', '都 (dōu)', '来 (lái)', T('todos ellos vienen')], ['我 (wǒ)', '也 (yě)', '去 (qù)', T('yo también voy')], ['他 (tā)', '常常 (chángcháng)', '哭 (kū)', T('él llora a menudo')], ['他们 (tāmen)', '都不 (dōu bù)', '信 (xìn)', T('ninguno de ellos cree')]] },
  ],
  exercise: { kind: 'choose', prompt: T('{他们不都信} (tāmen bù dōu xìn) quiere decir:'), options: [T('ninguno de ellos cree'), T('no todos creen'), T('todos creen')], answer: 1, explanation: T('{不} (bù) antes de {都} (dōu) niega el «todos». Para «ninguno», el orden es {都不} (dōu bù).') },
  exercises: [
    { kind: 'fill', prompt: T('Completa con «también»: «我爱他，他___爱我。» («Yo lo amo, y él también me ama.»)'), answer: '也', hint: T('Un carácter; forma pareja con {虽然} (suīrán) en otras frases.'), explanation: T('{也} (yě) va después del sujeto {他} (tā) y antes del verbo.') },
    { kind: 'choose', prompt: T('¿Dónde se pone {常常} (chángcháng) en {他哭} (tā kū)?'), options: [T('después de 哭 (kū)'), T('entre 他 (tā) y 哭 (kū)'), T('en lugar de 哭 (kū)')], answer: 1, explanation: T('El adverbio va después del sujeto y antes del verbo: {他常常哭} (tā chángcháng kū).') },
    { kind: 'match', prompt: T('Une el adverbio con su sentido.'), pairs: [{ a: '才 (cái)', b: T('solo entonces') }, { a: '又 (yòu)', b: T('de nuevo') }, { a: '永远 (yǒngyuǎn)', b: T('para siempre') }, { a: '极其 (jíqí)', b: T('sumamente') }], answer: [0, 1, 2, 3], explanation: T('Los tres primeros hablan de tiempo; {极其} (jíqí) habla de grado.') },
  ],
};
