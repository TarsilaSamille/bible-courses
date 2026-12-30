import { C, T, V } from '../shared.mts';

export default {
  id: 8,
  title: T('Posse e -nya'),
  subtitle: T('buku Maria, hatiku, hatimu, hatinya'),
  section: T('O nome'),
  bibleRef: ['PRO.3.5', 'JHN.14.1', 'PSA.23.1'],
  body: C(`Quem possui vem depois do que é possuído, sem «de»: {buku Maria} «o livro de Maria», {Anak Allah} «o Filho de Deus».

## Três formas coladas

{-ku} é «meu», {-mu} é «teu, seu (de você)» e {-nya} é «dele, dela». Com {hati} «coração»: {hatiku} «meu coração», {hatimu} «teu coração», {hatinya} «o coração dele». Para «nosso» e «deles» usa-se o pronome solto: {hati kami}, {hati mereka}.

## O -nya que é «o»

{-nya} também aponta para algo conhecido, sem dono: {pintunya} pode ser «a porta dele» ou só «a porta». Em {pada mulanya} «no princípio» é esse segundo uso.

## Ter

«Ter» se diz com {punya} na conversa e com {mempunyai} no texto cuidado: {saya punya buku} «tenho um livro».`),
  vocab: [
    V('hati', 'hati', 'coração'),
    V('hatiku', 'hati', 'meu coração'),
    V('hatimu', 'hati', 'teu coração'),
    V('hatinya', 'hati', 'o coração dele, dela'),
    V('pintu', 'pintu', 'porta'),
    V('punya', 'punya', 'ter'),
    V('mempunyai', 'punya', 'ter, possuir'),
    V('gembala', 'gembala', 'pastor'),
    V('gelisah', 'gelisah', 'aflito, inquieto'),
  ],
  rules: [
    { n: '1', text: T('O dono vem depois: coisa + dono.') },
    { n: '2', text: T('{-ku} meu, {-mu} teu (na Bíblia também «vosso»), {-nya} dele ou dela, sempre colados ao nome.') },
    { n: '3', text: T('{-nya} sem dono à vista equivale a «o, a».') },
  ],
  notes: [
    { label: T('Hífen com maiúscula'), text: T('Quando o dono é Deus, a forma leva maiúscula e hífen: {nama-Nya} «o nome dele», {murid-Ku} «meus discípulos».') },
  ],
  examples: [
    { text: 'Janganlah gelisah hatimu', gloss: T('Não se turbe o vosso coração.') },
    { text: 'Tuhan adalah gembalaku', gloss: T('O Senhor é o meu pastor.') },
    { text: 'Percayalah kepada Tuhan dengan segenap hatimu', gloss: T('Confia no Senhor de todo o teu coração.') },
  ],
  tables: [
    { caption: T('De quem é'), head: [T('Forma'), T('Com nama (nome)'), T('Sentido')], rows: [['-ku', 'namaku', T('meu nome')], ['-mu', 'namamu', T('teu nome')], ['-nya', 'namanya', T('o nome dele, dela')], ['kami', 'nama kami', T('nosso nome')]] },
  ],
  exercise: { kind: 'choose', prompt: T('O que significa {hatimu}?'), options: [T('meu coração'), T('o coração dele'), T('teu coração')], answer: 2, explanation: T('{-mu} é da segunda pessoa. «Meu coração» é {hatiku}.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete com «meu pastor», a partir de {gembala}: «Tuhan adalah ___» («o Senhor é o meu pastor»).'), answer: 'gembalaku', hint: T('Junte ao nome a forma colada de aku.'), explanation: T('{-ku} se cola ao nome: {gembalaku}.') },
    { kind: 'choose', prompt: T('Como se diz «o livro de Maria»?'), options: [T('Maria buku'), T('buku dari Maria'), T('buku Maria')], answer: 2, explanation: T('Basta pôr a dona depois da coisa. {buku dari Maria} seria «um livro vindo de Maria».') },
    { kind: 'match', prompt: T('Ligue a forma ao sentido.'), pairs: [{ a: 'namaku', b: T('meu nome') }, { a: 'namamu', b: T('teu nome') }, { a: 'namanya', b: T('o nome dele') }, { a: 'nama mereka', b: T('o nome deles') }], answer: [0, 1, 2, 3], explanation: T('Só {-ku}, {-mu} e {-nya} se colam; os outros ficam soltos.') },
  ],
};
