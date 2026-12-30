import { C, T, V } from '../shared.mts';

export default {
  id: 12,
  title: T('Verbo + partícula'),
  subtitle: T('put on, cast out, get up, come unto'),
  section: T('A frase'),
  bibleRef: ['EPH.6.11', 'MRK.1.34', 'MAT.11.28'],
  body: C(`O inglês junta um verbo curto a uma partícula, como {on}, {out}, {up}, e cria um verbo novo. São os {phrasal verbs}.

## O sentido do conjunto

Às vezes ele é claro: {go out} «sair», {come in} «entrar», {sit down} «sentar-se». Outras vezes não se adivinha: {give up} «desistir», {find out} «descobrir». Aprenda o par como uma palavra só.

## Pares para começar

{put on} «vestir», {take off} «tirar (uma roupa)», {get up} «levantar-se», {wake up} «acordar», {pick up} «apanhar», {go on} «continuar», {look after} «cuidar de».

O tempo aparece no verbo; a partícula não muda: {she put on the coat}, {he got up} «ele se levantou».

## Na Bíblia

A KJV tem muitos: {cast out} «expulsar», {rise up} «levantar-se», {take up} «tomar, erguer», {lay down} «entregar, pôr de lado».

## Preposições antigas

{unto} é o {to} de hoje, «a, para»: {come unto me} é {come to me}. {upon} é {on} «sobre» e ainda se usa em estilo elevado. Na passiva, {of} pode valer por {by}: {am known of mine} é «sou conhecido pelas minhas».`),
  vocab: [
    V('put on', 'put on', 'vestir'),
    V('take off', 'take off', 'tirar (roupa)'),
    V('get up', 'get up', 'levantar-se'),
    V('give up', 'give up', 'desistir'),
    V('find out', 'find out', 'descobrir'),
    V('cast out', 'cast out', 'expulsar'),
    V('lay down', 'lay down', 'entregar, pôr de lado'),
    V('look after', 'look after', 'cuidar de'),
    V('unto', 'unto', 'a, para (antigo)'),
    V('rest', 'rest', 'descanso'),
    V('armour', 'armour', 'armadura'),
  ],
  rules: [
    { n: '1', text: T('Verbo + partícula é uma unidade: aprenda o sentido do par.') },
    { n: '2', text: T('O tempo muda o verbo, não a partícula: {get up}, {got up}.') },
    { n: '3', text: T('Na KJV, {unto} corresponde a {to}, e {upon} a {on}.') },
  ],
  notes: [
    { label: T('Verbo de uma palavra'), text: T('Muitos pares têm um sinônimo mais formal, de origem latina: {go on} e {continue}, {find out} e {discover}. Na conversa, o par é mais comum.') },
  ],
  examples: [
    { text: 'Put on the whole armour of God', gloss: T('Revesti-vos de toda a armadura de Deus.') },
    { text: 'and cast out many devils', gloss: T('E expulsou muitos demônios.') },
    { text: 'Come unto me, all ye that labour and are heavy laden, and I will give you rest', gloss: T('Vinde a mim, todos os que estais cansados e sobrecarregados, e eu vos darei descanso.') },
    { text: 'She got up early and went out.', gloss: T('Ela se levantou cedo e saiu.') },
  ],
  tables: [
    { caption: T('Pares comuns'), head: [T('Par'), T('Sentido'), T('Passado')], rows: [['put on', T('vestir'), 'put on'], ['take off', T('tirar'), 'took off'], ['get up', T('levantar-se'), 'got up'], ['give up', T('desistir'), 'gave up'], ['find out', T('descobrir'), 'found out']] },
  ],
  exercise: { kind: 'choose', prompt: T('{He gave up} quer dizer:'), options: [T('ele desistiu'), T('ele deu algo'), T('ele subiu')], answer: 0, explanation: T('O par tem sentido próprio, que não é a soma de {give} e {up}.') },
  exercises: [
    { kind: 'fill', prompt: T('Ponha no passado: «He ___ up at six» ({get up}, «Ele se levantou às seis»).'), answer: 'got', hint: T('Muda a vogal do verbo; a partícula fica igual.'), explanation: T('{get} é irregular, com passado {got}, e {up} não muda.') },
    { kind: 'choose', prompt: T('{Come unto me} é hoje:'), options: [T('Come to me.'), T('Come from me.'), T('Come with me.')], answer: 0, explanation: T('{unto} é a forma antiga de {to} e indica a direção.') },
    { kind: 'match', prompt: T('Ligue o par ao seu contrário.'), pairs: [{ a: 'put on', b: 'take off' }, { a: 'go out', b: 'come in' }, { a: 'give up', b: 'go on' }, { a: 'stand up', b: 'sit down' }], answer: [0, 1, 2, 3], explanation: T('A partícula costuma indicar o movimento, e cada par aqui tem um oposto.') },
  ],
};
