import { C, T, V } from '../shared.mts';

export default {
  id: 2,
  title: T('A ortografia'),
  subtitle: T('das Himmelreich, groß, dass'),
  section: T('Primeiros passos'),
  bibleRef: ['JHN.20.28', 'MAT.5.3', 'JHN.3.16'],
  body: C(`Três hábitos da escrita alemã saltam aos olhos: maiúsculas, palavras longas e a letra {ß}.

## Todo substantivo com maiúscula

O nome de pessoa, coisa ou ideia leva maiúscula em qualquer lugar da frase: {das Haus} «a casa», {der Glaube} «a fé». Isso ajuda a leitura: a maiúscula mostra onde estão os nomes. {ich} «eu» fica minúsculo no meio da frase.

## Palavras que se juntam

O alemão une palavras sem espaço: {Himmel} «céu» + {Reich} «reino» dá {Himmelreich} «reino dos céus». Leia de trás para a frente: a última parte diz o que a coisa é.

## ß ou ss

Depois de vogal longa ou dupla usa-se {ß}: {groß} «grande», {heiß} «quente». Depois de vogal curta usa-se {ss}: {der Fluss} «o rio», {dass} «que».

## A grafia da Bíblia de Lutero

Os versículos deste curso vêm da edição de 1912, com grafia antiga. Ali se lê {daß}, {muß}, {laßt}; hoje se escreve {dass}, {muss}, {lasst}. O som é o mesmo.

## A vírgula

A vírgula separa a oração que depende de outra: {Ich weiß, dass er kommt} «sei que ele vem».`),
  vocab: [
    V('das Haus', 'Haus', 'casa'),
    V('der Glaube', 'Glaube', 'fé'),
    V('der Himmel', 'Himmel', 'céu'),
    V('das Himmelreich', 'Himmelreich', 'reino dos céus'),
    V('der Weinstock', 'Weinstock', 'videira'),
    V('das Abendmahl', 'Abendmahl', 'ceia, Santa Ceia'),
    V('der Handschuh', 'Handschuh', 'luva'),
    V('der Fluss', 'Fluss', 'rio'),
    V('groß', 'groß', 'grande'),
    V('dass', 'dass', 'que'),
  ],
  rules: [
    { n: '1', text: T('Substantivo leva maiúscula em qualquer lugar da frase.') },
    { n: '2', text: T('{ß} depois de vogal longa ou dupla; {ss} depois de vogal curta.') },
    { n: '3', text: T('Onde a Bíblia de 1912 traz {daß}, hoje se escreve {dass}.') },
  ],
  notes: [
    { label: T('HERR em maiúsculas'), text: T('{Herr} é «senhor». Na Bíblia de Lutero, {HERR} todo em maiúsculas marca «o Senhor», e no Antigo Testamento corresponde ao nome de Deus. Sem teclado alemão, escreve-se {ae}, {oe}, {ue} e {ss} no lugar de {ä}, {ö}, {ü} e {ß}.') },
  ],
  examples: [
    { text: 'Mein HERR und mein Gott!', gloss: T('Meu Senhor e meu Deus!') },
    { text: 'daß er seinen eingeborenen Sohn gab', gloss: T('Que ele deu o seu Filho unigênito.') },
    { text: 'Ich weiß, dass das Haus groß ist.', gloss: T('Sei que a casa é grande.') },
  ],
  tables: [
    { caption: T('Grafia de 1912 e grafia atual'), head: [T('Bíblia de 1912'), T('Hoje'), T('Sentido')], rows: [['daß', 'dass', T('que')], ['muß', 'muss', T('deve')], ['laßt', 'lasst', T('deixai')], ['groß', 'groß', T('grande')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Qual frase está escrita corretamente?'), options: [T('Das licht ist im haus.'), T('Das Licht Ist im Haus.'), T('Das Licht ist im Haus.')], answer: 2, explanation: T('{Licht} e {Haus} são substantivos e levam maiúscula; {ist} é verbo e não leva.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete na grafia de hoje: «Ich weiß, ___ er kommt» («sei que ele vem»).'), answer: 'dass', hint: T('Na Bíblia de 1912 é {daß}.'), explanation: T('A vogal é curta, então hoje se escreve {ss}.') },
    { kind: 'choose', prompt: T('Qual destas grafias continua correta hoje?'), options: [T('muß'), T('Fluß'), T('groß')], answer: 2, explanation: T('Em {groß} a vogal é longa e o {ß} fica. As outras têm vogal curta: {muss}, {Fluss}.') },
    { kind: 'match', prompt: T('Ligue a palavra composta ao sentido.'), pairs: [{ a: 'Himmelreich', b: T('reino dos céus') }, { a: 'Weinstock', b: T('videira') }, { a: 'Abendmahl', b: T('ceia') }, { a: 'Handschuh', b: T('luva') }], answer: [0, 1, 2, 3], explanation: T('{Handschuh} é «sapato da mão»: {Hand} «mão» + {Schuh} «sapato». A última parte é a base.') },
  ],
};
