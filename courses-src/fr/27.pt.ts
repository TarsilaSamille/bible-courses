import { C, T, V } from '../shared.mts';

export default {
  id: 27,
  title: T('Os possessivos'),
  subtitle: T('mon âme, ta parole, leurs yeux, le mien'),
  section: T('Os pronomes'),
  bibleRef: ['PSA.23.3', 'MAT.22.37', 'JHN.17.17', 'LUK.15.31'],
  body: C(`O possessivo concorda com a coisa possuída, não com o dono.

## Antes do nome

{mon père}, {ma mère}, {mes frères}. Do mesmo modo, {ton}, {ta}, {tes} e {son}, {sa}, {ses}. {notre} e {votre} servem aos dois gêneros, com plural {nos} e {vos}. {leur} «deles, delas» tem plural {leurs}. Não se põe artigo antes.

## Antes de vogal

{ma}, {ta} e {sa} viram {mon}, {ton} e {son} antes de vogal ou {h} mudo, mesmo com nome feminino: {mon âme} «minha alma», {ton amie}.

## Dele ou dela

{son livre} pode ser «o livro dele» ou «dela»: só o gênero do livro conta. Para mais de um dono, {leur livre}.

## Sem o nome

{le mien} «o meu», {la mienne}, {les miens}, {les miennes}; {le tien}, {le sien}; {le nôtre}, {le vôtre}, {le leur}. Aqui o artigo é obrigatório.

## Ser de alguém

{être à} indica o dono: {ce livre est à moi} «este livro é meu».`),
  vocab: [
    V('mon', 'mon', 'meu'),
    V('ton', 'ton', 'teu'),
    V('son', 'son', 'seu, dele, dela'),
    V('notre', 'notre', 'nosso'),
    V('votre', 'votre', 'vosso, seu'),
    V('leur', 'leur', 'deles, delas'),
    V('mien', 'mien', 'meu (sem o nome)'),
    V('pensée', 'pensée', 'pensamento'),
    V('bâton', 'bâton', 'bastão, vara'),
    V('restaurer', 'restaurer', 'restaurar'),
  ],
  rules: [
    { n: '1', text: T('Concorda com a coisa: {mon}, {ma}, {mes}.') },
    { n: '2', text: T('Feminino antes de vogal: {mon}, {ton}, {son}.') },
    { n: '3', text: T('Um dono: {son}, {sa}, {ses}. Vários donos: {leur}, {leurs}.') },
  ],
  notes: [
    { label: T('O acento de nôtre'), text: T('{notre} antes do nome não tem acento: {notre pain}. {le nôtre} «o nosso», sem o nome, leva circunflexo. O mesmo com {votre} e {le vôtre}.') },
  ],
  examples: [
    { text: 'Il restaure mon âme', gloss: T('Ele restaura a minha alma.') },
    { text: 'de tout ton cœur, de toute ton âme, et de toute ta pensée', gloss: T('De todo o teu coração, de toda a tua alma e de todo o teu pensamento.') },
    { text: 'ta parole est la vérité', gloss: T('A tua palavra é a verdade.') },
    { text: 'tout ce que j’ai est à toi', gloss: T('Tudo o que tenho é teu.') },
  ],
  tables: [
    { caption: T('Possessivos'), head: [T('Dono'), T('Masculino'), T('Feminino'), 'Plural', T('Sem o nome')], rows: [['je', 'mon', 'ma', 'mes', 'le mien'], ['tu', 'ton', 'ta', 'tes', 'le tien'], ['il, elle', 'son', 'sa', 'ses', 'le sien'], ['nous', 'notre', 'notre', 'nos', 'le nôtre'], ['vous', 'votre', 'votre', 'vos', 'le vôtre'], ['ils, elles', 'leur', 'leur', 'leurs', 'le leur']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Minha alma» é:'), options: [T('mon âme'), T('ma âme'), T('mes âme')], answer: 0, explanation: T('{âme} é feminino, mas começa com vogal: usa-se {mon}.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete: «Paul aime ___ sœur» («Paulo ama a irmã dele»).'), answer: 'sa', hint: T('{sœur} é feminino e começa com consoante.'), explanation: T('O dono é homem, mas o possessivo segue {sœur}.') },
    { kind: 'choose', prompt: T('«A casa deles» é:'), options: [T('leur maison'), T('leurs maison'), T('sa maison')], answer: 0, explanation: T('Vários donos, uma casa: {leur} fica no singular. {sa} é de um dono só.') },
    { kind: 'match', prompt: T('Ligue o nome com possessivo à forma sem o nome.'), pairs: [{ a: 'mon livre', b: 'le mien' }, { a: 'ma maison', b: 'la mienne' }, { a: 'mes frères', b: 'les miens' }, { a: 'mes sœurs', b: 'les miennes' }], answer: [0, 1, 2, 3], explanation: T('O gênero e o número da coisa continuam visíveis em {le mien} e suas formas.') },
  ],
};
