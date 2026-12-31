import { C, T, V } from '../shared.mts';

export default {
  id: 27,
  title: T('A voz passiva'),
  subtitle: T('wird geliebt, wurde gebaut'),
  section: T('Os verbos'),
  bibleRef: ['MAT.7.7', 'JHN.1.3', 'LUK.15.24'],
  body: C(`Na passiva, o sujeito recebe a ação. O alemão usa {werden} e o particípio no fim: {Das Haus wird gebaut} «a casa está sendo construída».

## Os tempos

Basta mudar {werden}: {wird gebaut} «é construída», {wurde gebaut} «foi construída», {wird gebaut werden} «será construída». No {Perfekt}, o particípio de {werden} perde o {ge-} e vira {worden}: {ist gebaut worden}.

## Quem fez

O agente vem com {von} e dativo: {Er wird von Gott geliebt} «ele é amado por Deus». O meio vem com {durch} e acusativo: {durch das Wort} «por meio da palavra».

## Ação ou estado

{Die Tür wird geschlossen} «a porta é fechada»: alguém está fechando. {Die Tür ist geschlossen} «a porta está fechada»: é o resultado. É a diferença entre «ser» e «estar».

## man

Muitas vezes se prefere {man} «a gente, se»: {Man baut ein Haus} «constrói-se uma casa». O verbo fica no singular.

## Na Bíblia de 1912

Às vezes {worden} falta: {Alle Dinge sind durch dasselbe gemacht}. Hoje se diria {sind … gemacht worden}.`),
  vocab: [
    V('bauen', 'bauen', 'construir'),
    V('schließen', 'schließen', 'fechar'),
    V('man', 'man', 'a gente, se'),
    V('bitten', 'bitten', 'pedir'),
    V('auftun', 'auftun', 'abrir (antigo)'),
    V('verloren', 'verlieren', 'perdido'),
    V('gefunden', 'finden', 'achado'),
    V('trösten', 'trösten', 'consolar'),
    V('dasselbe', 'dasselbe', 'o mesmo; ele (o Verbo)'),
  ],
  rules: [
    { n: '1', text: T('Passiva: {werden} + particípio no fim.') },
    { n: '2', text: T('Agente: {von} + dativo. Meio: {durch} + acusativo.') },
    { n: '3', text: T('{wird geschlossen} é ação; {ist geschlossen} é estado.') },
  ],
  notes: [
    { label: T('worden e geworden'), text: T('Na passiva se diz {worden}: {Er ist gefunden worden} «ele foi achado». Quando {werden} é «tornar-se», o particípio é {geworden}: {Er ist alt geworden} «ele ficou velho».') },
  ],
  examples: [
    { text: 'Bittet, so wird euch gegeben', gloss: T('Pedi, e vos será dado.') },
    { text: 'Alle Dinge sind durch dasselbe gemacht', gloss: T('Todas as coisas foram feitas por meio dele (o Verbo).') },
    { text: 'er war verloren und ist gefunden worden', gloss: T('Estava perdido e foi achado.') },
    { text: 'Die Kinder werden von der Mutter gerufen.', gloss: T('As crianças são chamadas pela mãe.') },
  ],
  tables: [
    { caption: T('A passiva nos tempos'), head: [T('Tempo'), T('Alemão'), T('Sentido')], rows: [[T('presente'), 'Es wird gebaut.', T('é construído')], ['Präteritum', 'Es wurde gebaut.', T('foi construído')], ['Perfekt', 'Es ist gebaut worden.', T('foi construído')], [T('futuro'), 'Es wird gebaut werden.', T('será construído')]] },
  ],
  exercise: { kind: 'choose', prompt: T('«A casa foi construída» é:'), options: [T('Das Haus wurde gebaut.'), T('Das Haus wurde bauen.'), T('Das Haus hat gebaut.')], answer: 0, explanation: T('Passado de {werden} mais o particípio {gebaut}.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete: «Er wird ___ Gott geliebt» («Ele é amado por Deus»).'), answer: 'von', hint: T('Preposição do agente, com dativo.'), explanation: T('Quem age na passiva vem com {von}; {durch} indica o meio.') },
    { kind: 'choose', prompt: T('«Die Tür ist geschlossen» exprime:'), options: [T('um estado'), T('uma ação em curso'), T('uma ação futura')], answer: 0, explanation: T('{sein} com particípio mostra o resultado; a ação em curso usa {werden}.') },
    { kind: 'match', prompt: T('Ligue o alemão ao sentido.'), pairs: [{ a: 'wird gerufen', b: T('é chamado') }, { a: 'wurde gerufen', b: T('foi chamado') }, { a: 'wird gerufen werden', b: T('será chamado') }, { a: 'hat gerufen', b: T('chamou') }], answer: [0, 1, 2, 3], explanation: T('Só {hat gerufen} é voz ativa: ali o sujeito é quem chama.') },
  ],
};
