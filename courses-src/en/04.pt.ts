import { C, T, V } from '../shared.mts';

export default {
  id: 4,
  title: T('O passado simples'),
  subtitle: T('he said, he came, he did not go'),
  section: T('O verbo'),
  bibleRef: ['GEN.1.1', 'JHN.11.35', 'JHN.1.11'],
  body: C(`O passado simples conta o que aconteceu e terminou: {God created} «Deus criou», {he came} «ele veio». A forma é a mesma para todas as pessoas, menos em {be}.

## Regulares: -ed

{call}, {called} «chamou». Se o verbo termina em {e}, basta {-d}: {love}, {loved} «amou». Consoante + {y} vira {-ied}: {cry}, {cried}.

Verbo curto que termina em uma vogal + uma consoante dobra a consoante: {stop}, {stopped} «parou». Em verbos mais longos, isso acontece quando a força cai no fim: {permit}, {permitted}. Em {visit} a força está no começo, por isso {visited}. As letras {w}, {x} e {y} não dobram.

## Irregulares

Muitos verbos comuns têm forma própria: {go}, {went}; {see}, {saw}; {say}, {said}; {give}, {gave}. Aprenda aos poucos.

## was e were

{be} tem duas formas: {was} com {I}, {he}, {she}, {it}; {were} com {you}, {we}, {they}.

## Negar e perguntar

Usa-se {did} + forma base: {he did not go} «ele não foi», {Did he go?} «Ele foi?». O passado já está em {did}. {be} dispensa {did}: {he was not here}.`),
  vocab: [
    V('create', 'create', 'criar'),
    V('call', 'call', 'chamar'),
    V('love', 'love', 'amar'),
    V('said', 'say', 'disse'),
    V('went', 'go', 'foi (ir)'),
    V('came', 'come', 'veio'),
    V('saw', 'see', 'viu'),
    V('gave', 'give', 'deu'),
    V('wept', 'weep', 'chorou'),
    V('receive', 'receive', 'receber'),
  ],
  rules: [
    { n: '1', text: T('Regular: verbo + {-ed}, igual para todas as pessoas.') },
    { n: '2', text: T('Negação e pergunta: {did} + forma base, também com os irregulares.') },
    { n: '3', text: T('{was}: {I, he, she, it}. {were}: {you, we, they}.') },
  ],
  notes: [
    { label: T('O passado na KJV'), text: T('Algumas formas mudaram: {spake} é hoje {spoke} «falou», e {brake} é {broke} «quebrou». A negação aparece sem {did}: {his own received him not} é {his own did not receive him}.') },
  ],
  examples: [
    { text: 'In the beginning God created the heaven and the earth', gloss: T('No princípio Deus criou o céu e a terra.') },
    { text: 'Jesus wept', gloss: T('Jesus chorou.') },
    { text: 'He came unto his own, and his own received him not', gloss: T('Veio para o que era seu, e os seus não o receberam.') },
    { text: 'They did not see the star.', gloss: T('Eles não viram a estrela.') },
  ],
  tables: [
    { caption: T('Passados irregulares frequentes'), head: ['Base', T('Passado'), T('Sentido')], rows: [['go', 'went', T('ir')], ['come', 'came', T('vir')], ['see', 'saw', T('ver')], ['say', 'said', T('dizer')], ['give', 'gave', T('dar')], ['take', 'took', T('pegar, levar')], ['know', 'knew', T('conhecer, saber')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Qual negação está certa?'), options: [T('He did not went.'), T('He did not go.'), T('He not went.')], answer: 1, explanation: T('{did} já carrega o passado, e o verbo principal volta à forma base.') },
  exercises: [
    { kind: 'fill', prompt: T('Ponha {give} no passado simples: «God ___ his Son» («Deus deu o seu Filho»).'), answer: 'gave', hint: T('É irregular: muda a vogal.'), explanation: T('{give} não leva {-ed}: o passado é {gave}.') },
    { kind: 'choose', prompt: T('Qual passado está escrito certo?'), options: [T('stoped'), T('stopped'), T('visitted')], answer: 1, explanation: T('{stop} é curto e dobra o {p}. {visit} tem a força no começo e não dobra: {visited}.') },
    { kind: 'match', prompt: T('Ligue a base ao passado.'), pairs: [{ a: 'say', b: 'said' }, { a: 'see', b: 'saw' }, { a: 'take', b: 'took' }, { a: 'cry', b: 'cried' }], answer: [0, 1, 2, 3], explanation: T('Os três primeiros são irregulares; {cry} é regular e troca {y} por {-ied}.') },
  ],
};
