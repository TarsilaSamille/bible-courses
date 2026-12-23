import { C, T, V } from '../shared.mts';

export default {
  id: 30,
  title: T('Lectura: Proverbios 10'),
  subtitle: T('恨能挑启争端；爱能遮掩一切过错。'),
  section: T('Lecturas'),
  bibleRef: ['PRO.10.1', 'PRO.10.4', 'PRO.10.12'],
  body: C(`En Proverbios 10 la mayoría de los versículos tiene dos mitades, separadas por {；}. La segunda responde a la primera, en general por contraste. Si una palabra es desconocida, busca la que ocupa el mismo lugar en la otra mitad.

## Proverbios 10:1

{智慧之子使父亲欢乐；愚昧之子叫母亲担忧。} (zhìhuì zhī zǐ shǐ fùqīn huānlè; yúmèi zhī zǐ jiào mǔqīn dānyōu.) Las dos mitades tienen el mismo molde: tipo de hijo + «hacer» + padre o madre + sentimiento. {智慧} (zhìhuì) «sabiduría» se opone a {愚昧} (yúmèi) «necedad»; {欢乐} (huānlè) «alegrarse», a {担忧} (dānyōu) «preocuparse». {使} (shǐ) y {叫} (jiào) hacen el mismo trabajo y varían solo por estilo.

## Proverbios 10:4

{手懒的，要受贫穷；手勤的，却要富足。} (shǒu lǎn de, yào shòu pínqióng; shǒu qín de, què yào fùzú.) No está la palabra «persona»: {手懒的} (shǒu lǎn de) es «quien tiene mano perezosa». {却} (què) va después de ese sujeto y marca el giro.

## Proverbios 10:12

{恨能挑启争端；爱能遮掩一切过错。} (hèn néng tiǎoqǐ zhēngduān; ài néng zhēyǎn yīqiè guòcuò.) Aquí {恨} (hèn) «odio» y {爱} (ài) «amor» son sujetos, sin artículo ni cambio de forma. {能} (néng) aparece en las dos mitades: cada uno tiene su poder.`),
  vocab: [
    V('箴言', '箴言', 'proverbio (zhēnyán)'),
    V('智慧', '智慧', 'sabiduría, sabio (zhìhuì)'),
    V('愚昧', '愚昧', 'necedad, necio (yúmèi)'),
    V('欢乐', '欢乐', 'alegre, alegrarse (huānlè)'),
    V('担忧', '担忧', 'preocuparse (dānyōu)'),
    V('懒', '懒', 'perezoso (lǎn)'),
    V('勤', '勤', 'diligente (qín)'),
    V('贫穷', '贫穷', 'pobreza, pobre (pínqióng)'),
    V('富足', '富足', 'tener abundancia (fùzú)'),
    V('恨', '恨', 'odio, odiar (hèn)'),
    V('遮掩', '遮掩', 'cubrir (zhēyǎn)'),
    V('过错', '过错', 'falta, error (guòcuò)'),
  ],
  rules: [
    { n: '1', text: T('{；} separa las dos mitades del proverbio.') },
    { n: '2', text: T('Las palabras en el mismo lugar se corresponden, en general como contrarios.') },
    { n: '3', text: T('Descripción + {的} (de) sin nombre: «quien es así».') },
  ],
  notes: [
    { label: T('Una palabra, varias funciones'), text: T('{爱} (ài) puede ser «amar» o «amor»; {恨} (hèn), «odiar» u «odio». La forma es la misma: el lugar en la frase decide.') },
  ],
  examples: [
    { text: '智慧之子使父亲欢乐；愚昧之子叫母亲担忧。', translit: 'Zhìhuì zhī zǐ shǐ fùqīn huānlè; yúmèi zhī zǐ jiào mǔqīn dānyōu.', gloss: T('El hijo sabio alegra al padre; el hijo necio preocupa a la madre.') },
    { text: '手懒的，要受贫穷；手勤的，却要富足。', translit: 'Shǒu lǎn de, yào shòu pínqióng; shǒu qín de, què yào fùzú.', gloss: T('El de mano perezosa sufrirá pobreza; el de mano diligente tendrá abundancia.') },
    { text: '恨能挑启争端；爱能遮掩一切过错。', translit: 'Hèn néng tiǎoqǐ zhēngduān; ài néng zhēyǎn yīqiè guòcuò.', gloss: T('El odio provoca pleitos; el amor cubre todas las faltas.') },
  ],
  tables: [
    { caption: T('Palabras que se responden'), head: [T('Versículo'), T('Primera mitad'), T('Segunda mitad')], rows: [['10.1', '智慧之子 (zhìhuì zhī zǐ)', '愚昧之子 (yúmèi zhī zǐ)'], ['10.1', '父亲 (fùqīn)', '母亲 (mǔqīn)'], ['10.1', '欢乐 (huānlè)', '担忧 (dānyōu)'], ['10.4', '懒 (lǎn)', '勤 (qín)'], ['10.4', '贫穷 (pínqióng)', '富足 (fùzú)'], ['10.12', '恨 (hèn)', '爱 (ài)']] },
  ],
  exercise: { kind: 'choose', prompt: T('En {手勤的，却要富足} (shǒu qín de, què yào fùzú), ¿quién es {手勤的} (shǒu qín de)?'), options: [T('quien trabaja con mano diligente'), T('la mano del padre'), T('quien no tiene manos')], answer: 0, explanation: T('{的} (de) sin nombre detrás quiere decir «el que es así».') },
  exercises: [
    { kind: 'fill', prompt: T('Completa Proverbios 10:12 con lo contrario de «odio»: «恨能挑启争端；___能遮掩一切过错。»'), answer: ['爱', '愛'], hint: T('Un carácter, muy usado en Juan.'), explanation: T('Las dos mitades se oponen palabra por palabra: {恨} (hèn) y {爱} (ài).') },
    { kind: 'choose', prompt: T('En {智慧之子使父亲欢乐} (zhìhuì zhī zǐ shǐ fùqīn huānlè), ¿quién se alegra?'), options: [T('el padre'), T('el hijo'), T('la madre')], answer: 0, explanation: T('Después de {使} (shǐ), la persona nombrada hace el segundo verbo: {父亲} (fùqīn).') },
    { kind: 'match', prompt: T('Une cada palabra con su contrario.'), pairs: [{ a: '智慧 (zhìhuì)', b: '愚昧 (yúmèi)' }, { a: '懒 (lǎn)', b: '勤 (qín)' }, { a: '贫穷 (pínqióng)', b: '富足 (fùzú)' }, { a: '欢乐 (huānlè)', b: '担忧 (dānyōu)' }], answer: [0, 1, 2, 3], explanation: T('Son los pares de Proverbios 10:1 y 10:4.') },
  ],
};
