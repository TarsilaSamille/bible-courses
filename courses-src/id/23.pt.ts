import { C, T, V } from '../shared.mts';

export default {
  id: 23,
  title: T('Juntar frases: conjunções'),
  subtitle: T('dan, tetapi, karena, kalau, supaya, walaupun'),
  section: T('A frase'),
  bibleRef: ['JHN.3.16', 'JHN.11.25', 'MAT.5.3'],
  body: C(`As de uso diário são {dan} «e», {atau} «ou», {tetapi} «mas», {karena} e {sebab} «porque».

## Mas, de duas formas

{tetapi} é o «mas» comum: {tidak kaya, tetapi baik} «não é rico, mas é bom». {melainkan} vem depois de {bukan} ou {tidak} quando a segunda parte corrige a primeira: {tidak binasa, melainkan beroleh hidup} «não pereça, mas tenha vida». É o nosso «e sim».

## Condição e finalidade

{kalau} e {jika} são «se»; {jika} é mais formal. {supaya} e {agar} são «para que»: {supaya setiap orang percaya}.

## Embora

{walaupun}, {meskipun} e {sekalipun} querem dizer «embora, ainda que». Na norma atual, a segunda parte vem sem {tetapi}, que ainda se ouve na fala e aparece na Bíblia.

## Tempo

{ketika} «quando», {sebelum} «antes de», {sesudah} e {setelah} «depois de», {sampai} «até».`),
  vocab: [
    V('dan', 'dan', 'e'),
    V('atau', 'atau', 'ou'),
    V('tetapi', 'tetapi', 'mas'),
    V('melainkan', 'melainkan', 'e sim, mas sim'),
    V('karena', 'karena', 'porque'),
    V('sebab', 'sebab', 'pois, porque'),
    V('jika', 'jika', 'se'),
    V('supaya', 'supaya', 'para que'),
    V('walaupun', 'walaupun', 'embora'),
    V('ketika', 'ketika', 'quando'),
    V('sesudah', 'sesudah', 'depois de'),
    V('sampai', 'sampai', 'até'),
  ],
  rules: [
    { n: '1', text: T('{tetapi} opõe; {melainkan} corrige o que foi negado.') },
    { n: '2', text: T('{supaya} e {agar} levam à finalidade.') },
    { n: '3', text: T('A ordem das palavras não muda depois da conjunção.') },
  ],
  notes: [
    { label: T('Maka'), text: T('{maka} abre a consequência: «então». É muito frequente nas narrativas da Bíblia e muitas vezes nem se traduz.') },
  ],
  examples: [
    { text: 'tidak binasa, melainkan beroleh hidup yang kekal', gloss: T('Não pereça, mas tenha a vida eterna.') },
    { text: 'ia akan hidup walaupun ia sudah mati', gloss: T('Ele viverá, ainda que tenha morrido.') },
    { text: 'karena mereka akan melihat Allah', gloss: T('Porque verão a Deus.') },
  ],
  tables: [
    { caption: T('Conjunções por função'), head: [T('Função'), T('Palavras'), T('Sentido')], rows: [[T('causa'), 'karena, sebab', T('porque')], [T('finalidade'), 'supaya, agar', T('para que')], [T('condição'), 'jika, kalau', T('se')], [T('concessão'), 'walaupun, meskipun', T('embora')]] },
  ],
  exercise: { kind: 'choose', prompt: T('«Não o corpo, e sim o espírito»: «Bukan tubuh, ___ roh».'), options: [T('karena'), T('supaya'), T('melainkan')], answer: 2, explanation: T('A segunda parte corrige a negação da primeira, e isso é {melainkan}.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete: «Dia menangis ___ sahabatnya meninggal» («chorou porque o amigo morreu»).'), answer: 'karena', hint: T('Causa; começa com k (não é sebab).'), explanation: T('{karena} dá o motivo.') },
    { kind: 'choose', prompt: T('{sebelum makan} significa:'), options: [T('depois de comer'), T('até comer'), T('antes de comer')], answer: 2, explanation: T('{sebelum} tem {belum} «ainda não» dentro: quando ainda não aconteceu.') },
    { kind: 'match', prompt: T('Ligue a palavra ao sentido.'), pairs: [{ a: 'walaupun', b: T('embora') }, { a: 'jika', b: T('se') }, { a: 'ketika', b: T('quando') }, { a: 'atau', b: T('ou') }], answer: [0, 1, 2, 3], explanation: T('{jika} fala de condição; {ketika}, de tempo.') },
  ],
};
