import { C, T, V } from '../shared.mts';

export default {
  id: 2,
  title: T('Sete verbos essenciais'),
  subtitle: T('sou, estou, tenho, vou, venho, faço, digo'),
  section: T('O verbo: forma e tempo'),
  bibleRef: ['JHN.14.5-6', 'PSA.23.4', 'MRK.4.40'],
  body: C(`{ser}, {estar}, {ter}, {ir}, {vir}, {fazer} e {dizer} são irregulares e aparecem em quase toda página.

## As pessoas

O verbo muda com quem age: {eu}, {tu}, {ele}, {nós}, {vós}, {eles}. A Almeida usa {tu} para falar com um só e {vós} para falar com vários. No Brasil de hoje, o mais comum é {você} e {vocês}, com o verbo na forma de {ele} e {eles}: {vós sois} diz o mesmo que {vocês são}.

## ser e estar

{ser} diz o que alguém é: {Deus é amor}. {estar} diz onde ou em que estado se está: {tu estás comigo}, {ele está triste}.

## ter, ir, vir

{tenho fé} «possuo fé». {vou} é o movimento para lá, {venho} é o movimento para cá: {ninguém vem ao Pai}.

## O acento que mostra o plural

{ele tem}, {eles têm}; {ele vem}, {eles vêm}. No Brasil o som é, em geral, o mesmo, e só a escrita marca o plural com acento circunflexo.

## O pronome pode faltar

O final do verbo já mostra a pessoa: {sou}, {tens}, {fazemos}. Por isso {eu} e {tu} podem faltar.`),
  vocab: [
    V('ser', 'ser', 'ter tal natureza'),
    V('estar', 'estar', 'achar-se em lugar ou estado'),
    V('ter', 'ter', 'possuir'),
    V('ir', 'ir', 'mover-se para lá'),
    V('vir', 'vir', 'mover-se para cá'),
    V('fazer', 'fazer', 'realizar, criar'),
    V('dizer', 'dizer', 'falar, afirmar'),
    V('caminho', 'caminho', 'via, estrada'),
    V('verdade', 'verdade', 'o que é real e certo'),
    V('fé', 'fé', 'confiança em Deus'),
  ],
  rules: [
    { n: '1', text: T('{ser} para o que se é; {estar} para estado e para o lugar em que alguém se acha no momento.') },
    { n: '2', text: T('{você} pede a forma de {ele}; {vocês}, a de {eles}.') },
    { n: '3', text: T('{tem}, {vem} no singular; {têm}, {vêm} no plural.') },
  ],
  notes: [
    { label: T('Duas vezes vimos'), text: T('{vimos} é «nós» do verbo {vir} no presente. A mesma forma é o passado de {ver}: em João 1.14, {vimos a sua glória} é «enxergamos».') },
  ],
  examples: [
    { text: 'Eu sou o caminho, e a verdade, e a vida.', gloss: T('Sou eu a via, a verdade e a vida.') },
    { text: 'porque tu estás comigo', gloss: T('Pois tu me acompanhas.') },
    { text: 'Ainda não tendes fé?', gloss: T('Vocês ainda não têm confiança?') },
    { text: 'nós não sabemos para onde vais', gloss: T('Não sabemos qual é o teu destino.') },
  ],
  tables: [
    { caption: T('O presente dos sete verbos'), head: [T('Verbo'), 'eu', 'tu', 'ele, você', 'nós', 'vós', 'eles, vocês'], rows: [['ser', 'sou', 'és', 'é', 'somos', 'sois', 'são'], ['estar', 'estou', 'estás', 'está', 'estamos', 'estais', 'estão'], ['ter', 'tenho', 'tens', 'tem', 'temos', 'tendes', 'têm'], ['ir', 'vou', 'vais', 'vai', 'vamos', 'ides', 'vão'], ['vir', 'venho', 'vens', 'vem', 'vimos', 'vindes', 'vêm'], ['fazer', 'faço', 'fazes', 'faz', 'fazemos', 'fazeis', 'fazem'], ['dizer', 'digo', 'dizes', 'diz', 'dizemos', 'dizeis', 'dizem']] },
  ],
  exercise: { kind: 'choose', prompt: T('{vós tendes} diz o mesmo que:'), options: [T('você tem'), T('nós temos'), T('vocês têm')], answer: 2, explanation: T('{vós} fala com vários, e hoje isso se diz com {vocês}.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete: «Nós ___ filhos de Deus» (ser, presente).'), answer: 'somos', hint: T('A pessoa é «nós».'), explanation: T('{somos} é a forma de {nós} do verbo {ser}.') },
    { kind: 'choose', prompt: T('Qual frase diz onde alguém se acha agora?'), options: [T('Ele é pastor.'), T('Ele é bom.'), T('Ele está no barco.')], answer: 2, explanation: T('O lugar de uma pessoa pede {estar}; as outras frases dizem o que ele é.') },
    { kind: 'match', prompt: T('Ligue o verbo à pessoa.'), pairs: [{ a: 'venho', b: 'eu' }, { a: 'dizes', b: 'tu' }, { a: 'vêm', b: 'eles' }, { a: 'ides', b: 'vós' }], answer: [0, 1, 2, 3], explanation: T('O final do verbo mostra quem age, mesmo sem pronome.') },
  ],
};
