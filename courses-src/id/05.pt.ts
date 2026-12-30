import { C, T, V } from '../shared.mts';

export default {
  id: 5,
  title: T('Leitura: João 1:1'),
  subtitle: T('Pada mulanya adalah Firman'),
  section: T('Leituras'),
  bibleRef: ['JHN.1.1', 'JHN.1.4', 'JHN.1.14'],
  body: C(`O versículo tem três frases curtas, e as três giram em torno de {Firman}, a «Palavra».

## Palavra por palavra

{Pada mulanya}: {pada} é «em», {mula} é «começo» e {-nya} o torna definido: «no começo». {adalah} faz o papel de «era», porque o verbo não mostra tempo. A primeira frase diz «no princípio era a Palavra».

Na segunda, {itu} retoma o que já foi dito: {Firman itu}, «essa Palavra», que em português vira «a Palavra». {bersama-sama dengan} é «junto com».

Na terceira, {adalah} liga dois nomes: {Firman itu adalah Allah}, «a Palavra era Deus».

## Por que Firman

{firman} é a fala de Deus. A fala das pessoas é {kata} ou {perkataan}. A mesma raiz dá o verbo {berfirman}, usado quando quem fala é Deus. Com maiúscula, {Firman} é Cristo, e João 1:14 o confirma: a Palavra «se tornou homem», {menjadi manusia}.`),
  vocab: [
    V('pada', 'pada', 'em (tempo)'),
    V('mula', 'mula', 'começo'),
    V('Firman', 'firman', 'Palavra (de Deus)'),
    V('bersama-sama', 'sama', 'junto'),
    V('kata', 'kata', 'palavra'),
    V('menjadi', 'jadi', 'tornar-se'),
    V('manusia', 'manusia', 'ser humano'),
    V('hidup', 'hidup', 'vida; viver'),
    V('berfirman', 'firman', 'falar (Deus)'),
  ],
  rules: [
    { n: '1', text: T('Nome + {itu} retoma alguém ou algo já citado.') },
    { n: '2', text: T('{firman} é fala de Deus; {kata} é fala humana.') },
    { n: '3', text: T('{pada} serve para tempo: {pada mulanya}, {pada hari ini}.') },
  ],
  notes: [
    { label: T('A tradução usada'), text: T('Os exemplos bíblicos do curso vêm da Terjemahan Baru (TB), a versão mais lida nas igrejas da Indonésia.') },
  ],
  examples: [
    { text: 'Pada mulanya adalah Firman', gloss: T('No princípio era a Palavra.') },
    { text: 'Firman itu adalah Allah', gloss: T('A Palavra era Deus.') },
    { text: 'hidup itu adalah terang manusia', gloss: T('A vida era a luz dos homens.') },
  ],
  tables: [
    { caption: T('As três frases de João 1:1'), head: [T('Indonésio'), T('Sentido')], rows: [['Pada mulanya adalah Firman', T('no princípio era a Palavra')], ['Firman itu bersama-sama dengan Allah', T('a Palavra estava com Deus')], ['Firman itu adalah Allah', T('a Palavra era Deus')]] },
  ],
  exercise: { kind: 'choose', prompt: T('O que faz {itu} em {Firman itu}?'), options: [T('nega a frase'), T('marca o plural'), T('retoma a Palavra já citada')], answer: 2, explanation: T('{itu} depois do nome aponta para o que já se conhece, como o nosso artigo definido.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete: «Pada mulanya adalah ___».'), answer: 'Firman', hint: T('«Palavra», quando é de Deus.'), explanation: T('É a primeira frase de João 1:1.') },
    { kind: 'choose', prompt: T('Quem é o sujeito de {berfirman}?'), options: [T('qualquer pessoa'), T('só os profetas'), T('Deus')], answer: 2, explanation: T('{berfirman} é reservado a Deus. Pessoas usam {berkata}.') },
    { kind: 'match', prompt: T('Ligue a expressão ao sentido.'), pairs: [{ a: 'pada mulanya', b: T('no princípio') }, { a: 'dengan Allah', b: T('com Deus') }, { a: 'menjadi manusia', b: T('tornar-se homem') }], answer: [0, 1, 2], explanation: T('As três estão em João 1.') },
  ],
};
