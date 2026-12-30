import { C, T, V } from '../shared.mts';

export default {
  id: 18,
  title: T('O advérbio: como se forma'),
  subtitle: T('mansamente, fielmente, bem, depressa'),
  section: T('O adjetivo e o advérbio'),
  bibleRef: ['PSA.23.2', 'LUK.15.22', '1CO.13.12', 'MAT.8.8'],
  body: C(`O advérbio diz como, quando, onde ou quanto. Ele não muda em gênero nem em número.

## Adjetivo + -mente

Põe-se o adjetivo no feminino e junta-se {-mente}: {manso}, {mansa}, {mansamente} «com calma». Se o adjetivo tem uma forma só, junta-se direto: {fiel}, {fielmente}; {alegre}, {alegremente}.

## O acento some

{fácil}, {facilmente}; {único}, {unicamente}; {público}, {publicamente}. A força passa para {-men-}, e o acento gráfico cai. O til fica: {cristão}, {cristãmente}.

## Dois seguidos

Só o último leva {-mente}: {clara e simplesmente} «de modo claro e simples».

## Os curtos

Muitos advérbios não têm {-mente}: {bem}, {mal}, {hoje}, {ontem}, {aqui}, {ali}, {logo}, {cedo}, {tarde}, {sempre}, {depressa}. Há também grupos de palavras: {de repente}, {às vezes}, {face a face}, {em verdade}.

## muito

Antes de nome, {muito} combina: {muitas casas}. Antes de adjetivo ou junto de verbo, é advérbio e não muda: {casas muito altas}, {elas choraram muito}.`),
  vocab: [
    V('mansamente', 'mansamente', 'com calma'),
    V('fielmente', 'fielmente', 'com lealdade'),
    V('depressa', 'depressa', 'com rapidez'),
    V('somente', 'somente', 'apenas'),
    V('bem', 'bem', 'de modo bom'),
    V('logo', 'logo', 'em pouco tempo'),
    V('cedo', 'cedo', 'antes da hora comum'),
    V('tarde', 'tarde', 'depois da hora comum'),
    V('agora', 'agora', 'neste momento'),
    V('então', 'então', 'nesse tempo; nesse caso'),
  ],
  rules: [
    { n: '1', text: T('Feminino do adjetivo + {-mente}.') },
    { n: '2', text: T('O acento gráfico cai: {fácil}, {facilmente}.') },
    { n: '3', text: T('{muito} antes de adjetivo não muda.') },
  ],
  notes: [
    { label: T('Mal e mau'), text: T('{mal} é o contrário de {bem}: {falou mal}. {mau} é o contrário de {bom}: {um homem mau}. No Brasil costumam soar iguais; troque por {bem} ou {bom} para decidir.') },
  ],
  examples: [
    { text: 'guia-me mansamente a águas tranquilas', gloss: T('Conduz-me com calma até águas paradas.') },
    { text: 'Trazei depressa a melhor roupa', gloss: T('Tragam rápido a roupa mais bonita.') },
    { text: 'mas, então, veremos face a face', gloss: T('Mas, nesse dia, veremos de frente.') },
    { text: 'dize somente uma palavra', gloss: T('Fala apenas uma palavra.') },
  ],
  tables: [
    { caption: T('Do adjetivo ao advérbio'), head: [T('Adjetivo'), T('Feminino'), T('Advérbio')], rows: [['claro', 'clara', 'claramente'], ['santo', 'santa', 'santamente'], ['justo', 'justa', 'justamente'], ['fácil', 'fácil', 'facilmente'], ['feliz', 'feliz', 'felizmente'], ['suave', 'suave', 'suavemente']] },
  ],
  exercise: { kind: 'choose', prompt: T('Qual é o advérbio de {único}?'), options: [T('unicamente'), T('únicamente'), T('unicomente')], answer: 0, explanation: T('Usa-se o feminino {única}, e o acento cai.') },
  exercises: [
    { kind: 'fill', prompt: T('Forme o advérbio de {justo}: «Ele julga ___».'), answer: 'justamente', hint: T('Passe primeiro pelo feminino.'), explanation: T('{justa} + {-mente} dá {justamente}.') },
    { kind: 'choose', prompt: T('Qual frase está certa?'), options: [T('As águas são muito tranquilas.'), T('As águas são muitas tranquilas.'), T('As águas são muita tranquilas.')], answer: 0, explanation: T('Antes de adjetivo, {muito} é advérbio e não muda.') },
    { kind: 'match', prompt: T('Ligue o advérbio ao contrário.'), pairs: [{ a: 'bem', b: 'mal' }, { a: 'cedo', b: 'tarde' }, { a: 'sempre', b: 'nunca' }, { a: 'aqui', b: 'ali' }], answer: [0, 1, 2, 3], explanation: T('São advérbios curtos, sem {-mente}.') },
  ],
};
