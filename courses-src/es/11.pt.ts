import { C, T, V } from '../shared.mts';

export default {
  id: 11,
  title: T('Ser e estar'),
  subtitle: T('yo soy, yo estoy; ¿dónde estás?'),
  section: T('Os verbos'),
  bibleRef: ['JHN.8.12', 'PHP.4.5', 'GEN.3.9', 'JHN.1.1', 'LUK.1.28'],
  body: C(`O espanhol separa {ser} e {estar} quase como o português. A diferença maior está no lugar.

## ser

{ser} diz o que alguém ou algo é: identidade, origem, matéria, qualidade própria. {Yo soy la luz} «eu sou a luz», {es de Galilea} «é da Galileia», {Dios es bueno}. Serve também para a hora e o dia: {son las tres} «são três horas», {hoy es lunes}.

## estar

{estar} diz onde e como alguém ou algo se encontra: {¿dónde estás?} «onde estás?», {está enfermo} «está doente», {la puerta está abierta} «a porta está aberta».

## O lugar é sempre com estar?

Para coisas e pessoas, sim, mesmo que não se movam: {la iglesia está en la plaza} «a igreja fica na praça». Para eventos se usa {ser}: {la boda es en Caná} «o casamento é em Caná».

## O mesmo adjetivo

{Es alegre} é o jeito da pessoa; {está alegre} é como ela se sente agora. {Es listo} é «é esperto»; {está listo} é «está pronto».

## Morto

A morte se diz com {estar}: {está muerto} «está morto».`),
  vocab: [
    V('ser', 'ser', 'ser'),
    V('estar', 'estar', 'estar, ficar'),
    V('dónde', 'dónde', 'onde'),
    V('enfermo', 'enfermo', 'doente'),
    V('puerta', 'puerta', 'porta'),
    V('abierto', 'abierto', 'aberto'),
    V('listo', 'listo', 'esperto; pronto'),
    V('alegre', 'alegre', 'alegre'),
    V('cerca', 'cerca', 'perto'),
    V('iglesia', 'iglesia', 'igreja'),
  ],
  rules: [
    { n: '1', text: T('Identidade, origem, qualidade, hora: {ser}.') },
    { n: '2', text: T('Lugar e estado: {estar}.') },
    { n: '3', text: T('Evento em um lugar: {ser}.') },
  ],
  notes: [
    { label: T('Ser na Bíblia antiga'), text: T('A Reina-Valera 1960 guarda um uso antigo de {ser} para presença: {el Verbo era con Dios}, {El Señor es contigo}. Hoje se diria {estaba} e {está}.') },
  ],
  examples: [
    { text: 'Yo soy la luz del mundo', gloss: T('Eu sou a luz do mundo.') },
    { text: 'El Señor está cerca.', gloss: T('O Senhor está perto.') },
    { text: '¿Dónde estás tú?', gloss: T('Onde estás tu?') },
  ],
  tables: [
    { caption: T('Presente de ser e estar'), head: [T('Pessoa'), 'ser', 'estar'], rows: [['yo', 'soy', 'estoy'], ['tú', 'eres', 'estás'], ['él, ella, usted', 'es', 'está'], ['nosotros', 'somos', 'estamos'], ['vosotros', 'sois', 'estáis'], ['ellos, ustedes', 'son', 'están']] },
  ],
  exercise: { kind: 'choose', prompt: T('Qual frase diz onde fica a casa?'), options: [T('La casa es en la ciudad'), T('La casa son en la ciudad'), T('La casa está en la ciudad')], answer: 2, explanation: T('O lugar de uma coisa se diz com {estar}.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete com {ser} ou {estar}: «Nosotros ___ hijos de Dios» (presente).'), answer: 'somos', hint: T('É identidade, não lugar nem estado.'), explanation: T('Ser filho é identidade, por isso {ser}: {nosotros somos}.') },
    { kind: 'choose', prompt: T('{María está lista} quer dizer que ela:'), options: [T('é esperta'), T('está doente'), T('está pronta')], answer: 2, explanation: T('Com {estar}, {listo} é «pronto»; com {ser}, é «esperto».') },
    { kind: 'match', prompt: T('Ligue o verbo à pessoa.'), pairs: [{ a: 'eres', b: 'tú' }, { a: 'somos', b: 'nosotros' }, { a: 'estáis', b: 'vosotros' }, { a: 'están', b: 'ellos' }], answer: [0, 1, 2, 3], explanation: T('{eres} e {somos} são de {ser}; {estáis} e {están} são de {estar}.') },
  ],
};
