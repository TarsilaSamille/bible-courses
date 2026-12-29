import { C, T, V } from '../shared.mts';

export default {
  id: 9,
  title: T('O progressivo e o futuro'),
  subtitle: T('he is teaching, he will come, we are going to pray'),
  section: T('O verbo'),
  bibleRef: ['LUK.13.10', 'JHN.14.3', 'JHN.1.38', 'JHN.11.23'],
  body: C(`O progressivo mostra a ação em andamento. Forma-se com {be} + verbo em {-ing}.

## Agora

{he is teaching} «ele está ensinando». Compare com o presente simples: {he teaches} «ele ensina», em geral. O português deixa dizer «o que você procura?» para agora mesmo; o inglês prefere {What are you looking for?}.

## No passado

{was} ou {were} + {-ing} dá o cenário: {he was praying when they came} «ele estava orando quando eles chegaram».

## Verbos que ficam no simples

Verbos de estado, como {know}, {believe}, {love} e {need} «precisar», em geral não vão para o progressivo: {I know him}, não {I am knowing him}.

## O futuro

{will} + forma base serve para promessa, previsão e decisão tomada na hora: {I will come again} «virei outra vez». Forma curta: {I'll}. Negação: {will not}, {won't}.

{be going to} + forma base fala de um plano ou de algo que já dá sinais: {we are going to pray} «vamos orar».

O progressivo também serve para o que já está combinado: {they are coming tomorrow} «eles vêm amanhã».`),
  vocab: [
    V('look for', 'look for', 'procurar'),
    V('seek', 'seek', 'buscar'),
    V('need', 'need', 'precisar'),
    V('again', 'again', 'outra vez'),
    V('tomorrow', 'tomorrow', 'amanhã'),
    V('now', 'now', 'agora'),
    V('prepare', 'prepare', 'preparar'),
    V('place', 'place', 'lugar'),
    V('promise', 'promise', 'promessa'),
    V('rise', 'rise', 'levantar-se, ressurgir'),
  ],
  rules: [
    { n: '1', text: T('Em andamento: {be} + {-ing}.') },
    { n: '2', text: T('Promessa ou decisão na hora: {will}. Plano: {be going to}.') },
    { n: '3', text: T('Verbos de estado ({know}, {believe}) ficam em geral na forma simples.') },
  ],
  notes: [
    { label: T('O presente simples na KJV'), text: T('Em 1611 o progressivo era menos usado. {What seek ye?} (João 1:38) seria hoje {What are you looking for?}. {ye} é «vós».') },
  ],
  examples: [
    { text: 'I will come again, and receive you unto myself', gloss: T('Virei outra vez e vos receberei para mim mesmo.') },
    { text: 'And he was teaching in one of the synagogues on the sabbath', gloss: T('E ele estava ensinando numa das sinagogas, no sábado.') },
    { text: 'Thy brother shall rise again', gloss: T('Teu irmão há de ressurgir.') },
    { text: 'We are going to read the Psalm tonight.', gloss: T('Vamos ler o Salmo hoje à noite.') },
  ],
  tables: [
    { caption: T('Simples e progressivo'), head: [T('Tempo'), T('Simples'), T('Progressivo')], rows: [[T('presente'), 'he prays', 'he is praying'], [T('passado'), 'he prayed', 'he was praying'], [T('futuro'), 'he will pray', 'he will be praying']] },
  ],
  exercise: { kind: 'choose', prompt: T('O que você diz de quem ora neste momento?'), options: [T('He is praying.'), T('He prays every day.'), T('He praying now.')], answer: 0, explanation: T('A ação em andamento pede {be} + {-ing}, e o {be} não pode faltar.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete com {teach}: «He was ___ when we came» («Ele estava ensinando quando chegamos»).'), answer: 'teaching', hint: T('Ação em andamento no passado.'), explanation: T('{was} + {-ing} mostra a ação que já estava em curso.') },
    { kind: 'choose', prompt: T('Qual frase está certa?'), options: [T('I know the truth.'), T('I am knowing the truth.'), T('I am know the truth.')], answer: 0, explanation: T('{know} é verbo de estado e fica na forma simples.') },
    { kind: 'match', prompt: T('Ligue a frase à ideia.'), pairs: [{ a: 'I will help you, I promise.', b: T('promessa') }, { a: 'He is going to buy a house next year.', b: T('plano') }, { a: 'He was sleeping.', b: T('ação em curso no passado') }, { a: 'He sleeps here every night.', b: T('hábito') }], answer: [0, 1, 2, 3], explanation: T('{will} promete, {going to} planeja, {was} + {-ing} descreve, e o presente simples fala do que se repete.') },
  ],
};
