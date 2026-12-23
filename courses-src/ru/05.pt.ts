import { C, T, V } from '../shared.mts';

export default {
  id: 5,
  title: T('O gênero e a frase sem «ser»'),
  subtitle: T('путь, жизнь, слово, имя'),
  section: T('Gênero, número e adjetivo'),
  bibleRef: ['MAT.5.14', 'JHN.11.25', '1JN.4.16'],
  body: C(`O nome russo pode ser masculino, feminino ou neutro. O neutro é um terceiro gênero, que o português não tem.

## O final mostra o gênero

Consoante ou {й} no fim: masculino, como {дом} (dom) «casa». {-а} ou {-я}: feminino, como {вера} (vera) «fé» e {земля} (zemlya) «terra». {-о} ou {-е}: neutro, como {слово} (slovo) «palavra» e {море} (more) «mar».

Nomes em {-ь} podem ser masculinos ou femininos: {путь} (put’) «caminho» e {день} (den’) «dia» são masculinos; {жизнь} (zhizn’) «vida» e {любовь} (lyubov’) «amor» são femininos. Os dez nomes em {-мя} são neutros: {имя} (imya) «nome», {время} (vremya) «tempo».

## Meu, minha

A palavra que acompanha o nome muda com ele: {мой дом} (moy dom) «minha casa», {моя вера} (moya vera) «minha fé», {моё слово} (moyo slovo) «minha palavra».

## Sem verbo «ser»

No presente, o russo costuma dispensar «é» e «são»: {Он мой отец} (On moy otets) «Ele é meu pai». Entre dois nomes se escreve um traço: {Бог — любовь} (Bog — lyubov’) «Deus é amor». A Bíblia Sinodal muitas vezes escreve a forma antiga e solene: {есть} (yest’) «é» e {есмь} (yesm’) «sou».`),
  vocab: [
    V('дом', 'дом', 'casa'),
    V('отец', 'отец', 'pai'),
    V('мать', 'мать', 'mãe'),
    V('день', 'день', 'dia'),
    V('любовь', 'любовь', 'amor'),
    V('имя', 'имя', 'nome'),
    V('время', 'время', 'tempo'),
    V('истина', 'истина', 'verdade'),
    V('воскресение', 'воскресение', 'ressurreição'),
    V('есмь', 'быть', 'sou (forma antiga)'),
  ],
  rules: [
    { n: '1', text: T('Consoante: masculino. {-а}, {-я}: feminino. {-о}, {-е}, {-мя}: neutro.') },
    { n: '2', text: T('Nome em {-ь}: decore o gênero junto com a palavra.') },
    { n: '3', text: T('«Ser» no presente costuma ficar sem palavra.') },
  ],
  notes: [
    { label: T('Homens em {-а}'), text: T('Alguns nomes em {-а} e {-я} designam homens e são masculinos: {мужчина} (muzhchina) «homem», {судья} (sud’ya) «juiz». Diz-se {мой судья} (moy sud’ya) «meu juiz».') },
  ],
  examples: [
    { text: 'Вы — свет мира', translit: 'Vɨ — svet mira', gloss: T('Vós sois a luz do mundo.') },
    { text: 'Я есмь воскресение и жизнь', translit: 'Ya yesm’ voskreseniye i zhizn’', gloss: T('Eu sou a ressurreição e a vida.') },
    { text: 'Бог есть любовь', translit: 'Bog yest’ lyubov’', gloss: T('Deus é amor.') },
  ],
  tables: [
    { caption: T('Os três gêneros'), head: [T('Gênero'), T('Final'), T('Exemplos')], rows: [[T('masculino'), T('consoante, -й, -ь'), 'дом, путь'], [T('feminino'), '-а, -я, -ь', 'вера, земля, жизнь'], [T('neutro'), '-о, -е, -мя', 'слово, море, имя']] },
  ],
  exercise: { kind: 'choose', prompt: T('Qual destes nomes é neutro?'), options: [T('земля'), T('путь'), T('время')], answer: 2, explanation: T('Nomes em {-мя} são neutros. {земля} é feminino e {путь} é masculino.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete com a forma certa de {мой}: «___ жизнь» («minha vida»).'), answer: 'моя', hint: T('{жизнь} termina em {-ь}: lembre o gênero.'), explanation: T('{жизнь} é feminino, por isso pede {моя}.') },
    { kind: 'choose', prompt: T('Como se diz «Ela é minha mãe» no russo de hoje?'), options: [T('Она мой мать.'), T('Она есмь моя мать.'), T('Она моя мать.')], answer: 2, explanation: T('O verbo fica de fora, e {мать} é feminino: {моя}. {есмь} só servia para «eu».') },
    { kind: 'match', prompt: T('Ligue o nome ao gênero.'), pairs: [{ a: 'дом', b: T('masculino, por terminar em consoante') }, { a: 'вера', b: T('feminino, por terminar em -а') }, { a: 'море', b: T('neutro, por terminar em -е') }, { a: 'имя', b: T('neutro, por terminar em -мя') }], answer: [0, 1, 2, 3], explanation: T('O final da palavra indica o gênero na maior parte dos nomes.') },
  ],
};
