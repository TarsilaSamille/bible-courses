import { C, T, V } from '../shared.mts';

export default {
  id: 15,
  title: T('Plurais irregulares e o ’s'),
  subtitle: T('man, men; child, children; the man\'s son'),
  section: T('O nome e o artigo'),
  bibleRef: ['MRK.10.14', 'PSA.119.105', 'JHN.21.16'],
  body: C(`Alguns nomes muito antigos não formam o plural com {-s}.

## Muda a vogal

{man}, {men} «homens»; {woman}, {women} «mulheres»; {foot}, {feet} «pés»; {tooth}, {teeth} «dentes». O resto da palavra fica igual. Em {women}, a primeira vogal soa como «i» curto.

## Final -en

{child}, {children} «filhos, crianças»; {ox}, {oxen} «bois».

## Não muda

{sheep} «ovelha, ovelhas», {fish} «peixe, peixes», {series} «série, séries». O verbo mostra o número: {the sheep is here}, {the sheep are here}.

## De f para ves

{loaf}, {loaves}; {life}, {lives} «vidas»; {wife}, {wives} «esposas»; {leaf}, {leaves} «folhas». Nem todos mudam: {belief}, {beliefs} «crenças».

## A posse com ’s

Para dizer de quem é, põe-se {'s} depois do dono: {the man's son} «o filho do homem». O dono vem antes, e a coisa perde o {the}.

Se o plural já termina em {s}, basta o apóstrofo: {the brothers' house} «a casa dos irmãos». Se não termina em {s}, volta o {'s}: {the children's bread} «o pão dos filhos».`),
  vocab: [
    V('men', 'man', 'homens'),
    V('women', 'woman', 'mulheres'),
    V('children', 'child', 'crianças, filhos'),
    V('feet', 'foot', 'pés'),
    V('teeth', 'tooth', 'dentes'),
    V('sheep', 'sheep', 'ovelha, ovelhas'),
    V('fish', 'fish', 'peixe, peixes'),
    V('wife', 'wife', 'esposa'),
    V('leaf', 'leaf', 'folha'),
    V('lamp', 'lamp', 'lâmpada, candeia'),
    V('feed', 'feed', 'alimentar, apascentar'),
  ],
  rules: [
    { n: '1', text: T('{man, men}; {foot, feet}; {tooth, teeth}: muda a vogal.') },
    { n: '2', text: T('{child, children}; {sheep, sheep}; {wife, wives}: aprenda o par.') },
    { n: '3', text: T('Dono + {\'s} + coisa; plural em {s}, apenas o apóstrofo.') },
  ],
  notes: [
    { label: T('fishes e brethren'), text: T('A KJV traz {two fishes}; hoje, contando peixes, o comum é {two fish}. {brethren} é um plural antigo de {brother}: hoje {brothers} «irmãos».') },
  ],
  examples: [
    { text: 'Suffer the little children to come unto me', gloss: T('Deixai vir a mim as criancinhas.') },
    { text: 'Thy word is a lamp unto my feet, and a light unto my path', gloss: T('A tua palavra é lâmpada para os meus pés e luz para o meu caminho.') },
    { text: 'Feed my sheep', gloss: T('Apascenta as minhas ovelhas.') },
    { text: 'The woman\'s sons are here.', gloss: T('Os filhos da mulher estão aqui.') },
  ],
  tables: [
    { caption: T('Plurais irregulares'), head: ['Singular', 'Plural', T('Sentido')], rows: [['man', 'men', T('homem')], ['woman', 'women', T('mulher')], ['foot', 'feet', T('pé')], ['child', 'children', T('criança')], ['wife', 'wives', T('esposa')], ['sheep', 'sheep', T('ovelha')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Qual plural está certo?'), options: [T('two children'), T('two childs'), T('two childrens')], answer: 0, explanation: T('{children} já é plural e não recebe outro {-s}.') },
  exercises: [
    { kind: 'fill', prompt: T('Ponha {foot} no plural: «He washed their ___» («Ele lavou os pés deles»).'), answer: 'feet', hint: T('Muda a vogal, sem -s.'), explanation: T('Em {foot} o plural muda {oo} para {ee}, como em {tooth}, {teeth}.') },
    { kind: 'choose', prompt: T('«A casa dos irmãos» (vários) é:'), options: [T('the brothers\' house'), T('the brother\'s house'), T('the house\'s brothers')], answer: 0, explanation: T('O plural {brothers} já termina em {s} e recebe só o apóstrofo. Com {\'s} seria um irmão só.') },
    { kind: 'match', prompt: T('Ligue o singular ao plural.'), pairs: [{ a: 'woman', b: 'women' }, { a: 'life', b: 'lives' }, { a: 'tooth', b: 'teeth' }, { a: 'ox', b: 'oxen' }], answer: [0, 1, 2, 3], explanation: T('Cada um segue um grupo: vogal que muda, {f} que vira {v}, e final {-en}.') },
  ],
};
