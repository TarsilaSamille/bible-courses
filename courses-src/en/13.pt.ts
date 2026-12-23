import { C, T, V } from '../shared.mts';

export default {
  id: 13,
  title: T('Contar o que alguém disse'),
  subtitle: T('he said that he was alive; you know him, don\'t you?'),
  section: T('A frase'),
  bibleRef: ['LUK.24.23', 'JHN.20.18', 'MAT.16.13-15'],
  body: C(`Quando contamos a fala de alguém com {said} «disse», o tempo costuma recuar um passo.

## O recuo

Presente vira passado: {I know} fica {he said that he knew} «disse que sabia». {will} vira {would}: {I will come} fica {he said he would come} «disse que viria». Passado e perfeito viram {had} + particípio: {I have seen} fica {he said he had seen}. {can} vira {could}.

O {that} pode sair. E se o fato ainda é verdade, o presente também é aceito: {he said that God is good}.

## say e tell

{tell} pede a pessoa logo depois: {he told me} «ele me disse». {say} vai sem ela, ou com {to}: {he said to me}.

## Perguntas e ordens

Pergunta contada perde {do} e volta à ordem comum: {he asked where I lived} «perguntou onde eu morava». A pergunta de sim ou não usa {if}. Ordem usa {to}: {he told them to follow} «disse-lhes que seguissem».

## A pergunta no fim

Onde dizemos «não é?», o inglês repete o auxiliar com o sinal trocado: {you know him, don't you?}, {he isn't here, is he?}. Frase afirmativa pede final negativo; frase negativa pede final afirmativo.`),
  vocab: [
    V('tell', 'tell', 'dizer a alguém, contar'),
    V('told', 'tell', 'disse, contou'),
    V('asked', 'ask', 'perguntou, pediu'),
    V('answer', 'answer', 'responder'),
    V('could', 'could', 'podia, poderia'),
    V('knew', 'know', 'sabia, conhecia'),
    V('vision', 'vision', 'visão'),
    V('alive', 'alive', 'vivo'),
    V('disciple', 'disciple', 'discípulo'),
    V('whether', 'whether', 'se (dúvida)'),
  ],
  rules: [
    { n: '1', text: T('Com {said}: presente → passado, {will} → {would}, {have} → {had}.') },
    { n: '2', text: T('{tell} + pessoa; {say} sem pessoa ou com {to}.') },
    { n: '3', text: T('Pergunta final: mesmo auxiliar, sinal contrário.') },
  ],
  notes: [
    { label: T('A fala direta na KJV'), text: T('A KJV não usa aspas. Uma maiúscula mostra onde a fala começa: {he saith unto them, But whom say ye that I am?}. {saith} é a forma antiga de {says}.') },
  ],
  examples: [
    { text: 'a vision of angels, which said that he was alive', gloss: T('Uma visão de anjos, que disseram que ele estava vivo.') },
    { text: 'told the disciples that she had seen the Lord', gloss: T('Contou aos discípulos que tinha visto o Senhor.') },
    { text: 'he asked his disciples, saying, Whom do men say that I the Son of man am?', gloss: T('Perguntou aos seus discípulos: quem dizem os homens que eu, o Filho do homem, sou?') },
    { text: 'She told me that she would pray.', gloss: T('Ela me disse que oraria.') },
  ],
  tables: [
    { caption: T('Da fala direta à contada'), head: [T('Fala'), T('Contado')], rows: [['I know.', 'He said he knew.'], ['I am here.', 'He said he was there.'], ['I will come.', 'He said he would come.'], ['I have finished.', 'He said he had finished.'], ['Follow me!', 'He told them to follow him.']] },
  ],
  exercise: { kind: 'choose', prompt: T('{I come from God}, contado depois de {he said}, fica:'), options: [T('he said he would come from God'), T('he said he came from God'), T('he said he come from God')], answer: 1, explanation: T('O presente recua para o passado simples. {would come} viria de {will come}.') },
  exercises: [
    { kind: 'fill', prompt: T('Conte a fala {I will come}: «He said he ___ come» («Ele disse que viria»).'), answer: 'would', hint: T('O auxiliar do futuro recua um passo.'), explanation: T('Depois de {said}, {will} vira {would}.') },
    { kind: 'choose', prompt: T('Qual frase está certa?'), options: [T('He said me the truth.'), T('He told me the truth.'), T('He told to me the truth.')], answer: 1, explanation: T('{tell} leva a pessoa logo depois, sem {to}.') },
    { kind: 'match', prompt: T('Ligue a frase à pergunta final.'), pairs: [{ a: 'You are ready,', b: 'aren\'t you?' }, { a: 'You aren\'t ready,', b: 'are you?' }, { a: 'You came,', b: 'didn\'t you?' }, { a: 'You will come,', b: 'won\'t you?' }], answer: [0, 1, 2, 3], explanation: T('O final repete o auxiliar com o sinal contrário; {came} é passado e pede {did}.') },
  ],
};
