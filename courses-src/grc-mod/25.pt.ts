import { C, T, V } from '../shared.mts';

export default {
  id: 25,
  title: T('Advérbios'),
  subtitle: T('καλά, γρήγορα, εδώ, σήμερα'),
  section: T('Advérbios e negação'),
  bibleRef: ['LUK.2.11'],
  body: C(`O advérbio diz como, onde ou quando algo acontece. Ele não muda de forma.

## Do adjetivo ao advérbio

O caminho comum é trocar o final por {-α}: {καλός}, {καλά} «bem»; {γρήγορος} «rápido», {γρήγορα} «depressa»; {ήσυχος} «tranquilo», {ήσυχα} «tranquilamente». {Μιλάει καλά} «ele fala bem».

## Os que terminam em -ως

Um grupo guarda o final antigo {-ως}: {ευτυχώς} «felizmente», {ακριβώς} «exatamente», {αμέσως} «imediatamente», {συνήθως} «geralmente».

## Lugar

{εδώ} «aqui», {εκεί} «ali», {πάνω} «em cima», {κάτω} «embaixo», {μέσα} «dentro», {έξω} «fora», {κοντά} «perto», {μακριά} «longe».

## Tempo

{τώρα} «agora», {σήμερα} «hoje», {χθες} «ontem», {αύριο} «amanhã», {πάντα} «sempre», {συχνά} «muitas vezes», {νωρίς} «cedo», {αργά} «tarde» e também «devagar».

## Mais depressa, melhor

{πιο} serve aqui também: {πιο γρήγορα}. {καλά} tem forma própria: {καλύτερα} «melhor».

## O lugar na frase

Ele costuma vir depois do verbo: {Ο Πέτρος τρέχει γρήγορα} «Pedro corre depressa».`),
  vocab: [
    V('καλά', 'καλά', 'bem'),
    V('γρήγορα', 'γρήγορα', 'depressa'),
    V('αργά', 'αργά', 'tarde; devagar'),
    V('νωρίς', 'νωρίς', 'cedo'),
    V('αμέσως', 'αμέσως', 'imediatamente'),
    V('ακριβώς', 'ακριβώς', 'exatamente'),
    V('μέσα', 'μέσα', 'dentro'),
    V('έξω', 'έξω', 'fora'),
    V('κοντά', 'κοντά', 'perto'),
    V('μακριά', 'μακριά', 'longe'),
    V('τρέχω', 'τρέχω', 'correr'),
  ],
  rules: [
    { n: '1', text: T('Advérbio de modo: em geral {-α}, {καλά}, {γρήγορα}.') },
    { n: '2', text: T('Um grupo menor termina em {-ως}: {αμέσως}, {ακριβώς}.') },
    { n: '3', text: T('O advérbio não combina com o nome: {Η Μαρία μιλάει καλά}.') },
  ],
  notes: [
    { label: T('Uma forma, dois papéis'), text: T('{καλά} é também o neutro plural do adjetivo: {τα καλά παιδιά} «as boas crianças». Junto de um nome é adjetivo; junto do verbo é advérbio.') },
  ],
  examples: [
    { text: 'ἐτέχθη ὑμῖν σήμερον σωτήρ', translit: 'etékhthi imín símeron sotír', gloss: T('Grego antigo: Nasceu para vós hoje um Salvador.') },
    { text: 'Σήμερα γεννήθηκε ο Σωτήρας.', translit: 'símera yeníthike o sotíras', gloss: T('Grego de hoje: Hoje nasceu o Salvador.') },
    { text: 'Οι γυναίκες έφυγαν γρήγορα και είναι ήδη μακριά.', translit: 'i yinékes éfighan ghríghora ke íne ídhi makriá', gloss: T('As mulheres partiram depressa e já estão longe.') },
  ],
  tables: [
    { caption: T('Adjetivo e advérbio'), head: [T('Adjetivo'), T('Advérbio'), T('Sentido')], rows: [['καλός', 'καλά', T('bem')], ['κακός', 'κακά', T('mal')], ['γρήγορος', 'γρήγορα', T('depressa')], ['ήσυχος', 'ήσυχα', T('em silêncio')], ['ακριβής', 'ακριβώς', T('exatamente')]] },
  ],
  exercise: { kind: 'choose', prompt: T('«Ele escreve bem» é:'), options: [T('Γράφει καλός.'), T('Γράφει καλά.'), T('Γράφει καλή.')], answer: 1, explanation: T('Junto do verbo vai o advérbio, em {-α}.') },
  exercises: [
    { kind: 'fill', prompt: T('Faça o advérbio de {γρήγορος}: «Τρέχει ___» («corre depressa»).'), answer: 'γρήγορα', hint: T('Troque o final {-ος}.'), explanation: T('O final comum do advérbio é {-α}.') },
    { kind: 'choose', prompt: T('Em {τα καλά βιβλία}, {καλά} é:'), options: [T('advérbio'), T('adjetivo'), T('verbo')], answer: 1, explanation: T('Está junto de um nome e combina com ele: neutro plural.') },
    { kind: 'match', prompt: T('Ligue os contrários.'), pairs: [{ a: 'μέσα', b: 'έξω' }, { a: 'πάνω', b: 'κάτω' }, { a: 'κοντά', b: 'μακριά' }, { a: 'νωρίς', b: 'αργά' }], answer: [0, 1, 2, 3], explanation: T('São pares de lugar e de tempo.') },
  ],
};
