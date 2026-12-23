import { C, T, V } from '../shared.mts';

export default {
  id: 10,
  title: T('O lugar do pronome'),
  subtitle: T('não me deixes, guia-me, levantar-me-ei'),
  section: T('A regência, a crase e os pronomes'),
  bibleRef: ['MAT.6.11-13', 'LUK.15.18'],
  body: C(`Os pronomes {me}, {te}, {se}, {o}, {lhe}, {nos} e {vos} não têm acento próprio e se apoiam no verbo. Podem ocupar três lugares.

## Próclise: antes do verbo

Certas palavras puxam o pronome para antes. São as negações, {não me deixes}; muitos advérbios, {hoje te vi}; os relativos, {o Deus que me guia}; as conjunções como {quando} e {porque}; e pronomes como {ninguém} e {quem}: {ninguém o viu}.

## Ênclise: depois do verbo

Na escrita formal, o período não começa com esse pronome. Por isso, {guia-me}, {dá-nos}. No Brasil, a fala começa livremente com ele: {me dá um pão}.

## Mesóclise: no meio do verbo

Só ocorre no futuro do presente e no futuro do pretérito, quando nada puxa o pronome: {levantar-me-ei}, {dar-lhe-ia}. É rara hoje, mas comum na Bíblia de Almeida. No futuro não se usa a ênclise.`),
  vocab: [
    V('próclise', 'próclise', 'pronome antes do verbo'),
    V('ênclise', 'ênclise', 'pronome depois do verbo'),
    V('mesóclise', 'mesóclise', 'pronome no meio do verbo'),
    V('deixes', 'deixar', 'abandones'),
    V('induzas', 'induzir', 'leves, conduzas'),
    V('levantar', 'levantar', 'pôr de pé'),
    V('pão', 'pão', 'alimento de farinha assada'),
    V('livra', 'livrar', 'liberta, salva'),
  ],
  rules: [
    { n: '1', text: T('Negação, relativo, conjunção subordinativa e indefinido puxam o pronome para antes.') },
    { n: '2', text: T('Na escrita formal, não comece o período com {me}, {te}, {se}, {o}, {lhe}.') },
    { n: '3', text: T('A mesóclise só existe nos dois futuros do indicativo.') },
  ],
  notes: [
    { label: T('Não é mesóclise'), text: T('{falar-me} tem o pronome depois do infinitivo: é ênclise. {ele me deu} tem o pronome antes: é próclise. Na mesóclise há sempre um pedaço do verbo de cada lado: {falar-me-á}.') },
  ],
  examples: [
    { text: 'O pão nosso de cada dia dá-nos hoje', gloss: T('Ênclise: «nos» vem depois de «dá».') },
    { text: 'não nos induzas à tentação', gloss: T('Próclise: a negação «não» puxa «nos» para antes.') },
    { text: 'Levantar-me-ei, e irei ter com meu pai', gloss: T('Mesóclise: «me» fica entre «levantar» e «ei».') },
  ],
  tables: [
    { caption: T('As três posições'), head: [T('Posição'), T('Lugar'), T('Exemplo')], rows: [[T('próclise'), T('antes'), 'Ninguém o viu.'], [T('mesóclise'), T('no meio'), 'Dar-lhe-ei a coroa.'], [T('ênclise'), T('depois'), 'Guia-me.']] },
  ],
  exercise: { kind: 'choose', prompt: T('Qual frase segue a norma da escrita?'), options: [T('Não deixes-me.'), T('Não me deixes.'), T('Me não deixes.')], answer: 1, explanation: T('{não} puxa o pronome para antes do verbo.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete com o pronome que corresponde a {nós}: «Livra-___ do mal.»'), answer: 'nos', hint: T('Escreve-se sem acento.'), explanation: T('{nós} é forma de sujeito. O complemento é {nos}, sem acento.') },
    { kind: 'choose', prompt: T('No começo do período, com o futuro, a escrita formal pede:'), options: [T('Te direi a verdade.'), T('Dir-te-ei a verdade.'), T('Direi-te a verdade.')], answer: 1, explanation: T('O pronome não abre o período nem vem depois do futuro: fica no meio.') },
    { kind: 'match', prompt: T('Ligue o exemplo à posição do pronome.'), pairs: [{ a: 'Guia-me.', b: T('ênclise') }, { a: 'Ninguém me viu.', b: T('próclise') }, { a: 'Levantar-me-ei.', b: T('mesóclise') }], answer: [0, 1, 2], explanation: T('Veja se o pronome está depois, antes ou no meio do verbo.') },
  ],
};
