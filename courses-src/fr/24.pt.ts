import { C, T, V } from '../shared.mts';

export default {
  id: 24,
  title: T('Verbos e suas preposições'),
  subtitle: T('croire en, penser à, parler de'),
  section: T('As preposições'),
  bibleRef: ['JHN.14.1', 'MRK.4.41', 'LUK.10.39', 'LUK.15.14'],
  body: C(`Cada verbo escolhe a sua preposição, e nem sempre é a do português. Aprenda o verbo junto com ela.

## Com à

{penser à} «pensar em», {répondre à} «responder a», {obéir à} «obedecer a», {parler à} «falar com».

## Com de

{parler de} «falar de», {avoir besoin de} «precisar de», {se souvenir de} «lembrar-se de».

## Com en

{croire en Dieu} «crer em Deus». Já {croire quelqu’un}, sem preposição, é acreditar no que a pessoa diz.

## Sem preposição

{écouter la parole} «escutar a palavra», {chercher}, {attendre} «esperar», {regarder} «olhar». Ao contrário, {entrer} pede {dans}: {entrer dans la maison}.

## Antes de infinitivo

Alguns ligam com {à}: {commencer à lire} «começar a ler», {apprendre à}, {aider à}. Outros, com {de}: {essayer de lire} «tentar ler», {demander de}, {finir de}.

{demander} tem os dois objetos: {il demande à Pierre de venir} «ele pede a Pedro que venha».`),
  vocab: [
    V('obéir', 'obéir', 'obedecer'),
    V('attendre', 'attendre', 'esperar'),
    V('regarder', 'regarder', 'olhar'),
    V('commencer', 'commencer', 'começar'),
    V('apprendre', 'apprendre', 'aprender'),
    V('essayer', 'essayer', 'tentar'),
    V('besoin', 'besoin', 'necessidade'),
    V('se souvenir', 'souvenir', 'lembrar-se'),
    V('vent', 'vent', 'vento'),
    V('aider', 'aider', 'ajudar'),
  ],
  rules: [
    { n: '1', text: T('{penser à}, {répondre à}, {obéir à}; {parler de}, {avoir besoin de}.') },
    { n: '2', text: T('{écouter}, {attendre}, {chercher}, {regarder}: objeto direto, sem preposição.') },
    { n: '3', text: T('{commencer à}, {aider à}, {essayer de}, {demander de} + infinitivo.') },
  ],
  notes: [
    { label: T('Tu me manques'), text: T('«Sinto tua falta» se diz ao contrário: {tu me manques}, ao pé da letra «tu me faltas». Quem falta é o sujeito.') },
  ],
  examples: [
    { text: 'Croyez en Dieu, et croyez en moi', gloss: T('Crede em Deus, e crede em mim.') },
    { text: 'à qui obéissent même le vent et la mer', gloss: T('A quem obedecem até o vento e o mar.') },
    { text: 'écoutait sa parole', gloss: T('Escutava a sua palavra.') },
    { text: 'il commença à se trouver dans le besoin', gloss: T('Ele começou a passar necessidade.') },
  ],
  tables: [
    { caption: T('O verbo e o que o segue'), head: [T('Verbo'), T('Segue'), T('Exemplo')], rows: [['penser', 'à', 'je pense à Marie'], ['parler', 'à, de', 'je parle à Marie de Pierre'], ['croire', 'en', 'je crois en Dieu'], ['écouter', T('nada'), 'j’écoute la parole'], ['commencer', T('à + infinitivo'), 'je commence à lire'], ['essayer', T('de + infinitivo'), 'j’essaie de lire']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Espero Paulo» é:'), options: [T('J’attends Paul'), T('J’attends à Paul'), T('J’attends pour Paul')], answer: 0, explanation: T('{attendre} leva objeto direto: não há preposição.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete: «J’essaie ___ lire» («tento ler»).'), answer: 'de', hint: T('É a mesma preposição de {demander} antes de infinitivo.'), explanation: T('{essayer} se liga ao infinitivo com {de}; {commencer}, com {à}.') },
    { kind: 'choose', prompt: T('{Tu me manques} quer dizer:'), options: [T('sinto tua falta'), T('tu sentes minha falta'), T('tu me esqueces')], answer: 0, explanation: T('O sujeito, {tu}, é a pessoa ausente; {me} é quem sente.') },
    { kind: 'match', prompt: T('Ligue o começo ao fim da frase.'), pairs: [{ a: 'je réponds', b: 'à Pierre' }, { a: 'j’entre', b: 'dans la maison' }, { a: 'j’essaie', b: 'de comprendre' }, { a: 'je cherche', b: 'la vérité' }], answer: [0, 1, 2, 3], explanation: T('Cada verbo tem sua ligação: {à}, {dans}, {de} ou nenhuma.') },
  ],
};
