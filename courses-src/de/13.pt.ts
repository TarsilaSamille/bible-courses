import { C, T, V } from '../shared.mts';

export default {
  id: 13,
  title: T('O genitivo'),
  subtitle: T('das Haus des Vaters, Gottes Kinder'),
  section: T('Os casos'),
  bibleRef: ['JHN.1.4', 'MAT.5.9', 'LUK.2.9'],
  body: C(`O genitivo responde a {wessen?} «de quem?»: {das Haus des Vaters} «a casa do pai».

## As formas

Masculino e neutro: {des}, e o nome ganha {-s} ou {-es}: {des Vaters}, {des Kindes}. Nomes curtos preferem {-es}; os que terminam em {-s}, {-ß} ou {-z} precisam dele: {des Hauses}. Feminino e plural: {der}, e o nome não muda: {die Stimme der Mutter} «a voz da mãe», {das Licht der Menschen} «a luz dos homens».

Os masculinos de {-n} mantêm essa terminação: {des Menschen}, {des Herrn}. Alguns juntam ainda um {-s}: {des Namens}, {des Friedens}.

## Nomes próprios

Ganham {-s} e costumam vir na frente: {Gottes Wort} «a palavra de Deus», {Davids Sohn} «o filho de Davi». O nome que vem depois perde o artigo.

## Preposições

{wegen} «por causa de», {während} «durante» e {trotz} «apesar de» pedem genitivo na escrita cuidada: {während der Nacht} «durante a noite».

## Na conversa

Muita gente usa {von} com dativo: {das Haus von meinem Vater}. Na escrita, o genitivo continua normal.`),
  vocab: [
    V('der Gott', 'Gott', 'Deus, deus'),
    V('das Reich', 'Reich', 'reino'),
    V('der Friede', 'Friede', 'paz'),
    V('wegen', 'wegen', 'por causa de'),
    V('während', 'während', 'durante'),
    V('trotz', 'trotz', 'apesar de'),
    V('treten', 'treten', 'pisar, aproximar-se'),
    V('das Herz', 'Herz', 'coração'),
    V('die Gnade', 'Gnade', 'graça'),
    V('der Kaiser', 'Kaiser', 'imperador, César'),
  ],
  rules: [
    { n: '1', text: T('Masculino e neutro: {des} + nome com {-s} ou {-es}.') },
    { n: '2', text: T('Feminino e plural: {der} + nome sem mudança.') },
    { n: '3', text: T('Nome próprio + {-s} antes do outro nome: {Gottes Wort}.') },
  ],
  notes: [
    { label: T('Genitivo na frente'), text: T('A Bíblia de Lutero põe na frente genitivos que hoje iriam atrás: {des HERRN Engel} é o atual {der Engel des Herrn} «o anjo do Senhor». Repare que {Engel} vem sem artigo. Assim também {in meines Vaters Hause}, com um {-e} antigo de dativo; hoje, {im Haus meines Vaters}.') },
  ],
  examples: [
    { text: 'und das Leben war das Licht der Menschen', gloss: T('E a vida era a luz dos homens.') },
    { text: 'denn sie werden Gottes Kinder heißen', gloss: T('Porque serão chamados filhos de Deus.') },
    { text: 'des HERRN Engel trat zu ihnen', gloss: T('O anjo do Senhor se aproximou deles.') },
    { text: 'Die Stimme des Kindes ist schön.', gloss: T('A voz da criança é bonita.') },
  ],
  tables: [
    { caption: T('O genitivo'), head: [T('Gênero'), T('Artigo'), T('Nome'), T('Exemplo')], rows: [[T('masculino'), 'des', '+ -s, -es', 'des Vaters'], [T('neutro'), 'des', '+ -s, -es', 'des Hauses'], [T('feminino'), 'der', T('não muda'), 'der Mutter'], ['plural', 'der', T('não muda'), 'der Kinder']] },
  ],
  exercise: { kind: 'choose', prompt: T('«A casa do pai» é:'), options: [T('das Haus dem Vater'), T('das Haus des Vaters'), T('das Haus der Vaters')], answer: 1, explanation: T('{Vater} é masculino: {des}, e o nome ganha {-s}.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete com o artigo: «die Stimme ___ Mutter» («a voz da mãe»).'), answer: 'der', hint: T('Genitivo feminino.'), explanation: T('No feminino, o genitivo do artigo é {der} e o nome não muda.') },
    { kind: 'choose', prompt: T('«A palavra de Deus» se diz:'), options: [T('Gott Wort'), T('Gottes Wort'), T('Gottes das Wort')], answer: 1, explanation: T('{Gott} ganha {-es}, vem na frente, e {Wort} perde o artigo.') },
    { kind: 'match', prompt: T('Ligue o nome ao seu genitivo.'), pairs: [{ a: 'das Haus', b: 'des Hauses' }, { a: 'der Mensch', b: 'des Menschen' }, { a: 'die Gnade', b: 'der Gnade' }, { a: 'der Vater', b: 'des Vaters' }], answer: [0, 1, 2, 3], explanation: T('{Mensch} é um dos masculinos com {-en}; {Haus} termina em {-s} e precisa de {-es}.') },
  ],
};
