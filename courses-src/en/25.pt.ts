import { C, T, V } from '../shared.mts';

export default {
  id: 25,
  title: T('Perguntar e responder'),
  subtitle: T('Do you believe? Yes, I do. Who came?'),
  section: T('O verbo'),
  bibleRef: ['JHN.21.17', 'JHN.9.35', 'JHN.11.26-27'],
  body: C(`A pergunta inglesa pede um auxiliar antes do sujeito. A resposta curta usa o mesmo auxiliar.

## Um auxiliar já presente

Ele troca de lugar com o sujeito: {he is here} fica {Is he here?}; {they have come} fica {Have they come?}; {you can see} fica {Can you see?}.

## Nenhum auxiliar

Entra {do}, {does} ou {did}: {Do you believe?} «Você crê?», {Did he answer?} «Ele respondeu?». A palavra de pergunta vem antes de tudo: {Where do you live?}, {Why did he weep?} «Por que ele chorou?».

## Quando se pergunta pelo sujeito

Se {who} ou {what} é o sujeito, não entra {do}: {Who came?} «Quem veio?». Compare: {Who did you see?} «Quem você viu?», em que {who} é o objeto.

## A resposta curta

{Yes, I do.} {No, he didn't.} {Yes, they have.} Só «sim» pode soar seco. No português repetimos o verbo, «creio»; no inglês repete-se o auxiliar.

## do para dar força

{do} na afirmação reforça: {I do believe} «eu creio, sim».

## Na KJV

O verbo principal podia ir direto para a frente: {Lovest thou me?} é {Do you love me?}. As duas construções convivem no texto.`),
  vocab: [
    V('who', 'who', 'quem'),
    V('what', 'what', 'o quê'),
    V('where', 'where', 'onde'),
    V('when', 'when', 'quando'),
    V('why', 'why', 'por quê'),
    V('how', 'how', 'como'),
    V('live', 'live', 'morar, viver'),
    V('yes', 'yes', 'sim'),
    V('no', 'no', 'não'),
    V('grieve', 'grieve', 'entristecer'),
  ],
  rules: [
    { n: '1', text: T('Pergunta: auxiliar + sujeito + verbo.') },
    { n: '2', text: T('{Who came?}: quando {who} é o sujeito, sem {do}.') },
    { n: '3', text: T('Resposta curta: {yes} ou {no} + sujeito + auxiliar.') },
  ],
  notes: [
    { label: T('As duas formas na KJV'), text: T('Em João 9:35 já aparece o auxiliar: {Dost thou believe on the Son of God?}, com {dost}, forma de {do} para {thou}. Em João 11:26 ele falta: {Believest thou this?}.') },
  ],
  examples: [
    { text: 'Simon, son of Jonas, lovest thou me?', gloss: T('Simão, filho de Jonas, tu me amas?') },
    { text: 'Dost thou believe on the Son of God?', gloss: T('Crês tu no Filho de Deus?') },
    { text: 'Believest thou this?', gloss: T('Crês nisto?') },
    { text: 'Did they hear him? Yes, they did.', gloss: T('Eles o ouviram? Ouviram, sim.') },
  ],
  tables: [
    { caption: T('Pergunta e resposta curta'), head: [T('Pergunta'), T('Resposta sim'), T('Resposta não')], rows: [['Do you know him?', 'Yes, I do.', 'No, I don\'t.'], ['Does she live here?', 'Yes, she does.', 'No, she doesn\'t.'], ['Did he come?', 'Yes, he did.', 'No, he didn\'t.'], ['Is he here?', 'Yes, he is.', 'No, he isn\'t.'], ['Have they gone?', 'Yes, they have.', 'No, they haven\'t.']] },
  ],
  exercise: { kind: 'choose', prompt: T('Qual pergunta está certa no inglês de hoje?'), options: [T('Where lives he now?'), T('Where does he live?'), T('Where does he lives?')], answer: 1, explanation: T('No inglês de hoje entra {does}, e {live} fica na forma base.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete: «Why ___ he weep?» («Por que ele chorou?»).'), answer: 'did', hint: T('Auxiliar do passado simples.'), explanation: T('{weep} está na forma base, e o passado aparece em {did}.') },
    { kind: 'choose', prompt: T('Em {Who called you?}, {who} é:'), options: [T('quem foi chamado'), T('quem chamou'), T('o lugar da chamada')], answer: 1, explanation: T('Sem {did}, {who} é o sujeito e {you} é o objeto.') },
    { kind: 'match', prompt: T('Ligue a pergunta à resposta curta.'), pairs: [{ a: 'Is he ill?', b: 'Yes, he is.' }, { a: 'Has he eaten?', b: 'Yes, he has.' }, { a: 'Can he walk?', b: 'Yes, he can.' }, { a: 'Does he work?', b: 'Yes, he does.' }], answer: [0, 1, 2, 3], explanation: T('A resposta repete o auxiliar que abre a pergunta.') },
  ],
};
