import { C, T, V } from '../shared.mts';

export default {
  id: 8,
  title: T('O imperativo'),
  subtitle: T('pede, peça, pedi; não temas'),
  section: T('Os modos do verbo'),
  bibleRef: ['MAT.7.7', 'MRK.4.39', 'JHN.21.16', 'LUK.1.30'],
  body: C(`O imperativo dá ordem, conselho ou faz pedido. A forma depende de quem ouve.

## tu e vós

Tira-se o {-s} do presente. {tu amas}, {ama!}; {tu recebes}, {recebe!}. {vós amais}, {amai!}; {vós recebeis}, {recebei!}; {vós pedis}, {pedi!}. É assim que a Almeida fala: {buscai} «procurem», {batei} «batam».

## você e vocês

Usa-se o presente do subjuntivo: {ame!}, {amem!}; {receba!}, {recebam!}; {peça!}, {peçam!}. Para «nós» também: {oremos!} «vamos orar».

## Verbos irregulares

{ser}: {sê}, {sede}. {ir}: {vai}, {ide}. {vir}: {vem}, {vinde}. {ter}: {tem}, {tende}. {fazer} e {dizer} têm {faze} ou {faz}, {dize} ou {diz}.

## A proibição

Com {não}, todas as pessoas usam o subjuntivo: {não temas} para {tu}, {não temais} para {vós}, {não tema} para {você}.

## No Brasil de hoje

Para um grupo, diz-se {falem}, não {falai}. Na conversa, muitos dizem {fala!} mesmo a quem tratam por {você}. Na escrita cuidada, {você} pede {fale}.`),
  vocab: [
    V('buscai', 'buscar', 'procurai, procurem'),
    V('batei', 'bater', 'dai pancadas na porta'),
    V('encontrar', 'encontrar', 'achar'),
    V('temer', 'temer', 'ter medo'),
    V('cala-te', 'calar', 'fica em silêncio'),
    V('aquieta-te', 'aquietar', 'sossega'),
    V('apascenta', 'apascentar', 'leva ao pasto, cuida'),
    V('ovelhas', 'ovelha', 'animais do rebanho'),
    V('vinde', 'vir', 'venham'),
    V('ide', 'ir', 'vão'),
  ],
  rules: [
    { n: '1', text: T('{tu} e {vós}: presente sem {-s}.') },
    { n: '2', text: T('{você}, {vocês} e {nós}: subjuntivo.') },
    { n: '3', text: T('Depois de {não}, subjuntivo para todos.') },
  ],
  notes: [
    { label: T('Pedi'), text: T('Em Mateus 7.7, {Pedi} é ordem a {vós}: «peçam». A mesma forma é também «eu pedi», no passado. O contexto e os verbos vizinhos, {buscai} e {batei}, mostram a ordem.') },
  ],
  examples: [
    { text: 'buscai e encontrareis', gloss: T('Procurem e vocês acharão.') },
    { text: 'Cala-te, aquieta-te.', gloss: T('Fica em silêncio, sossega.') },
    { text: 'Apascenta as minhas ovelhas.', gloss: T('Cuida do meu rebanho.') },
    { text: 'Maria, não temas', gloss: T('Maria, não tenhas medo.') },
  ],
  tables: [
    { caption: T('Afirmar e proibir com falar'), head: [T('A quem'), T('Ordem'), T('Proibição')], rows: [['tu', 'fala', 'não fales'], ['você', 'fale', 'não fale'], ['nós', 'falemos', 'não falemos'], ['vós', 'falai', 'não faleis'], ['vocês', 'falem', 'não falem']] },
  ],
  exercise: { kind: 'choose', prompt: T('Como se manda um grupo falar no Brasil de hoje?'), options: [T('falai'), T('fala'), T('falem')], answer: 2, explanation: T('{falem} é a forma de {vocês}. {falai} é de {vós}, viva na Bíblia.') },
  exercises: [
    { kind: 'fill', prompt: T('Diga a vários, com {vós}: «___ os vossos inimigos» (amar).'), answer: 'amai', hint: T('É o presente sem o {-s}.'), explanation: T('Tira-se o {-s} de {amais}.') },
    { kind: 'choose', prompt: T('Qual é a proibição para {vós}?'), options: [T('não temeis'), T('não temei'), T('não temais')], answer: 2, explanation: T('Com {não} usa-se o subjuntivo: {temais}. {temeis} é o presente que afirma.') },
    { kind: 'match', prompt: T('Ligue a forma antiga à forma com {vocês}.'), pairs: [{ a: 'vinde', b: 'venham' }, { a: 'ide', b: 'vão' }, { a: 'pedi', b: 'peçam' }, { a: 'buscai', b: 'busquem' }], answer: [0, 1, 2, 3], explanation: T('À esquerda está {vós}, à direita {vocês}, para o mesmo grupo.') },
  ],
};
