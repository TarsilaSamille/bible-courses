import { C, T, V } from '../shared.mts';

export default {
  id: 28,
  title: T('Advérbios: {都} (dōu), {只} (zhǐ), {才} (cái), {常常} (chángcháng)'),
  subtitle: T('都 · 也 · 只 · 才 · 又 · 常常'),
  section: T('Adjetivos e advérbios'),
  bibleRef: ['PHP.4.4', '1CO.13.8', 'JHN.20.29', 'MAT.26.37'],
  body: C(`Os advérbios chineses mais comuns têm lugar certo: depois do sujeito e antes do verbo ou adjetivo. Em geral não vão para o fim da frase.

## {都} (dōu) e {也} (yě)

{都} (dōu) «todos, ambos» reúne o que veio antes: {他们都来} (tāmen dōu lái) «todos eles vêm». {也} (yě) é «também»: {我也去} (wǒ yě qù) «eu também vou». Juntos, {也} (yě) vem primeiro: {他们也都来} (tāmen yě dōu lái).

## {都} (dōu) com {不} (bù)

A ordem muda o sentido. {他们都不信} (tāmen dōu bù xìn) é «nenhum deles crê». {他们不都信} (tāmen bù dōu xìn) é «nem todos creem».

## {只} (zhǐ), {才} (cái) e {就} (jiù)

{只} (zhǐ) é «só». {才} (cái) é «só então»: em João 20.29, Tomé viu e {才信} (cái xìn). {就} (jiù) é «logo, então», o contrário da demora de {才} (cái).

## Quantas vezes

{常常} (chángcháng) é «muitas vezes, sempre», {又} (yòu) é «de novo», {永远} (yǒngyuǎn) é «para sempre».

## Quanto

{很} (hěn), {甚} (shèn) e {极其} (jíqí) «extremamente» vão antes do adjetivo; {极其} (jíqí) e {甚} (shèn) são literários.`),
  vocab: [
    V('都', '都', 'todos, ambos (dōu)'),
    V('也', '也', 'também (yě)'),
    V('只', '只', 'só, apenas (zhǐ)'),
    V('才', '才', 'só então (cái)'),
    V('又', '又', 'de novo (yòu)'),
    V('常常', '常常', 'muitas vezes, sempre (chángcháng)'),
    V('永远', '永远', 'para sempre (yǒngyuǎn)'),
    V('极其', '极其', 'extremamente (jíqí)'),
    V('喜乐', '喜乐', 'alegria, alegrar-se (xǐlè)'),
    V('难过', '难过', 'triste, aflito (nánguò)'),
    V('止息', '止息', 'cessar (zhǐxī)'),
  ],
  rules: [
    { n: '1', text: T('Sujeito + advérbio + verbo.') },
    { n: '2', text: T('{都不} (dōu bù): nenhum. {不都} (bù dōu): nem todos.') },
    { n: '3', text: T('Quando se juntam, a ordem é {也} (yě) + {都} (dōu).') },
  ],
  notes: [
    { label: T('Repetir para dar força'), text: T('{常} (cháng) e {常常} (chángcháng) querem dizer quase o mesmo. Outros advérbios nascem da repetição, como {慢慢} (mànmàn) «devagar» e {快快} (kuàikuài) «depressa».') },
  ],
  examples: [
    { text: '你们要靠主常常喜乐。', translit: 'Nǐmen yào kào Zhǔ chángcháng xǐlè.', gloss: T('Alegrai-vos sempre no Senhor.') },
    { text: '爱是永不止息。', translit: 'Ài shì yǒng bù zhǐxī.', gloss: T('O amor nunca cessa.') },
    { text: '你因看见了我才信；那没有看见就信的有福了。', translit: 'Nǐ yīn kànjiàn le wǒ cái xìn; nà méiyǒu kànjiàn jiù xìn de yǒu fú le.', gloss: T('Tu só creste porque me viste; felizes os que creram sem ver.') },
    { text: '就忧愁起来，极其难过', translit: 'jiù yōuchóu qǐlái, jíqí nánguò', gloss: T('começou a entristecer-se e ficou muito aflito') },
  ],
  tables: [
    { caption: T('O lugar do advérbio'), head: [T('Sujeito'), T('Advérbio'), T('Verbo'), T('Sentido')], rows: [['他们 (tāmen)', '都 (dōu)', '来 (lái)', T('todos eles vêm')], ['我 (wǒ)', '也 (yě)', '去 (qù)', T('eu também vou')], ['他 (tā)', '常常 (chángcháng)', '哭 (kū)', T('ele chora muitas vezes')], ['他们 (tāmen)', '都不 (dōu bù)', '信 (xìn)', T('nenhum deles crê')]] },
  ],
  exercise: { kind: 'choose', prompt: T('{他们不都信} (tāmen bù dōu xìn) quer dizer:'), options: [T('nenhum deles crê'), T('nem todos creem'), T('todos creem')], answer: 1, explanation: T('{不} (bù) antes de {都} (dōu) nega o «todos». Para «nenhum», a ordem é {都不} (dōu bù).') },
  exercises: [
    { kind: 'fill', prompt: T('Complete com «também»: «我爱他，他___爱我。» («Eu o amo, e ele também me ama.»)'), answer: '也', hint: T('Um caractere; faz par com {虽然} (suīrán) em outras frases.'), explanation: T('{也} (yě) fica depois do sujeito {他} (tā) e antes do verbo.') },
    { kind: 'choose', prompt: T('Onde se põe {常常} (chángcháng) em {他哭} (tā kū)?'), options: [T('depois de 哭 (kū)'), T('entre 他 (tā) e 哭 (kū)'), T('no lugar de 哭 (kū)')], answer: 1, explanation: T('O advérbio vem depois do sujeito e antes do verbo: {他常常哭} (tā chángcháng kū).') },
    { kind: 'match', prompt: T('Ligue o advérbio ao sentido.'), pairs: [{ a: '才 (cái)', b: T('só então') }, { a: '又 (yòu)', b: T('de novo') }, { a: '永远 (yǒngyuǎn)', b: T('para sempre') }, { a: '极其 (jíqí)', b: T('extremamente') }], answer: [0, 1, 2, 3], explanation: T('Os três primeiros falam de tempo; {极其} (jíqí) fala de grau.') },
  ],
};
