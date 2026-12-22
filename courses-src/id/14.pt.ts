import { C, T, V } from '../shared.mts';

export default {
  id: 14,
  title: T('O prefixo ter-'),
  subtitle: T('tertulis, terbuka, terbesar'),
  section: T('Prefixos e sufixos'),
  bibleRef: ['ROM.8.28', '1CO.13.13'],
  body: C(`{ter-} tem três usos principais, mais um com {tidak}; o contexto separa um do outro.

## O estado que ficou

{tertulis} «está escrito», {terbuka} «está aberto», {terkenal} «conhecido». Aqui não interessa quem fez, só o resultado. Compare: {pintu dibuka} «a porta foi aberta (por alguém)», {pintu terbuka} «a porta está aberta».

## Sem querer

{tertidur} «cair no sono», {terjatuh} «cair sem querer». A ação aconteceu sem intenção.

## O mais

Com adjetivo, {ter-} é o superlativo: {besar} «grande», {terbesar} «o maior»; {baik} «bom», {terbaik} «o melhor». Também se diz {paling besar}, com o mesmo sentido.

## Não conseguir

{tidak ter-} indica o que não se consegue: {tidak terhitung} «incontável», {tidak terlihat} «invisível».`),
  vocab: [
    V('tertulis', 'tulis', 'está escrito'),
    V('terbuka', 'buka', 'aberto'),
    V('tertidur', 'tidur', 'cair no sono'),
    V('terbesar', 'besar', 'o maior'),
    V('terbaik', 'baik', 'o melhor'),
    V('terpanggil', 'panggil', 'chamado'),
    V('paling', 'paling', 'o mais'),
    V('terjadi', 'jadi', 'acontecer'),
  ],
  rules: [
    { n: '1', text: T('{di-} conta a ação; {ter-} mostra o resultado.') },
    { n: '2', text: T('{ter-} + adjetivo = «o mais», igual a {paling}.') },
    { n: '3', text: T('{tidak ter-} = o que não se consegue fazer.') },
  ],
  notes: [
    { label: T('Terjadi'), text: T('{terjadi} «acontecer» se aprende como palavra pronta, sem ideia de acaso.') },
  ],
  examples: [
    { text: 'bagi mereka yang terpanggil', gloss: T('Para os que são chamados') },
    { text: 'yang paling besar di antaranya ialah kasih', gloss: T('O maior deles é o amor.') },
    { text: 'Pintu itu terbuka.', gloss: T('A porta está aberta.') },
  ],
  tables: [
    { caption: T('Os usos de ter-'), head: [T('Uso'), T('Exemplo'), T('Sentido')], rows: [[T('estado'), 'tertulis', T('está escrito')], [T('sem querer'), 'terjatuh', T('cair sem querer')], [T('superlativo'), 'terbaik', T('o melhor')]] },
  ],
  exercise: { kind: 'choose', prompt: T('«Está escrito», falando do texto pronto, é:'), options: [T('menulis'), T('ditulis oleh'), T('tertulis')], answer: 2, explanation: T('{ter-} mostra o estado final, sem pensar em quem escreveu.') },
  exercises: [
    { kind: 'fill', prompt: T('Forme «o maior» com {ter-} e {besar}: ___'), answer: 'terbesar', hint: T('Junte as duas partes.'), explanation: T('Com adjetivo, {ter-} faz o superlativo.') },
    { kind: 'choose', prompt: T('{tertidur} indica que a pessoa:'), options: [T('foi dormir cedo'), T('é a que mais dorme'), T('dormiu sem querer')], answer: 2, explanation: T('Com verbo de ação, {ter-} tira a intenção.') },
    { kind: 'match', prompt: T('Ligue as formas ao sentido.'), pairs: [{ a: 'dibuka', b: T('foi aberto') }, { a: 'terbuka', b: T('está aberto') }, { a: 'membuka', b: T('abrir') }], answer: [0, 1, 2], explanation: T('A raiz {buka} é uma só; o prefixo muda o ponto de vista.') },
  ],
};
