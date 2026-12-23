import { C, T, V } from '../shared.mts';

export default {
  id: 23,
  title: T('Os particípios aoristo e perfeito'),
  subtitle: T('λύσας, λαβών, λυθείς, λελυκώς'),
  section: T('O verbo'),
  bibleRef: ['MRK.14.22', 'MAT.2.10', 'JHN.20.29', 'EPH.2.8'],
  body: C(`Estes particípios contam o que aconteceu junto do verbo principal, muitas vezes antes dele.

## O aoristo

O ativo é {λύσας}, {λύσασα}, {λῦσαν}: «tendo soltado». Não há aumento. O aoristo segundo tem o radical próprio e finais como os de {λύων}: {λαβών}, {λαβοῦσα}, {λαβόν} «tendo tomado». O passivo é {λυθείς}, {λυθεῖσα}, {λυθέν} «tendo sido solto».

## O tempo

Em geral a ação vem antes do verbo principal: {ἰδόντες τὸν ἀστέρα ἐχάρησαν} «ao verem a estrela, alegraram-se». Mas pode ser a mesma ação: {ἀποκριθεὶς εἶπεν} é «respondendo, disse», e não duas falas.

## Vários em fila

Este trecho de Marcos 14:22 tem dois particípios e dois verbos: {λαβὼν ἄρτον εὐλογήσας ἔκλασεν καὶ ἔδωκεν}. Em português podemos dizer «tomou pão, abençoou, partiu-o e o deu».

## O perfeito

Mostra um estado: {λελυκώς}, {λελυκυῖα}, {λελυκός} no ativo; {λελυμένος}, {-μένη}, {-μένον} no médio-passivo. {σεσῳσμένοι} é «salvos», pessoas que foram salvas e nesse estado se encontram.`),
  vocab: [
    V('εὐλογέω', 'εὐλογέω', 'bendizer'),
    V('εὐχαριστέω', 'εὐχαριστέω', 'dar graças'),
    V('κλάω', 'κλάω', 'partir (o pão)'),
    V('ἀστήρ', 'ἀστήρ', 'estrela'),
    V('χαίρω', 'χαίρω', 'alegrar-se'),
    V('μακάριος', 'μακάριος', 'feliz, bem-aventurado'),
    V('λαβών', 'λαμβάνω', 'tendo tomado'),
    V('ἰδών', 'ὁράω', 'tendo visto'),
    V('εἰπών', 'λέγω', 'tendo dito'),
  ],
  rules: [
    { n: '1', text: T('Particípio aoristo: sem aumento, muitas vezes para uma ação anterior.') },
    { n: '2', text: T('Aoristo segundo: {-ών}, {-οῦσα}, {-όν}, com acento no final.') },
    { n: '3', text: T('Perfeito: redobro e sentido de estado.') },
  ],
  notes: [
    { label: T('Dois verbos na Ceia'), text: T('Sobre o pão, Marcos 14:22 diz {εὐλογήσας} «tendo bendito», e Lucas 22:19 diz {εὐχαριστήσας} «tendo dado graças». Marcos usa {εὐχαριστήσας} no versículo seguinte, sobre o cálice.') },
  ],
  examples: [
    { text: 'λαβὼν ἄρτον εὐλογήσας ἔκλασεν καὶ ἔδωκεν αὐτοῖς', translit: 'labōn arton eulogēsas eklasen kai edōken autois', gloss: T('Tomou pão, abençoou, partiu e lhes deu.') },
    { text: 'ἰδόντες δὲ τὸν ἀστέρα ἐχάρησαν χαρὰν μεγάλην σφόδρα', translit: 'idontes de ton astera echarēsan charan megalēn sphodra', gloss: T('Ao verem a estrela, alegraram-se com imensa alegria.') },
    { text: 'μακάριοι οἱ μὴ ἰδόντες καὶ πιστεύσαντες', translit: 'makarioi hoi mē idontes kai pisteusantes', gloss: T('Felizes os que não viram e creram.') },
    { text: 'τῇ γὰρ χάριτί ἐστε σεσῳσμένοι διὰ πίστεως', translit: 'tē gar chariti este sesōsmenoi dia pisteōs', gloss: T('Pois pela graça estais salvos, por meio da fé.') },
  ],
  tables: [
    { caption: T('Particípios no nominativo'), head: [T('Tempo e voz'), T('Masculino'), T('Feminino'), T('Neutro'), T('Genitivo masculino')], rows: [[T('aoristo ativo'), 'λύσας', 'λύσασα', 'λῦσαν', 'λύσαντος'], [T('aoristo segundo ativo'), 'λαβών', 'λαβοῦσα', 'λαβόν', 'λαβόντος'], [T('aoristo passivo'), 'λυθείς', 'λυθεῖσα', 'λυθέν', 'λυθέντος'], [T('perfeito ativo'), 'λελυκώς', 'λελυκυῖα', 'λελυκός', 'λελυκότος'], [T('perfeito médio-passivo'), 'λελυμένος', 'λελυμένη', 'λελυμένον', 'λελυμένου']] },
  ],
  exercise: { kind: 'choose', prompt: T('Qual particípio é aoristo passivo?'), options: [T('λύσας'), T('λελυμένος'), T('λυθείς')], answer: 2, explanation: T('O {θ} vem do sinal passivo {-θη-}. {λύσας} é ativo e {λελυμένος}, com redobro, é perfeito.') },
  exercises: [
    { kind: 'fill', prompt: T('Ponha {λαμβάνω} no particípio aoristo, nominativo masculino singular: ___'), answer: 'λαβών', hint: T('Parte de {ἔλαβον}, sem o aumento.'), explanation: T('Radical {λαβ-} + {-ών}, com acento no final: «tendo tomado».') },
    { kind: 'choose', prompt: T('Em Efésios 2:8, {ἐστε σεσῳσμένοι} apresenta:'), options: [T('uma ordem'), T('uma ação futura'), T('um estado que resulta de uma ação')], answer: 2, explanation: T('É {εἰμί} no presente com particípio perfeito passivo: «estais salvos».') },
    { kind: 'match', prompt: T('Ligue o particípio ao verbo do dicionário.'), pairs: [{ a: 'ἰδών', b: 'ὁράω' }, { a: 'ἐλθών', b: 'ἔρχομαι' }, { a: 'εἰπών', b: 'λέγω' }, { a: 'ἀποκριθείς', b: 'ἀποκρίνομαι' }], answer: [0, 1, 2, 3], explanation: T('O particípio usa o radical do aoristo: {εἶδον}, {ἦλθον}, {εἶπον}, {ἀπεκρίθην}.') },
  ],
};
