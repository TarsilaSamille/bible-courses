import { C, T, V } from '../shared.mts';

export default {
  id: 28,
  title: T('O subjuntivo completo'),
  subtitle: T('amem, amarem, amaverim, amavissem'),
  section: T('Os tempos do verbo e os modos'),
  bibleRef: ['JHN.13.12', 'JHN.17.3', 'PSA.21.25', 'JHN.11.32'],
  body: C(`O subjuntivo tem quatro tempos. Você já conhece três. Falta o perfeito, e então o quadro se fecha.

## Os dois da base do presente

O presente troca a vogal: {amem}, {habeam}, {mittam}, {audiam}. O imperfeito é o infinitivo com o final da pessoa: {amarem}, {haberem}, {mitterem}, {audirem}.

## Os dois da base do perfeito

O perfeito junta {-erim}: {amaverim}, {fecerim}. O mais-que-perfeito junta {-issem}: {amavissem}, {fecissem}.

## Na passiva

Presente e imperfeito usam os finais passivos: {amer}, {ametur}; {amarer}, {amaretur}. Os outros dois usam o particípio: {amatus sim}, {amatus essem}.

## Perfeito e futuro perfeito

Eles se parecem muito: {fecerit} pode ser os dois. Só «eu» os separa: {fecerim} é subjuntivo, {fecero} é futuro perfeito. {si} e a promessa de algo que virá indicam o futuro.

## Quando aparece o perfeito

Em perguntas dependentes, {scio quid feceris} «sei o que fizeste», e em proibições com {ne}, {ne discesseris} «não te afastes».`),
  vocab: [
    V('fecerim', 'facio', 'que eu tenha feito'),
    V('venisset', 'venio', 'tivesse vindo'),
    V('cognosco', 'cognosco', 'conhecer (perf. cognovi)'),
    V('solus', 'solus', 'só, único'),
    V('exaudio', 'exaudio', 'ouvir, atender'),
    V('clamarem', 'clamo', 'clamasse, clamava'),
    V('lavo', 'lavo', 'lavar (perf. lavi)'),
    V('pes', 'pes', 'pé (m., gen. pedis)'),
    V('surgo', 'surgo', 'levantar-se (perf. surrexi)'),
  ],
  rules: [
    { n: '1', text: T('Imperfeito: infinitivo presente + {-m}, {-s}, {-t}.') },
    { n: '2', text: T('Perfeito: base do perfeito + {-erim}.') },
    { n: '3', text: T('Mais-que-perfeito: base do perfeito + {-issem}.') },
  ],
  notes: [
    { label: T('Cum e os dois passados'), text: T('{cum clamarem} é «quando eu clamava», ao mesmo tempo. {cum venisset} é «quando tinha vindo, depois de vir», antes. O tempo do subjuntivo mostra a ordem dos fatos.') },
  ],
  examples: [
    { text: 'Scitis quid fecerim vobis?', gloss: T('Sabeis o que vos fiz?') },
    { text: 'ut cognoscant te, solum Deum verum', gloss: T('Que conheçam a ti, o único Deus verdadeiro.') },
    { text: 'et cum clamarem ad eum, exaudivit me', gloss: T('E, quando eu clamava a ele, ouviu-me.') },
    { text: 'Maria ergo, cum venisset ubi erat Jesus', gloss: T('Maria, então, quando chegou aonde Jesus estava.') },
  ],
  tables: [
    { caption: T('O subjuntivo ativo, «ele»'), head: [T('Tempo'), 'amo', 'habeo', 'mitto', 'audio', 'sum'], rows: [[T('Presente'), 'amet', 'habeat', 'mittat', 'audiat', 'sit'], [T('Imperfeito'), 'amaret', 'haberet', 'mitteret', 'audiret', 'esset'], [T('Perfeito'), 'amaverit', 'habuerit', 'miserit', 'audiverit', 'fuerit'], [T('Mais-que-perfeito'), 'amavisset', 'habuisset', 'misisset', 'audivisset', 'fuisset']] },
    { caption: T('O subjuntivo passivo de amo'), head: [T('Pessoa'), T('Presente'), T('Imperfeito'), T('Perfeito'), T('Mais-que-perfeito')], rows: [[T('eu'), 'amer', 'amarer', 'amatus sim', 'amatus essem'], [T('tu'), 'ameris', 'amareris', 'amatus sis', 'amatus esses'], [T('ele'), 'ametur', 'amaretur', 'amatus sit', 'amatus esset'], [T('nós'), 'amemur', 'amaremur', 'amati simus', 'amati essemus'], [T('vós, vocês'), 'amemini', 'amaremini', 'amati sitis', 'amati essetis'], [T('eles'), 'amentur', 'amarentur', 'amati sint', 'amati essent']] },
  ],
  exercise: { kind: 'choose', prompt: T('Qual destas formas é o perfeito do subjuntivo?'), options: [T('fecero'), T('fecerim'), T('feceram')], answer: 1, explanation: T('{fecero} é futuro perfeito e {feceram} é mais-que-perfeito do indicativo. A marca do subjuntivo aqui é {-erim}.') },
  exercises: [
    { kind: 'fill', prompt: T('Escreva o imperfeito do subjuntivo de {mitto}, «eu»: ___'), answer: 'mitterem', hint: T('Parta do infinitivo presente.'), explanation: T('O infinitivo é {mittere}, e «eu» acrescenta {-m}.') },
    { kind: 'choose', prompt: T('{venisset} é:'), options: [T('imperfeito do subjuntivo'), T('mais-que-perfeito do subjuntivo'), T('perfeito do subjuntivo')], answer: 1, explanation: T('{-isse-} sobre a base do perfeito marca esse tempo. O imperfeito seria {veniret}.') },
    { kind: 'match', prompt: T('Ligue a forma ao tempo do subjuntivo.'), pairs: [{ a: 'amem', b: T('presente') }, { a: 'amarem', b: T('imperfeito') }, { a: 'amaverim', b: T('perfeito') }, { a: 'amavissem', b: T('mais-que-perfeito') }], answer: [0, 1, 2, 3], explanation: T('Os dois primeiros partem do presente, e os dois últimos da base {amav-}.') },
  ],
};
