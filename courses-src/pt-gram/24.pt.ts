import { C, T, V } from '../shared.mts';

export default {
  id: 24,
  title: T('As figuras de linguagem'),
  subtitle: T('Eu sou a videira, vós, as varas'),
  section: T('O sentido e as orações subordinadas'),
  bibleRef: ['PSA.42.1', 'JHN.15.5', 'MRK.4.41'],
  body: C(`Uma figura de linguagem usa a palavra ou a frase de modo menos comum para dar força ao que se diz. A Bíblia tem muitas, sobretudo na poesia.

## Comparar

A comparação traz uma palavra que liga os dois lados, como {como}: {ele é forte como um leão}. A metáfora diz que uma coisa é outra, sem essa palavra: {Eu sou a videira}.

## Trocar ou dar vida

A metonímia usa um nome por outro com que tem relação: {ler Isaías} é ler o livro dele. A personificação dá ação humana a coisas: {o vento obedece}.

## Opor e exagerar

A antítese aproxima opostos: {a luz e as trevas}. A hipérbole exagera: {chorei rios de lágrimas}.

## Repetir e omitir

A anáfora repete o começo: {tudo crê, tudo espera}. A elipse omite o que se entende. Em {eu sou a videira, vós, as varas}, falta {sois}; quando o verbo já apareceu antes, chama-se também zeugma.`),
  vocab: [
    V('comparação', 'comparação', 'aproximação com «como»'),
    V('metáfora', 'metáfora', 'comparação sem palavra de ligação'),
    V('antítese', 'antítese', 'aproximação de opostos'),
    V('hipérbole', 'hipérbole', 'exagero'),
    V('videira', 'videira', 'planta que dá uvas'),
    V('varas', 'vara', 'ramos da videira'),
    V('cervo', 'cervo', 'veado'),
    V('suspira', 'suspirar', 'deseja muito'),
    V('lágrima', 'lágrima', 'gota que cai dos olhos'),
  ],
  rules: [
    { n: '1', text: T('Com {como}: comparação. Sem ele: metáfora.') },
    { n: '2', text: T('Anáfora repete o começo; elipse omite o que se entende.') },
    { n: '3', text: T('Primeiro diga qual é a figura; depois, o que ela destaca.') },
  ],
  notes: [
    { label: T('Dois lados da comparação'), text: T('Em {como o cervo brama}, o salmo compara o desejo da alma com a sede do animal. Pergunte sempre o que os dois lados têm em comum: aqui, a falta que se sente.') },
  ],
  examples: [
    { text: 'Como o cervo brama pelas correntes das águas', gloss: T('Comparação: a palavra «como» liga os dois lados.') },
    { text: 'Eu sou a videira, vós, as varas', gloss: T('Metáfora; na segunda parte há elipse de «sois».') },
    { text: 'até o vento e o mar lhe obedecem', gloss: T('Personificação: o vento e o mar agem como quem ouve uma ordem.') },
  ],
  tables: [
    { caption: T('Algumas figuras'), head: [T('Figura'), T('O que faz'), T('Exemplo')], rows: [[T('comparação'), T('aproxima com «como»'), 'forte como um leão'], [T('metáfora'), T('diz que um é o outro'), 'Eu sou a porta.'], [T('metonímia'), T('usa um nome por outro'), 'ler Isaías'], [T('antítese'), T('aproxima opostos'), 'luz e trevas'], [T('anáfora'), T('repete o começo'), 'tudo crê, tudo espera']] },
  ],
  exercise: { kind: 'choose', prompt: T('{Eu sou a porta} é:'), options: [T('metáfora'), T('comparação'), T('hipérbole')], answer: 0, explanation: T('Diz que um é o outro, sem {como}.') },
  exercises: [
    { kind: 'fill', prompt: T('Em {vós, as varas}, a forma omitida do verbo {ser} é ___.'), answer: 'sois', hint: T('Presente, com o sujeito {vós}.'), explanation: T('Com {eu} o verbo era {sou}; com {vós} a forma muda.') },
    { kind: 'choose', prompt: T('Que figura há em {ele é forte como um leão}?'), options: [T('comparação'), T('metáfora'), T('antítese')], answer: 0, explanation: T('A palavra {como} aparece e liga {ele} a {leão}.') },
    { kind: 'match', prompt: T('Ligue o exemplo à figura.'), pairs: [{ a: 'Tudo crê, tudo espera.', b: T('anáfora') }, { a: 'Chorei rios de lágrimas.', b: T('hipérbole') }, { a: 'O mar ouviu a ordem.', b: T('personificação') }, { a: 'Passou da morte para a vida.', b: T('antítese') }], answer: [0, 1, 2, 3], explanation: T('Repetição, exagero, ação humana dada a uma coisa e aproximação de opostos.') },
  ],
};
