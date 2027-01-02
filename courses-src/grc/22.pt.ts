import { C, T, V } from '../shared.mts';

export default {
  id: 22,
  title: T('O particípio presente'),
  subtitle: T('λύων, λύουσα, λῦον'),
  section: T('O verbo'),
  bibleRef: ['JHN.3.16', 'MRK.1.16', 'MRK.1.3', 'JHN.9.25', 'JHN.1.12'],
  body: C(`O particípio é verbo e adjetivo ao mesmo tempo. Tem tempo e voz, e também gênero, número e caso.

## As formas

{λύων} é masculino, {λύουσα} feminino, {λῦον} neutro. O masculino e o neutro seguem a terceira declinação, com {-οντ-}: {λύοντος}, {λύοντι}, {λύοντα}. O feminino segue a primeira: {λυούσης}, {λυούσῃ}, {λύουσαν}. O médio-passivo é em {-μενος}: {λυόμενος}, {λυομένη}, {λυόμενον}. De {εἰμί}: {ὤν}, {οὖσα}, {ὄν}.

## Com artigo

Designa quem faz a ação: {πᾶς ὁ πιστεύων} «todo aquele que crê».

## Sem artigo

Em geral diz as circunstâncias: {παράγων εἶδεν} «passando, viu». O particípio concorda com quem faz a ação: em {παράγων}, com o sujeito de {εἶδεν}.

## O tempo

O particípio presente costuma acompanhar o verbo principal no mesmo momento, seja qual for o tempo desse verbo. O sentido pode ser «enquanto», «porque», «embora»: em {τυφλὸς ὢν ἄρτι βλέπω}, «cego que eu era, agora vejo», quem mostra o contraste é o contexto.`),
  vocab: [
    V('πᾶς', 'πᾶς', 'todo'),
    V('παράγω', 'παράγω', 'passar'),
    V('βοάω', 'βοάω', 'clamar'),
    V('θάλασσα', 'θάλασσα', 'mar'),
    V('ὤν', 'εἰμί', 'sendo, estando'),
    V('ζῶν', 'ζάω', 'que vive, vivo'),
    V('ἐρχόμενος', 'ἔρχομαι', 'que vem'),
    V('παρά', 'παρά', 'junto a (com acusativo)'),
    V('εἰς', 'εἰς', 'para, em (com acusativo)'),
  ],
  rules: [
    { n: '1', text: T('Masculino e neutro com {-οντ-}; feminino com {-ουσ-}.') },
    { n: '2', text: T('Médio-passivo: {-μενος}, {-μένη}, {-μενον}, como {ἀγαθός}.') },
    { n: '3', text: T('Com artigo, o particípio designa alguém; sem artigo, em geral descreve a circunstância.') },
  ],
  notes: [
    { label: T('Uma forma igual ao verbo'), text: T('{λύουσιν} pode ser «eles soltam» ou o dativo plural do particípio, «aos que soltam». Em João 1:12, {τοῖς πιστεύουσιν} tem artigo: é o particípio, «aos que creem».') },
  ],
  examples: [
    { text: 'ἵνα πᾶς ὁ πιστεύων εἰς αὐτὸν … ἔχῃ ζωὴν αἰώνιον', translit: 'hina pas ho pisteuōn eis auton … echē zōēn aiōnion', gloss: T('para que todo aquele que nele crê tenha vida eterna') },
    { text: 'παράγων παρὰ τὴν θάλασσαν τῆς Γαλιλαίας εἶδεν Σίμωνα', translit: 'paragōn para tēn thalassan tēs Galilaias eiden Simōna', gloss: T('Passando junto ao mar da Galileia, viu Simão.') },
    { text: 'φωνὴ βοῶντος ἐν τῇ ἐρήμῳ', translit: 'phōnē boōntos en tē erēmō', gloss: T('Voz de alguém que clama no deserto.') },
  ],
  tables: [
    { caption: T('O particípio presente ativo'), head: [T('Caso'), T('Masculino'), T('Feminino'), T('Neutro')], rows: [[T('nominativo singular'), 'λύων', 'λύουσα', 'λῦον'], [T('genitivo singular'), 'λύοντος', 'λυούσης', 'λύοντος'], [T('dativo singular'), 'λύοντι', 'λυούσῃ', 'λύοντι'], [T('acusativo singular'), 'λύοντα', 'λύουσαν', 'λῦον'], [T('nominativo plural'), 'λύοντες', 'λύουσαι', 'λύοντα'], [T('genitivo plural'), 'λυόντων', 'λυουσῶν', 'λυόντων'], [T('dativo plural'), 'λύουσι(ν)', 'λυούσαις', 'λύουσι(ν)'], [T('acusativo plural'), 'λύοντας', 'λυούσας', 'λύοντα']] },
  ],
  exercise: { kind: 'choose', prompt: T('Em {φωνὴ βοῶντος}, por que o particípio está no genitivo?'), options: [T('Concorda com {φωνή}.'), T('É «de alguém que clama».'), T('É o objeto do verbo.')], answer: 1, explanation: T('{φωνή} é nominativo feminino; {βοῶντος} é genitivo masculino e diz de quem é a voz.') },
  exercises: [
    { kind: 'fill', prompt: T('Ponha {πιστεύω} no particípio presente, masculino plural: «οἱ ___» («os que creem»).'), answer: 'πιστεύοντες', hint: T('Compare com {λύοντες}.'), explanation: T('Nominativo plural da terceira declinação: {-οντ-} + {-ες}.') },
    { kind: 'choose', prompt: T('Em {παράγων … εἶδεν Σίμωνα}, quem passava?'), options: [T('Simão'), T('o sujeito de {εἶδεν}'), T('o texto não mostra')], answer: 1, explanation: T('{παράγων} é nominativo, como o sujeito. {Σίμωνα} é acusativo.') },
    { kind: 'match', prompt: T('Ligue o artigo ao particípio que concorda.'), pairs: [{ a: 'ὁ', b: 'λύων' }, { a: 'ἡ', b: 'λύουσα' }, { a: 'τοῦ', b: 'λύοντος' }, { a: 'τούς', b: 'λύοντας' }], answer: [0, 1, 2, 3], explanation: T('Artigo e particípio têm o mesmo gênero, número e caso.') },
  ],
};
