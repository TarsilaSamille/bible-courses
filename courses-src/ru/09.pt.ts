import { C, T, V } from '../shared.mts';

export default {
  id: 9,
  title: T('Quem escolhe o caso'),
  subtitle: T('верить Богу, без любви, к Отцу'),
  section: T('Os casos'),
  bibleRef: ['JHN.14.6', 'MAT.12.30', 'MAT.6.24'],
  body: C(`O caso não é livre. Na maior parte das vezes, um verbo ou uma preposição o exige.

## Verbos

{любить} (lyubit’) «amar» e {знать} (znat’) «conhecer» pedem o acusativo. {верить} (verit’) «crer», {служить} (sluzhit’) «servir» e {помогать} (pomogat’) «ajudar» pedem o dativo: {верить Богу} (verit’ Bogu) «crer em Deus, dar-lhe crédito». {бояться} (boyat’sya) «temer» pede o genitivo: {бояться зла} (boyat’sya zla) «temer o mal».

## Preposições

{без} (bez) «sem», {от} (ot) «de, da parte de», {из} (iz) «de dentro de», {до} (do) «até» e {у} (u) «junto a» pedem o genitivo. {к} (k) «para, em direção a» pede o dativo. {через} (cherez) «através de» pede o acusativo.

{с} (s) «com» pede o instrumental: {с миром} (s mirom) «com paz». {о} (o) «sobre» pede o prepositivo: {о слове} (o slove) «sobre a palavra».

## {в} e {на}: lugar ou destino

Com lugar, prepositivo: {в доме} (v dome) «dentro da casa». Com destino, acusativo: {в дом} (v dom) «para dentro da casa». O mesmo vale para {на} (na) «sobre».

## Finais moles

Quem termina em consoante mole troca {а} por {я}, {у} por {ю}, {ы} por {и}. Os femininos em {-ь} têm o seu próprio modelo.`),
  vocab: [
    V('любить', 'любить', 'amar'),
    V('верить', 'верить', 'crer, acreditar'),
    V('служить', 'служить', 'servir'),
    V('помогать', 'помогать', 'ajudar'),
    V('бояться', 'бояться', 'temer'),
    V('без', 'без', 'sem'),
    V('от', 'от', 'de, da parte de'),
    V('к', 'к', 'para, em direção a'),
    V('через', 'через', 'através de, por meio de'),
    V('с', 'с', 'com'),
    V('на', 'на', 'sobre, em'),
    V('дождь', 'дождь', 'chuva'),
  ],
  rules: [
    { n: '1', text: T('Aprenda verbo e preposição junto com o caso que pedem.') },
    { n: '2', text: T('{в} e {на}: prepositivo para lugar, acusativo para destino.') },
    { n: '3', text: T('{верить} e {служить} pedem o dativo.') },
  ],
  notes: [
    { label: T('Uma vogal de apoio'), text: T('Antes de certos grupos de consoantes a preposição ganha {о}: {ко Мне} (ko Mne) «a mim», {во тьме} (vo t’me) «nas trevas», {со Мною} (so Mnoyu) «comigo». O caso não muda.') },
  ],
  examples: [
    { text: 'никто не приходит к Отцу, как только через Меня', translit: 'nikto ne prikhodit k Ottsu, kak tol’ko cherez Menya', gloss: T('Ninguém vem ao Pai senão por mim.') },
    { text: 'Кто не со Мною, тот против Меня', translit: 'Kto ne so Mnoyu, tot protiv Menya', gloss: T('Quem não está comigo está contra mim.') },
    { text: 'Не можете служить Богу и маммоне', translit: 'Ne mozhete sluzhit’ Bogu i mammone', gloss: T('Não podeis servir a Deus e às riquezas.') },
  ],
  tables: [
    { caption: T('Finais moles no singular'), head: [T('Caso'), T('Masculino'), T('Feminino -я'), T('Feminino -ь')], rows: [[T('nominativo'), 'дождь', 'земля', 'жизнь'], [T('genitivo'), 'дождя', 'земли', 'жизни'], [T('dativo'), 'дождю', 'земле', 'жизни'], [T('acusativo'), 'дождь', 'землю', 'жизнь'], ['instrumental', 'дождём', 'землёй', 'жизнью'], [T('prepositivo'), 'дожде', 'земле', 'жизни']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Ele entrou na casa»: qual forma diz o destino?'), options: [T('в дом'), T('в доме'), T('из дома')], answer: 0, explanation: T('Movimento para dentro pede {в} com acusativo. {в доме} diz só o lugar.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete com {Бог}: «верить ___» («crer em Deus»).'), answer: 'Богу', hint: T('{верить} pede o dativo.'), explanation: T('O dativo masculino termina em {-у}.') },
    { kind: 'choose', prompt: T('Qual forma vem depois de {без} «sem»?'), options: [T('веры'), T('веру'), T('верой')], answer: 0, explanation: T('{без} pede o genitivo: {без веры} «sem fé».') },
    { kind: 'match', prompt: T('Ligue a preposição ao caso que ela pede.'), pairs: [{ a: T('от «de»'), b: T('genitivo') }, { a: T('к «para»'), b: T('dativo') }, { a: T('через «através de»'), b: T('acusativo') }, { a: T('с «com»'), b: 'instrumental' }], answer: [0, 1, 2, 3], explanation: T('Cada preposição traz o seu caso, e o final do nome o confirma.') },
  ],
};
