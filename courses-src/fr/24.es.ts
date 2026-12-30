import { C, T, V } from '../shared.mts';

export default {
  id: 24,
  title: T('Los verbos y sus preposiciones'),
  subtitle: T('croire en, penser à, parler de'),
  section: T('Las preposiciones'),
  bibleRef: ['JHN.14.1', 'MRK.4.41', 'LUK.10.39', 'LUK.15.14'],
  body: C(`Cada verbo elige su preposición, y no siempre es la del español. Aprende el verbo junto con ella.

## Con à

{penser à} «pensar en», {répondre à} «responder a», {obéir à} «obedecer a», {parler à} «hablar con».

## Con de

{parler de} «hablar de», {avoir besoin de} «necesitar», {se souvenir de} «acordarse de».

## Con en

{croire en Dieu} «creer en Dios». En cambio, {croire quelqu’un}, sin preposición, es creer lo que la persona dice.

## Sin preposición

{écouter la parole} «escuchar la palabra», {chercher}, {attendre} «esperar», {regarder} «mirar». Con personas tampoco se pone «a»: {je cherche Pierre} «busco a Pedro». En cambio, {entrer} pide {dans}: {entrer dans la maison}.

## Ante infinitivo

Unos enlazan con {à}: {commencer à lire} «empezar a leer», {apprendre à}, {aider à}. Otros, con {de}: {essayer de lire} «intentar leer», {demander de}, {finir de}.

{demander} tiene los dos objetos: {il demande à Pierre de venir} «él le pide a Pedro que venga».`),
  vocab: [
    V('obéir', 'obéir', 'obedecer'),
    V('attendre', 'attendre', 'esperar'),
    V('regarder', 'regarder', 'mirar'),
    V('commencer', 'commencer', 'empezar'),
    V('apprendre', 'apprendre', 'aprender'),
    V('essayer', 'essayer', 'intentar'),
    V('besoin', 'besoin', 'necesidad'),
    V('se souvenir', 'souvenir', 'acordarse'),
    V('vent', 'vent', 'viento'),
    V('aider', 'aider', 'ayudar'),
  ],
  rules: [
    { n: '1', text: T('{penser à}, {répondre à}, {obéir à}; {parler de}, {avoir besoin de}.') },
    { n: '2', text: T('{écouter}, {attendre}, {chercher}, {regarder}: objeto directo, sin preposición.') },
    { n: '3', text: T('{commencer à}, {aider à}, {essayer de}, {demander de} + infinitivo.') },
  ],
  notes: [
    { label: T('Tu me manques'), text: T('«Te echo de menos» se dice al revés: {tu me manques}, literalmente «tú me faltas». Quien falta es el sujeto.') },
  ],
  examples: [
    { text: 'Croyez en Dieu, et croyez en moi', gloss: T('Creed en Dios, y creed en mí.') },
    { text: 'à qui obéissent même le vent et la mer', gloss: T('A quien obedecen hasta el viento y el mar.') },
    { text: 'écoutait sa parole', gloss: T('Escuchaba su palabra.') },
    { text: 'il commença à se trouver dans le besoin', gloss: T('Él empezó a pasar necesidad.') },
  ],
  tables: [
    { caption: T('El verbo y lo que le sigue'), head: [T('Verbo'), T('Le sigue'), T('Ejemplo')], rows: [['penser', 'à', 'je pense à Marie'], ['parler', 'à, de', 'je parle à Marie de Pierre'], ['croire', 'en', 'je crois en Dieu'], ['écouter', T('nada'), 'j’écoute la parole'], ['commencer', T('à + infinitivo'), 'je commence à lire'], ['essayer', T('de + infinitivo'), 'j’essaie de lire']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Espero a Pablo» es:'), options: [T('J’attends Paul'), T('J’attends à Paul'), T('J’attends pour Paul')], answer: 0, explanation: T('{attendre} lleva objeto directo: no hay preposición.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa: «J’essaie ___ lire» («intento leer»).'), answer: 'de', hint: T('Es la misma preposición de {demander} ante infinitivo.'), explanation: T('{essayer} se une al infinitivo con {de}; {commencer}, con {à}.') },
    { kind: 'choose', prompt: T('{Tu me manques} quiere decir:'), options: [T('te echo de menos'), T('me echas de menos'), T('me olvidas')], answer: 0, explanation: T('El sujeto, {tu}, es la persona ausente; {me} es quien lo siente.') },
    { kind: 'match', prompt: T('Une el comienzo con el final de la frase.'), pairs: [{ a: 'je réponds', b: 'à Pierre' }, { a: 'j’entre', b: 'dans la maison' }, { a: 'j’essaie', b: 'de comprendre' }, { a: 'je cherche', b: 'la vérité' }], answer: [0, 1, 2, 3], explanation: T('Cada verbo tiene su enlace: {à}, {dans}, {de} o ninguno.') },
  ],
};
