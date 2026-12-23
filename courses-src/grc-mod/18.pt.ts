import { C, T, V } from '../shared.mts';

export default {
  id: 18,
  title: T('Outros tipos de nome'),
  subtitle: T('το πνεύμα, το έθνος, η πόλη'),
  section: T('O nome e o artigo'),
  bibleRef: ['JHN.4.24'],
  body: C(`Alguns nomes muito comuns, sobretudo na Bíblia, fazem o plural de outro modo.

## Neutros em -μα

Ganham {-τα}: {το όνομα}, {τα ονόματα} «os nomes»; {το πνεύμα} «o espírito», {τα πνεύματα}; {το σώμα} «o corpo», {τα σώματα}. O acento avança quando a palavra cresce: {όνομα}, {ονόματα}.

## Neutros em -ος

Parecem masculinos, mas o artigo é {το}. O plural é em {-η}: {το έθνος} «a nação», {τα έθνη}; {το λάθος} «o erro», {τα λάθη}; {το μέρος} «o lugar», {τα μέρη}.

## Femininos antigos em -η

Alguns têm plural em {-εις}: {η πόλη} «a cidade», {οι πόλεις}; {η δύναμη} «a força», {οι δυνάμεις}; {η πίστη} «a fé» segue o mesmo modelo.

## Masculinos em -άς

Ganham {-δες}: {ο ψαράς} «o pescador», {οι ψαράδες}; também {ο παππούς} «o avô», {οι παππούδες}.

## O objeto

No acusativo, os neutros ficam iguais, e os femininos também: {βλέπω τις πόλεις}. O masculino perde o {-ς} no singular: {τον ψαρά}.`),
  vocab: [
    V('πνεύμα', 'πνεύμα', 'espírito'),
    V('σώμα', 'σώμα', 'corpo'),
    V('έθνος', 'έθνος', 'nação'),
    V('λάθος', 'λάθος', 'erro'),
    V('μέρος', 'μέρος', 'lugar, parte'),
    V('πόλη', 'πόλη', 'cidade'),
    V('δύναμη', 'δύναμη', 'força, poder'),
    V('πίστη', 'πίστη', 'fé'),
    V('ψαράς', 'ψαράς', 'pescador'),
    V('παππούς', 'παππούς', 'avô'),
    V('θέλημα', 'θέλημα', 'vontade'),
  ],
  rules: [
    { n: '1', text: T('Neutro em {-μα}: plural {-ματα}.') },
    { n: '2', text: T('Neutro em {-ος}: plural {-η}.') },
    { n: '3', text: T('{η πόλη}, {η δύναμη}: plural em {-εις}.') },
  ],
  notes: [
    { label: T('A luz e as luzes'), text: T('{το φως} tem plural próprio: {τα φώτα}. É da mesma família do antigo {φῶς}, {φῶτα}.') },
  ],
  examples: [
    { text: 'πνεῦμα ὁ θεός', translit: 'pnévma o theós', gloss: T('Grego antigo, sem o verbo: Deus é espírito.') },
    { text: 'Ο Θεός είναι πνεύμα.', translit: 'o theós íne pnévma', gloss: T('Grego de hoje, com o verbo: Deus é espírito.') },
    { text: 'Ο Πέτρος και ο Ανδρέας ήταν ψαράδες.', translit: 'o pétros ke o andhréas ítan psarádhes', gloss: T('Pedro e André eram pescadores.') },
  ],
  tables: [
    { caption: T('Quatro plurais'), head: [T('Tipo'), 'Singular', 'Plural'], rows: [[T('neutro -μα'), 'το πνεύμα', 'τα πνεύματα'], [T('neutro -ος'), 'το έθνος', 'τα έθνη'], [T('feminino -η'), 'η πόλη', 'οι πόλεις'], [T('masculino -άς'), 'ο ψαράς', 'οι ψαράδες']] },
  ],
  exercise: { kind: 'choose', prompt: T('Qual é o plural de {το σώμα}?'), options: [T('τα σώματα'), T('οι σώμες'), T('τα σώμη')], answer: 0, explanation: T('Os neutros em {-μα} fazem {-ματα}.') },
  exercises: [
    { kind: 'fill', prompt: T('Plural de {η πόλη}: «οι ___» («as cidades»).'), answer: 'πόλεις', hint: T('O final não é {-ες}.'), explanation: T('{πόλη} guarda o plural antigo em {-εις}.') },
    { kind: 'choose', prompt: T('Que artigo leva {έθνος}?'), options: [T('το'), T('ο'), T('η')], answer: 0, explanation: T('É neutro, apesar do final {-ος}: {το έθνος}, {τα έθνη}.') },
    { kind: 'match', prompt: T('Ligue o singular ao plural.'), pairs: [{ a: 'το λάθος', b: 'τα λάθη' }, { a: 'το όνομα', b: 'τα ονόματα' }, { a: 'η δύναμη', b: 'οι δυνάμεις' }, { a: 'ο ψαράς', b: 'οι ψαράδες' }], answer: [0, 1, 2, 3], explanation: T('Cada tipo tem o seu plural; o artigo ajuda a reconhecer o tipo.') },
  ],
};
