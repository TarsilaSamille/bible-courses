import { C, T, V } from '../shared.mts';

export default {
  id: 27,
  title: T('Gerúndio e particípio'),
  subtitle: T('parlando, avendo detto, detto questo'),
  section: T('Números, conjunções e gerúndio'),
  bibleRef: ['LUK.15.13', 'MRK.4.36', 'MRK.4.39'],
  body: C(`São formas sem pessoa. Elas encurtam a frase e aparecem muito na narrativa bíblica.

## O gerúndio

{-are} dá {-ando}: {parlando}. {-ere} e {-ire} dão {-endo}: {leggendo}, {dormendo}. Irregulares: {facendo}, {dicendo}, {bevendo}. Diz como, quando ou por quê: {vivendo dissolutamente}.

## O gerúndio composto

{avendo detto} «tendo dito», {essendo venuto} «tendo vindo»: a ação que vem antes.

## stare + gerúndio

{sto leggendo} «estou lendo»: agora mesmo. Os pronomes podem ir antes, {lo sto leggendo}, ou no fim, {sto leggendolo}.

## O particípio absoluto

O particípio sozinho resume uma ação acabada: {detto questo} «dito isso», {congedata la folla} «despedida a multidão». Ele concorda com o nome: {folla} é feminino, {congedata}.

## O pronome no fim

{svegliatosi} «tendo acordado» = {svegliato} + {si}.`),
  vocab: [
    V('vivendo', 'vivere', 'vivendo'),
    V('dicendo', 'dire', 'dizendo'),
    V('folla', 'folla', 'multidão'),
    V('congedare', 'congedare', 'despedir'),
    V('svegliare', 'svegliare', 'acordar'),
    V('sgridare', 'sgridare', 'repreender'),
    V('vento', 'vento', 'vento'),
    V('mare', 'mare', 'mar'),
    V('lontano', 'lontano', 'distante'),
  ],
  rules: [
    { n: '1', text: T('{-are} → {-ando}; {-ere}, {-ire} → {-endo}.') },
    { n: '2', text: T('O sujeito do gerúndio é, em geral, o da frase principal.') },
    { n: '3', text: T('O particípio absoluto concorda com o seu nome.') },
  ],
  notes: [
    { label: T('Gerúndio não é nome'), text: T('«Ler é bom» é {leggere è bello}, com infinitivo.') },
  ],
  examples: [
    { text: 'vi sperperò i suoi beni, vivendo dissolutamente', gloss: T('Ali desperdiçou os seus bens, vivendo dissolutamente.') },
    { text: 'I discepoli, congedata la folla, lo presero', gloss: T('Os discípulos, despedida a multidão, levaram-no.') },
    { text: 'Egli, svegliatosi, sgridò il vento', gloss: T('Ele, tendo acordado, repreendeu o vento.') },
  ],
  tables: [
    { caption: T('Formas sem pessoa'), head: [T('Forma'), T('Exemplo'), T('Sentido')], rows: [[T('gerúndio'), 'dicendo', T('dizendo')], [T('gerúndio composto'), 'avendo detto', T('tendo dito')], [T('particípio absoluto'), 'detto questo', T('dito isso')]] },
  ],
  exercise: { kind: 'choose', prompt: T('O gerúndio de {dire} é:'), options: [T('dicendo'), T('direndo'), T('dicando')], answer: 0, explanation: T('{dire} usa o radical antigo {dic-}, como em {dicevo}.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete: «Sto ___ la Bibbia» (leggere).'), answer: 'leggendo', hint: T('«Lendo».'), explanation: T('{stare} + gerúndio mostra o que acontece agora.') },
    { kind: 'choose', prompt: T('Por que {congedata} termina em {-a}?'), options: [T('concorda com {folla}'), T('concorda com {discepoli}'), T('é um presente')], answer: 0, explanation: T('O particípio absoluto segue o nome que vem com ele.') },
    { kind: 'match', prompt: T('Ligue o infinitivo ao gerúndio.'), pairs: [{ a: 'fare', b: 'facendo' }, { a: 'bere', b: 'bevendo' }, { a: 'andare', b: 'andando' }, { a: 'venire', b: 'venendo' }], answer: [0, 1, 2, 3], explanation: T('{fare} e {bere} guardam o radical latino.') },
  ],
};
