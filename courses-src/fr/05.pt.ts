import { C, T, V } from '../shared.mts';

export default {
  id: 5,
  title: T('Nomes de pessoas e o «de»'),
  subtitle: T('le roi, la reine; le Fils de Dieu'),
  section: T('O nome'),
  bibleRef: ['LUK.1.38', 'JHN.4.18', 'JHN.20.17'],
  body: C(`Quando o nome fala de gente, o gênero segue quase sempre o sexo da pessoa.

## Pares diferentes

{le père} e {la mère} «mãe», {le frère} e {la sœur}, {le fils} e {la fille} «filha», {le roi} e {la reine} «rainha». {femme} é «mulher» e também «esposa»; {mari} é «marido».

## Pares com a mesma raiz

Muitas vezes basta acrescentar {-e}: {ami}, {amie}. Outros mudam o final:

{-er} dá {-ère}: {berger}, {bergère} «pastora de ovelhas». {-eur} dá muitas vezes {-euse}: {danseur}, {danseuse}. {-teur} dá muitas vezes {-trice}: {créateur}, {créatrice}. {serviteur} «servo» tem um par próprio, {servante}.

## Uma forma só

Em {disciple} «discípulo» e {enfant}, o artigo decide: {le disciple}, {la disciple}.

## De quem é

Para dizer a quem algo pertence, usa-se {de}: {le Fils de Dieu} «o Filho de Deus», {la maison du roi} «a casa do rei». Lembre: {de} + {le} dá {du}.`),
  vocab: [
    V('mère', 'mère', 'mãe'),
    V('fille', 'fille', 'filha, menina'),
    V('reine', 'reine', 'rainha'),
    V('mari', 'mari', 'marido'),
    V('berger', 'berger', 'pastor de ovelhas'),
    V('serviteur', 'serviteur', 'servo'),
    V('servante', 'servante', 'serva'),
    V('disciple', 'disciple', 'discípulo'),
    V('maison', 'maison', 'casa'),
    V('Dieu', 'Dieu', 'Deus'),
    V('Seigneur', 'seigneur', 'Senhor'),
  ],
  rules: [
    { n: '1', text: T('Feminino mais comum: masculino + {-e}.') },
    { n: '2', text: T('{-er} dá {-ère}; {-eur} dá muitas vezes {-euse}; {-teur} dá muitas vezes {-trice}.') },
    { n: '3', text: T('Posse: coisa + {de} + dono.') },
  ],
  notes: [
    { label: T('O som de femme'), text: T('{femme} se lê «fam»: o primeiro {e} soa «a». {fille} se lê «fiy», sem som de {l}.') },
  ],
  examples: [
    { text: 'Je suis la servante du Seigneur', gloss: T('Eu sou a serva do Senhor.') },
    { text: 'je monte vers mon Père et votre Père', gloss: T('Subo para meu Pai e vosso Pai.') },
    { text: 'La reine est la mère du roi.', gloss: T('A rainha é a mãe do rei.') },
  ],
  tables: [
    { caption: T('Pares de pessoas'), head: [T('Masculino'), T('Feminino'), T('Sentido')], rows: [['ami', 'amie', T('amigo, amiga')], ['berger', 'bergère', T('pastor, pastora')], ['danseur', 'danseuse', T('dançarino, dançarina')], ['créateur', 'créatrice', T('criador, criadora')], ['serviteur', 'servante', T('servo, serva')]] },
  ],
  exercise: { kind: 'choose', prompt: T('O feminino de {berger} é:'), options: [T('bergeuse'), T('bergertrice'), T('bergère')], answer: 2, explanation: T('Os nomes em {-er} fazem o feminino em {-ère}.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete: «le roi et la ___» («o rei e a rainha»).'), answer: 'reine', hint: T('O par tem uma forma própria.'), explanation: T('{roi} e {reine} não se formam um do outro pela regra do {-e}.') },
    { kind: 'choose', prompt: T('«A casa do rei» é:'), options: [T('la maison de le roi'), T('la maison de la roi'), T('la maison du roi')], answer: 2, explanation: T('{roi} é masculino, e {de} + {le} dá {du}.') },
    { kind: 'match', prompt: T('Ligue o masculino ao feminino.'), pairs: [{ a: 'père', b: 'mère' }, { a: 'frère', b: 'sœur' }, { a: 'fils', b: 'fille' }, { a: 'serviteur', b: 'servante' }], answer: [0, 1, 2, 3], explanation: T('São pares da família e da casa, e cada um se aprende junto.') },
  ],
};
