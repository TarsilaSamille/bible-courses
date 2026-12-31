import { C, T, V } from '../shared.mts';

export default {
  id: 10,
  title: T('A ordem da frase'),
  subtitle: T('神はその光を見た (Kami wa sono hikari o mita)'),
  section: T('A frase'),
  bibleRef: ['GEN.1.1', 'JHN.10.11'],
  body: C(`Em português a ordem comum é sujeito, verbo, objeto. No japonês o verbo fica por último: sujeito, objeto, verbo.

## Um exemplo

{イエスは弟子を見た} (Iesu wa deshi o mita) é, peça por peça, «Jesus / o discípulo / viu».

## As partículas seguram a frase

Cada nome leva atrás uma partícula que diz o seu papel. {は} (wa) mostra de quem se fala, {を} (o) mostra o que recebe a ação, {に} (ni) mostra a quem ou aonde. Por isso os nomes podem trocar de lugar sem mudar o papel. O verbo continua no fim.

## A quem e o quê

Em geral, quem recebe vem antes da coisa: {イエスは弟子にパンを与えた} (Iesu wa deshi ni pan o ataeta) «Jesus deu pão ao discípulo».

## Quando e onde

O tempo costuma vir cedo na frase: {今日、イエスは町に来た} (kyō, Iesu wa machi ni kita) «hoje Jesus veio à cidade».

## O detalhe vem antes

Tudo o que descreve um nome fica diante dele: {神の子} (Kami no ko) «filho de Deus», {この人} (kono hito) «esta pessoa».

## Como ler

Ache o verbo no fim, depois volte e veja a partícula de cada nome.`),
  vocab: [
    V('与える', '与える', 'ataeru, dar'),
    V('創造する', '創造する', 'sōzō suru, criar'),
    V('天', '天', 'ten, céu'),
    V('地', '地', 'chi, terra'),
    V('羊', '羊', 'hitsuji, ovelha'),
    V('家', '家', 'ie, casa'),
    V('父', '父', 'chichi, pai'),
    V('捨てる', '捨てる', 'suteru, jogar fora, abandonar; dar (a vida)'),
  ],
  rules: [
    { n: '1', text: T('O verbo fecha a frase.') },
    { n: '2', text: T('A partícula vem depois do nome e diz o papel dele.') },
    { n: '3', text: T('O que descreve vem antes do que é descrito.') },
  ],
  notes: [
    { label: T('Honra no verbo'), text: T('Em Gênesis 1:1 o verbo é {創造された} (sōzō sareta) «criou», e não apenas {創造した} (sōzō shita). A forma com {された} (sareta) mostra respeito por Deus.') },
  ],
  examples: [
    { text: 'はじめに神は天と地とを創造された', translit: 'Hajime ni Kami wa ten to chi to o sōzō sareta.', gloss: T('No princípio Deus criou o céu e a terra.') },
    { text: 'よい羊飼は、羊のために命を捨てる', translit: 'Yoi hitsujikai wa, hitsuji no tame ni inochi o suteru.', gloss: T('O bom pastor dá a vida pelas ovelhas.') },
    { text: '父は子供に本を与えた。', translit: 'Chichi wa kodomo ni hon o ataeta.', gloss: T('O pai deu um livro ao filho.') },
  ],
  tables: [
    { caption: T('Peça por peça'), head: [T('Peça'), T('Leitura'), T('Papel')], rows: [['イエスは', 'Iesu wa', T('de quem se fala')], ['弟子に', 'deshi ni', T('a quem')], ['パンを', 'pan o', T('o que é dado')], ['与えた', 'ataeta', T('verbo: deu')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Como se diz «Jesus viu o discípulo»?'), options: [T('弟子はイエスを見た (deshi wa Iesu o mita)'), T('イエスは弟子を見た (Iesu wa deshi o mita)'), T('イエスは見た弟子を (Iesu wa mita deshi o)')], answer: 1, explanation: T('Quem é visto leva {を} (o), e o verbo fica no fim. A opção com {弟子は} (deshi wa) diz que o discípulo viu Jesus.') },
  exercises: [
    { kind: 'fill', prompt: T('«Comer pão»: {パン} (pan) ___ {食べる} (taberu). Uma letra de hiragana.'), answer: 'を', hint: T('Marca o que recebe a ação.'), explanation: T('O pão recebe a ação de comer, por isso leva {を} (o).') },
    { kind: 'choose', prompt: T('Em {父は弟子に水を与えた} (chichi wa deshi ni mizu o ataeta), quem recebe a água?'), options: [T('o pai'), T('o discípulo'), T('ninguém')], answer: 1, explanation: T('{に} (ni) marca a pessoa a quem algo é dado.') },
    { kind: 'match', prompt: T('Ligue a partícula ao papel.'), pairs: [{ a: 'は (wa)', b: T('de quem se fala') }, { a: 'を (o)', b: T('o que recebe a ação') }, { a: 'に (ni)', b: T('a quem se dá') }, { a: 'の (no)', b: T('o dono') }], answer: [0, 1, 2, 3], explanation: T('A partícula vem logo depois do nome a que se refere.') },
  ],
};
