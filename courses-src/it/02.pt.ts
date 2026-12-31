import { C, T, V } from '../shared.mts';

export default {
  id: 2,
  title: T('O presente dos verbos'),
  subtitle: T('parlare, leggere, finire'),
  section: T('O nome e o verbo'),
  bibleRef: ['JHN.11.25', 'MAT.7.8'],
  body: C(`O italiano tem três famílias de verbos: em {-are}, {-ere} e {-ire}. Tira-se esse final e põe-se a terminação da pessoa.

## Cada pessoa tem seu final

«Eu» termina em {-o}: {parlo} «falo», {leggo} «leio», {dormo} «durmo». «Tu» termina em {-i}: {parli}, {leggi}, {dormi}. «Nós» é sempre {-iamo}: {parliamo}, {leggiamo}, {dormiamo}.

## O pronome é opcional

Como o final já diz quem é, {io} e {tu} só aparecem para dar destaque: {credo} «creio», {io credo} «eu é que creio».

## Verbos com -isc-

Muitos verbos em {-ire} ganham {-isc-} em todas as pessoas, menos «nós» e «vós»: {finisco}, {finisci}, {finisce}, {finiamo}, {finite}, {finiscono}. O mesmo acontece com {capire} «entender».

## O tom

No infinitivo em {-are} e {-ire} a força cai no {a} e no {i}: parlÀre, finÌre. Em «eles», ela fica atrás: PÀRlano.`),
  vocab: [
    V('parlare', 'parlare', 'falar'),
    V('leggere', 'leggere', 'ler'),
    V('dormire', 'dormire', 'dormir'),
    V('finire', 'finire', 'terminar'),
    V('capire', 'capire', 'entender'),
    V('credere', 'credere', 'crer'),
    V('amare', 'amare', 'amar'),
    V('ascoltare', 'ascoltare', 'escutar'),
    V('seguire', 'seguire', 'seguir'),
    V('chiedere', 'chiedere', 'pedir'),
  ],
  rules: [
    { n: '1', text: T('«Eu» em {-o}, «tu» em {-i}, «nós» em {-iamo}, nas três famílias.') },
    { n: '2', text: T('«Ele, ela»: {-a} em {-are}, {-e} nas outras duas.') },
    { n: '3', text: T('Verbos como {finire} põem {-isc-} em eu, tu, ele e eles.') },
  ],
  notes: [
    { label: T('O som do c e do g'), text: T('Antes de {i} e {e}, o {g} de {leggi} soa «dj»; antes de {o}, como em {leggo}, soa duro. A escrita não muda.') },
  ],
  examples: [
    { text: 'chi crede in me, anche se muore, vivrà', gloss: T('Quem crê em mim, ainda que morra, viverá.') },
    { text: 'perché chiunque chiede riceve', gloss: T('Porque todo o que pede recebe.') },
    { text: 'Leggiamo la Bibbia ogni giorno.', gloss: T('Lemos a Bíblia todos os dias.') },
  ],
  tables: [
    { caption: T('Presente das três famílias'), head: [T('Pessoa'), 'parlare', 'leggere', 'dormire', 'finire'], rows: [['io', 'parlo', 'leggo', 'dormo', 'finisco'], ['tu', 'parli', 'leggi', 'dormi', 'finisci'], ['lui, lei', 'parla', 'legge', 'dorme', 'finisce'], ['noi', 'parliamo', 'leggiamo', 'dormiamo', 'finiamo'], ['voi', 'parlate', 'leggete', 'dormite', 'finite'], ['loro', 'parlano', 'leggono', 'dormono', 'finiscono']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Nós lemos» é:'), options: [T('leggete'), T('leggono'), T('leggiamo')], answer: 2, explanation: T('No presente, {-iamo} é o final de «nós» em todos os verbos.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete: «Dio ___ il mondo» (amare, presente).'), answer: 'ama', hint: T('«Ele», verbo em -are.'), explanation: T('Nos verbos em {-are}, a terceira pessoa termina em {-a}.') },
    { kind: 'choose', prompt: T('Qual forma de {capire} está certa?'), options: [T('io capo'), T('noi capisciamo'), T('io capisco')], answer: 2, explanation: T('{capire} segue {finire}: {-isc-} em «eu», mas não em «nós» ({capiamo}).') },
    { kind: 'match', prompt: T('Ligue o verbo à pessoa.'), pairs: [{ a: 'credo', b: 'io' }, { a: 'credi', b: 'tu' }, { a: 'crede', b: 'lui, lei' }, { a: 'credono', b: 'loro' }], answer: [0, 1, 2, 3], explanation: T('O final do verbo já diz quem age, e por isso o pronome pode faltar.') },
  ],
};
