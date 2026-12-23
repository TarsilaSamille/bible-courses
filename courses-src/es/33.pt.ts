import { C, T, V } from '../shared.mts';

export default {
  id: 33,
  title: T('Frases dentro de frases'),
  subtitle: T('dice que viene, dijo que venía'),
  section: T('Os números e a frase'),
  bibleRef: ['JHN.3.2', 'JHN.11.25'],
  body: C(`Uma frase pode entrar em outra, ligada por uma palavra como {que}, {porque} ou {cuando}. É a oração subordinada.

## As ligações

{porque} dá a causa, {cuando} o tempo, {si} a condição, {aunque} «embora, ainda que» um obstáculo que não impede.

## Finalidade

Com o mesmo sujeito, {para} + infinitivo: {estudio para aprender} «estudo para aprender». Com sujeitos diferentes, {para que} + subjuntivo: {hablo para que entiendas} «falo para que entendas».

## aunque

Com indicativo, o fato é dado como certo: {aunque llueve, salgo} «embora chova, saio». Com subjuntivo, é uma hipótese: {aunque llueva, saldré} «ainda que chova, sairei».

## Contar o que outro disse

Quando «disse» está no passado, o verbo recua um passo. O presente vai ao imperfeito: «{Vengo}» → {dijo que venía}. O futuro vai ao condicional: «{Vendré}» → {dijo que vendría}. O pretérito vai a {había} + particípio: «{Vine}» → {dijo que había venido}.

## Ordem e pergunta

A ordem vai ao subjuntivo: «{Ven}» → {le dijo que viniera}. A pergunta de sim ou não leva {si}: {preguntó si venía} «perguntou se vinha».`),
  vocab: [
    V('que', 'que', 'que'),
    V('porque', 'porque', 'porque'),
    V('aunque', 'aunque', 'embora, ainda que'),
    V('estudiar', 'estudiar', 'estudar'),
    V('contestar', 'contestar', 'responder'),
    V('prometer', 'prometer', 'prometer'),
    V('señal', 'señal', 'sinal'),
    V('muerto', 'muerto', 'morto'),
    V('resurrección', 'resurrección', 'ressurreição'),
    V('ayer', 'ayer', 'ontem'),
  ],
  rules: [
    { n: '1', text: T('Mesmo sujeito: {para} + infinitivo. Outro sujeito: {para que} + subjuntivo.') },
    { n: '2', text: T('«{Vengo}» → {dijo que venía}. «{Vendré}» → {dijo que vendría}.') },
    { n: '3', text: T('Ordem contada: {le dijo que} + subjuntivo passado.') },
  ],
  notes: [
    { label: T('As palavras que apontam também mudam'), text: T('Junto com o verbo mudam a pessoa e o tempo: «{Te veré mañana}» → {dijo que me vería al día siguiente}. A Reina-Valera costuma citar a fala direta depois de dois-pontos.') },
  ],
  examples: [
    { text: 'sabemos que has venido de Dios como maestro', gloss: T('Sabemos que vieste de Deus como mestre.') },
    { text: 'el que cree en mí, aunque esté muerto, vivirá', gloss: T('Quem crê em mim, ainda que esteja morto, viverá.') },
    { text: 'Jesús prometió que volvería.', gloss: T('Jesus prometeu que voltaria.') },
  ],
  tables: [
    { caption: T('Do discurso direto ao indireto'), head: [T('O que disse'), T('Como se conta'), T('Mudança')], rows: [['Vengo', 'Dijo que venía', T('presente → imperfeito')], ['Vendré', 'Dijo que vendría', T('futuro → condicional')], ['Vine', 'Dijo que había venido', T('pretérito → {había} + particípio')], ['¡Ven!', 'Le dijo que viniera', T('ordem → subjuntivo')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Pedro disse ontem: «Vengo». Conta-se: {Pedro dijo que ___}.'), options: [T('venía'), T('vendría'), T('vengo')], answer: 0, explanation: T('O presente recua para o imperfeito. {vendría} viria de «Vendré».') },
  exercises: [
    { kind: 'fill', prompt: T('Complete com o condicional de {volver}: «Dijo: Volveré. Dijo que ___».'), answer: 'volvería', hint: T('Infinitivo inteiro como base.'), explanation: T('O futuro, contado no passado, vira condicional.') },
    { kind: 'choose', prompt: T('Eu estudo e eu aprendo. Qual frase está certa?'), options: [T('Estudio para aprender'), T('Estudio para que aprendo'), T('Estudio para aprendo')], answer: 0, explanation: T('Com o mesmo sujeito, {para} vai com o infinitivo.') },
    { kind: 'match', prompt: T('Ligue a palavra à ideia.'), pairs: [{ a: 'porque', b: T('causa') }, { a: 'para que', b: T('finalidade') }, { a: 'si', b: T('condição') }, { a: 'aunque', b: T('obstáculo que não impede') }], answer: [0, 1, 2, 3], explanation: T('A palavra de ligação já anuncia que tipo de frase vem depois.') },
  ],
};
