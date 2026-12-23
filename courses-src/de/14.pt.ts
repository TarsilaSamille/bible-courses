import { C, T, V } from '../shared.mts';

export default {
  id: 14,
  title: T('As terminações do adjetivo'),
  subtitle: T('der gute Hirte, ein neues Herz'),
  section: T('Adjetivos e advérbios'),
  bibleRef: ['REV.21.1', 'LUK.1.35', 'JHN.15.1'],
  body: C(`Depois de {sein}, o adjetivo não muda: {Der Mann ist gut}, {die Frau ist gut}, {die Kinder sind gut}. Antes do nome, ele ganha terminação.

## A ideia

Alguém precisa mostrar o gênero e o caso. Se o artigo já mostra, o adjetivo descansa em {-e} ou {-en}. Se o artigo não mostra, o adjetivo faz o serviço.

## Depois de der, die, das

No sujeito singular, {-e}: {der gute Hirte} «o bom pastor», {die neue Erde} «a nova terra», {das neue Herz} «o novo coração». O feminino e o neutro ficam iguais no objeto direto. Em todo o resto, {-en}: {den guten Hirten}, {die guten Hirten}.

## Depois de ein, mein, kein

{ein} não mostra se é masculino ou neutro. Por isso o adjetivo mostra: {ein guter Hirte}, {ein neues Herz}. O resto é igual: {eine neue Erde}, {einen neuen Himmel}.

## Sem artigo

O adjetivo toma a terminação do artigo que falta: {das} dá {-es} em {lebendiges Wasser} «água viva», {der} dá {-er} em {guter Wein} «bom vinho».`),
  vocab: [
    V('heilig', 'heilig', 'santo'),
    V('lebendig', 'lebendig', 'vivo'),
    V('recht', 'recht', 'certo, verdadeiro'),
    V('alt', 'alt', 'velho'),
    V('jung', 'jung', 'jovem'),
    V('klein', 'klein', 'pequeno'),
    V('der Geist', 'Geist', 'espírito'),
    V('wahr', 'wahr', 'verdadeiro'),
    V('erste', 'erste', 'primeiro'),
    V('rein', 'rein', 'puro, limpo'),
  ],
  rules: [
    { n: '1', text: T('Depois de {sein}, o adjetivo fica sem terminação.') },
    { n: '2', text: T('Depois do artigo definido: {-e} no sujeito singular e no objeto direto feminino e neutro; {-en} em todo o resto.') },
    { n: '3', text: T('Depois de {ein}, no sujeito: {-er} masculino, {-es} neutro, {-e} feminino.') },
  ],
  notes: [
    { label: T('Plural'), text: T('Com artigo definido ou possessivo, o plural usa {-en}: {die guten Werke}, {meine guten Werke}. Sem artigo usa {-e}: {gute Werke} «boas obras».') },
  ],
  examples: [
    { text: 'Und ich sah einen neuen Himmel und eine neue Erde', gloss: T('E vi um novo céu e uma nova terra.') },
    { text: 'Der heilige Geist wird über dich kommen', gloss: T('O Espírito Santo virá sobre ti.') },
    { text: 'Ich bin der rechte Weinstock', gloss: T('Eu sou a videira verdadeira.') },
    { text: 'Ein kleines Kind schläft.', gloss: T('Uma criança pequena dorme.') },
  ],
  tables: [
    { caption: T('Depois de der e depois de ein'), head: [T('Papel'), 'Masc.', 'Fem.', T('Neutro'), 'Plural'], rows: [[T('sujeito, com der'), 'der neue', 'die neue', 'das neue', 'die neuen'], [T('sujeito, com ein'), 'ein neuer', 'eine neue', 'ein neues', 'keine neuen'], [T('objeto direto, com der'), 'den neuen', 'die neue', 'das neue', 'die neuen'], [T('objeto direto, com ein'), 'einen neuen', 'eine neue', 'ein neues', 'keine neuen'], [T('dativo, com der'), 'dem neuen', 'der neuen', 'dem neuen', 'den neuen'], [T('dativo, com ein'), 'einem neuen', 'einer neuen', 'einem neuen', 'keinen neuen']] },
    { caption: T('Sem artigo'), head: [T('Papel'), 'Masc.', 'Fem.', T('Neutro'), 'Plural'], rows: [[T('sujeito'), 'guter Wein', 'reine Liebe', 'reines Wasser', 'gute Werke'], [T('objeto direto'), 'guten Wein', 'reine Liebe', 'reines Wasser', 'gute Werke'], [T('dativo'), 'gutem Wein', 'reiner Liebe', 'reinem Wasser', 'guten Werken']] },
  ],
  exercise: { kind: 'choose', prompt: T('«O bom pastor», como sujeito, é:'), options: [T('der guter Hirte'), T('der guten Hirte'), T('der gute Hirte')], answer: 2, explanation: T('{der} já mostra o masculino, então o adjetivo fica em {-e}.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete com {neu}: «Ich sehe einen ___ Himmel» («Vejo um novo céu»).'), answer: 'neuen', hint: T('Objeto direto masculino.'), explanation: T('No objeto direto masculino, o adjetivo termina em {-en}.') },
    { kind: 'choose', prompt: T('«Uma criança pequena» é:'), options: [T('ein kleine Kind'), T('ein kleiner Kind'), T('ein kleines Kind')], answer: 2, explanation: T('{ein} não mostra que {Kind} é neutro; o {-es} do adjetivo mostra.') },
    { kind: 'match', prompt: T('Ligue o começo ao nome que cabe.'), pairs: [{ a: 'ein neuer', b: 'Tag' }, { a: 'eine neue', b: 'Erde' }, { a: 'ein neues', b: 'Herz' }, { a: 'die neuen', b: 'Kinder' }], answer: [0, 1, 2, 3], explanation: T('{-er} é masculino, {-e} feminino, {-es} neutro, e {die} com {-en} é plural.') },
  ],
};
