import { C, T, V } from '../shared.mts';

export default {
  id: 8,
  title: T('O plural'),
  subtitle: T('Tage, Kinder, Frauen, Engel, Autos'),
  section: T('Os substantivos'),
  bibleRef: ['JHN.10.27', 'JHN.15.5', 'JHN.14.2', 'LUK.15.11'],
  body: C(`O plural alemão tem cinco modelos. O artigo é {die} em todos, e vale aprender o plural junto com o nome.

## Com -e

{der Tag} vira {die Tage}. Muitos masculinos ganham trema: {der Sohn}, {die Söhne}.

## Com -er

Comum em neutros curtos: {das Kind}, {die Kinder}. Se a vogal for {a}, {o}, {u} ou {au}, entra o trema: {das Haus}, {die Häuser}; {der Mann}, {die Männer}.

## Com -n ou -en

É o modelo da maior parte dos femininos: {die Seele} «a alma», {die Seelen}; {die Frau}, {die Frauen}.

## Sem terminação

Masculinos e neutros em {-er}, {-el}, {-en} costumam ficar iguais: {der Engel} «o anjo», {die Engel}. Alguns só ganham trema: {der Vater}, {die Väter}.

## Com -s

Sobretudo palavras vindas de fora: {das Auto}, {die Autos}.

## Mais um n

Depois de {mit} «com» e nas outras formas do dativo, o plural ganha {-n}: {mit den Kindern} «com as crianças». Os que já terminam em {-n} ou {-s} não mudam.`),
  vocab: [
    V('die Seele', 'Seele', 'alma'),
    V('der Engel', 'Engel', 'anjo'),
    V('das Auto', 'Auto', 'carro'),
    V('das Schaf', 'Schaf', 'ovelha'),
    V('die Rebe', 'Rebe', 'ramo (da videira)'),
    V('die Wohnung', 'Wohnung', 'morada, apartamento'),
    V('zwei', 'zwei', 'dois'),
    V('hören', 'hören', 'ouvir'),
    V('mit', 'mit', 'com'),
  ],
  rules: [
    { n: '1', text: T('O artigo do plural é {die} para os três gêneros.') },
    { n: '2', text: T('A maior parte dos femininos faz o plural em {-n} ou {-en}.') },
    { n: '3', text: T('No dativo plural entra {-n}: {mit den Kindern}.') },
  ],
  notes: [
    { label: T('Dois plurais de Wort'), text: T('{die Worte} são palavras ditas, um discurso: {meine Worte} «as minhas palavras». {die Wörter} são palavras soltas, como as de um dicionário.') },
  ],
  examples: [
    { text: 'Denn meine Schafe hören meine Stimme', gloss: T('Porque as minhas ovelhas ouvem a minha voz.') },
    { text: 'Ich bin der Weinstock, ihr seid die Reben.', gloss: T('Eu sou a videira, vós sois os ramos.') },
    { text: 'In meines Vaters Hause sind viele Wohnungen.', gloss: T('Na casa de meu Pai há muitas moradas.') },
    { text: 'Die Kinder hören die Mutter.', gloss: T('As crianças ouvem a mãe.') },
  ],
  tables: [
    { caption: T('Os cinco modelos'), head: [T('Modelo'), 'Singular', 'Plural'], rows: [['-e', 'der Tag, der Sohn', 'die Tage, die Söhne'], ['-er', 'das Kind, das Haus', 'die Kinder, die Häuser'], ['-n, -en', 'die Seele, die Frau', 'die Seelen, die Frauen'], [T('sem terminação'), 'der Engel, der Vater', 'die Engel, die Väter'], ['-s', 'das Auto', 'die Autos']] },
  ],
  exercise: { kind: 'choose', prompt: T('Qual é o plural de {das Haus}?'), options: [T('die Hausen'), T('die Hauses'), T('die Häuser')], answer: 2, explanation: T('Neutro curto: {-er} e trema na vogal.') },
  exercises: [
    { kind: 'fill', prompt: T('Ponha {Sohn} no plural: «Ein Mensch hatte zwei ___» («Um homem tinha dois filhos»).'), answer: 'Söhne', hint: T('Modelo de {der Tag}, mais o trema.'), explanation: T('{der Sohn} ganha {-e} e o {o} vira {ö}.') },
    { kind: 'choose', prompt: T('Qual é o plural de {der Engel}?'), options: [T('die Engels'), T('die Engele'), T('die Engel')], answer: 2, explanation: T('Masculinos em {-el} costumam ficar iguais; o artigo mostra o plural.') },
    { kind: 'match', prompt: T('Ligue o nome à terminação do plural.'), pairs: [{ a: 'der Tag', b: '-e' }, { a: 'das Kind', b: '-er' }, { a: 'die Frau', b: '-en' }, { a: 'das Auto', b: '-s' }], answer: [0, 1, 2, 3], explanation: T('{Tage}, {Kinder}, {Frauen}, {Autos}: um exemplo de cada modelo com terminação.') },
  ],
};
