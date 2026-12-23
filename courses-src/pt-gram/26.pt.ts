import { C, T, V } from '../shared.mts';

export default {
  id: 26,
  title: T('Tipos de sujeito e de predicado'),
  subtitle: T('Bateram à porta. Houve luz.'),
  section: T('A oração e seus termos'),
  bibleRef: ['GEN.1.3', 'JHN.3.14', 'MAT.26.41'],
  body: C(`Além do sujeito simples, do composto e do oculto, há casos em que não se sabe quem é o sujeito ou em que ele não existe.

## O sujeito indeterminado

Alguém age, mas não se diz quem. Usa-se a terceira pessoa do plural sem referência, {bateram à porta}, ou {se} com verbo que não tem objeto direto: {vive-se bem aqui}, {precisa-se de ajuda}.

## A oração sem sujeito

O verbo é impessoal. É o caso dos fenômenos da natureza, {choveu}; de {haver} com o sentido de existir, {houve luz}; e de {fazer} com tempo, {faz dez anos}.

## Uma oração como sujeito

Em {convém orar}, o que convém? {orar}: a oração inteira é o sujeito.

## Os três predicados

O nominal tem verbo de ligação, e o núcleo é o predicativo: {a carne é fraca}. O verbal tem por núcleo um verbo de ação ou fato: {Jesus chorou}. O verbo-nominal tem os dois núcleos: {ela voltou alegre}, isto é, voltou e estava alegre.`),
  vocab: [
    V('indeterminado', 'indeterminado', 'que não se identifica'),
    V('convém', 'convir', 'é bom, é adequado'),
    V('importa', 'importar', 'é necessário'),
    V('chover', 'chover', 'cair chuva'),
    V('voltar', 'voltar', 'vir ou ir de novo'),
    V('alegre', 'alegre', 'contente'),
    V('levantado', 'levantar', 'posto no alto'),
    V('pronto', 'pronto', 'preparado'),
  ],
  rules: [
    { n: '1', text: T('Indeterminado: alguém age, mas não se diz quem. Inexistente: ninguém age.') },
    { n: '2', text: T('Predicado nominal: verbo de ligação mais predicativo.') },
    { n: '3', text: T('Verbo-nominal: ação e característica no mesmo predicado.') },
  ],
  notes: [
    { label: T('Oculto não é indeterminado'), text: T('Em {os pastores vieram e viram o menino}, o sujeito de {viram} é oculto, porque o texto já disse quem são. Se nada no texto indica quem agiu, o sujeito é indeterminado.') },
  ],
  examples: [
    { text: 'E houve luz.', gloss: T('Oração sem sujeito; «luz» é objeto direto de «houve».') },
    { text: 'importa que o Filho do Homem seja levantado', gloss: T('O que importa? A oração «que o Filho do Homem seja levantado» é o sujeito.') },
    { text: 'o espírito está pronto, mas a carne é fraca', gloss: T('Dois predicados nominais: «está pronto» e «é fraca».') },
  ],
  tables: [
    { caption: T('Tipos de sujeito'), head: [T('Tipo'), T('Exemplo'), T('Sinal')], rows: [[T('simples'), 'A luz veio.', T('um núcleo')], [T('composto'), 'O céu e a terra passarão.', T('dois núcleos')], [T('oculto'), 'Pequei.', T('a terminação mostra a pessoa')], [T('indeterminado'), 'Bateram à porta.', T('não se diz quem')], [T('inexistente'), 'Choveu muito.', T('verbo impessoal')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Em {choveu muito}, o sujeito é:'), options: [T('indeterminado'), T('oculto'), T('inexistente')], answer: 2, explanation: T('Fenômeno da natureza: ninguém pratica o ato, e o verbo é impessoal.') },
  exercises: [
    { kind: 'fill', prompt: T('Indetermine o sujeito com o presente de {viver}: «___-se bem nesta terra.»'), answer: 'Vive', hint: T('O verbo fica na terceira pessoa do singular.'), explanation: T('Sem objeto direto, {se} torna o sujeito indeterminado, e o verbo não vai ao plural.') },
    { kind: 'choose', prompt: T('O predicado de {os discípulos voltaram alegres} é:'), options: [T('verbal'), T('nominal'), T('verbo-nominal')], answer: 2, explanation: T('Tem dois núcleos: a ação {voltaram} e o predicativo {alegres}.') },
    { kind: 'match', prompt: T('Ligue a oração ao tipo de sujeito.'), pairs: [{ a: 'Bateram à porta.', b: T('indeterminado') }, { a: 'Houve festa.', b: T('inexistente') }, { a: 'Cremos em Deus.', b: T('oculto') }, { a: 'O pai e o filho voltaram.', b: T('composto') }], answer: [0, 1, 2, 3], explanation: T('Pergunte se há alguém agindo e se o texto ou o verbo mostra quem é.') },
  ],
};
