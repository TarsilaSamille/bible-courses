import { C, T, V } from '../shared.mts';

export default {
  id: 16,
  title: T('Como nascem as palavras'),
  subtitle: T('pescador, misericordioso, barquinho, desobedecer'),
  section: T('O substantivo'),
  bibleRef: ['MAT.4.19', 'MAT.5.7', 'MRK.4.36', 'LUK.15.17'],
  body: C(`Uma palavra pode gerar outras com um pedaço no fim, o sufixo, ou no começo, o prefixo. Quem conhece alguns deles entende palavras novas sem dicionário.

## Quem faz

{-dor}: {pescar}, {pescador}; {trabalhar}, {trabalhador}; {salvar}, {salvador}. {-eiro}: {carpinteiro}, {pedreiro} «quem trabalha com pedra e cal».

## O nome da ação

{-ção}: {salvar}, {salvação}; {criar}, {criação}. {-mento}: {mandar}, {mandamento}; {nascer}, {nascimento}.

## O nome da qualidade

{-dade}: {bom}, {bondade}; {santo}, {santidade}. {-eza}: {triste}, {tristeza}; {pobre}, {pobreza}.

## Adjetivos

{-oso} é «cheio de»: {misericordioso}, {poderoso}. {-vel} é «que se pode»: {amar}, {amável}; {crer}, {crível}.

## Pequeno

{-inho}: {barco}, {barquinho}; {filho}, {filhinho}. Mostra tamanho e também carinho.

## No começo

{des-} e {in-} negam: {desobedecer}, {injusto}. {in-} muda conforme a letra: {impuro}, {imortal}, {ilegal}, {irregular}. {re-} repete ou traz de volta: {reviver}, {renascer}.`),
  vocab: [
    V('pescador', 'pescador', 'quem pesca'),
    V('trabalhador', 'trabalhador', 'quem trabalha'),
    V('salvação', 'salvação', 'ato de salvar'),
    V('misericordioso', 'misericordioso', 'cheio de compaixão'),
    V('barquinho', 'barco', 'barco pequeno'),
    V('pobreza', 'pobreza', 'falta de bens'),
    V('santidade', 'santidade', 'qualidade de santo'),
    V('desobedecer', 'desobedecer', 'não cumprir a ordem'),
    V('injusto', 'injusto', 'contrário à justiça'),
    V('reviver', 'reviver', 'voltar a viver'),
  ],
  rules: [
    { n: '1', text: T('{-dor} e {-eiro}: quem faz.') },
    { n: '2', text: T('{-oso}: cheio de. {-vel}: que se pode.') },
    { n: '3', text: T('{in-} vira {im-} antes de {p} e {b}, e {i-} antes de {l}, {m} e {r}.') },
  ],
  notes: [
    { label: T('Nem todo re- repete'), text: T('Em {receber} e {responder}, o começo {re-} não quer dizer «de novo» no português de hoje. O sentido se aprende inteiro.') },
  ],
  examples: [
    { text: 'eu vos farei pescadores de homens', gloss: T('Farei de vocês gente que busca pessoas.') },
    { text: 'bem-aventurados os misericordiosos', gloss: T('Felizes os que têm compaixão.') },
    { text: 'havia também com ele outros barquinhos', gloss: T('Outros barcos pequenos iam junto.') },
  ],
  tables: [
    { caption: T('Sufixos úteis'), head: [T('Sufixo'), T('Sentido'), 'Base', T('Resultado')], rows: [['-dor', T('quem faz'), 'semear', 'semeador'], ['-ção', T('ação'), 'criar', 'criação'], ['-dade', T('qualidade'), 'santo', 'santidade'], ['-eza', T('qualidade'), 'puro', 'pureza'], ['-oso', T('cheio de'), 'poder', 'poderoso'], ['-inho', T('pequeno, querido'), 'barco', 'barquinho']] },
  ],
  exercise: { kind: 'choose', prompt: T('O que é um {semeador}?'), options: [T('o ato de semear'), T('quem semeia'), T('um campo pequeno')], answer: 1, explanation: T('{-dor} indica quem faz a ação do verbo.') },
  exercises: [
    { kind: 'fill', prompt: T('Escreva o contrário de {justo}: «Isso é ___».'), answer: 'injusto', hint: T('Use um prefixo de negação.'), explanation: T('Antes de {j}, o prefixo fica {in-}.') },
    { kind: 'choose', prompt: T('Qual palavra está bem formada?'), options: [T('inpuro'), T('impuro'), T('ipuro')], answer: 1, explanation: T('Antes de {p}, {in-} se escreve {im-}.') },
    { kind: 'match', prompt: T('Ligue a base à palavra que nasce dela.'), pairs: [{ a: 'pobre', b: 'pobreza' }, { a: 'salvar', b: 'salvação' }, { a: 'poder', b: 'poderoso' }, { a: 'nascer', b: 'nascimento' }], answer: [0, 1, 2, 3], explanation: T('Duas nomeiam ação, uma nomeia qualidade e uma é adjetivo.') },
  ],
};
