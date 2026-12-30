import { C, T, V } from '../shared.mts';

export default {
  id: 21,
  title: T('Possessivos, demonstrativos e indefinidos'),
  subtitle: T('il mio, questo, quel, nessuno'),
  section: T('O artigo e os pronomes'),
  bibleRef: ['MAT.22.37-39', 'MAT.6.10'],
  body: C(`Estas palavras apontam: de quem é, qual é, se é algum ou nenhum.

## Possessivos

{il mio}, {il tuo}, {il suo}, {il nostro}, {il vostro}, {il loro}. Concordam com a coisa, não com o dono: {la sua casa} é «a casa dele» ou «dela». {loro} não muda nunca: {la loro casa}.

## Este e aquele

{questo} é «este»: {questo libro}, {questa casa}. {quello} é «aquele» e, antes do nome, imita o artigo: {quel libro}, {quello spirito}, {quell’uomo}, {quei libri}, {quegli uomini}. No uso comum não há uma terceira palavra para «esse».

## Alguém e ninguém

{qualcuno} «alguém», {qualcosa} «algo», {nessuno} «ninguém», {niente} e {nulla} «nada», {ognuno} «cada um», {tutti} «todos».

## A negação dupla

Depois do verbo, {nessuno} e {niente} pedem {non}: {non vedo nessuno}. Antes do verbo, não: {nessuno viene}.`),
  vocab: [
    V('tuo', 'tuo', 'teu'),
    V('suo', 'suo', 'dele, dela, seu'),
    V('nostro', 'nostro', 'nosso'),
    V('questo', 'questo', 'este'),
    V('quello', 'quello', 'aquele'),
    V('qualcuno', 'qualcuno', 'alguém'),
    V('qualcosa', 'qualcosa', 'algo'),
    V('niente', 'niente', 'nada'),
    V('tutto', 'tutto', 'todo, tudo'),
    V('prossimo', 'prossimo', 'próximo'),
  ],
  rules: [
    { n: '1', text: T('O possessivo concorda com a coisa possuída.') },
    { n: '2', text: T('{quel}, {quello}, {quell’}, {quei}, {quegli} seguem o artigo {il}, {lo}, {l’}, {i}, {gli}.') },
    { n: '3', text: T('Verbo + {nessuno} ou {niente}: precisa de {non}.') },
  ],
  notes: [
    { label: T('suo e Suo'), text: T('No tratamento formal, {il Suo} é «do senhor, da senhora». Muitos escrevem com maiúscula para não confundir.') },
  ],
  examples: [
    { text: 'con tutto il tuo cuore, con tutta la tua anima e con tutta la tua mente', gloss: T('De todo o teu coração, de toda a tua alma e de toda a tua mente') },
    { text: 'Ama il tuo prossimo come te stesso', gloss: T('Ama o teu próximo como a ti mesmo.') },
    { text: 'Non ho visto nessuno in quella casa.', gloss: T('Não vi ninguém naquela casa.') },
  ],
  tables: [
    { caption: T('Possessivos'), head: [T('Dono'), 'il', 'la', 'i', 'le'], rows: [['io', 'mio', 'mia', 'miei', 'mie'], ['tu', 'tuo', 'tua', 'tuoi', 'tue'], ['lui, lei', 'suo', 'sua', 'suoi', 'sue'], ['noi', 'nostro', 'nostra', 'nostri', 'nostre'], ['voi', 'vostro', 'vostra', 'vostri', 'vostre'], ['loro', 'loro', 'loro', 'loro', 'loro']] },
  ],
  exercise: { kind: 'choose', prompt: T('{la sua casa}, falando de Paulo, é:'), options: [T('a casa dele'), T('a casa deles'), T('a casa dela, sem dúvida')], answer: 0, explanation: T('{sua} é feminino por causa de {casa}. O dono pode ser homem ou mulher.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete com «aqueles»: «___ uomini» (como o artigo {gli}).'), answer: 'quegli', hint: T('que- + artigo'), explanation: T('Antes do nome, {quello} imita o artigo: {gli uomini}, {quegli uomini}.') },
    { kind: 'choose', prompt: T('Qual frase está certa?'), options: [T('Non vedo niente'), T('Vedo niente'), T('Niente non vedo')], answer: 0, explanation: T('Depois do verbo, {niente} pede {non}. Antes do verbo, não se põe.') },
    { kind: 'match', prompt: T('Ligue os contrários.'), pairs: [{ a: 'qualcuno', b: 'nessuno' }, { a: 'qualcosa', b: 'niente' }, { a: 'questo', b: 'quello' }], answer: [0, 1, 2], explanation: T('Os dois primeiros pares opõem algum e nenhum; o último, perto e longe.') },
  ],
};
