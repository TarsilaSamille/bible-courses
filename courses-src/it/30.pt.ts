import { C, T, V } from '../shared.mts';

export default {
  id: 30,
  title: T('A frase inteira'),
  subtitle: T('è arrivata Maria; bisogna pregare; lo vedo, Pietro'),
  section: T('Leituras e revisão'),
  bibleRef: ['LUK.15.20', 'LUK.2.11'],
  body: C(`Agora as peças juntas, com o que o italiano faz de próprio.

## O sujeito pode vir depois

Com novidade, o verbo abre: {è arrivata Maria} «chegou Maria», {è nato per voi un Salvatore}. O verbo concorda com o sujeito mesmo assim.

## O objeto na frente

Quando se põe o objeto antes, um pronome o repete: {il pane lo compro io} «o pão, compro eu».

## Precisar e gostar

{bisogna} + infinitivo é «é preciso»: {bisogna pregare}. {piacere} funciona como «agradar»: {mi piace il libro} «gosto do livro», {mi piacciono i libri} «gosto dos livros». Quem gosta é {mi}.

## Mandar fazer

{fare} + infinitivo: {ti faccio leggere} «faço-te ler», {mi fa riposare} «ele me faz descansar».

## Destacar

{È … che}: {è Dio che salva} «é Deus quem salva».`),
  vocab: [
    V('bisogna', 'bisogna', 'é preciso'),
    V('piacere', 'piacere', 'agradar'),
    V('comprare', 'comprare', 'comprar'),
    V('riposare', 'riposare', 'descansar'),
    V('salvatore', 'salvatore', 'salvador'),
    V('compassione', 'compassione', 'compaixão'),
    V('correre', 'correre', 'correr'),
    V('baciare', 'baciare', 'beijar'),
  ],
  rules: [
    { n: '1', text: T('Sujeito novo pode vir depois do verbo.') },
    { n: '2', text: T('Objeto na frente pede pronome: {il pane lo compro}.') },
    { n: '3', text: T('{piacere} concorda com o que agrada.') },
  ],
  notes: [
    { label: T('O passato remoto na leitura'), text: T('Na narrativa você verá {disse}, {vide} «viu», {ebbe} «teve», {corse} «correu», {andò} «foi». Basta reconhecer; ao falar, use o {passato prossimo}.') },
  ],
  examples: [
    { text: 'suo padre lo vide e ne ebbe compassione', gloss: T('Seu pai o viu e teve compaixão dele.') },
    { text: 'è nato per voi un Salvatore', gloss: T('Nasceu para vós um Salvador.') },
    { text: 'Mi piacciono i Salmi.', gloss: T('Gosto dos Salmos.') },
  ],
  tables: [
    { caption: T('Passato remoto para reconhecer'), head: [T('Forma'), T('Infinitivo'), T('Sentido')], rows: [['vide', 'vedere', T('viu')], ['ebbe', 'avere', T('teve')], ['corse', 'correre', T('correu')], ['venne', 'venire', T('veio')], ['fu', 'essere', T('foi')]] },
  ],
  exercise: { kind: 'choose', prompt: T('«Gosto dos livros» é:'), options: [T('Mi piacciono i libri'), T('Mi piace i libri'), T('Io piaccio i libri')], answer: 0, explanation: T('O sujeito é {i libri}, e o verbo vai para o plural.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete: «Il pane ___ compro io».'), answer: 'lo', hint: T('Repete {il pane}.'), explanation: T('Objeto na frente é retomado por um pronome do mesmo gênero.') },
    { kind: 'choose', prompt: T('Em {ne ebbe compassione}, {ne} é:'), options: [T('dele'), T('não'), T('nem')], answer: 0, explanation: T('{avere compassione di} pede {di}, e {ne} substitui {di lui}.') },
    { kind: 'match', prompt: T('Ligue o passato remoto ao passato prossimo.'), pairs: [{ a: 'disse', b: 'ha detto' }, { a: 'vide', b: 'ha visto' }, { a: 'venne', b: 'è venuto' }, { a: 'corse', b: 'è corso' }], answer: [0, 1, 2, 3], explanation: T('O fato é o mesmo; muda o tom, de narrativa para conversa.') },
  ],
};
