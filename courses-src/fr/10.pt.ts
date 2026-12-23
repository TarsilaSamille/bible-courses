import { C, T, V } from '../shared.mts';

export default {
  id: 10,
  title: T('O advérbio'),
  subtitle: T('vraiment, vite, très, beaucoup'),
  section: T('Adjetivos e advérbios'),
  bibleRef: ['JHN.8.31', 'LUK.15.22', 'JHN.8.36', 'LUK.2.14'],
  body: C(`O advérbio diz como, quanto ou onde. Ele não muda de gênero nem de número.

## Formar com -ment

Parte-se em geral do feminino: {doux}, {douce}, {doucement} «mansamente»; {heureux}, {heureuse}, {heureusement} «felizmente». É como o nosso «-mente».

Se o masculino termina em vogal, parte-se dele: {vrai} «verdadeiro», {vraiment} «verdadeiramente».

Adjetivos em {-ant} e {-ent} dão em geral {-amment} e {-emment}: {constant}, {constamment}; {patient}, {patiemment}. Os dois finais têm o mesmo som.

## Formas próprias

{bien} «bem», {mal} «mal», {vite} «depressa», {ensemble} «juntos».

## Quanto

{très} «muito» vem antes de adjetivo ou advérbio: {très grand}, {très bien}. {beaucoup} «muito» acompanha verbo: {il travaille beaucoup} «ele trabalha muito». Em português é a mesma palavra; em francês são duas.

{trop} «demais», {assez} «bastante, o suficiente», {peu} «pouco». Com nome, põe-se {de}: {trop de vent} «vento demais».

## O lugar

Em geral, logo depois do verbo conjugado: {elle parle bien} «ela fala bem».`),
  vocab: [
    V('vrai', 'vrai', 'verdadeiro'),
    V('vraiment', 'vraiment', 'verdadeiramente'),
    V('doucement', 'doucement', 'mansamente, devagar'),
    V('bien', 'bien', 'bem'),
    V('vite', 'vite', 'depressa'),
    V('ensemble', 'ensemble', 'juntos'),
    V('très', 'très', 'muito (com adjetivo)'),
    V('trop', 'trop', 'demais'),
    V('assez', 'assez', 'bastante, o suficiente'),
    V('peu', 'peu', 'pouco'),
    V('libre', 'libre', 'livre'),
  ],
  rules: [
    { n: '1', text: T('Feminino + {-ment}; se o masculino termina em vogal, masculino + {-ment}.') },
    { n: '2', text: T('{très} + adjetivo ou advérbio; verbo + {beaucoup}.') },
    { n: '3', text: T('{beaucoup}, {trop}, {assez}, {peu} + {de} + nome.') },
  ],
  notes: [
    { label: T('vite não é adjetivo'), text: T('{vite} acompanha o verbo: {il court vite} «ele corre depressa». Para o nome, usa-se {rapide}: {un cheval rapide} «um cavalo rápido».') },
  ],
  examples: [
    { text: 'vous êtes vraiment mes disciples', gloss: T('Sois verdadeiramente meus discípulos.') },
    { text: 'Apportez vite la plus belle robe', gloss: T('Trazei depressa a roupa mais bela.') },
    { text: 'vous serez réellement libres', gloss: T('Sereis realmente livres.') },
    { text: 'Gloire à Dieu dans les lieux très hauts', gloss: T('Glória a Deus nos lugares altíssimos.') },
  ],
  tables: [
    { caption: T('Do adjetivo ao advérbio'), head: [T('Masculino'), T('Feminino'), T('Advérbio')], rows: [['doux', 'douce', 'doucement'], ['heureux', 'heureuse', 'heureusement'], ['vrai', 'vraie', 'vraiment'], ['constant', 'constante', 'constamment'], ['patient', 'patiente', 'patiemment']] },
  ],
  exercise: { kind: 'choose', prompt: T('O advérbio de {doux} é:'), options: [T('douxment'), T('doucement'), T('douement')], answer: 1, explanation: T('Parte-se do feminino {douce} e se acrescenta {-ment}.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete: «Elle parle ___ bien» («ela fala muito bem»).'), answer: 'très', hint: T('{bien} é advérbio.'), explanation: T('Antes de advérbio se usa {très}; {beaucoup} acompanha verbos.') },
    { kind: 'choose', prompt: T('«Ele trabalha muito» é:'), options: [T('Il travaille très'), T('Il travaille beaucoup'), T('Il travaille beaucoup de')], answer: 1, explanation: T('Com verbo, «muito» é {beaucoup}. {très} pede adjetivo ou advérbio.') },
    { kind: 'match', prompt: T('Ligue o advérbio ao sentido.'), pairs: [{ a: 'vite', b: T('depressa') }, { a: 'trop', b: T('demais') }, { a: 'peu', b: T('pouco') }, { a: 'ensemble', b: T('juntos') }], answer: [0, 1, 2, 3], explanation: T('São formas próprias, sem {-ment}, e não mudam.') },
  ],
};
