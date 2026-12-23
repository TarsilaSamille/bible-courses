import { C, T, V } from '../shared.mts';

export default {
  id: 2,
  title: T('Pinyin: as letras e os sons'),
  subtitle: T('qī · chī · xī · nǚ'),
  section: T('Escrita e sons'),
  bibleRef: ['JHN.20.19', 'JHN.14.6'],
  body: C(`O pinyin escreve o som do mandarim com letras latinas. As letras são conhecidas, mas várias têm outro valor.

## O sopro

{b}, {d} e {g} soam como «p», «t» e «c» em «pá», «tá» e «cá». {p}, {t} e {k} são os mesmos sons seguidos de um sopro de ar. {爸} (bà) «pai» não tem sopro; {怕} (pà) «temer» tem.

## Língua à frente

Em {j}, {q} e {x} a língua fica baixa, atrás dos dentes, e o meio dela sobe. {q} lembra o «tch» de «tchau», com sopro: {七} (qī) «sete». {j} é o mesmo sem sopro. {x} lembra um «ch» de «chá» bem leve: {西} (xī) «oeste».

## Língua para trás

Em {zh}, {ch}, {sh} e {r} a ponta da língua se levanta para trás: {吃} (chī) «comer», {诗} (shī) «poema, salmo». Depois dessas letras, e de {z}, {c} e {s}, o {i} não soa «i»: ele só prolonga a consoante.

## O ü

Diga «i» com os lábios em bico, como para «u». Esse é o som de {女} (nǚ). Logo depois de {j}, {q}, {x} e {y}, os dois pontos somem, mas o som continua: {去} (qù) «ir» se diz com {ü}.`),
  vocab: [
    V('爸', '爸', 'pai (bà)'),
    V('怕', '怕', 'temer (pà)'),
    V('大', '大', 'grande (dà)'),
    V('他', '他', 'ele (tā)'),
    V('七', '七', 'sete (qī)'),
    V('西', '西', 'oeste (xī)'),
    V('吃', '吃', 'comer (chī)'),
    V('诗', '诗', 'poema, salmo (shī)'),
    V('去', '去', 'ir (qù)'),
    V('平安', '平安', 'paz (píng\'ān)'),
  ],
  rules: [
    { n: '1', text: T('{b}, {d}, {g}, {j}, {zh}, {z}: sem sopro. {p}, {t}, {k}, {q}, {ch}, {c}: com sopro.') },
    { n: '2', text: T('{c} soa «ts» com sopro, nunca «k».') },
    { n: '3', text: T('A letra {u} logo depois de {j}, {q}, {x} ou {y} se lê {ü}.') },
  ],
  notes: [
    { label: T('O apóstrofo'), text: T('Em {平安} (píng\'ān) o apóstrofo separa as duas sílabas: píng + ān. Ele aparece quando a segunda sílaba começa com {a}, {e} ou {o}.') },
  ],
  examples: [
    { text: '愿你们平安！', translit: 'Yuàn nǐmen píng\'ān!', gloss: T('Paz seja convosco!') },
    { text: '我就是道路、真理、生命', translit: 'Wǒ jiù shì dàolù, zhēnlǐ, shēngmìng', gloss: T('Eu sou o caminho, a verdade, a vida.') },
    { text: '他去。', translit: 'Tā qù.', gloss: T('Ele vai.') },
  ],
  tables: [
    { caption: T('Pares que se confundem'), head: [T('Letra'), T('Exemplo'), 'Pinyin', T('Como se faz')], rows: [['b', '爸', 'bà', T('sem sopro')], ['p', '怕', 'pà', T('com sopro')], ['x', '西', 'xī', T('língua à frente')], ['sh', '诗', 'shī', T('língua para trás')], ['q', '七', 'qī', T('à frente, com sopro')], ['ch', '吃', 'chī', T('para trás, com sopro')]] },
  ],
  exercise: { kind: 'choose', prompt: T('O que distingue {p} de {b} em pinyin?'), options: [T('a posição da língua'), T('o tom da sílaba'), T('o sopro de ar')], answer: 2, explanation: T('Os dois se fazem com os lábios; {p} solta ar depois, {b} não.') },
  exercises: [
    { kind: 'fill', prompt: T('Escreva o caractere chinês que se lê qù e significa «ir»: ___'), answer: '去', hint: T('É o verbo da frase «Ele vai», nos exemplos.'), explanation: T('Em {去} (qù), o u se lê {ü}, porque vem depois de {q}.') },
    { kind: 'choose', prompt: T('Em qual destas palavras a ponta da língua se levanta para trás?'), options: [T('七 (qī)'), T('西 (xī)'), T('吃 (chī)')], answer: 2, explanation: T('{zh}, {ch}, {sh} e {r} são os sons de língua para trás; {q} e {x} são de língua à frente.') },
    { kind: 'match', prompt: T('Ligue o caractere ao pinyin.'), pairs: [{ a: '爸', b: 'bà' }, { a: '怕', b: 'pà' }, { a: '西', b: 'xī' }, { a: '诗', b: 'shī' }], answer: [0, 1, 2, 3], explanation: T('Dois pares próximos: com e sem sopro, e língua à frente e para trás.') },
  ],
};
