import { C, T, V } from '../shared.mts';

export default {
  id: 21,
  title: T('Prefixos que não se soltam'),
  subtitle: T('verstehen: ich verstehe'),
  section: T('Os verbos'),
  bibleRef: ['MAT.6.13', '1CO.13.7', 'MAT.5.7'],
  body: C(`Oito prefixos ficam sempre presos ao verbo: {be-}, {emp-}, {ent-}, {er-}, {ge-}, {miss-}, {ver-} e {zer-}. {verstehen} «entender» dá {ich verstehe dich} «eu te entendo», sem nada no fim da frase.

## A força cai na raiz

Diz-se verSTEhen, beSUchen «visitar», erKLÄren «explicar». Nos verbos que se separam é o contrário: AUFstehen.

## O que os prefixos sugerem

O sentido nem sempre se adivinha, mas há tendências. {zer-} indica quebrar em pedaços: {zerbrechen} «despedaçar». {ent-} indica afastar: {entkommen} «escapar». {er-} costuma indicar resultado: {erkennen} «reconhecer», de {kennen}. {ver-} às vezes indica perda ou erro: {verlieren} «perder», {verführen} «desencaminhar».

## be- e o objeto direto

{be-} muitas vezes dá ao verbo um objeto direto: {auf die Frage antworten} «responder à pergunta» é o mesmo que {die Frage beantworten}, com acusativo.`),
  vocab: [
    V('verstehen', 'verstehen', 'entender'),
    V('besuchen', 'besuchen', 'visitar'),
    V('erklären', 'erklären', 'explicar'),
    V('bekommen', 'bekommen', 'receber'),
    V('erkennen', 'erkennen', 'reconhecer'),
    V('verlieren', 'verlieren', 'perder'),
    V('erlösen', 'erlösen', 'redimir, livrar'),
    V('vergeben', 'vergeben', 'perdoar'),
    V('antworten', 'antworten', 'responder'),
    V('die Frage', 'Frage', 'pergunta'),
  ],
  rules: [
    { n: '1', text: T('{be-}, {emp-}, {ent-}, {er-}, {ge-}, {miss-}, {ver-}, {zer-} não se separam.') },
    { n: '2', text: T('Em geral, a força cai na raiz: verSTEhen.') },
    { n: '3', text: T('O prefixo muda o sentido; aprenda o verbo inteiro.') },
  ],
  notes: [
    { label: T('Um falso amigo'), text: T('{bekommen} é «receber»: {Ich bekomme einen Brief} «recebo uma carta». Quem sabe inglês pode confundir com «become», que em alemão é {werden}.') },
  ],
  examples: [
    { text: 'sondern erlöse uns von dem Übel', gloss: T('Mas livra-nos do mal.') },
    { text: 'sie verträgt alles', gloss: T('Ele suporta tudo (o amor).') },
    { text: 'denn sie werden Barmherzigkeit erlangen', gloss: T('Porque alcançarão misericórdia.') },
    { text: 'Ich verstehe die Frage nicht.', gloss: T('Não entendo a pergunta.') },
  ],
  tables: [
    { caption: T('A mesma raiz, outros prefixos'), head: [T('Verbo'), T('Separa?'), T('Exemplo'), T('Sentido')], rows: [['ankommen', T('sim'), 'er kommt an', T('ele chega')], ['bekommen', T('não'), 'er bekommt', T('ele recebe')], ['aufstehen', T('sim'), 'er steht auf', T('ele se levanta')], ['verstehen', T('não'), 'er versteht', T('ele entende')]] },
  ],
  exercise: { kind: 'choose', prompt: T('«Eu te entendo» é:'), options: [T('Ich verstehe dich.'), T('Ich stehe dich ver.'), T('Ich stehe ver dich.')], answer: 0, explanation: T('{ver-} fica preso ao verbo.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete com {besuchen}: «Er ___ seine Mutter» («Ele visita a mãe»).'), answer: 'besucht', hint: T('Presente, terceira pessoa; o prefixo não sai do lugar.'), explanation: T('{be-} não se separa: só a terminação muda.') },
    { kind: 'choose', prompt: T('Qual destes verbos não se separa?'), options: [T('bekommen'), T('ankommen'), T('mitkommen')], answer: 0, explanation: T('{be-} é prefixo preso; {an} e {mit} se soltam no presente.') },
    { kind: 'match', prompt: T('Ligue o verbo ao sentido.'), pairs: [{ a: 'bekommen', b: T('receber') }, { a: 'erklären', b: T('explicar') }, { a: 'verlieren', b: T('perder') }, { a: 'vergeben', b: T('perdoar') }], answer: [0, 1, 2, 3], explanation: T('Em {vergeben} está {geben} «dar»: perdoar é deixar ir.') },
  ],
};
