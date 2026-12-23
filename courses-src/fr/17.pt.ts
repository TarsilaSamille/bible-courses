import { C, T, V } from '../shared.mts';

export default {
  id: 17,
  title: T('O passado da Bíblia: passé simple'),
  subtitle: T('il dit, il fut, il vint, ils virent'),
  section: T('Os verbos'),
  bibleRef: ['GEN.1.3', 'JHN.11.35', 'JHN.1.6', 'LUK.15.20'],
  body: C(`Na Bíblia Segond, a narração usa um passado de uma palavra só. Hoje ele vive quase só na escrita. Basta saber reconhecê-lo.

## Verbos em -er

{il parla} «ele falou», {ils parlèrent} «eles falaram». Com «eu», {je parlai}. Os finais mais frequentes são {-a} e {-èrent}.

## Os outros

Muitos têm {-it} e {-irent}: {il finit}, {ils finirent}; {il fit} «fez», {il vit} «viu», {il prit} «tomou». Outros têm {-ut} e {-urent}: {il fut} «foi», {il eut} «teve», {il put} «pôde». {venir} faz {il vint}, {ils vinrent}.

## O mesmo sentido da conversa

{Jésus pleura} seria na fala {Jésus a pleuré}: «Jesus chorou». Os dois contam um fato terminado.

## Formas de aparência dupla

{il dit} é igual no presente e no {passé simple}: o contexto decide. {il finit} também. {il vit} pode ser «viu», de {voir}, ou «vive», de {vivre}.`),
  vocab: [
    V('pleurer', 'pleurer', 'chorar'),
    V('créer', 'créer', 'criar'),
    V('vivre', 'vivre', 'viver'),
    V('prendre', 'prendre', 'tomar, pegar'),
    V('courir', 'courir', 'correr'),
    V('répondre', 'répondre', 'responder'),
    V('se lever', 'lever', 'levantar-se'),
    V('compassion', 'compassion', 'compaixão'),
    V('ému', 'ému', 'comovido'),
    V('envoyer', 'envoyer', 'enviar'),
  ],
  rules: [
    { n: '1', text: T('{-er}: {-a} para «ele», {-èrent} para «eles».') },
    { n: '2', text: T('Outros verbos: {-it}, {-irent} ou {-ut}, {-urent}.') },
    { n: '3', text: T('Na fala, {passé composé}; na narração escrita, {passé simple}.') },
  ],
  notes: [
    { label: T('Duas maneiras na mesma página'), text: T('Na Segond, o narrador diz {il se leva} «levantou-se», mas os personagens, quando falam, dizem {j’ai péché} «pequei».') },
  ],
  examples: [
    { text: 'Dieu dit: Que la lumière soit! Et la lumière fut.', gloss: T('Deus disse: Que haja luz! E houve luz.') },
    { text: 'Jésus pleura.', gloss: T('Jesus chorou.') },
    { text: 'Il y eut un homme envoyé de Dieu', gloss: T('Houve um homem enviado por Deus.') },
    { text: 'son père le vit et fut ému de compassion', gloss: T('Seu pai o viu e se encheu de compaixão.') },
  ],
  tables: [
    { caption: T('Passé simple'), head: [T('Verbo'), 'il, elle', 'ils, elles', T('Sentido, «ele»')], rows: [['parler', 'parla', 'parlèrent', T('falou')], ['être', 'fut', 'furent', T('foi')], ['avoir', 'eut', 'eurent', T('teve')], ['faire', 'fit', 'firent', T('fez')], ['voir', 'vit', 'virent', T('viu')], ['dire', 'dit', 'dirent', T('disse')], ['venir', 'vint', 'vinrent', T('veio')]] },
  ],
  exercise: { kind: 'choose', prompt: T('{fut} vem de qual verbo?'), options: [T('faire'), T('avoir'), T('être')], answer: 2, explanation: T('{il fut} é «foi». De {faire} é {fit}, de {avoir} é {eut}.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete com o {passé simple}: «Dieu ___ les cieux et la terre» (créer).'), answer: 'créa', hint: T('«Ele», verbo em -er.'), explanation: T('Nos verbos em {-er}, «ele» termina em {-a}.') },
    { kind: 'choose', prompt: T('Na conversa, {Jésus pleura} seria:'), options: [T('Jésus pleurait'), T('Jésus va pleurer'), T('Jésus a pleuré')], answer: 2, explanation: T('Um fato terminado se conta na fala com o {passé composé}.') },
    { kind: 'match', prompt: T('Ligue a forma ao infinitivo.'), pairs: [{ a: 'vint', b: 'venir' }, { a: 'virent', b: 'voir' }, { a: 'fit', b: 'faire' }, { a: 'eut', b: 'avoir' }], answer: [0, 1, 2, 3], explanation: T('São as formas de narração que mais aparecem nos Evangelhos, junto com {dit} e {fut}.') },
  ],
};
