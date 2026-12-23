import { C, T, V } from '../shared.mts';

export default {
  id: 20,
  title: T('A mesóclise e outros casos do pronome'),
  subtitle: T('dar-se-vos-á, vo-lo, amá-lo'),
  section: T('A regência, a crase e os pronomes'),
  bibleRef: ['MAT.7.7', 'JHN.14.2', 'JAS.1.5'],
  body: C(`A Bíblia de Almeida guarda formas do pronome que hoje se leem mais do que se falam.

## Montar a mesóclise

Parta do infinitivo, ponha o pronome e depois o final do futuro: {dar} + {lhe} + {ei} forma {dar-lhe-ei}. Três verbos perdem uma sílaba: {dizer}, {fazer} e {trazer} dão {dir-lhe-ei}, {far-lhe-ei} e {trar-lhe-ei}. Se algo puxa o pronome, a mesóclise some: {não lhe darei}.

## {-lo} e {-no}

Depois de {-r}, {-s} ou {-z}, a consoante cai, e {o} vira {lo}: {amar} + {o} forma {amá-lo}. Depois de som nasal, vira {no}: {fizeram-no}.

## Dois pronomes juntos

{lhe} + {o} forma {lho}; {vos} + {o} forma {vo-lo}; {me} + {o} forma {mo}.

## Na locução verbal

Há mais liberdade: {quero ver-te}, {quero-te ver}, e na fala do Brasil {quero te ver}. Ao particípio o pronome não se junta: {tinha-me dito}, nunca {tinha dito-me}.`),
  vocab: [
    V('dar', 'dar', 'entregar, conceder'),
    V('dir-te-ei', 'dizer', 'direi a ti'),
    V('pedi', 'pedir', 'solicitai'),
    V('batei', 'bater', 'golpeai a porta'),
    V('abrir', 'abrir', 'tirar o que fecha'),
    V('lugar', 'lugar', 'espaço'),
    V('trazer', 'trazer', 'levar para perto de quem fala'),
    V('dito', 'dizer', 'particípio de «dizer»'),
  ],
  rules: [
    { n: '1', text: T('Infinitivo + pronome + final do futuro: {dar-lhe-ei}.') },
    { n: '2', text: T('Depois de {-r}, {-s}, {-z}: {-lo}. Depois de som nasal: {-no}.') },
    { n: '3', text: T('A negação vence a mesóclise: {não lhe darei}.') },
  ],
  notes: [
    { label: T('O pronome antes da negação'), text: T('Em textos antigos o pronome pode vir antes de {não}: {vosso Pai vos não perdoará}. A ordem usual hoje é {não vos perdoará}, com o mesmo sentido.') },
  ],
  examples: [
    { text: 'Pedi, e dar-se-vos-á', gloss: T('Mesóclise com dois pronomes: «se» faz a passiva, e «vos» é objeto indireto.') },
    { text: 'eu vo-lo teria dito', gloss: T('«Vo-lo» é «vos» mais «o»: eu teria dito isso a vós.') },
    { text: 'e ser-lhe-á dada', gloss: T('«Lhe» no meio de «será»: a sabedoria será dada a ele.') },
  ],
  tables: [
    { caption: T('O pronome se adapta'), head: [T('Verbo'), T('Com «o»'), T('O que muda')], rows: [['amar', 'amá-lo', T('cai o -r')], ['fazer', 'fazê-lo', T('cai o -r')], ['fez', 'fê-lo', T('cai o -z')], ['amamos', 'amamo-lo', T('cai o -s')], ['fizeram', 'fizeram-no', T('som nasal')]] },
  ],
  exercise: { kind: 'choose', prompt: T('{amar} + {o} forma:'), options: [T('amar-o'), T('amá-no'), T('amá-lo')], answer: 2, explanation: T('Depois de {-r}, a consoante cai, e o pronome vira {lo}.') },
  exercises: [
    { kind: 'fill', prompt: T('Troque {o bem} por pronome: {Eles fizeram o bem}, «Eles fizeram-___».'), answer: 'no', hint: T('O verbo termina em som nasal.'), explanation: T('Depois de som nasal, {o} ganha um {n}.') },
    { kind: 'choose', prompt: T('Qual segue a norma da escrita?'), options: [T('Não dar-lhe-ei a coroa.'), T('Não darei-lhe a coroa.'), T('Não lhe darei a coroa.')], answer: 2, explanation: T('{não} puxa o pronome para antes, mesmo no futuro.') },
    { kind: 'match', prompt: T('Ligue a forma aos dois pronomes que a compõem.'), pairs: [{ a: 'lho', b: 'lhe + o' }, { a: 'vo-lo', b: 'vos + o' }, { a: 'mo', b: 'me + o' }, { a: 'to', b: 'te + o' }], answer: [0, 1, 2, 3], explanation: T('O primeiro pronome é o objeto indireto, e {o} é o direto.') },
  ],
};
