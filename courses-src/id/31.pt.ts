import { C, T, V } from '../shared.mts';

export default {
  id: 31,
  title: T('Leitura: a carta de Tiago'),
  subtitle: T('hendaklah, janganlah, iman dan perbuatan'),
  section: T('Leituras'),
  bibleRef: ['JAS.1.2-3', 'JAS.1.19', 'JAS.1.22', 'JAS.2.17'],
  body: C(`Tiago dá conselhos, e por isso reúne todas as formas de mandar.

## Convite com -lah

{anggaplah sebagai suatu kebahagiaan} «considerai motivo de alegria». {anggap} é «considerar», sem {meN-} porque é ordem. {berbagai-bagai} «de vários tipos» é uma forma repetida.

## hendaklah

Em 1:19, {hendaklah} é «que seja, deve»: cada um deve ser {cepat untuk mendengar} «pronto para ouvir» e {lambat untuk berkata-kata} «lento para falar». {untuk} liga o adjetivo ao verbo.

## Fazer, e não só ouvir

Em 1:22 o conselho é {hendaklah kamu menjadi pelaku firman} «sede praticantes da palavra». {pelaku} é «quem faz», de {laku}, com {pe-}. A oposição vem com {hanya} «só».

## Fé e obras

{iman} é «fé» e {perbuatan} é «obra», de {buat} «fazer», com {per-…-an}. O curso termina onde Tiago insiste: saber a regra é bom, usar é melhor. Abra um capítulo na Terjemahan Baru e leia.`),
  vocab: [
    V('anggaplah', 'anggap', 'considerai!'),
    V('kebahagiaan', 'bahagia', 'felicidade, alegria'),
    V('pencobaan', 'coba', 'provação, tentação'),
    V('ketekunan', 'tekun', 'perseverança'),
    V('lambat', 'lambat', 'lento'),
    V('pelaku', 'laku', 'quem faz, praticante'),
    V('perbuatan', 'buat', 'obra, ação'),
    V('ujian', 'uji', 'prova'),
    V('menghasilkan', 'hasil', 'produzir'),
  ],
  rules: [
    { n: '1', text: T('Ordem com objeto: raiz + {-lah}, sem {meN-}.') },
    { n: '2', text: T('{hendaklah} aconselha; {janganlah} proíbe.') },
    { n: '3', text: T('Adjetivo + {untuk} + verbo: «pronto para ouvir».') },
  ],
  notes: [
    { label: T('Continue lendo'), text: T('Escolha textos com frases curtas, como João, 1 João e os Salmos. Procure a raiz de cada palavra nova no dicionário.') },
  ],
  examples: [
    { text: 'ujian terhadap imanmu itu menghasilkan ketekunan', gloss: T('A prova da vossa fé produz perseverança.') },
    { text: 'anggaplah sebagai suatu kebahagiaan', gloss: T('Considerai motivo de alegria.') },
    { text: 'Hendaklah kita saling mengasihi.', gloss: T('Amemo-nos uns aos outros.') },
  ],
  tables: [
    { caption: T('Formas de mandar em Tiago'), head: [T('Forma'), T('Força'), T('Exemplo')], rows: [['-lah', T('ordem ou convite'), 'anggaplah'], ['hendaklah', T('conselho'), 'hendaklah cepat untuk mendengar'], ['janganlah', T('proibição'), 'janganlah bersumpah']] },
  ],
  exercise: { kind: 'choose', prompt: T('Por que se diz {anggaplah} e não a forma com {meN-}?'), options: [T('porque é passado'), T('porque é uma ordem com objeto'), T('porque é um nome')], answer: 1, explanation: T('Na ordem com objeto, o verbo perde {meN-}.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete com a forma em -lah de Tiago 1:19: «setiap orang ___ cepat untuk mendengar» («cada um deve ser pronto para ouvir»).'), answer: 'hendaklah', hint: T('«Que seja, deve».'), explanation: T('{hendaklah} aconselha com seriedade, sem o tom seco da ordem.') },
    { kind: 'choose', prompt: T('{perbuatan} é:'), options: [T('quem faz'), T('obra, o que se faz'), T('fé')], answer: 1, explanation: T('{per-…-an} dá a ação ou o resultado. Quem faz é {pelaku}.') },
    { kind: 'match', prompt: T('Ligue o nome à raiz.'), pairs: [{ a: 'pencobaan', b: 'coba' }, { a: 'ketekunan', b: 'tekun' }, { a: 'perbuatan', b: 'buat' }, { a: 'kebahagiaan', b: 'bahagia' }], answer: [0, 1, 2, 3], explanation: T('Reconhecer o molde é o caminho mais curto até o dicionário.') },
  ],
};
