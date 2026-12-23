import { C, T, V } from '../shared.mts';

export default {
  id: 27,
  title: T('Dois verbos juntos: to ou -ing'),
  subtitle: T('want to go, stop teaching, in order to save'),
  section: T('O verbo'),
  bibleRef: ['LUK.19.10', 'ACT.5.42', 'PHP.1.21'],
  body: C(`Quando um verbo segue outro, o segundo vai com {to} ou em {-ing}. Quem decide é o primeiro.

## Com to

{want} «querer», {hope} «esperar», {decide} «decidir», {promise} «prometer», {learn} «aprender», {need} «precisar»: {I want to pray} «quero orar», {he promised to come}.

## Com -ing

{enjoy} «gostar de», {finish} «terminar», {avoid} «evitar», {keep} no sentido de «continuar»: {they finished eating} «terminaram de comer». Também depois de preposição: {without speaking} «sem falar».

## Os dois

{begin}, {start} e {like} aceitam os dois com pouca diferença. Com {stop} o sentido muda: {he stopped talking} «parou de falar»; {he stopped to talk} «parou para falar».

## Para quê

{to} + forma base também diz a finalidade: {he came to save} «veio para salvar». Não se usa {for to} hoje.

## Querer que alguém faça

{want} + pessoa + {to}: {I want you to stay} «quero que você fique». O inglês não usa {that} aqui.

## O verbo como sujeito

A forma em {-ing} vale como nome: {Praying is good} «orar é bom».`),
  vocab: [
    V('want', 'want', 'querer'),
    V('hope', 'hope', 'esperar'),
    V('decide', 'decide', 'decidir'),
    V('promise', 'promise', 'prometer'),
    V('enjoy', 'enjoy', 'gostar de, desfrutar'),
    V('finish', 'finish', 'terminar'),
    V('avoid', 'avoid', 'evitar'),
    V('stop', 'stop', 'parar'),
    V('save', 'save', 'salvar'),
    V('lost', 'lose', 'perdido'),
    V('cease', 'cease', 'cessar'),
  ],
  rules: [
    { n: '1', text: T('{want}, {hope}, {decide}, {promise} + {to}.') },
    { n: '2', text: T('{enjoy}, {finish}, {avoid} e preposições + {-ing}.') },
    { n: '3', text: T('«Quero que você…»: {I want you to} + forma base.') },
  ],
  notes: [
    { label: T('cease na KJV'), text: T('Em Atos 5:42, {they ceased not to teach} é «não cessavam de ensinar». No inglês de hoje: {they did not stop teaching}.') },
  ],
  examples: [
    { text: 'For the Son of man is come to seek and to save that which was lost', gloss: T('Porque o Filho do homem veio buscar e salvar o que se havia perdido.') },
    { text: 'they ceased not to teach and preach Jesus Christ', gloss: T('Não cessavam de ensinar e de pregar Jesus Cristo.') },
    { text: 'For to me to live is Christ, and to die is gain', gloss: T('Porque para mim o viver é Cristo, e o morrer é lucro.') },
    { text: 'I want them to hear this.', gloss: T('Quero que eles ouçam isto.') },
  ],
  tables: [
    { caption: T('O segundo verbo'), head: [T('Primeiro verbo'), T('Segundo'), T('Exemplo')], rows: [['want, hope, decide', 'to', 'I hope to see you.'], ['enjoy, finish, avoid', '-ing', 'I enjoy reading.'], ['begin, start, like', 'to, -ing', 'It began to rain. It began raining.'], ['can, must, will', 'base', 'I must go.']] },
  ],
  exercise: { kind: 'choose', prompt: T('Qual frase está certa?'), options: [T('I want you to stay.'), T('I want that you stay.'), T('I want you staying to.')], answer: 0, explanation: T('{want} pede a pessoa e depois {to} + forma base.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete com {read}: «She enjoys ___» («Ela gosta de ler»).'), answer: 'reading', hint: T('Uma palavra só, sem {to}.'), explanation: T('{enjoy} pede o verbo seguinte em {-ing}.') },
    { kind: 'choose', prompt: T('{He stopped to talk} quer dizer que ele:'), options: [T('parou a fim de falar'), T('deixou de falar'), T('falou sem parar')], answer: 0, explanation: T('{to talk} diz para que ele parou. Deixar de falar seria {stopped talking}.') },
    { kind: 'match', prompt: T('Ligue o começo ao fim.'), pairs: [{ a: 'She decided', b: 'to leave' }, { a: 'She finished', b: 'eating' }, { a: 'She must', b: 'go now' }], answer: [0, 1, 2], explanation: T('{decide} pede {to}, {finish} pede {-ing}, e o modal pede a forma base.') },
  ],
};
