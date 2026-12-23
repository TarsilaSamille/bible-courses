import { C, T, V } from '../shared.mts';

export default {
  id: 30,
  title: T('Leitura: o Pai-Nosso'),
  subtitle: T('Отче наш, сущий на небесах'),
  section: T('Leituras'),
  bibleRef: ['MAT.6.9-13', 'LUK.11.3'],
  body: C(`Muitos russos sabem esta oração de cor. Ela reúne o vocativo, o desejo com {да} e o imperativo.

## O chamado

{Отче наш} «Pai nosso» abre com o vocativo. {сущий} é «que é, que está», particípio antigo ligado a {быть}. {на небесах} é prepositivo plural de {небо}.

## Três desejos

{да святится имя Твое}, {да приидет Царствие Твое}, {да будет воля Твоя}: {да} mais a terceira pessoa. O sujeito vem depois do verbo. {приидет} é a forma antiga de {придёт} «virá».

## Os pedidos

{дай} «dá», {прости} «perdoa» e {избавь} «livra» são imperativos perfectivos: pedem um ato completo. {хлеб наш насущный} é o objeto, no acusativo. {должникам нашим} é dativo plural, porque {прощать} pede dativo da pessoa.

{не введи нас в искушение} usa o perfectivo {ввести} «fazer entrar», com {в} e acusativo. {от лукавого} é genitivo: «do mal» ou «do maligno».

## Mateus e Lucas

Mateus diz {дай нам на сей день}, perfectivo, para hoje. Lucas diz {подавай нам на каждый день}, imperfectivo, para cada dia. O aspecto acompanha o sentido.`),
  vocab: [
    V('сущий', 'сущий', 'que é, que está (antigo)'),
    V('царствие', 'царствие', 'reino (solene)'),
    V('насущный', 'насущный', 'necessário, de cada dia'),
    V('подавать', 'подавать', 'dar, fornecer (imperfectivo)'),
    V('ввести', 'ввести', 'fazer entrar, conduzir para dentro'),
    V('искушение', 'искушение', 'tentação'),
    V('избавить', 'избавить', 'livrar'),
    V('лукавый', 'лукавый', 'astuto; o maligno'),
    V('сила', 'сила', 'força, poder'),
    V('царство', 'царство', 'reino'),
  ],
  rules: [
    { n: '1', text: T('{да} + terceira pessoa: desejo solene.') },
    { n: '2', text: T('{прости нам долги}: a pessoa no dativo, a dívida no acusativo.') },
    { n: '3', text: T('Pedido único, perfectivo: {дай}. Pedido que se repete, imperfectivo: {подавай}.') },
  ],
  notes: [
    { label: T('{Не} com o perfectivo'), text: T('A proibição comum usa o imperfectivo. Com o perfectivo, como em {не введи}, a frase soa mais como pedido para que algo não aconteça.') },
  ],
  examples: [
    { text: 'да приидет Царствие Твое; да будет воля Твоя и на земле, как на небе', translit: 'da priidet Tsarstviye Tvoye; da budet volya Tvoya i na zemle, kak na nebe', gloss: T('Venha o teu reino; seja feita a tua vontade também na terra, como no céu.') },
    { text: 'хлеб наш насущный дай нам на сей день', translit: 'khleb nash nasushchnɨy day nam na sey den’', gloss: T('O pão nosso de cada dia dá-nos hoje.') },
    { text: 'хлеб наш насущный подавай нам на каждый день', translit: 'khleb nash nasushchnɨy podavay nam na kazhdɨy den’', gloss: T('O pão nosso necessário dá-nos a cada dia.') },
    { text: 'не введи нас в искушение, но избавь нас от лукавого', translit: 'ne vvedi nas v iskusheniye, no izbav’ nas ot lukavogo', gloss: T('Não nos conduzas à tentação, mas livra-nos do mal.') },
  ],
  tables: [
    { caption: T('Os verbos da oração'), head: [T('Texto'), T('Verbo'), T('Forma')], rows: [['да святится', 'святиться', T('desejo, terceira pessoa')], ['да приидет', 'прийти', T('desejo, terceira pessoa')], ['дай', 'дать', T('imperativo perfectivo')], ['прости', 'простить', T('imperativo perfectivo')], ['прощаем', 'прощать', T('presente, «nós»')], ['избавь', 'избавить', T('imperativo perfectivo')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Em {да святится имя Твое}, o sujeito é:'), options: [T('{имя Твое}'), T('{да}'), T('um «nós» que não aparece')], answer: 0, explanation: T('{имя} está no nominativo, e o verbo concorda com ele na terceira pessoa.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete com {мы} no dativo: «прости ___ долги наши».'), answer: 'нам', hint: T('A quem se perdoa a dívida?'), explanation: T('{простить} leva a pessoa no dativo.') },
    { kind: 'choose', prompt: T('Por que Lucas usa {подавай}, e não {дай}?'), options: [T('o pedido vale para cada dia'), T('o pedido fala do passado'), T('o pão está no genitivo')], answer: 0, explanation: T('{на каждый день} indica repetição, e a repetição pede o imperfectivo.') },
    { kind: 'match', prompt: T('Ligue o trecho ao caso do nome.'), pairs: [{ a: 'на небесах', b: T('prepositivo') }, { a: 'должникам', b: T('dativo') }, { a: 'в искушение', b: T('acusativo, destino') }, { a: 'от лукавого', b: T('genitivo') }], answer: [0, 1, 2, 3], explanation: T('Os finais {-ах}, {-ам}, {-ого} e o {в} de movimento dão a resposta.') },
  ],
};
