import { C, T, V } from '../shared.mts';

export default {
  id: 26,
  title: T('O futuro'),
  subtitle: T('ich werde bleiben; morgen komme ich'),
  section: T('Os verbos'),
  bibleRef: ['PSA.23.6', 'LUK.23.43', 'REV.21.3'],
  body: C(`O futuro se forma com {werden} no presente e o infinitivo no fim: {Er wird bei ihnen wohnen} «ele habitará com eles».

## O presente basta

Se uma palavra já indica o tempo, o alemão fica com o presente: {Morgen komme ich} «amanhã eu venho». {werden} aparece mais em promessas, previsões e textos solenes, e por isso é frequente na Bíblia.

## Uma suposição

{werden} com {wohl} «provavelmente» pode falar do presente: {Er wird wohl schlafen} «ele deve estar dormindo».

## Três usos de werden

Sozinho, é «tornar-se»: {Es wird Nacht}. Com infinitivo, é futuro: {Es wird regnen} «vai chover». Com particípio, é passiva, tema da próxima lição. Olhe o fim da frase para saber qual é.

## wollen não é futuro

{Ich will gehen} é «quero ir»: fala da vontade, não do tempo. Na Bíblia de 1912, porém, {ich will} aparece em promessas, onde a vontade de quem fala já garante o que virá: {ich will euch erquicken} «eu vos darei alívio».`),
  vocab: [
    V('regnen', 'regnen', 'chover'),
    V('wohl', 'wohl', 'provavelmente; bem'),
    V('erquicken', 'erquicken', 'reanimar, dar alívio'),
    V('das Paradies', 'Paradies', 'paraíso'),
    V('immerdar', 'immerdar', 'para sempre (antigo)'),
    V('das Volk', 'Volk', 'povo'),
    V('die Träne', 'Träne', 'lágrima'),
    V('der Tod', 'Tod', 'morte'),
    V('versprechen', 'versprechen', 'prometer'),
  ],
  rules: [
    { n: '1', text: T('Futuro: {werden} em segundo lugar + infinitivo no fim.') },
    { n: '2', text: T('Com {morgen}, {bald} e palavras assim, o presente costuma bastar.') },
    { n: '3', text: T('{ich will} é «quero»; {ich werde} forma o futuro.') },
  ],
  notes: [
    { label: T('mir wird nichts mangeln'), text: T('No Salmo 23:1, o sujeito é {nichts} «nada», e {mir} é dativo: «a mim nada faltará». {wird} concorda com {nichts}.') },
  ],
  examples: [
    { text: 'und ich werde bleiben im Hause des HERRN immerdar', gloss: T('E permanecerei na casa do Senhor para sempre.') },
    { text: 'Heute wirst du mit mir im Paradiese sein.', gloss: T('Hoje estarás comigo no paraíso.') },
    { text: 'und er wird bei ihnen wohnen, und sie werden sein Volk sein', gloss: T('E ele habitará com eles, e eles serão o seu povo.') },
    { text: 'Morgen regnet es.', gloss: T('Amanhã chove.') },
  ],
  tables: [
    { caption: T('Três usos de werden'), head: [T('Com'), T('Exemplo'), T('Sentido')], rows: [[T('nome ou adjetivo'), 'Es wird Nacht.', T('anoitece')], [T('infinitivo'), 'Er wird kommen.', T('ele virá')], [T('particípio'), 'Er wird geliebt.', T('ele é amado')]] },
  ],
  exercise: { kind: 'choose', prompt: T('«Ele virá amanhã» é:'), options: [T('Er wird morgen kommt.'), T('Er werdet morgen kommen.'), T('Er wird morgen kommen.')], answer: 2, explanation: T('{er wird} mais o infinitivo {kommen} no fim.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete com {werden}: «Du ___ mit mir im Paradies sein» («Tu estarás comigo no paraíso»).'), answer: 'wirst', hint: T('Presente com {du}; a vogal muda.'), explanation: T('{du wirst} mais {sein} no fim forma o futuro.') },
    { kind: 'choose', prompt: T('«Ich will gehen» hoje quer dizer:'), options: [T('Irei amanhã'), T('Tenho de ir'), T('Quero ir')], answer: 2, explanation: T('{will} vem de {wollen} «querer». O futuro seria {ich werde gehen}.') },
    { kind: 'match', prompt: T('Ligue a frase ao que o verbo exprime.'), pairs: [{ a: 'Es wird Nacht.', b: T('mudança') }, { a: 'Es wird regnen.', b: T('futuro') }, { a: 'Er wird wohl schlafen.', b: T('suposição') }, { a: 'Er will schlafen.', b: T('vontade') }], answer: [0, 1, 2, 3], explanation: T('{wohl} transforma a previsão em suposição sobre agora.') },
  ],
};
