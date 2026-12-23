import { C, T, V } from '../shared.mts';

export default {
  id: 20,
  title: T('As frases com si'),
  subtitle: T('si, nisi; si fuisses hic'),
  section: T('Particípios, gerúndio e condição'),
  bibleRef: ['ROM.8.31', 'JHN.14.23', 'JHN.14.28', 'JHN.11.21'],
  body: C(`A condição começa com {si} «se» ou com {nisi} «se não, a não ser que». O modo do verbo diz se ela é real ou imaginada.

## Condição real

Usa o indicativo: {Si credis, salvus es} «se crês, estás salvo». Para o futuro, o latim marca bem a ordem: {Si credideris, videbis} é «se creres, verás». {credideris} é futuro perfeito, «se tiveres crido».

## Irreal no presente

A condição não se cumpre agora. Usa-se o imperfeito do subjuntivo nas duas partes: {Si venires, gauderem} «se viesses, eu me alegraria». Essa forma é o infinitivo com o final da pessoa: {venire}, {venirem}; {esse}, {essem}.

## Irreal no passado

Usa-se o mais-que-perfeito do subjuntivo: {Si venisses, te vidissem} «se tivesses vindo, eu te teria visto». É o infinitivo perfeito com o final: {venisse}, {venissem}; {fuisse}, {fuissem}.

## Si quis

Depois de {si}, «alguém» costuma ser {quis}: {si quis venit} «se alguém vem».`),
  vocab: [
    V('si', 'si', 'se'),
    V('nisi', 'nisi', 'se não, a não ser que'),
    V('quis', 'quis', 'alguém (depois de si); quem?'),
    V('gaudeo', 'gaudeo', 'alegrar-se (inf. gaudere)'),
    V('servo', 'servo', 'guardar (inf. servare)'),
    V('sermo', 'sermo', 'palavra, discurso (m., gen. sermonis)'),
    V('contra', 'contra', 'contra (+ acusativo)'),
    V('pro', 'pro', 'por, a favor de (+ ablativo)'),
    V('salvus', 'salvus', 'salvo'),
    V('fuisses', 'sum', 'tivesses estado'),
  ],
  rules: [
    { n: '1', text: T('Real: indicativo.') },
    { n: '2', text: T('Irreal agora: imperfeito do subjuntivo, infinitivo + final.') },
    { n: '3', text: T('Irreal no passado: mais-que-perfeito do subjuntivo, infinitivo perfeito + final.') },
  ],
  notes: [
    { label: T('A mesma forma nas duas partes'), text: T('Em português dizemos «se viesses, eu me alegraria», com dois modos diferentes. O latim repete o subjuntivo: {venires}, {gauderem}.') },
  ],
  examples: [
    { text: 'si Deus pro nobis, quis contra nos?', gloss: T('Se Deus é por nós, quem será contra nós?') },
    { text: 'Si quis diligit me, sermonem meum servabit', gloss: T('Se alguém me ama, guardará a minha palavra.') },
    { text: 'Si diligeretis me, gauderetis', gloss: T('Se me amásseis, vos alegraríeis.') },
    { text: 'Domine, si fuisses hic, frater meus non fuisset mortuus', gloss: T('Senhor, se tivesses estado aqui, meu irmão não teria morrido.') },
  ],
  tables: [
    { caption: T('Os subjuntivos da irrealidade'), head: [T('Pessoa'), T('Imperfeito de amo'), T('Imperfeito de sum'), T('Mais-que-perfeito de amo'), T('Mais-que-perfeito de sum')], rows: [[T('eu'), 'amarem', 'essem', 'amavissem', 'fuissem'], [T('tu'), 'amares', 'esses', 'amavisses', 'fuisses'], [T('ele, ela'), 'amaret', 'esset', 'amavisset', 'fuisset'], [T('nós'), 'amaremus', 'essemus', 'amavissemus', 'fuissemus'], [T('vós, vocês'), 'amaretis', 'essetis', 'amavissetis', 'fuissetis'], [T('eles, elas'), 'amarent', 'essent', 'amavissent', 'fuissent']] },
  ],
  exercise: { kind: 'choose', prompt: T('{Si venisses, vidisses} é:'), options: [T('se vens, vês'), T('se vieres, verás'), T('se tivesses vindo, terias visto')], answer: 2, explanation: T('{-isse-} com o final da pessoa é o mais-que-perfeito do subjuntivo, irreal no passado.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete: «Si hic ___, gauderem» («se estivesses aqui, eu me alegraria»; use {sum}).'), answer: 'esses', hint: T('Imperfeito do subjuntivo, segunda pessoa do singular.'), explanation: T('O imperfeito do subjuntivo é o infinitivo de {sum} mais o final {-s}.') },
    { kind: 'choose', prompt: T('Em {Si diligeretis me, gauderetis}, a condição é:'), options: [T('real no presente'), T('irreal no passado'), T('irreal no presente')], answer: 2, explanation: T('As duas formas são o imperfeito do subjuntivo: infinitivo mais {-tis}.') },
    { kind: 'match', prompt: T('Ligue o latim ao sentido.'), pairs: [{ a: 'si venis', b: T('se vens agora') }, { a: 'si veneris', b: T('se vieres amanhã') }, { a: 'si venires', b: T('se viesses') }, { a: 'si venisses', b: T('se tivesses vindo') }], answer: [0, 1, 2, 3], explanation: T('Indicativo para o real, com futuro perfeito para o que virá; subjuntivo para o irreal.') },
  ],
};
