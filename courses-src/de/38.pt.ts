import { C, T, V } from '../shared.mts';

export default {
  id: 38,
  title: T('Leitura final: Marcos 4:35-41'),
  subtitle: T('Und der Wind legte sich'),
  section: T('Leituras'),
  bibleRef: ['MRK.4.35-41'],
  body: C(`Uma história curta em {Präteritum}. Leia de uma vez; as palavras novas estão no vocabulário.

## A partida

{des Abends} «ao anoitecer» é um genitivo de tempo. {Laßt uns hinüberfahren} é a ordem que inclui quem fala: «passemos para o outro lado». {wie er im Schiff war} leva o verbo para o fim.

## A tempestade

{es erhob sich ein großer Windwirbel} «levantou-se um grande redemoinho»: {es} abre a frase, mas o sujeito é {Windwirbel}. {warf Wellen in das Schiff} é acusativo, destino. {schlief auf einem Kissen} é dativo, lugar. {voll ward} é {voll wurde}: «ficou cheio».

## A palavra de Jesus

{Und er stand auf}: {aufstehen}, com a partícula no fim. {Schweig und verstumme!} são dois imperativos com {du}: ele fala ao mar como a uma pessoa. {der Wind legte sich}: ao pé da letra «deitou-se», isto é, acalmou.

## As perguntas

{daß ihr keinen Glauben habt}: {keinen}, porque {der Glaube} é masculino e objeto direto. {sind ihm gehorsam} «lhe obedecem»: o adjetivo {gehorsam} pede dativo.`),
  vocab: [
    V('hinüberfahren', 'hinüberfahren', 'passar para o outro lado'),
    V('das Schiff', 'Schiff', 'barco'),
    V('der Wind', 'Wind', 'vento'),
    V('die Welle', 'Welle', 'onda'),
    V('das Kissen', 'Kissen', 'almofada'),
    V('aufwecken', 'aufwecken', 'acordar'),
    V('bedrohen', 'bedrohen', 'ameaçar'),
    V('schweigen', 'schweigen', 'calar-se'),
    V('verstummen', 'verstummen', 'emudecer'),
    V('die Stille', 'Stille', 'silêncio, calma'),
    V('furchtsam', 'furchtsam', 'medroso'),
    V('gehorsam', 'gehorsam', 'obediente'),
  ],
  rules: [
    { n: '1', text: T('{in das Schiff} é destino, acusativo; {im Schiff} é lugar, dativo.') },
    { n: '2', text: T('O {es} do começo pode só guardar o lugar; o sujeito vem depois.') },
    { n: '3', text: T('Passados fortes do texto: {sprach}, {nahmen}, {warf}, {schlief}, {stand}.') },
  ],
  notes: [
    { label: T('Antigo e atual'), text: T('{also daß} é hoje {sodass} «de modo que». {fragst du nichts darnach} é «não te importas?»; hoje se diria {kümmert es dich nicht}. {verderben} aqui é «perecer»; hoje se diz {umkommen}.') },
  ],
  examples: [
    { text: 'Und er war hinten auf dem Schiff und schlief auf einem Kissen.', gloss: T('E ele estava na parte de trás do barco e dormia sobre uma almofada.') },
    { text: 'Und er stand auf und bedrohte den Wind', gloss: T('E ele se levantou e ameaçou o vento.') },
    { text: 'Und der Wind legte sich, und es ward eine große Stille.', gloss: T('E o vento se acalmou, e fez-se um grande silêncio.') },
    { text: 'Wer ist der? denn Wind und Meer sind ihm gehorsam.', gloss: T('Quem é este? Pois vento e mar lhe obedecem.') },
  ],
  tables: [
    { caption: T('Do passado ao infinitivo'), head: [T('No texto'), T('Infinitivo'), T('Tipo')], rows: [['sprach', 'sprechen', T('forte')], ['ließen', 'lassen', T('forte')], ['erhob sich', 'sich erheben', T('forte')], ['warf', 'werfen', T('forte')], ['weckten auf', 'aufwecken', T('fraco, separável')], ['bedrohte', 'bedrohen', T('fraco')], ['legte sich', 'sich legen', T('fraco')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Por que {auf einem Kissen} está no dativo?'), options: [T('Diz para onde ele ia'), T('{auf} pede dativo em qualquer frase'), T('Diz onde ele dormia')], answer: 2, explanation: T('Com {auf}, o lugar pede dativo e o destino pede acusativo.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete com {kein}: «Wie, daß ihr ___ Glauben habt?» («Como é que não tendes fé?»).'), answer: 'keinen', hint: T('{der Glaube} é masculino e aqui é objeto direto.'), explanation: T('O acusativo masculino leva {-en}, e {Glaube} também ganha {-n}.') },
    { kind: 'choose', prompt: T('A quem Jesus diz {Schweig und verstumme!}?'), options: [T('aos discípulos'), T('ao povo'), T('ao mar')], answer: 2, explanation: T('O texto diz {sprach zu dem Meer}, e o imperativo está no singular.') },
    { kind: 'match', prompt: T('Ligue o passado ao infinitivo.'), pairs: [{ a: 'er schlief', b: 'schlafen' }, { a: 'er warf', b: 'werfen' }, { a: 'er sprach', b: 'sprechen' }, { a: 'er stand auf', b: 'aufstehen' }], answer: [0, 1, 2, 3], explanation: T('Saber as três formas de base permite achar qualquer um deles no dicionário.') },
  ],
};
