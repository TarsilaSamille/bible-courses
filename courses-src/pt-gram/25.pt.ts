import { C, T, V } from '../shared.mts';

export default {
  id: 25,
  title: T('A língua varia'),
  subtitle: T('vós sois, vocês são, tu és'),
  section: T('O sentido e as orações subordinadas'),
  bibleRef: ['MAT.5.13', 'MAT.11.28', 'MAT.6.15'],
  body: C(`Ninguém fala do mesmo modo em todo lugar e em toda situação. A variação é normal em qualquer língua.

## Quatro tipos

A histórica vem do tempo: a Almeida usa {varão}, hoje mais raro que {homem}. A regional vem do lugar: no Brasil se diz {estou orando}; em Portugal, sobretudo {estou a orar}. A social depende do grupo e da escola. A de situação vai do formal ao informal.

## {tu}, {vós}, {você}, {vocês}

A Almeida trata uma pessoa por {tu} e várias por {vós}. No Brasil, para várias pessoas, o comum é {vocês}. Ele se refere a quem ouve, mas leva o verbo na terceira pessoa: {vós sois}, {vocês são}.

## O imperativo

{vinde} é a forma de {vós}; {venham} é a de {vocês}. Na negação, {vós} usa o subjuntivo: {orai}, {não oreis}.

## Certo ou adequado?

A norma da escrita é uma variedade entre outras, a que se espera em textos formais.`),
  vocab: [
    V('variação', 'variação', 'diferença de uso na língua'),
    V('norma', 'norma', 'modelo usado na escrita formal'),
    V('vocês', 'você', 'as pessoas com quem se fala'),
    V('vós', 'vós', 'as pessoas com quem se fala, no uso antigo'),
    V('sal', 'sal', 'o que dá sabor'),
    V('cansados', 'cansado', 'sem forças'),
    V('oprimidos', 'oprimido', 'sob grande peso'),
    V('ide', 'ir', 'vão'),
  ],
  rules: [
    { n: '1', text: T('{vós} leva a segunda pessoa do plural; {vocês}, a terceira.') },
    { n: '2', text: T('Imperativo de {vós}: em geral, o presente sem {-s}. {orais} dá {orai}. Exceção: {sede}, de {ser}.') },
    { n: '3', text: T('Imperativo de {vocês}: use o presente do subjuntivo, {orem}.') },
  ],
  notes: [
    { label: T('{fores} não é arcaísmo'), text: T('{quando fores} é o futuro do subjuntivo de {ir} ou de {ser}, tempo vivo no português de hoje. O que mudou em boa parte do Brasil foi a pessoa: diz-se mais {quando você for}.') },
  ],
  examples: [
    { text: 'Vós sois o sal da terra', gloss: T('No uso comum do Brasil: «Vocês são o sal da terra».') },
    { text: 'Vinde a mim, todos os que estais cansados e oprimidos', gloss: T('Com «vocês»: «Venham a mim, todos os que estão cansados e oprimidos».') },
    { text: 'também vosso Pai vos não perdoará as vossas ofensas', gloss: T('Ordem antiga; hoje, «não vos perdoará» ou «não lhes perdoará».') },
  ],
  tables: [
    { caption: T('De {vós} para {vocês}'), head: [T('Verbo'), T('vós, presente'), T('vocês, presente'), T('Ordem a vós'), T('Ordem a vocês')], rows: [['orar', 'orais', 'oram', 'orai', 'orem'], ['crer', 'credes', 'creem', 'crede', 'creiam'], ['pedir', 'pedis', 'pedem', 'pedi', 'peçam'], ['vir', 'vindes', 'vêm', 'vinde', 'venham'], ['ir', 'ides', 'vão', 'ide', 'vão']] },
  ],
  exercise: { kind: 'choose', prompt: T('{Orai!}, dito a várias pessoas com {vocês}, fica:'), options: [T('Oram!'), T('Orem!'), T('Ores!')], answer: 1, explanation: T('O imperativo de {vocês} vem do presente do subjuntivo. {oram} é presente do indicativo.') },
  exercises: [
    { kind: 'fill', prompt: T('Passe para {vocês}: {vós sois}, «vocês ___».'), answer: 'são', hint: T('É a mesma forma de {eles}.'), explanation: T('{vocês} leva o verbo na terceira pessoa do plural.') },
    { kind: 'choose', prompt: T('Em {quando fores}, {fores} é:'), options: [T('futuro do pretérito'), T('futuro do subjuntivo'), T('imperfeito do subjuntivo')], answer: 1, explanation: T('Vem de {foram} sem {-am}, mais o {-es} de {tu}. O futuro do pretérito seria {irias} ou {serias}.') },
    { kind: 'match', prompt: T('Ligue a ordem com {vós} à ordem com {vocês}.'), pairs: [{ a: 'vinde', b: 'venham' }, { a: 'ide', b: 'vão' }, { a: 'crede', b: 'creiam' }, { a: 'pedi', b: 'peçam' }], answer: [0, 1, 2, 3], explanation: T('O sentido é o mesmo; muda o modo de tratar quem ouve.') },
  ],
};
