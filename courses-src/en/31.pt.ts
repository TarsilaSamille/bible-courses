import { C, T, V } from '../shared.mts';

export default {
  id: 31,
  title: T('Leitura: a tempestade, Marcos 4:35-41'),
  subtitle: T('Peace, be still; there was a great calm'),
  section: T('Leituras'),
  bibleRef: ['MRK.4.35-41'],
  body: C(`Esta cena curta reúne quase tudo o que vimos. Leia primeiro na KJV e depois veja os pontos abaixo.

## Versículos 35 e 36

{when the even was come}: {even} é «tarde, anoitecer», e {was come} é perfeito com {be}, hoje {had come}. {he saith} é presente usado para narrar. {Let us pass over} é convite: «passemos». {had sent away} é perfeito passado: primeiro despediram a multidão, depois partiram.

## Versículos 37 e 38

{there arose a great storm}: {there} abre a frase, e o sujeito {a great storm} vem depois do verbo. {arose} é passado de {arise}. {asleep} é adjetivo, «adormecido». {carest thou not that we perish?} é hoje {don't you care that we are perishing?}.

## Versículo 39

{Peace, be still} fala ao mar com {be} na forma base: é uma ordem. {ceased} «cessou» é regular. {a great calm} leva {a} porque é algo novo na história.

## Versículos 40 e 41

{Why are ye so fearful?} já tem a ordem de hoje: {be} antes do sujeito. {What manner of man is this} é «que tipo de homem é este». Repare em {the wind and the sea obey him}: dois sujeitos, verbo no plural, e {obey} sem preposição.`),
  vocab: [
    V('storm', 'storm', 'tempestade'),
    V('wind', 'wind', 'vento'),
    V('wave', 'wave', 'onda'),
    V('sea', 'sea', 'mar'),
    V('ship', 'ship', 'barco, navio'),
    V('asleep', 'asleep', 'adormecido'),
    V('perish', 'perish', 'perecer'),
    V('arose', 'arise', 'levantou-se, surgiu'),
    V('rebuke', 'rebuke', 'repreender'),
    V('calm', 'calm', 'calmaria'),
    V('fearful', 'fearful', 'medroso'),
    V('still', 'still', 'quieto'),
  ],
  rules: [
    { n: '1', text: T('{was come} na KJV é hoje {had come}.') },
    { n: '2', text: T('{there} + verbo + sujeito apresenta algo novo na cena.') },
    { n: '3', text: T('Dois sujeitos com {and} pedem verbo no plural: {the wind and the sea obey}.') },
  ],
  notes: [
    { label: T('Dois sentidos de still'), text: T('Em {be still}, {still} é adjetivo: «quieto». Em {he is still here}, é advérbio: «ainda». O contexto decide.') },
  ],
  examples: [
    { text: 'And there arose a great storm of wind, and the waves beat into the ship', gloss: T('E levantou-se uma grande tempestade de vento, e as ondas se lançavam para dentro do barco.') },
    { text: 'Master, carest thou not that we perish?', gloss: T('Mestre, não te importa que pereçamos?') },
    { text: 'And the wind ceased, and there was a great calm', gloss: T('E o vento cessou, e houve grande calmaria.') },
    { text: 'What manner of man is this, that even the wind and the sea obey him?', gloss: T('Que tipo de homem é este, que até o vento e o mar lhe obedecem?') },
  ],
  tables: [
    { caption: T('Da KJV ao inglês de hoje'), head: ['KJV', T('Hoje')], rows: [['when the even was come', 'when evening had come'], ['he saith unto them', 'he says to them'], ['carest thou not?', 'don\'t you care?'], ['why are ye so fearful?', 'why are you so afraid?'], ['ye have no faith', 'you have no faith']] },
  ],
  exercise: { kind: 'choose', prompt: T('Em {there arose a great storm}, o sujeito é:'), options: [T('there'), T('a great storm'), T('arose')], answer: 1, explanation: T('{there} só abre a frase; quem surgiu foi a tempestade.') },
  exercises: [
    { kind: 'fill', prompt: T('Escreva com o verbo de hoje: «he ___ to them» (KJV: {he saith unto them}).'), answer: 'says', hint: T('Mantenha o presente, com a terminação atual.'), explanation: T('{saith} é o presente antigo de {say} para {he}; hoje é {says}.') },
    { kind: 'choose', prompt: T('Em {Peace, be still}, a palavra {still} é:'), options: [T('«ainda»'), T('«quieto»'), T('«mesmo assim»')], answer: 1, explanation: T('Depois de {be}, na ordem ao mar, {still} é adjetivo.') },
    { kind: 'match', prompt: T('Ligue a forma ao seu nome.'), pairs: [{ a: 'had sent away', b: T('perfeito passado') }, { a: 'ceased', b: T('passado simples') }, { a: 'be still', b: T('ordem') }, { a: 'they obey', b: T('presente') }], answer: [0, 1, 2, 3], explanation: T('{had} + particípio olha para antes; {-ed} conta o fato; a forma base sem sujeito manda; {obey}, com sujeito plural, é presente.') },
  ],
};
