import { C, T, V } from '../shared.mts';

export default {
  id: 1,
  title: T('O alfabeto e a pronúncia'),
  subtitle: T('lux, pax, cælum, agnus'),
  section: T('O alfabeto e a pronúncia'),
  bibleRef: ['GEN.1.3', 'LUK.2.14'],
  body: C(`O latim se escreve com o nosso alfabeto. Esta edição da Vulgata, a Bíblia latina, junta {ae} em {æ} e {oe} em {œ}, e escreve {j} onde outros livros põem {i}: {Jesus} ou {Iesus}.

## Dois modos de ler

Há a pronúncia da Igreja, próxima do italiano, e a clássica, reconstruída pelos estudiosos. Aqui seguimos a da Igreja.

## As vogais

{a}, {e}, {i}, {o}, {u} soam sempre claras. {æ} e {œ} soam como «é»: {cælum} «céu».

## As consoantes

Antes de {e}, {i}, {æ} e {œ}, o {c} soa «tch», como em {pacem} «paz», e o {g} soa «dj», como em {regina} «rainha». Nos outros casos são duros: {corpus} «corpo». {gn} soa «nh»: {agnus} «cordeiro». {ti} antes de vogal soa em geral «tsi»: {gratia} «graça». O {j} soa como o «i» de «iate», e o {h} costuma ser mudo.

## A sílaba forte

Palavra de duas sílabas tem força na primeira: TÉR-ra. Nas mais longas, ela cai na penúltima, se esta é longa, como em pec-CÁ-tum, ou na sílaba anterior, como em Á-ni-ma.`),
  vocab: [
    V('lux', 'lux', 'luz (f., gen. lucis)'),
    V('pax', 'pax', 'paz (f., gen. pacis)'),
    V('cælum', 'cælum', 'céu (n.)'),
    V('terra', 'terra', 'terra (f.)'),
    V('agnus', 'agnus', 'cordeiro (m.)'),
    V('gratia', 'gratia', 'graça (f.)'),
    V('regina', 'regina', 'rainha (f.)'),
    V('corpus', 'corpus', 'corpo (n., gen. corporis)'),
    V('anima', 'anima', 'alma (f.)'),
    V('peccatum', 'peccatum', 'pecado (n.)'),
  ],
  rules: [
    { n: '1', text: T('{æ} e {œ} soam «é».') },
    { n: '2', text: T('{c} e {g} mudam de som antes de {e}, {i}, {æ} e {œ}.') },
    { n: '3', text: T('Com duas sílabas, a força cai na primeira.') },
  ],
  notes: [
    { label: T('A pronúncia clássica'), text: T('Nela {c} e {g} são duros em toda posição, {v} soa como o «u» de «quatro», e {æ} soa «ai». Assim {cælum} é «cáilum».') },
  ],
  examples: [
    { text: 'Fiat lux.', gloss: T('Haja luz.') },
    { text: 'in terra pax hominibus', gloss: T('Na terra paz aos homens.') },
    { text: 'Ecce agnus Dei', gloss: T('Eis o cordeiro de Deus.') },
  ],
  tables: [
    { caption: T('Sons da pronúncia da Igreja'), head: [T('Letra'), T('Som'), T('Exemplo')], rows: [['æ, œ', T('é'), 'cælum'], ['c + e, i, æ, œ', T('tch'), 'pacem'], ['g + e, i, æ, œ', T('dj'), 'regina'], ['gn', T('nh'), 'agnus'], [T('ti + vogal'), T('tsi'), 'gratia'], ['sc + e, i', T('x de xícara'), 'scio'], ['ch', T('k'), 'Christus']] },
  ],
  exercise: { kind: 'choose', prompt: T('Na pronúncia da Igreja, o {c} de {pacem} soa:'), options: [T('k'), T('tch'), T('s')], answer: 1, explanation: T('Depois do {c} vem {e}, e aí ele fica «tch».') },
  exercises: [
    { kind: 'fill', prompt: T('Escreva em latim «luz»: «Fiat ___».'), answer: 'lux', hint: T('Tem três letras e termina em som «ks».'), explanation: T('{lux} é «luz». O {x} latino soa «ks».') },
    { kind: 'choose', prompt: T('Onde cai a força em {terra}?'), options: [T('na última sílaba'), T('na primeira sílaba'), T('nas duas por igual')], answer: 1, explanation: T('Palavras de duas sílabas têm a força na primeira.') },
    { kind: 'match', prompt: T('Ligue a palavra ao som na pronúncia da Igreja.'), pairs: [{ a: 'cælum', b: T('tchélum') }, { a: 'agnus', b: T('ánhus') }, { a: 'gratia', b: T('grátsia') }, { a: 'corpus', b: T('córpus') }], answer: [0, 1, 2, 3], explanation: T('{c} é «tch» antes de {æ}, mas duro antes de {o}; {gn} e {ti} + vogal têm som próprio.') },
  ],
};
