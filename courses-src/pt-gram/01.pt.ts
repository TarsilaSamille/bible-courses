import { C, T, V } from '../shared.mts';

export default {
  id: 1,
  title: T('As partes da palavra'),
  subtitle: T('in-feliz-mente, am-á-va-mos'),
  section: T('As palavras e suas classes'),
  bibleRef: ['PSA.23.6', 'MAT.11.28'],
  body: C(`Uma palavra costuma ser feita de partes menores, e cada parte traz uma informação. Essas partes se chamam morfemas.

## O radical

O radical guarda o sentido básico. {terra}, {terreno}, {terrestre} e {enterrar} têm em comum {terr-}. Palavras com o mesmo radical formam uma família.

## Prefixo e sufixo

O prefixo vem antes do radical: {in-} em {infeliz}. O sufixo vem depois: {-mente} em {felizmente}. Os dois criam uma palavra nova.

## A desinência

A desinência não cria palavra nova: só mostra a flexão. Em {meninas}, {-a} marca o feminino e {-s} marca o plural.

## Dentro do verbo

{amávamos} tem quatro partes. {am-} é o radical. {-á-} é a vogal temática, que mostra a conjugação: {-a-} em {amar}, {-e-} em {crer}, {-i-} em {ouvir}. {-va-} marca o tempo, o pretérito imperfeito. {-mos} marca a pessoa, «nós».`),
  vocab: [
    V('palavra', 'palavra', 'unidade da língua com sentido próprio'),
    V('radical', 'radical', 'parte que guarda o sentido básico'),
    V('prefixo', 'prefixo', 'parte posta antes do radical'),
    V('sufixo', 'sufixo', 'parte posta depois do radical'),
    V('desinência', 'desinência', 'final que mostra a flexão'),
    V('terra', 'terra', 'solo, chão; o mundo'),
    V('feliz', 'feliz', 'contente'),
    V('certamente', 'certamente', 'com certeza'),
    V('aliviar', 'aliviar', 'tornar mais leve'),
  ],
  rules: [
    { n: '1', text: T('O radical guarda o sentido; os afixos criam palavras novas.') },
    { n: '2', text: T('A desinência mostra gênero e número no nome, tempo e pessoa no verbo.') },
    { n: '3', text: T('A vogal temática mostra a conjugação: {-a-}, {-e-} ou {-i-}.') },
  ],
  notes: [
    { label: T('Sufixo ou desinência?'), text: T('Pergunte se surgiu outra palavra. {salvação} é outra palavra em relação a {salvar}: {-ção} é sufixo. {salvações} é a mesma palavra no plural.') },
  ],
  examples: [
    { text: 'Certamente que a bondade e a misericórdia me seguirão', gloss: T('«Certamente» é «certa» com o sufixo «-mente».') },
    { text: 'eu vos aliviarei', gloss: T('Em «aliviarei», o final mostra o futuro e a pessoa «eu».') },
    { text: 'As meninas cantavam.', gloss: T('«-s» marca o plural; «-va-» marca o imperfeito.') },
  ],
  tables: [
    { caption: T('Palavras divididas'), head: [T('Palavra'), T('Divisão'), T('Partes')], rows: [['infelizmente', 'in-feliz-mente', T('prefixo, radical, sufixo')], ['terrestre', 'terr-estre', T('radical, sufixo')], ['meninas', 'menin-a-s', T('radical, gênero, número')], ['amávamos', 'am-á-va-mos', T('radical, vogal temática, tempo, pessoa')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Qual é o radical comum a {terreno}, {terrestre} e {enterrar}?'), options: [T('en-'), T('terr-'), T('-ar')], answer: 1, explanation: T('{terr-} aparece nas três e traz a ideia de terra.') },
  exercises: [
    { kind: 'fill', prompt: T('Com o prefixo que nega, o contrário de {feliz} é ___.'), answer: 'infeliz', hint: T('O mesmo prefixo de {injusto}.'), explanation: T('O prefixo {in-} nega o que o radical diz.') },
    { kind: 'choose', prompt: T('Em {amávamos}, o que mostra {-mos}?'), options: [T('o tempo passado'), T('a pessoa «nós»'), T('a conjugação')], answer: 1, explanation: T('{-mos} é a desinência de número e pessoa. O tempo está em {-va-}.') },
    { kind: 'match', prompt: T('Ligue a parte da palavra ao seu nome.'), pairs: [{ a: 'in- (infeliz)', b: T('prefixo') }, { a: '-mente (felizmente)', b: T('sufixo') }, { a: '-s (meninas)', b: T('desinência de número') }, { a: '-mos (amávamos)', b: T('desinência de número e pessoa') }], answer: [0, 1, 2, 3], explanation: T('Prefixo e sufixo criam palavras; as desinências só as flexionam.') },
  ],
};
