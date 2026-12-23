import { C, T, V } from '../shared.mts';

export default {
  id: 35,
  title: T('Leitura: João 1.1-5 e 14'),
  subtitle: T('Jn 1.1-5, 14'),
  section: T('Leituras'),
  bibleRef: ['JHN.1.1-5', 'JHN.1.14'],
  body: C(`O começo de João tem frases curtas e poucas palavras, que voltam sempre. É uma boa leitura para ver o imperfeito e a passiva.

## No princípio (v. 1-2)

{Au commencement était la Parole}: o verbo vem antes do sujeito, para começar pelo tempo. {était} é imperfeito: descreve o que já era, sem dizer quando começou.

{Elle était au commencement avec Dieu}. O pronome é {elle}, porque {parole} é feminino em francês.

## Tudo foi feito (v. 3)

{Toutes choses ont été faites par elle}: passiva no {passé composé}, com o agente {par elle}. {faites} concorda com {choses}, feminino plural. Depois, {rien … n’a été fait}: com {rien}, o verbo leva {n’}, e {fait} fica no masculino singular.

## A luz (v. 4-5)

{La lumière luit dans les ténèbres}: {luit}, de {luire}, é presente: a luz continua brilhando. {ne l’ont point reçue}: {l’} é {la lumière}, por isso {reçue} tem {-e}.

## A Palavra feita carne (v. 14)

{la parole a été faite chair, et elle a habité parmi nous}. {pleine de grâce et de vérité} concorda com {elle}. {nous avons contemplé sa gloire}: agora falam testemunhas, com «nós».`),
  vocab: [
    V('luire', 'luire', 'brilhar'),
    V('ténèbres', 'ténèbres', 'trevas'),
    V('reçu', 'recevoir', 'recebido'),
    V('chair', 'chair', 'carne'),
    V('plein', 'plein', 'cheio'),
    V('contempler', 'contempler', 'contemplar'),
    V('fils', 'fils', 'filho'),
    V('unique', 'unique', 'único'),
    V('habiter', 'habiter', 'morar, habitar'),
    V('point', 'point', 'não (com ne)'),
  ],
  rules: [
    { n: '1', text: T('{était} descreve; {a été fait} conta um fato na passiva.') },
    { n: '2', text: T('O pronome segue o gênero da palavra francesa: {la parole}, {elle}.') },
    { n: '3', text: T('{l’} antes de {avoir}: o particípio concorda com a palavra que ele substitui.') },
  ],
  notes: [
    { label: T('Palavra e Verbo'), text: T('A Segond traduz «a Palavra» por {la Parole}, feminino. Outras traduções francesas dizem {le Verbe}, masculino, e então o pronome é {il}. O gênero vem da palavra escolhida.') },
  ],
  examples: [
    { text: 'et la Parole était avec Dieu, et la Parole était Dieu', gloss: T('E a Palavra estava com Deus, e a Palavra era Deus.') },
    { text: 'rien de ce qui a été fait n’a été fait sans elle', gloss: T('Nada do que foi feito foi feito sem ela.') },
    { text: 'La lumière luit dans les ténèbres, et les ténèbres ne l’ont point reçue', gloss: T('A luz brilha nas trevas, e as trevas não a receberam.') },
    { text: 'et nous avons contemplé sa gloire', gloss: T('E contemplamos a sua glória.') },
  ],
  tables: [
    { caption: T('Os tempos do texto'), head: [T('Forma'), T('Tempo'), T('Versículo')], rows: [['était', T('imperfeito'), '1, 2, 4'], ['ont été faites', T('passé composé, passiva'), '3'], ['luit', T('presente'), '5'], ['ont reçue', 'passé composé', '5'], ['a habité', 'passé composé', '14']] },
  ],
  exercise: { kind: 'choose', prompt: T('Em {ne l’ont point reçue}, por que {reçue} tem {-e}?'), options: [T('{les ténèbres} é feminino'), T('o verbo é passivo'), T('{l’} substitui {la lumière}')], answer: 2, explanation: T('Com {avoir}, o particípio concorda com o objeto direto que vem antes, não com o sujeito.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete: «La lumière luit dans les ___» («nas trevas»).'), answer: 'ténèbres', hint: T('Usa-se no plural, e é o contrário de {lumière}.'), explanation: T('Como «trevas» em português, {ténèbres} se usa em geral no plural.') },
    { kind: 'choose', prompt: T('Que tempo é {était} no versículo 1?'), options: [T('presente'), T('passé simple'), T('imperfeito')], answer: 2, explanation: T('É de {être}. O {passé simple} seria {fut}, e o presente, {est}.') },
    { kind: 'match', prompt: T('Ligue o começo ao fim da frase, como no texto.'), pairs: [{ a: 'Au commencement', b: 'était la Parole' }, { a: 'et la vie', b: 'était la lumière des hommes' }, { a: 'pleine', b: 'de grâce et de vérité' }], answer: [0, 1, 2], explanation: T('Nos versículos 1, 4 e 14, cada parte se completa de uma só destas maneiras no texto.') },
  ],
};
