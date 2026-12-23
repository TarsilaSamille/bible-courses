import { C, T, V } from '../shared.mts';

export default {
  id: 30,
  title: T('Leitura: Provérbios 10'),
  subtitle: T('恨能挑启争端；爱能遮掩一切过错。'),
  section: T('Leituras'),
  bibleRef: ['PRO.10.1', 'PRO.10.4', 'PRO.10.12'],
  body: C(`Em Provérbios 10, a maioria dos versículos tem duas metades, separadas por {；}. A segunda responde à primeira, em geral pelo contrário. Se uma palavra é desconhecida, procure a que ocupa o mesmo lugar na outra metade.

## Provérbios 10.1

{智慧之子使父亲欢乐；愚昧之子叫母亲担忧。} (zhìhuì zhī zǐ shǐ fùqīn huānlè; yúmèi zhī zǐ jiào mǔqīn dānyōu.) As duas metades têm o mesmo molde: tipo de filho + «fazer» + pai ou mãe + sentimento. {智慧} (zhìhuì) «sabedoria» se opõe a {愚昧} (yúmèi) «insensatez»; {欢乐} (huānlè) «alegrar-se», a {担忧} (dānyōu) «preocupar-se». {使} (shǐ) e {叫} (jiào) fazem o mesmo trabalho e variam só pelo estilo.

## Provérbios 10.4

{手懒的，要受贫穷；手勤的，却要富足。} (shǒu lǎn de, yào shòu pínqióng; shǒu qín de, què yào fùzú.) Não há a palavra «pessoa»: {手懒的} (shǒu lǎn de) é «quem tem mão preguiçosa». {却} (què) fica depois desse sujeito e marca a virada.

## Provérbios 10.12

{恨能挑启争端；爱能遮掩一切过错。} (hèn néng tiǎoqǐ zhēngduān; ài néng zhēyǎn yīqiè guòcuò.) Aqui {恨} (hèn) «ódio» e {爱} (ài) «amor» são sujeitos, sem artigo nem mudança de forma. {能} (néng) aparece nas duas metades: cada um tem o seu poder.`),
  vocab: [
    V('箴言', '箴言', 'provérbio (zhēnyán)'),
    V('智慧', '智慧', 'sabedoria, sábio (zhìhuì)'),
    V('愚昧', '愚昧', 'insensatez, tolo (yúmèi)'),
    V('欢乐', '欢乐', 'alegre, alegrar-se (huānlè)'),
    V('担忧', '担忧', 'preocupar-se (dānyōu)'),
    V('懒', '懒', 'preguiçoso (lǎn)'),
    V('勤', '勤', 'diligente (qín)'),
    V('贫穷', '贫穷', 'pobreza, pobre (pínqióng)'),
    V('富足', '富足', 'ter fartura (fùzú)'),
    V('恨', '恨', 'ódio, odiar (hèn)'),
    V('遮掩', '遮掩', 'cobrir (zhēyǎn)'),
    V('过错', '过错', 'falta, erro (guòcuò)'),
  ],
  rules: [
    { n: '1', text: T('{；} separa as duas metades do provérbio.') },
    { n: '2', text: T('Palavras no mesmo lugar se correspondem, em geral como contrários.') },
    { n: '3', text: T('Descrição + {的} (de) sem nome: «quem é assim».') },
  ],
  notes: [
    { label: T('Uma palavra, várias funções'), text: T('{爱} (ài) pode ser «amar» ou «amor»; {恨} (hèn), «odiar» ou «ódio». A forma é a mesma: o lugar na frase decide.') },
  ],
  examples: [
    { text: '智慧之子使父亲欢乐；愚昧之子叫母亲担忧。', translit: 'Zhìhuì zhī zǐ shǐ fùqīn huānlè; yúmèi zhī zǐ jiào mǔqīn dānyōu.', gloss: T('O filho sábio alegra o pai; o filho insensato preocupa a mãe.') },
    { text: '手懒的，要受贫穷；手勤的，却要富足。', translit: 'Shǒu lǎn de, yào shòu pínqióng; shǒu qín de, què yào fùzú.', gloss: T('Quem tem mão preguiçosa passará pobreza; quem tem mão diligente terá fartura.') },
    { text: '恨能挑启争端；爱能遮掩一切过错。', translit: 'Hèn néng tiǎoqǐ zhēngduān; ài néng zhēyǎn yīqiè guòcuò.', gloss: T('O ódio provoca brigas; o amor cobre todas as faltas.') },
  ],
  tables: [
    { caption: T('Palavras que se respondem'), head: [T('Versículo'), T('Primeira metade'), T('Segunda metade')], rows: [['10.1', '智慧之子 (zhìhuì zhī zǐ)', '愚昧之子 (yúmèi zhī zǐ)'], ['10.1', '父亲 (fùqīn)', '母亲 (mǔqīn)'], ['10.1', '欢乐 (huānlè)', '担忧 (dānyōu)'], ['10.4', '懒 (lǎn)', '勤 (qín)'], ['10.4', '贫穷 (pínqióng)', '富足 (fùzú)'], ['10.12', '恨 (hèn)', '爱 (ài)']] },
  ],
  exercise: { kind: 'choose', prompt: T('Em {手勤的，却要富足} (shǒu qín de, què yào fùzú), quem é {手勤的} (shǒu qín de)?'), options: [T('quem trabalha com mão diligente'), T('a mão do pai'), T('quem não tem mãos')], answer: 0, explanation: T('{的} (de) sem nome depois quer dizer «aquele que é assim».') },
  exercises: [
    { kind: 'fill', prompt: T('Complete Provérbios 10.12 com o contrário de «ódio»: «恨能挑启争端；___能遮掩一切过错。»'), answer: ['爱', '愛'], hint: T('Um caractere, muito usado em João.'), explanation: T('As duas metades se opõem palavra por palavra: {恨} (hèn) e {爱} (ài).') },
    { kind: 'choose', prompt: T('Em {智慧之子使父亲欢乐} (zhìhuì zhī zǐ shǐ fùqīn huānlè), quem se alegra?'), options: [T('o pai'), T('o filho'), T('a mãe')], answer: 0, explanation: T('Depois de {使} (shǐ), a pessoa citada é quem faz o segundo verbo: {父亲} (fùqīn).') },
    { kind: 'match', prompt: T('Ligue cada palavra ao seu contrário.'), pairs: [{ a: '智慧 (zhìhuì)', b: '愚昧 (yúmèi)' }, { a: '懒 (lǎn)', b: '勤 (qín)' }, { a: '贫穷 (pínqióng)', b: '富足 (fùzú)' }, { a: '欢乐 (huānlè)', b: '担忧 (dānyōu)' }], answer: [0, 1, 2, 3], explanation: T('São os pares de Provérbios 10.1 e 10.4.') },
  ],
};
