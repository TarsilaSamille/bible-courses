import { C, T, V } from '../shared.mts';

export default {
  id: 31,
  title: T('Leitura: o salmo do pastor'),
  subtitle: T('Господь — Пастырь мой'),
  section: T('Leituras'),
  bibleRef: ['PSA.22.1-6'],
  body: C(`«O Senhor é o meu pastor» é o Salmo 23 em muitas Bíblias. Na Sinodal, que segue a numeração grega, é o Salmo 22.

## Versículo 1

{Господь — Пастырь мой} não tem verbo: o traço ocupa o lugar de «é». {не буду нуждаться} é futuro imperfectivo, e {ни в чем} é «em nada», com a preposição no meio.

## Versículos 2 e 3

{покоит}, {водит}, {подкрепляет}, {направляет} estão no presente imperfectivo: o que o pastor faz habitualmente. {водит} é o verbo de muitas idas, e não {ведёт}. {к водам тихим} é dativo plural.

## Versículo 4

{Если я пойду} é futuro perfectivo, «se eu for». {долиною} é instrumental antigo e indica por onde se passa. {не убоюсь зла}: o verbo de temer pede genitivo. A razão vem com {потому что Ты со мной}.

## Versículos 5 e 6

O texto passa ao passado perfectivo: {Ты приготовил} «preparaste», {умастил} «ungiste». {елеем} «com óleo» é instrumental. {да сопровождают} é desejo: «que me acompanhem». {я пребуду} «permanecerei» é futuro perfectivo, e {в доме Господнем} é prepositivo.`),
  vocab: [
    V('тихий', 'тихий', 'quieto, tranquilo'),
    V('долина', 'долина', 'vale'),
    V('тень', 'тень', 'sombra'),
    V('убояться', 'убояться', 'temer (perfectivo)'),
    V('посох', 'посох', 'cajado'),
    V('трапеза', 'трапеза', 'mesa, refeição'),
    V('чаша', 'чаша', 'cálice, taça'),
    V('елей', 'елей', 'óleo (para ungir)'),
    V('благость', 'благость', 'bondade'),
    V('милость', 'милость', 'misericórdia'),
    V('сопровождать', 'сопровождать', 'acompanhar'),
  ],
  rules: [
    { n: '1', text: T('Presente imperfectivo para o hábito: {водит}, {направляет}.') },
    { n: '2', text: T('Instrumental sem preposição para o caminho ou o meio: {долиною}, {елеем}.') },
    { n: '3', text: T('{убояться}, como {бояться}, pede genitivo: {зла}.') },
  ],
  notes: [
    { label: T('Do Senhor, em adjetivo'), text: T('{Господнем} vem do adjetivo {Господень} «do Senhor», e {Божий} é «de Deus». A Sinodal usa muito esses adjetivos onde a tradução põe «de».') },
  ],
  examples: [
    { text: 'Господь — Пастырь мой; я ни в чем не буду нуждаться', translit: 'Gospod’ — Pastɨr’ moy; ya ni v chem ne budu nuzhdat’sya', gloss: T('O Senhor é o meu pastor; de nada terei necessidade.') },
    { text: 'не убоюсь зла, потому что Ты со мной', translit: 'ne uboyus’ zla, potomu chto Tɨ so mnoy', gloss: T('Não temerei o mal, porque tu estás comigo.') },
    { text: 'Ты приготовил предо мною трапезу', translit: 'Tɨ prigotovil predo mnoyu trapezu', gloss: T('Preparaste diante de mim uma mesa.') },
    { text: 'я пребуду в доме Господнем многие дни', translit: 'ya prebudu v dome Gospodnem mnogiye dni', gloss: T('Permanecerei na casa do Senhor por muitos dias.') },
  ],
  tables: [
    { caption: T('Os verbos do salmo'), head: [T('Texto'), T('Tempo'), T('Aspecto')], rows: [['не буду нуждаться', T('futuro'), T('imperfectivo')], ['водит', T('presente'), T('imperfectivo')], ['пойду', T('futuro'), T('perfectivo')], ['не убоюсь', T('futuro'), T('perfectivo')], ['приготовил', T('passado'), T('perfectivo')], ['пребуду', T('futuro'), T('perfectivo')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Por que o versículo 2 diz {водит}, e não {ведёт}?'), options: [T('fala de uma ação terminada'), T('fala do que ele faz habitualmente'), T('o sujeito é feminino')], answer: 1, explanation: T('{водить} é o par de hábito de {вести}.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete com {зло}: «не убоюсь ___».'), answer: 'зла', hint: T('Os verbos de temer pedem o genitivo.'), explanation: T('O genitivo neutro termina em {-а}: {зло}, {зла}.') },
    { kind: 'choose', prompt: T('Em {я пойду долиною}, o instrumental indica:'), options: [T('de quem é o vale'), T('por onde se passa'), T('para quem se vai')], answer: 1, explanation: T('O instrumental sem preposição pode dizer o caminho: «pelo vale».') },
    { kind: 'match', prompt: T('Ligue o trecho ao caso do nome.'), pairs: [{ a: 'к водам', b: T('dativo plural') }, { a: 'душу мою', b: T('acusativo singular') }, { a: 'елеем', b: 'instrumental singular' }, { a: 'в доме', b: T('prepositivo singular') }], answer: [0, 1, 2, 3], explanation: T('Preposição e final juntos mostram o caso.') },
  ],
};
