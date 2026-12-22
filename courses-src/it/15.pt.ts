import { C, T, V } from '../shared.mts';

export default {
  id: 15,
  title: T('Discurso indireto'),
  subtitle: T('disse che sarebbe venuto'),
  section: T('A frase e o nome'),
  bibleRef: ['LUK.15.18-20'],
  body: C(`Contar o que alguém disse muda os tempos, quando o verbo de dizer está no passado.

## Se «diz» está no presente

Nada muda: {dice che viene} «ele diz que vem».

## Se está no passado

O presente vira {imperfetto}: «{vengo}» → {disse che veniva}. O passado vira {trapassato}, com {avevo} ou {ero}: «{ho peccato}» → {disse che aveva peccato}. O futuro vira {condizionale} composto: «{verrò}» → {disse che sarebbe venuto}.

O português diz «disse que viria», com uma palavra. O italiano usa duas: {sarebbe venuto}.

## Ordens

Usa-se {di} + infinitivo: {gli disse di venire} «disse-lhe que viesse».

## Perguntas

Com {se}: {chiese se era vero} «perguntou se era verdade». As outras guardam a palavra de pergunta: {dove}, {chi}, {perché}.

## As outras palavras

{io} vira {lui} ou {lei}, {oggi} vira {quel giorno}, {domani} vira {il giorno dopo}.`),
  vocab: [
    V('disse', 'dire', 'disse'),
    V('chiese', 'chiedere', 'perguntou, pediu'),
    V('rispondere', 'rispondere', 'responder'),
    V('peccare', 'peccare', 'pecar'),
    V('contro', 'contro', 'contra'),
    V('oggi', 'oggi', 'hoje'),
    V('giorno', 'giorno', 'dia'),
    V('dopo', 'dopo', 'depois'),
    V('degno', 'degno', 'digno'),
    V('tornare', 'tornare', 'voltar'),
  ],
  rules: [
    { n: '1', text: T('Presente → {imperfetto}; passado → {trapassato}.') },
    { n: '2', text: T('Futuro → {condizionale} composto: {sarebbe venuto}, {avrebbe detto}.') },
    { n: '3', text: T('Ordem → {di} + infinitivo.') },
  ],
  notes: [
    { label: T('O trapassato'), text: T('É o passado do passado: {avevo parlato} «eu tinha falado», {era venuto} «ele tinha vindo». O auxiliar vai para o {imperfetto}.') },
  ],
  examples: [
    { text: 'Io mi alzerò e andrò da mio padre', gloss: T('Vou me levantar e irei ter com meu pai.') },
    { text: 'Disse che sarebbe andato da suo padre.', gloss: T('Disse que iria ter com seu pai.') },
    { text: 'padre, ho peccato contro il cielo e contro di te', gloss: T('Pai, pequei contra o céu e contra ti.') },
  ],
  tables: [
    { caption: T('Do direto ao indireto'), head: [T('Ele disse…'), 'Disse che…'], rows: [['«Vengo»', 'veniva'], ['«Sono venuto»', 'era venuto'], ['«Verrò»', 'sarebbe venuto'], ['«Vieni!»', 'di venire']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Verrò» depois de {disse che} fica:'), options: [T('sarebbe venuto'), T('è venuto'), T('venne')], answer: 0, explanation: T('O futuro visto do passado é {condizionale} composto.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete: «Gesù disse a Pietro ___ seguirlo» («Jesus disse a Pedro que o seguisse»).'), answer: 'di', hint: T('Ordem contada, com infinitivo.'), explanation: T('A ordem indireta usa {di} + infinitivo.') },
    { kind: 'choose', prompt: T('Em {chiese se era vero}, {se} é:'), options: [T('«se», de pergunta'), T('«se», reflexivo'), T('«sim»')], answer: 0, explanation: T('Depois de {chiedere}, {se} traz a pergunta de sim ou não.') },
    { kind: 'match', prompt: T('Ligue a fala ao que se conta.'), pairs: [{ a: 'ho peccato', b: 'aveva peccato' }, { a: 'pecco', b: 'peccava' }, { a: 'peccherò', b: 'avrebbe peccato' }], answer: [0, 1, 2], explanation: T('Cada tempo dá um passo para trás.') },
  ],
};
