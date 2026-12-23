import { C, T, V } from '../shared.mts';

export default {
  id: 28,
  title: T('A ordem das palavras'),
  subtitle: T('Perto está o Senhor'),
  section: T('A frase'),
  bibleRef: ['GEN.1.1', 'JHN.14.6', 'PHP.4.5', 'MAT.6.11'],
  body: C(`A ordem mais comum é sujeito, verbo, objeto: {O pastor guia as ovelhas}. O final do verbo permite outras ordens, e a Bíblia as usa muito.

## Verbo antes do sujeito

É frequente com verbos de dizer e de aparecer: {Disse-lhe Jesus}, {veio um homem}, {subiam as ondas}. Na narrativa também: {criou Deus os céus}. Para achar o sujeito, pergunte quem faz e veja com quem o verbo combina.

## Começar pelo que importa

Lugar, tempo ou qualidade podem abrir a frase: {Perto está o Senhor}. O objeto também: {O pão nosso de cada dia dá-nos hoje}. O começo ganha relevo.

## O final

A informação nova costuma ficar no fim. {O livro está na mesa} responde a «onde está o livro?». {Na mesa está o livro} responde a «o que está na mesa?».

## é que, foi quem

Para destacar uma parte, a língua usa {ser}: {Foi Pedro quem falou} «Pedro, e não outro». Na pergunta, {é que} reforça: {Onde é que ele está?}.

## A vírgula

Não se põe vírgula entre o sujeito e o verbo, mesmo se o sujeito é longo.`),
  vocab: [
    V('perto', 'perto', 'a pequena distância'),
    V('criar', 'criar', 'fazer existir'),
    V('terra', 'terra', 'solo; mundo'),
    V('guiar', 'guiar', 'conduzir'),
    V('onda', 'onda', 'movimento da água'),
    V('subir', 'subir', 'ir para cima'),
    V('cair', 'cair', 'ir ao chão'),
    V('responder', 'responder', 'dar resposta'),
    V('perguntar', 'perguntar', 'fazer pergunta'),
    V('ficar', 'ficar', 'permanecer; tornar-se'),
  ],
  rules: [
    { n: '1', text: T('Ordem comum: sujeito, verbo, objeto.') },
    { n: '2', text: T('O verbo combina com o sujeito, onde quer que ele esteja.') },
    { n: '3', text: T('{Foi} … {quem} destaca uma pessoa.') },
  ],
  notes: [
    { label: T('O sujeito no fim'), text: T('Com o sujeito no fim é fácil esquecer o plural. A norma pede {Vieram dois homens}, e não {Veio dois homens}, embora a segunda se ouça na fala.') },
  ],
  examples: [
    { text: 'No princípio, criou Deus os céus e a terra.', gloss: T('No começo, Deus fez o céu e a terra.') },
    { text: 'Perto está o Senhor.', gloss: T('O Senhor está próximo.') },
    { text: 'Disse-lhe Jesus: Eu sou o caminho', gloss: T('Jesus disse a ele que é o caminho.') },
  ],
  tables: [
    { caption: T('A mesma ideia, outro destaque'), head: [T('Frase'), T('O que se destaca')], rows: [['Deus criou a terra.', T('ordem comum')], ['No princípio, criou Deus a terra.', T('o tempo')], ['Foi Deus quem criou a terra.', T('quem agiu')], ['Foi a terra que Deus criou.', T('o que foi criado')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Qual é o sujeito de {Chamou o rei os servos}?'), options: [T('os servos'), T('o rei'), T('chamou')], answer: 1, explanation: T('{Chamou} está no singular e combina com {o rei}.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete com {vir} no perfeito: «Ontem ___ três homens».'), answer: 'vieram', hint: T('O sujeito está no fim.'), explanation: T('O verbo combina com {três homens}, mesmo antes dele.') },
    { kind: 'choose', prompt: T('Que frase destaca quem agiu?'), options: [T('Foi ontem que Maria viu Jesus.'), T('Foi Maria quem viu Jesus.'), T('Maria viu Jesus ontem.')], answer: 1, explanation: T('{Foi} põe em relevo o que vem logo depois: {Maria}.') },
    { kind: 'match', prompt: T('Ligue a pergunta à resposta natural.'), pairs: [{ a: 'Onde está o rei?', b: 'O rei está no templo.' }, { a: 'Quem chegou?', b: 'Chegou o pastor.' }, { a: 'Quando veio o rei?', b: 'O rei veio ontem.' }], answer: [0, 1, 2], explanation: T('A informação pedida costuma ficar no fim da resposta.') },
  ],
};
