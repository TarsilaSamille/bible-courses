import { C, T, V } from '../shared.mts';

export default {
  id: 25,
  title: T('Leitura: 1 Coríntios 13'),
  subtitle: T('Caritas patiens est, benigna est'),
  section: T('Leituras da Vulgata'),
  bibleRef: ['1CO.13.1', '1CO.13.4-8', '1CO.13.11-13'],
  body: C(`O capítulo tem três partes: uma série de «se», uma lista de verbos curtos e uma comparação entre agora e depois.

## Versículo 1

{Si linguis hominum loquar}: {loquar} é subjuntivo do depoente {loquor}. {linguis} é ablativo do instrumento, «com as línguas». {habeam} também é subjuntivo, e {caritatem} é o seu objeto. {factus sum velut æs sonans}: «tornei-me como bronze que soa». {æs} é neutro singular.

## Versículos 4 a 8

{Caritas patiens est}: {patiens} é particípio usado como adjetivo, «paciente». No versículo 7, {omnia} é objeto direto de quatro verbos: {suffert}, {credit}, {sperat}, {sustinet}. {numquam excidit} é «nunca acaba».

## Versículo 11

{Cum essem parvulus} abre a lembrança. Os imperfeitos {loquebar}, {sapiebam}, {cogitabam} mostram hábito. O perfeito {evacuavi} conta o fim deles.

## Versículos 12 e 13

{nunc} «agora» e {tunc} «então» organizam a frase: {cognosco} é presente, {cognoscam} é futuro. {cognitus sum} é passivo, «fui conhecido». Em {tria hæc}, o neutro plural resume {fides, spes, caritas}.`),
  vocab: [
    V('lingua', 'lingua', 'língua (f.)'),
    V('æs', 'æs', 'bronze (n., gen. æris)'),
    V('velut', 'velut', 'como'),
    V('patiens', 'patiens', 'paciente'),
    V('benignus', 'benignus', 'bondoso'),
    V('suffero', 'suffero', 'suportar'),
    V('spero', 'spero', 'esperar (inf. sperare)'),
    V('sustineo', 'sustineo', 'suportar, perseverar'),
    V('excido', 'excido', 'cair, acabar'),
    V('speculum', 'speculum', 'espelho (n.)'),
    V('facies', 'facies', 'face, rosto (f., gen. faciei)'),
    V('tunc', 'tunc', 'então'),
  ],
  rules: [
    { n: '1', text: T('Ablativo sem preposição pode ser o instrumento: {linguis}, «com as línguas».') },
    { n: '2', text: T('Imperfeito para hábito, perfeito para o ato que o encerra.') },
    { n: '3', text: T('O neutro plural resume nomes de coisas: {tria hæc}.') },
  ],
  notes: [
    { label: T('Caritas'), text: T('{caritas} vem de {carus} «caro, querido». Na Vulgata traduz muitas vezes a palavra grega para o amor de Deus e do próximo. Daí vem «caridade», que hoje tem sentido mais estreito.') },
  ],
  examples: [
    { text: 'Caritas patiens est, benigna est.', gloss: T('O amor é paciente, é bondoso.') },
    { text: 'omnia suffert, omnia credit, omnia sperat, omnia sustinet', gloss: T('Tudo suporta, tudo crê, tudo espera, tudo aguenta.') },
    { text: 'Videmus nunc per speculum in ænigmate: tunc autem facie ad faciem.', gloss: T('Agora vemos por espelho, em enigma; mas então, face a face.') },
    { text: 'tria hæc: major autem horum est caritas', gloss: T('Estas três coisas; mas a maior delas é o amor.') },
  ],
  tables: [
    { caption: T('Agora e então'), head: [T('Forma'), T('Análise'), T('Sentido')], rows: [['videmus', T('presente'), T('vemos')], ['cognosco', T('presente'), T('conheço')], ['cognoscam', T('futuro'), T('conhecerei')], ['cognitus sum', T('perfeito passivo'), T('fui conhecido')], ['manent', T('presente'), T('permanecem')]] },
  ],
  exercise: { kind: 'choose', prompt: T('No versículo 7, qual é o papel de {omnia}?'), options: [T('sujeito dos verbos'), T('objeto direto dos verbos'), T('vocativo')], answer: 1, explanation: T('O sujeito é {caritas}, e por isso os verbos estão no singular. {omnia} é aquilo que o amor suporta, crê, espera.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete: «Caritas numquam ___» («o amor nunca acaba»; use {excido}, presente).'), answer: 'excidit', hint: T('Terceira pessoa do singular, terceira conjugação.'), explanation: T('O sujeito é {Caritas}, singular, e o presente desta conjugação termina em {-it}.') },
    { kind: 'choose', prompt: T('Por que o versículo 11 usa {loquebar}, e não {locutus sum}?'), options: [T('fala de um só ato'), T('fala de um hábito do passado'), T('fala do futuro')], answer: 1, explanation: T('{-ba-} é o imperfeito, o passado que durava ou se repetia.') },
    { kind: 'match', prompt: T('Ligue o verbo ao sentido.'), pairs: [{ a: 'credit', b: T('crê') }, { a: 'sperat', b: T('espera') }, { a: 'manent', b: T('permanecem') }, { a: 'videmus', b: T('vemos') }], answer: [0, 1, 2, 3], explanation: T('{-t} é «ele, ela», {-nt} é «eles» e {-mus} é «nós».') },
  ],
};
