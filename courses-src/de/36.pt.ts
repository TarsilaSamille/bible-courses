import { C, T, V } from '../shared.mts';

export default {
  id: 36,
  title: T('Leitura: João 1:1-5'),
  subtitle: T('Im Anfang war das Wort'),
  section: T('Leituras'),
  bibleRef: ['JHN.1.1-5'],
  body: C(`Cinco versículos de palavras simples, com muita gramática dentro.

## Versículo 1

{Im Anfang war das Wort}: o tempo abre a frase, o verbo vem em segundo e o sujeito depois. {bei Gott} é dativo. Em {Gott war das Wort}, os dois nomes estão no nominativo, e o sujeito é {das Wort}.

## Versículos 2 e 3

{Dasselbe} «o mesmo» retoma {das Wort}, neutro. {durch dasselbe} e {ohne dasselbe} são acusativo. {sind … gemacht} é passiva sem {worden}: «foram feitas». Em {was gemacht ist}, a relativa leva o verbo conjugado para o fim.

## Versículo 4

{In ihm}: {ihm} é o dativo de {es} e retoma o Verbo. {der Menschen} é genitivo plural: «dos homens».

## Versículo 5

Depois de tantos {war}, aparece um presente: {scheint} «brilha». A luz continua brilhando. {hat's} é {hat es} encurtado, e {es} é a luz. {begriffen} é o particípio de {begreifen}, sem {ge-} por causa de {be-}. O verbo significa «compreender», e vem de {greifen} «agarrar». A Bíblia de Elberfeld usa {erfaßt}, que também une os dois sentidos.`),
  vocab: [
    V('der Anfang', 'Anfang', 'princípio'),
    V('das Wort', 'Wort', 'palavra'),
    V('dasselbe', 'dasselbe', 'o mesmo'),
    V('das Ding', 'Ding', 'coisa'),
    V('machen', 'machen', 'fazer'),
    V('das Leben', 'Leben', 'vida'),
    V('die Finsternis', 'Finsternis', 'trevas'),
    V('begreifen', 'begreifen', 'compreender'),
    V('greifen', 'greifen', 'agarrar'),
    V('scheinen', 'scheinen', 'brilhar'),
  ],
  rules: [
    { n: '1', text: T('O que abre a frase não precisa ser o sujeito: {Im Anfang war das Wort}.') },
    { n: '2', text: T('{ihm} serve a {er} e a {es}.') },
    { n: '3', text: T('Particípio com {be-} não leva {ge-}: {begriffen}.') },
  ],
  notes: [
    { label: T('Outras traduções'), text: T('No versículo 3, a Schlachter diz {Alles ist durch dasselbe entstanden}: {entstehen} «vir a existir», com {sein}, em vez da passiva. No versículo 5 ela usa {leuchtet} «ilumina, brilha» onde Lutero tem {scheint}.') },
  ],
  examples: [
    { text: 'Im Anfang war das Wort, und das Wort war bei Gott, und Gott war das Wort.', gloss: T('No princípio era a Palavra, e a Palavra estava com Deus, e a Palavra era Deus.') },
    { text: 'und ohne dasselbe ist nichts gemacht, was gemacht ist', gloss: T('E sem ela nada foi feito do que foi feito.') },
    { text: 'In ihm war das Leben, und das Leben war das Licht der Menschen.', gloss: T('Nela estava a vida, e a vida era a luz dos homens.') },
    { text: 'und die Finsternis hat\'s nicht begriffen', gloss: T('E as trevas não a compreenderam (a luz).') },
  ],
  tables: [
    { caption: T('As palavras que retomam outras'), head: [T('Verso'), T('Palavra'), T('Retoma'), T('Caso')], rows: [['2', 'dasselbe', 'das Wort', T('nominativo')], ['3', 'durch dasselbe', 'das Wort', T('acusativo')], ['4', 'in ihm', 'das Wort', T('dativo')], ['5', 'hat\'s (es)', 'das Licht', T('acusativo')]] },
  ],
  exercise: { kind: 'choose', prompt: T('A que se refere {dasselbe} no versículo 2?'), options: [T('das Wort'), T('Gott'), T('der Anfang')], answer: 0, explanation: T('{dasselbe} é neutro, e {das Wort} é o único neutro dos três.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete com {Mensch} no plural: «das Licht der ___» («a luz dos homens»).'), answer: 'Menschen', hint: T('Masculino de {-en}.'), explanation: T('No genitivo plural, o artigo é {der} e o nome fica como no plural comum.') },
    { kind: 'choose', prompt: T('Que verbo dos versículos 4 e 5 está no presente simples?'), options: [T('scheint'), T('war'), T('hat begriffen')], answer: 0, explanation: T('{war} é Präteritum e {hat begriffen} é Perfekt; {scheint} fala de agora.') },
    { kind: 'match', prompt: T('Ligue a expressão ao sentido.'), pairs: [{ a: 'im Anfang', b: T('no princípio') }, { a: 'bei Gott', b: T('com Deus') }, { a: 'in ihm', b: T('nele') }, { a: 'in der Finsternis', b: T('nas trevas') }], answer: [0, 1, 2, 3], explanation: T('As quatro expressões estão no dativo: {in} aqui diz onde ou quando, e {bei} pede dativo.') },
  ],
};
