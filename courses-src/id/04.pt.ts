import { C, T, V } from '../shared.mts';

export default {
  id: 4,
  title: T('Tempo e negação'),
  subtitle: T('sudah, sedang, akan, belum; tidak, bukan'),
  section: T('O verbo'),
  bibleRef: ['JHN.1.14', 'MAT.5.8', 'JHN.19.30'],
  body: C(`Quatro palavras antes do verbo mostram em que ponto está a ação.

{sudah} diz que já aconteceu: {dia sudah datang} «ele já chegou». {telah} é o mesmo, em estilo escrito e bíblico. {sedang} diz que está acontecendo: {dia sedang berdoa} «ele está orando». {akan} aponta para o futuro: {dia akan datang} «ele virá».

## Dizer não

{tidak} nega verbos e adjetivos: {dia tidak datang} «ele não veio», {tidak baik} «não é bom». {bukan} nega nomes: {dia bukan nabi} «ele não é profeta». Trocar os dois é o erro mais comum de quem começa.

## Ainda não

O contrário de {sudah} é {belum} «ainda não»: {dia belum datang} «ele ainda não chegou». {belum} já contém a negação, por isso não se junta {tidak} com {sudah}. À pergunta «já comeu?» responde-se {sudah} ou {belum}.`),
  vocab: [
    V('sudah', 'sudah', 'já'),
    V('telah', 'telah', 'já (escrito, bíblico)'),
    V('sedang', 'sedang', 'estar fazendo'),
    V('akan', 'akan', 'vai (futuro)'),
    V('belum', 'belum', 'ainda não'),
    V('tidak', 'tidak', 'não (verbo, adjetivo)'),
    V('bukan', 'bukan', 'não (nome)'),
    V('berdoa', 'doa', 'orar'),
    V('nabi', 'nabi', 'profeta'),
    V('selesai', 'selesai', 'terminado'),
  ],
  rules: [
    { n: '1', text: T('Verbo ou adjetivo: {tidak}. Nome ou pronome: {bukan}.') },
    { n: '2', text: T('«Ainda não» é {belum}, sozinho.') },
    { n: '3', text: T('As marcas de tempo vêm logo antes do verbo.') },
  ],
  notes: [
    { label: T('Só quando faz falta'), text: T('Se o contexto já diz o tempo, a marca é dispensável: {kemarin dia datang} «ontem ele veio».') },
  ],
  examples: [
    { text: 'Firman itu telah menjadi manusia', gloss: T('A Palavra se tornou homem.') },
    { text: 'mereka akan melihat Allah', gloss: T('Eles verão a Deus.') },
    { text: 'Sudah selesai.', gloss: T('Está consumado.') },
    { text: 'Dia belum percaya.', gloss: T('Ele ainda não crê.') },
  ],
  tables: [
    { caption: T('Antes do verbo'), head: [T('Palavra'), T('Sentido'), T('Exemplo')], rows: [['sudah', T('já'), 'dia sudah datang'], ['sedang', T('em curso'), 'dia sedang datang'], ['akan', T('futuro'), 'dia akan datang'], ['belum', T('ainda não'), 'dia belum datang']] },
  ],
  exercise: { kind: 'choose', prompt: T('Como se diz «ele não é profeta»?'), options: [T('Dia tidak nabi'), T('Dia bukan nabi'), T('Dia belum tidak nabi')], answer: 1, explanation: T('{nabi} é nome, e nome se nega com {bukan}.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete: «Dia ___ berdoa» («ele está orando»).'), answer: 'sedang', hint: T('Marca a ação em curso.'), explanation: T('{sedang} mostra que a ação acontece naquele momento.') },
    { kind: 'choose', prompt: T('Qual é a forma certa de «ele ainda não chegou»?'), options: [T('Dia tidak sudah datang'), T('Dia belum datang'), T('Dia bukan datang')], answer: 1, explanation: T('{belum} já quer dizer «ainda não». A combinação de {tidak} com {sudah} não se usa.') },
    { kind: 'match', prompt: T('Ligue a marca ao sentido.'), pairs: [{ a: 'sudah', b: T('já') }, { a: 'akan', b: T('futuro') }, { a: 'belum', b: T('ainda não') }, { a: 'sedang', b: T('em curso') }], answer: [0, 1, 2, 3], explanation: T('Todas ficam antes do verbo, que não muda.') },
  ],
};
