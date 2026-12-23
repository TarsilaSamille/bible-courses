import { C, T, V } from '../shared.mts';

export default {
  id: 34,
  title: T('Leitura: João 1:1-5'),
  subtitle: T('En el principio era el Verbo'),
  section: T('Leituras'),
  bibleRef: ['JHN.1.1-5'],
  body: C(`Cinco versículos curtos, sustentados por três formas verbais: {era}, {estaba} e {fue}.

## Versículos 1 e 2

{En el principio era el Verbo}: {era} é o imperfeito de {ser}. Descreve o que já existia, sem dizer quando começou. O sujeito, {el Verbo}, vem depois do verbo. {era con Dios} usa {ser} para presença; hoje se diria {estaba con Dios}. {Este}, no versículo 2, retoma {el Verbo}, masculino.

## Versículo 3

{Todas las cosas por él fueron hechas}: é passiva. {fueron hechas} está no plural feminino, por causa de {las cosas}. Depois, {sin él nada … fue hecho}: como {nada} vem antes do verbo, não há {no}. {lo que ha sido hecho} é «o que foi feito», no perfeito.

## Versículo 4

{En él estaba la vida}: {estar} diz onde a vida se encontra. {la vida era la luz}: {ser} diz o que ela é.

## Versículo 5

{resplandece} «resplandece» está no presente: a luz continua brilhando. {no prevalecieron} é pretérito, na terceira pessoa do plural, e seu sujeito é {las tinieblas}. {contra ella} retoma {la luz}, feminino.`),
  vocab: [
    V('verbo', 'verbo', 'verbo; Palavra'),
    V('principio', 'principio', 'princípio'),
    V('con', 'con', 'com'),
    V('todo', 'todo', 'todo'),
    V('sin', 'sin', 'sem'),
    V('nada', 'nada', 'nada'),
    V('resplandecer', 'resplandecer', 'resplandecer'),
    V('tinieblas', 'tiniebla', 'trevas'),
    V('prevalecer', 'prevalecer', 'prevalecer'),
    V('hombre', 'hombre', 'homem'),
  ],
  rules: [
    { n: '1', text: T('{era} descreve o que já existia.') },
    { n: '2', text: T('Na passiva, o particípio concorda: {las cosas fueron hechas}.') },
    { n: '3', text: T('{él} retoma {el Verbo}; {ella} retoma {la luz}.') },
  ],
  notes: [
    { label: T('Por que Verbo'), text: T('{Verbo} vem do latim «verbum», que quer dizer «palavra». No espanhol comum, {verbo} é o termo da gramática.') },
  ],
  examples: [
    { text: 'En el principio era el Verbo', gloss: T('No princípio era o Verbo.') },
    { text: 'En él estaba la vida, y la vida era la luz de los hombres.', gloss: T('Nele estava a vida, e a vida era a luz dos homens.') },
    { text: 'La luz en las tinieblas resplandece', gloss: T('A luz resplandece nas trevas.') },
  ],
  tables: [
    { caption: T('Quem retoma quem'), head: [T('Palavra no texto'), T('Retoma'), T('Versículo')], rows: [['Este', 'el Verbo', '2'], ['por él, sin él', 'el Verbo', '3'], ['en él', 'el Verbo', '4'], ['contra ella', 'la luz', '5']] },
  ],
  exercise: { kind: 'choose', prompt: T('{era} em João 1:1 mostra:'), options: [T('algo que aconteceu de uma vez'), T('algo que já existia'), T('algo que ainda vai existir')], answer: 1, explanation: T('É o imperfeito: descreve sem marcar começo nem fim.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete com o particípio de {hacer}: «Todas las cosas fueron ___».'), answer: 'hechas', hint: T('Concorda com {las cosas}.'), explanation: T('Com {ser}, o particípio segue o sujeito, aqui feminino plural.') },
    { kind: 'choose', prompt: T('Em {no prevalecieron contra ella}, {ella} é:'), options: [T('la vida'), T('la luz'), T('el Verbo')], answer: 1, explanation: T('No versículo 5, quem brilha é {la luz}, e as trevas não prevaleceram contra ela.') },
    { kind: 'match', prompt: T('Ligue o verbo ao seu tempo.'), pairs: [{ a: 'era', b: T('imperfeito') }, { a: 'resplandece', b: T('presente') }, { a: 'prevalecieron', b: T('pretérito') }, { a: 'ha sido', b: T('perfeito com {haber}') }], answer: [0, 1, 2, 3], explanation: T('O texto passa do que já existia ao que se fez e ao que ainda brilha.') },
  ],
};
