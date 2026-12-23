import { C, T, V } from '../shared.mts';

export default {
  id: 17,
  title: T('O imperativo'),
  subtitle: T('Έλα! Άκουσε! Μη φοβάσαι!'),
  section: T('O verbo'),
  bibleRef: ['LUK.1.30', 'JHN.5.8'],
  body: C(`Para mandar ou pedir, o grego tem uma forma para uma pessoa e outra para várias. A segunda serve também para o trato respeitoso.

## A forma comum

Usa-se a raiz do passado: {γράψε!} «escreve!», {γράψτε!} «escrevei!»; {άνοιξε!} «abre!», {ανοίξτε!}; {άκουσε!} «ouve!», {ακούστε!}.

## Verbos em -άω

{μίλα!} ou {μίλησε!} «fala!», {μιλήστε!}; {περπάτα!} «anda!».

## Os irregulares

{έλα!}, {ελάτε!} «vem!, vinde!»; {πες!}, {πείτε!} «dize!, dizei!»; {δες!}, {δείτε!} «vê!, vede!»; {πάρε!}, {πάρτε!} «toma!»; {δώσε!}, {δώστε!} «dá!»; {φάε!}, {φάτε!} «come!».

## Proibir

{μη} ou {μην} + a forma que segue {να}: {Μη φοβάσαι!} «Não tenhas medo!», {Μην πας!} «Não vás!».

## Convidar

{ας} + verbo é um convite: {Ας προσευχηθούμε} «oremos», {Ας πάμε} «vamos».

## O pronome vai depois

Na ordem afirmativa o pronome segue o verbo: {Πες μου!} «Dize-me!». Na proibição ele vem antes: {Μη μου λες!}`),
  vocab: [
    V('έλα', 'έρχομαι', 'vem!'),
    V('πες', 'λέω', 'dize!'),
    V('δες', 'βλέπω', 'vê!'),
    V('πάρε', 'παίρνω', 'toma!'),
    V('δώσε', 'δίνω', 'dá!'),
    V('σήκω', 'σηκώνομαι', 'levanta-te!'),
    V('ας', 'ας', 'partícula de convite: «que, vamos»'),
    V('κρεβάτι', 'κρεβάτι', 'cama'),
    V('κλαίω', 'κλαίω', 'chorar'),
    V('ακολουθώ', 'ακολουθώ', 'seguir'),
  ],
  rules: [
    { n: '1', text: T('Uma pessoa: raiz do passado + {-ε}. Várias: em geral {-τε}.') },
    { n: '2', text: T('Proibição: {μη} ou {μην} + verbo, sem {να}.') },
    { n: '3', text: T('Pronome depois da ordem, antes na proibição.') },
  ],
  notes: [
    { label: T('Uma vez ou sempre'), text: T('Há também um imperativo com a raiz do presente, para o que se repete ou continua: {γράφε!}, {γράφετε!} «continua a escrever, escreve sempre». A raiz do passado pede a ação inteira, uma vez.') },
  ],
  examples: [
    { text: 'μὴ φοβοῦ, Μαριάμ', translit: 'mi fovú, mariám', gloss: T('Grego antigo: Não temas, Maria.') },
    { text: 'Μη φοβάσαι, Μαρία.', translit: 'mi fováse, maría', gloss: T('O mesmo em grego de hoje: Não temas, Maria.') },
    { text: 'ἔγειρε ἆρον τὸν κράβαττόν σου καὶ περιπάτει', translit: 'éyire áron ton krávatón su ke peripáti', gloss: T('Grego antigo: Levanta-te, toma o teu leito e anda.') },
    { text: 'Σήκω, πάρε το κρεβάτι σου και περπάτα.', translit: 'síko, páre to kreváti su ke perpáta', gloss: T('Grego de hoje: Levanta-te, toma a tua cama e anda.') },
  ],
  tables: [
    { caption: T('Ordens'), head: [T('Verbo'), T('A uma pessoa'), T('A várias')], rows: [['γράφω', 'γράψε', 'γράψτε'], ['ακούω', 'άκουσε', 'ακούστε'], ['μιλάω', 'μίλησε', 'μιλήστε'], ['έρχομαι', 'έλα', 'ελάτε'], ['λέω', 'πες', 'πείτε'], ['δίνω', 'δώσε', 'δώστε']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Não tenhas medo!» é:'), options: [T('Δεν φοβάσαι!'), T('Να φοβάσαι!'), T('Μη φοβάσαι!')], answer: 2, explanation: T('Ordem negativa usa {μη}; {δεν} só constata: «não tens medo».') },
  exercises: [
    { kind: 'fill', prompt: T('Chame um amigo com {έρχομαι}: «___ εδώ!» («Vem aqui!»).'), answer: 'έλα', hint: T('Forma irregular de três letras.'), explanation: T('Para uma pessoa é {έλα}, para várias {ελάτε}.') },
    { kind: 'choose', prompt: T('A várias pessoas, «Ouvi!» é:'), options: [T('Άκουσε!'), T('Άκουσαν!'), T('Ακούστε!')], answer: 2, explanation: T('{-τε} é o final para várias pessoas.') },
    { kind: 'match', prompt: T('Ligue a ordem ao verbo.'), pairs: [{ a: 'πες', b: 'λέω' }, { a: 'δες', b: 'βλέπω' }, { a: 'πάρε', b: 'παίρνω' }, { a: 'δώσε', b: 'δίνω' }], answer: [0, 1, 2, 3], explanation: T('São as raízes do passado: {είπα}, {είδα}, {πήρα}, {έδωσα}.') },
  ],
};
