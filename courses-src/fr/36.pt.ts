import { C, T, V } from '../shared.mts';

export default {
  id: 36,
  title: T('Leitura: o Salmo 23'),
  subtitle: T('L’Éternel est mon berger'),
  section: T('Leituras'),
  bibleRef: ['PSA.23.1-6'],
  body: C(`O salmo é quase todo no presente. O que muda é a pessoa: primeiro se fala de Deus, depois se fala com ele.

## Falar dele (v. 1-3)

{L’Éternel est mon berger: je ne manquerai de rien}. {manquer de} é «ter falta de», no futuro; {rien} fecha a negação aberta por {ne}.

{Il me fait reposer}: {faire} + infinitivo é «fazer com que alguém faça». {Il me dirige}, {Il restaure}, {Il me conduit}: tudo na terceira pessoa. {paisibles} concorda com {eaux}, no plural.

## Falar com ele (v. 4-5)

No meio do versículo 4, {il} vira {tu}: {car tu es avec moi}. {je ne crains aucun mal}: {aucun} também dispensa {pas}. {Ta houlette et ton bâton me rassurent}: dois sujeitos, verbo no plural. {ta} e {ton} seguem o gênero de cada nome.

{Tu oins d’huile ma tête}: {oindre} «ungir» é hoje uma palavra rara, da linguagem religiosa.

## Olhar adiante (v. 6)

Volta o futuro: {m’accompagneront}, plural por causa de {le bonheur et la grâce}, e {j’habiterai}. O último pedaço, {Jusqu’à la fin de mes jours}, fecha o salmo com o tempo de uma vida.`),
  vocab: [
    V('manquer', 'manquer', 'faltar, ter falta'),
    V('reposer', 'reposer', 'repousar'),
    V('pâturage', 'pâturage', 'pasto'),
    V('conduire', 'conduire', 'conduzir'),
    V('ombre', 'ombre', 'sombra'),
    V('houlette', 'houlette', 'cajado de pastor'),
    V('rassurer', 'rassurer', 'tranquilizar'),
    V('huile', 'huile', 'óleo, azeite'),
    V('coupe', 'coupe', 'taça'),
    V('déborder', 'déborder', 'transbordar'),
    V('accompagner', 'accompagner', 'acompanhar'),
    V('bonheur', 'bonheur', 'felicidade, bem'),
  ],
  rules: [
    { n: '1', text: T('{ne} … {rien} e {ne} … {aucun}: negação completa, sem {pas}.') },
    { n: '2', text: T('{faire} + infinitivo: fazer com que outro aja.') },
    { n: '3', text: T('Dois sujeitos unidos por {et}: verbo no plural.') },
  ],
  notes: [
    { label: T('L’Éternel'), text: T('Onde muitas Bíblias dizem «o Senhor», a Segond usa {l’Éternel} para o nome de Deus no Antigo Testamento. É o adjetivo {éternel} usado como nome, com artigo e maiúscula.') },
  ],
  examples: [
    { text: 'je ne manquerai de rien', gloss: T('Não terei falta de nada.') },
    { text: 'Il me fait reposer dans de verts pâturages', gloss: T('Ele me faz repousar em verdes pastos.') },
    { text: 'Je ne crains aucun mal, car tu es avec moi', gloss: T('Não temo mal nenhum, porque tu estás comigo.') },
    { text: 'Tu oins d’huile ma tête, Et ma coupe déborde', gloss: T('Unges de óleo a minha cabeça, e a minha taça transborda.') },
  ],
  tables: [
    { caption: T('As pessoas do salmo'), head: [T('Versículos'), T('Deus é'), T('Verbos')], rows: [['1-3', 'il', 'est, fait, dirige, restaure, conduit'], ['4-5', 'tu', 'es, dresses, oins']] },
  ],
  exercise: { kind: 'choose', prompt: T('Onde o salmo passa a falar com Deus?'), options: [T('no versículo 4'), T('no versículo 2'), T('no versículo 6')], answer: 0, explanation: T('{car tu es avec moi}: ali aparece o primeiro {tu}.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete: «je ne manquerai de ___» («não terei falta de nada»).'), answer: 'rien', hint: T('O contrário de {quelque chose}.'), explanation: T('{ne} … {rien} forma a negação sem {pas}.') },
    { kind: 'choose', prompt: T('Por que {rassurent} está no plural?'), options: [T('tem dois sujeitos, {houlette} e {bâton}'), T('{me} é plural'), T('{houlette} é plural')], answer: 0, explanation: T('{ta houlette et ton bâton} são duas coisas no singular; juntas, pedem verbo no plural.') },
    { kind: 'match', prompt: T('Ligue o verbo ao que o completa no salmo.'), pairs: [{ a: 'Il restaure', b: 'mon âme' }, { a: 'Tu dresses', b: 'une table' }, { a: 'J’habiterai', b: 'dans la maison de l’Éternel' }, { a: 'Je ne crains', b: 'aucun mal' }], answer: [0, 1, 2, 3], explanation: T('O primeiro verbo é de {il}, o segundo de {tu}, e os dois últimos de {je}.') },
  ],
};
