import { C, T, V } from '../shared.mts';

export default {
  id: 20,
  title: T('Verbos que se separam'),
  subtitle: T('aufstehen: ich stehe auf'),
  section: T('Os verbos'),
  bibleRef: ['REV.3.20', 'PSA.121.1', 'JHN.1.11'],
  body: C(`Muitos verbos têm na frente uma pequena palavra, como {auf}, {an}, {aus}, {ein}, {mit}, {vor}, {zu}, {zurück}. Ela muda o sentido: {stehen} é «estar de pé»; {aufstehen}, «levantar-se».

## No presente, ela vai para o fim

{Ich stehe um sechs Uhr auf} «levanto-me às seis». O verbo conjugado fica em segundo lugar e a partícula fecha a frase. Por isso, leia até o ponto antes de traduzir: {Er macht die Tür auf} é «ele abre a porta»; {Er macht die Tür zu}, «ele fecha a porta».

## Quando ela fica junta

No infinitivo, a palavra fica inteira: {Ich will aufstehen} «quero levantar-me». Se há {zu}, ele entra no meio: {aufzustehen}. Numa oração com o verbo no fim, também fica inteira: {dass er aufsteht} «que ele se levanta».

## Como reconhecer

A força da voz cai na partícula: AUFstehen, ANkommen «chegar». É assim que ela se distingue dos prefixos que não se separam, tema da próxima lição.`),
  vocab: [
    V('aufstehen', 'aufstehen', 'levantar-se'),
    V('ankommen', 'ankommen', 'chegar'),
    V('anklopfen', 'anklopfen', 'bater à porta'),
    V('aufnehmen', 'aufnehmen', 'acolher, receber'),
    V('aufheben', 'aufheben', 'levantar, erguer'),
    V('einschlafen', 'einschlafen', 'adormecer'),
    V('zurückkommen', 'zurückkommen', 'voltar'),
    V('aufmachen', 'aufmachen', 'abrir'),
    V('zumachen', 'zumachen', 'fechar'),
    V('stehen', 'stehen', 'estar de pé'),
  ],
  rules: [
    { n: '1', text: T('No presente, a partícula vai para o fim da oração.') },
    { n: '2', text: T('No infinitivo e com o verbo no fim, tudo fica junto.') },
    { n: '3', text: T('A força cai na partícula: AUFstehen.') },
  ],
  notes: [
    { label: T('Procure no dicionário certo'), text: T('Antes de procurar o verbo, veja se há uma partícula solta no fim. Em {Er kommt morgen an}, o verbo a procurar é {ankommen}, e não {kommen}.') },
  ],
  examples: [
    { text: 'ich stehe vor der Tür und klopfe an', gloss: T('Estou à porta e bato.') },
    { text: 'Ich hebe meine Augen auf zu den Bergen', gloss: T('Ergo os meus olhos para os montes.') },
    { text: 'und die Seinen nahmen ihn nicht auf', gloss: T('E os seus não o receberam.') },
    { text: 'Das Kind schläft bald ein.', gloss: T('A criança logo adormece.') },
  ],
  tables: [
    { caption: T('A mesma base, outra partícula'), head: [T('Infinitivo'), T('Presente'), T('Sentido')], rows: [['aufmachen', 'er macht auf', T('ele abre')], ['zumachen', 'er macht zu', T('ele fecha')], ['ankommen', 'er kommt an', T('ele chega')], ['zurückkommen', 'er kommt zurück', T('ele volta')], ['mitkommen', 'er kommt mit', T('ele vem junto')]] },
  ],
  exercise: { kind: 'choose', prompt: T('«Levanto-me às seis» é:'), options: [T('Ich aufstehe um sechs.'), T('Ich auf stehe um sechs.'), T('Ich stehe um sechs auf.')], answer: 2, explanation: T('O verbo fica em segundo lugar e {auf} vai para o fim.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete com {aufmachen}: «Er macht die Tür ___» («Ele abre a porta»).'), answer: 'auf', hint: T('Falta a partícula do verbo.'), explanation: T('A partícula se solta e fecha a frase.') },
    { kind: 'choose', prompt: T('Que verbo se procura no dicionário para «Er kommt heute zurück»?'), options: [T('kommen'), T('ankommen'), T('zurückkommen')], answer: 2, explanation: T('{zurück} no fim pertence ao verbo: «ele volta hoje».') },
    { kind: 'match', prompt: T('Ligue o verbo ao sentido.'), pairs: [{ a: 'aufstehen', b: T('levantar-se') }, { a: 'ankommen', b: T('chegar') }, { a: 'einschlafen', b: T('adormecer') }, { a: 'zumachen', b: T('fechar') }], answer: [0, 1, 2, 3], explanation: T('{ein} em {einschlafen} marca a entrada no sono; {zu} em {zumachen} marca o fechar.') },
  ],
};
