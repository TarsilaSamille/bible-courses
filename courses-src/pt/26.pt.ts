import { C, T, V } from '../shared.mts';

export default {
  id: 26,
  title: T('Ligar frases iguais: e, mas, ou, pois'),
  subtitle: T('e, nem, mas, porém, ou, pois, portanto'),
  section: T('As palavras de ligação'),
  bibleRef: ['ROM.6.23', 'MRK.10.27', 'ROM.5.1', 'PSA.22.8'],
  body: C(`As conjunções coordenativas ligam duas frases que valem por si.

## Somar

{e} soma. A Bíblia começa muitas frases com {E}, para levar a história adiante: {E disse Deus}. {nem} soma negativas.

## Opor

{mas} abre a segunda frase: {morreu, mas vive}. {porém}, {contudo} e {todavia} dizem o mesmo em tom formal e têm lugar livre: {Jesus, porém, olhando para eles, disse}. Não confunda {mas} «porém» com {mais} «em maior quantidade».

## Escolher

{ou} dá uma opção. Repetido, mostra os dois lados: {ou vivamos ou morramos}.

## Explicar e concluir

{porque} e {porquanto} dão a razão. {portanto} e {logo} dão a conclusão: {Penso, logo existo}.

## Os dois pois

Antes do verbo, no começo da frase, {pois} explica, como {porque}: {livre-o, pois nele tem prazer}. Depois do verbo, entre vírgulas, {pois} conclui, como {portanto}: {Sendo, pois, justificados pela fé, temos paz com Deus}. {pois} não é «mas».`),
  vocab: [
    V('mas', 'mas', 'porém'),
    V('porém', 'porém', 'mas'),
    V('todavia', 'todavia', 'mas, ainda assim'),
    V('ou', 'ou', 'indica opção'),
    V('pois', 'pois', 'porque; portanto'),
    V('porque', 'porque', 'pela razão de que'),
    V('portanto', 'portanto', 'por isso'),
    V('justificados', 'justificar', 'declarados justos'),
    V('salário', 'salário', 'pagamento do trabalho'),
    V('prazer', 'prazer', 'alegria, gosto'),
  ],
  rules: [
    { n: '1', text: T('{mas} abre a frase; {porém} pode vir depois da primeira palavra.') },
    { n: '2', text: T('{pois} no começo da frase: «porque».') },
    { n: '3', text: T('{pois} depois do verbo, entre vírgulas: «portanto».') },
  ],
  notes: [
    { label: T('Logo'), text: T('{logo} tem dois usos. Como advérbio de tempo, é «em pouco tempo»: {ele virá logo}. Entre duas frases, é «portanto»: {creio, logo falo}.') },
  ],
  examples: [
    { text: 'mas o dom gratuito de Deus é a vida eterna', gloss: T('Porém, o presente de Deus é viver para sempre.') },
    { text: 'Jesus, porém, olhando para eles, disse', gloss: T('Mas Jesus olhou para eles e falou.') },
    { text: 'livre-o, pois nele tem prazer', gloss: T('Que o salve, porque gosta dele.') },
    { text: 'Sendo, pois, justificados pela fé, temos paz com Deus', gloss: T('Portanto, declarados justos pela fé, estamos em paz com Deus.') },
  ],
  tables: [
    { caption: T('O que cada uma faz'), head: [T('Função'), T('Conjunções')], rows: [[T('somar'), 'e, nem'], [T('opor'), 'mas, porém, contudo, todavia'], [T('escolher'), 'ou'], [T('explicar'), 'porque, porquanto, pois'], [T('concluir'), T('portanto, logo; pois + vírgulas')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Em {Orai, pois o dia está perto}, {pois} quer dizer:'), options: [T('mas'), T('ou'), T('porque')], answer: 2, explanation: T('Está no começo da segunda frase e dá a razão da ordem.') },
  exercises: [
    { kind: 'fill', prompt: T('Ponha a palavra de oposição de três letras: «Ele caiu, ___ não morreu».'), answer: 'mas', hint: T('Não a confunda com a palavra de quantidade.'), explanation: T('{mas} opõe duas frases; {mais} fala de quantidade.') },
    { kind: 'choose', prompt: T('Em {Vinde, pois, e vede}, {pois} equivale a:'), options: [T('todavia'), T('porquanto'), T('portanto')], answer: 2, explanation: T('Depois do verbo e entre vírgulas, {pois} conclui.') },
    { kind: 'match', prompt: T('Ligue a conjunção à função.'), pairs: [{ a: 'ou', b: T('escolher') }, { a: 'porém', b: T('opor') }, { a: 'porquanto', b: T('explicar') }, { a: 'portanto', b: T('concluir') }], answer: [0, 1, 2, 3], explanation: T('Cada conjunção mostra a relação entre as duas frases.') },
  ],
};
