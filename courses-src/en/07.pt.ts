import { C, T, V } from '../shared.mts';

export default {
  id: 7,
  title: T('Leitura: o Pai-Nosso e o Salmo 23'),
  subtitle: T('Our Father; thy kingdom come; thou art with me'),
  section: T('Leituras'),
  bibleRef: ['MAT.6.9-13', 'PSA.23.1-6'],
  body: C(`Estes dois textos usam {thou}, o «tu» do inglês antigo. Conhecê-lo abre toda a KJV.

## A família de thou

{thou} é sujeito, {thee} é objeto, {thy} e {thine} são «teu, tua». Hoje tudo isso é {you}, {your} e {yours}. Na KJV, {thou} fala com uma pessoa, e {ye} com várias.

O verbo acompanha {thou} com {-est} ou {-st}: {thou preparest} «tu preparas». {thou art} é «tu és» ou «tu estás».

## O Pai-Nosso

{which art in heaven}: hoje, {who are in heaven}. A KJV usa {which} também para pessoas.

{Hallowed be thy name} e {Thy kingdom come} são pedidos: «santificado seja», «venha». O verbo fica na forma base, {be} e {come}, sem {-s}, porque se expressa um desejo.

{Give us}, {forgive us} e {deliver us} são ordens ou pedidos diretos: a forma base, sem sujeito.

## O Salmo 23

{I shall not want} não é «não quererei». Aqui {want} tem o sentido antigo de «carecer»: nada me faltará.

{he maketh}, {he leadeth}, {he restoreth} são presentes, hoje {makes}, {leads}, {restores}. {my cup runneth over} é «meu cálice transborda».

No versículo 4 o salmo passa de {he} a {thou}: quem falava sobre Deus agora fala com Deus.`),
  vocab: [
    V('heaven', 'heaven', 'céu'),
    V('name', 'name', 'nome'),
    V('kingdom', 'kingdom', 'reino'),
    V('will', 'will', 'vontade'),
    V('forgive', 'forgive', 'perdoar'),
    V('shepherd', 'shepherd', 'pastor'),
    V('want', 'want', 'carecer (antigo); querer (hoje)'),
    V('lead', 'lead', 'guiar'),
    V('soul', 'soul', 'alma'),
    V('fear', 'fear', 'temer'),
    V('evil', 'evil', 'mal'),
    V('cup', 'cup', 'cálice, copo'),
  ],
  rules: [
    { n: '1', text: T('{thou} sujeito, {thee} objeto, {thy} «teu»; hoje {you, you, your}.') },
    { n: '2', text: T('Desejo com a forma base: {Thy kingdom come}.') },
    { n: '3', text: T('Ordem ou pedido: forma base sem sujeito, {Give us}.') },
  ],
  notes: [
    { label: T('thy ou thine'), text: T('Na KJV, {thine} aparece antes de vogal ou {h}, como {thine heart}, e também sozinho: {thine is the kingdom} «teu é o reino». Antes de consoante, o comum é {thy}: {thy rod}.') },
  ],
  examples: [
    { text: 'Our Father which art in heaven, Hallowed be thy name', gloss: T('Pai nosso que estás no céu, santificado seja o teu nome.') },
    { text: 'Give us this day our daily bread', gloss: T('Dá-nos hoje o nosso pão de cada dia.') },
    { text: 'The LORD is my shepherd; I shall not want', gloss: T('O Senhor é o meu pastor; nada me faltará.') },
    { text: 'I will fear no evil: for thou art with me', gloss: T('Não temerei mal algum, porque tu estás comigo.') },
  ],
  tables: [
    { caption: T('A família de thou'), head: [T('Função'), 'KJV', T('Hoje')], rows: [[T('sujeito'), 'thou', 'you'], [T('objeto'), 'thee', 'you'], [T('posse, antes do nome'), 'thy, thine', 'your'], [T('posse, sozinho'), 'thine', 'yours']] },
  ],
  exercise: { kind: 'choose', prompt: T('Em {I shall not want}, {want} significa:'), options: [T('desejar'), T('carecer'), T('pedir')], answer: 1, explanation: T('É o sentido antigo do verbo. Hoje {want} é «querer».') },
  exercises: [
    { kind: 'fill', prompt: T('Escreva com a palavra de hoje: «___ kingdom come» (KJV: {Thy}).'), answer: 'Your', hint: T('Possessivo de {you}, antes do nome.'), explanation: T('{thy} é a forma antiga de {your}. {yours} se usa sozinho.') },
    { kind: 'choose', prompt: T('Por que {Thy kingdom come} não tem {-s} em {come}?'), options: [T('porque está no passado'), T('porque expressa um desejo'), T('porque {kingdom} é plural')], answer: 1, explanation: T('No desejo, o verbo fica na forma base: «venha o teu reino».') },
    { kind: 'match', prompt: T('Ligue a KJV ao inglês de hoje.'), pairs: [{ a: 'thou art', b: 'you are' }, { a: 'he leadeth', b: 'he leads' }, { a: 'with thee', b: 'with you' }, { a: 'thine is', b: 'yours is' }], answer: [0, 1, 2, 3], explanation: T('{-eth} vira {-s}, e a família de {thou} vira a família de {you}.') },
  ],
};
