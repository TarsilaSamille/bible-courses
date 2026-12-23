import { C, T, V } from '../shared.mts';

export default {
  id: 6,
  title: T('O plural'),
  subtitle: T('закон — законы, слово — слова'),
  section: T('Gênero, número e adjetivo'),
  bibleRef: ['1CO.13.8', 'JHN.15.5', 'MAT.24.35'],
  body: C(`O plural se faz trocando o final da palavra. O português acrescenta -s; o russo troca ou acrescenta uma vogal.

## Masculinos e femininos

O final é {-ы} depois de consoante dura e {-и} depois de consoante mole: {закон} (zakon) «lei», {законы} (zakonɨ); {вода} (voda) «água», {воды} (vodɨ); {земля} (zemlya) «terra», {земли} (zemli); {путь} (put’) «caminho», {пути} (puti).

## Regra de escrita

Depois de {г}, {к}, {х}, {ж}, {ш}, {щ}, {ч} se escreve {и}, e não {ы}: {книга} (kniga) «livro», {книги} (knigi); {враг} (vrag) «inimigo», {враги} (vragi).

## Neutros

{-о} vira {-а} e {-е} vira {-я}: {слово} (slovo) «palavra», {слова} (slova); {море} (more) «mar», {моря} (morya). {имя} (imya) «nome» faz {имена} (imena). Depois de {ц} fica {-а}: {сердце} (serdtse) «coração», {сердца} (serdtsa).

## Plurais a decorar

{человек} (chelovek) «pessoa» faz {люди} (lyudi); {сын} (sɨn) «filho» faz {сыновья} (sɨnov’ya); {брат} (brat) «irmão» faz {братья} (brat’ya); {небо} (nebo) «céu» faz {небеса} (nebesa). {мать} (mat’) «mãe» faz {матери} (materi). Alguns masculinos terminam em {-а} com acento: {дом} (dom) «casa», {дома́} (domá).`),
  vocab: [
    V('закон', 'закон', 'lei'),
    V('книга', 'книга', 'livro'),
    V('враг', 'враг', 'inimigo'),
    V('человек', 'человек', 'pessoa, ser humano'),
    V('люди', 'человек', 'pessoas'),
    V('брат', 'брат', 'irmão'),
    V('ученик', 'ученик', 'discípulo, aluno'),
    V('язык', 'язык', 'língua'),
    V('ветвь', 'ветвь', 'ramo'),
    V('лоза', 'лоза', 'videira'),
  ],
  rules: [
    { n: '1', text: T('Masculino e feminino: {-ы} depois de dura, {-и} depois de mole.') },
    { n: '2', text: T('Neutro: {-о} → {-а}, {-е} → {-я}.') },
    { n: '3', text: T('Depois de {г}, {к}, {х}, {ж}, {ш}, {щ}, {ч}: {и}, não {ы}.') },
  ],
  notes: [
    { label: T('A vogal que some'), text: T('Alguns masculinos perdem o {е} ou o {о} da última sílaba quando ganham um final: {отец} (otets) «pai», {отцы} (ottsɨ); {день} (den’) «dia», {дни} (dni).') },
  ],
  examples: [
    { text: 'и языки умолкнут', translit: 'i yazɨki umolknut', gloss: T('E as línguas se calarão.') },
    { text: 'Я есмь лоза, а вы ветви', translit: 'Ya yesm’ loza, a vɨ vetvi', gloss: T('Eu sou a videira, e vós sois os ramos.') },
    { text: 'Мои братья там.', translit: 'Moi brat’ya tam.', gloss: T('Os meus irmãos estão lá.') },
  ],
  tables: [
    { caption: T('Singular e plural'), head: ['Singular', 'Plural', T('Sentido')], rows: [['закон', 'законы', T('lei')], ['царь', 'цари', T('rei')], ['книга', 'книги', T('livro')], ['жизнь', 'жизни', T('vida')], ['слово', 'слова', T('palavra')], ['море', 'моря', T('mar')], ['человек', 'люди', T('pessoa')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Qual é o plural de {слово}?'), options: [T('слова'), T('словы'), T('словя')], answer: 0, explanation: T('Neutro em {-о} faz o plural em {-а}.') },
  exercises: [
    { kind: 'fill', prompt: T('Ponha {ученик} no plural: ___'), answer: 'ученики', hint: T('Qual vogal se escreve depois de {к}?'), explanation: T('Depois de {к} não se escreve {ы}: {ученики}.') },
    { kind: 'choose', prompt: T('{люди} é o plural de:'), options: [T('человек'), T('любовь'), T('народ')], answer: 0, explanation: T('{люди} e {человек} têm raízes diferentes, mas formam um par.') },
    { kind: 'match', prompt: T('Ligue o singular ao plural.'), pairs: [{ a: 'день', b: 'дни' }, { a: 'сын', b: 'сыновья' }, { a: 'небо', b: 'небеса' }, { a: 'имя', b: 'имена' }], answer: [0, 1, 2, 3], explanation: T('São plurais que se decoram um a um.') },
  ],
};
