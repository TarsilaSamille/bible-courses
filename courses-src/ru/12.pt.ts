import { C, T, V } from '../shared.mts';

export default {
  id: 12,
  title: T('Este, aquele, quem, que'),
  subtitle: T('этот, тот, кто, который'),
  section: T('Pronomes e numerais'),
  bibleRef: ['1JN.4.8', '1JN.4.16', 'JHN.1.15'],
  body: C(`Depois de «eu» e «meu» vêm as palavras que apontam e as que ligam uma frase a outra.

## Este e aquele

{этот} «este» e {тот} «aquele» mudam com o nome: {этот дом}, {эта книга}, {это слово}, {эти люди}; {тот}, {та}, {то}, {те}.

{это} sozinho no começo quer dizer «isto é» e não muda: {Это мой дом} «Esta é a minha casa», {Это мои братья} «Estes são os meus irmãos».

## Quem e o quê

{кто} é para pessoas e {что} para coisas. {что} também liga frases: {я знаю, что Он там} «sei que Ele está lá».

## O par {кто… тот}

{Кто не любит, тот не знает Бога}: «quem não ama, esse não conhece a Deus». O {тот} retoma o {кто}.

## {который}, «que, o qual»

{который} toma o gênero e o número do nome anterior, mas o caso vem do seu papel na própria oração. Em {книга, которую я читаю} «o livro que leio», é feminino por causa de {книга} e acusativo porque é o objeto de {читаю}. Antes dele vai uma vírgula, às vezes com uma preposição no meio: {дом, в котором я живу} «a casa em que moro».`),
  vocab: [
    V('этот', 'этот', 'este'),
    V('тот', 'тот', 'aquele, esse'),
    V('который', 'который', 'que, o qual'),
    V('какой', 'какой', 'qual, que tipo de'),
    V('где', 'где', 'onde'),
    V('когда', 'когда', 'quando'),
    V('познать', 'познать', 'conhecer (chegar a)'),
    V('сказать', 'сказать', 'dizer'),
    V('читать', 'читать', 'ler'),
    V('иметь', 'иметь', 'ter'),
  ],
  rules: [
    { n: '1', text: T('{этот} e {тот} concordam com o nome; {это} «isto é» não muda.') },
    { n: '2', text: T('{который}: gênero e número do nome anterior, caso da própria oração.') },
    { n: '3', text: T('Antes da oração com {который} vai vírgula.') },
  ],
  notes: [
    { label: T('O antigo {сей}'), text: T('A Bíblia Sinodal usa ainda {сей}, {сия}, {сие}, {сии}, «este, esta, isto, estes», no lugar de {этот}: {слова сии} «estas palavras».') },
  ],
  examples: [
    { text: 'Кто не любит, тот не познал Бога', translit: 'Kto ne lyubit, tot ne poznal Boga', gloss: T('Quem não ama não conheceu a Deus.') },
    { text: 'И мы познали любовь, которую имеет к нам Бог', translit: 'I mɨ poznali lyubov’, kotoruyu imeyet k nam Bog', gloss: T('E nós conhecemos o amor que Deus tem por nós.') },
    { text: 'Сей был Тот, о Котором я сказал', translit: 'Sey bɨl Tot, o Kotorom ya skazal', gloss: T('Este era aquele de quem eu disse.') },
  ],
  tables: [
    { caption: T('который nos casos'), head: [T('Caso'), T('Masculino'), T('Feminino'), T('Neutro'), 'Plural'], rows: [[T('nominativo'), 'который', 'которая', 'которое', 'которые'], [T('genitivo'), 'которого', 'которой', 'которого', 'которых'], [T('dativo'), 'которому', 'которой', 'которому', 'которым'], [T('acusativo (coisa)'), 'который', 'которую', 'которое', 'которые'], [T('acusativo (pessoa)'), 'которого', 'которую', 'которое', 'которых'], ['instrumental', 'которым', 'которой', 'которым', 'которыми'], [T('prepositivo'), 'котором', 'которой', 'котором', 'которых']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Estes são os meus livros» começa com:'), options: [T('Это'), T('Эти'), T('Этот')], answer: 0, explanation: T('Para apresentar, {это} fica igual com qualquer gênero e número: {Это мои книги}.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete com {который}: «сестра, ___ я люблю» («a irmã que eu amo»).'), answer: 'которую', hint: T('Feminino, objeto direto.'), explanation: T('O gênero vem de {сестра}, o acusativo vem de {люблю}.') },
    { kind: 'choose', prompt: T('Em {дом, в котором я живу}, o caso de {котором} vem de:'), options: [T('{в} «em»'), T('{дом}'), T('{я}')], answer: 0, explanation: T('{дом} dá o gênero; a preposição {в}, com lugar, dá o prepositivo.') },
    { kind: 'match', prompt: T('Ligue a palavra ao sentido.'), pairs: [{ a: 'этот', b: T('este') }, { a: 'тот', b: T('aquele') }, { a: 'кто', b: T('quem') }, { a: 'где', b: T('onde') }], answer: [0, 1, 2, 3], explanation: T('{этот} e {тот} apontam; {кто} e {где} perguntam.') },
  ],
};
