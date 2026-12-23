import { C, T, V } from '../shared.mts';

export default {
  id: 3,
  title: T('O presente simples'),
  subtitle: T('I know, he knows, they do not know'),
  section: T('O verbo'),
  bibleRef: ['JHN.10.27', 'MAT.6.28', '1CO.13.4'],
  body: C(`O presente simples fala do que acontece em geral, do que se repete e do que é verdade: {we pray every day} «oramos todos os dias».

## Uma só terminação

A forma base serve para {I}, {you}, {we} e {they}. Com {he}, {she} e {it}, acrescenta-se {-s}: {I know}, {he knows} «ele conhece».

Depois de {s}, {x}, {ch}, {sh} e {o}, usa-se {-es}: {he teaches} «ele ensina», {he goes} «ele vai». Consoante + {y} vira {-ies}: {cry}, {he cries} «ele clama».

## Negar

Usa-se {do not} ou {does not} + forma base: {they do not hear} «eles não ouvem», {he does not hear} «ele não ouve». O {-s} já está em {does}, e {hear} fica sem ele. Forma curta: {don't}, {doesn't}.

## Perguntar

{do} ou {does} vem antes do sujeito: {Do you know him?} «Você o conhece?», {Does he know you?} «Ele conhece você?».

## Na KJV

O final {-eth} equivale ao {-s} de hoje: {he believeth} é {he believes}. Com {thou}, o final é {-est}: {thou knowest} é {you know}. A negação podia dispensar {do}: {they toil not} é {they do not toil}.`),
  vocab: [
    V('know', 'know', 'conhecer, saber'),
    V('hear', 'hear', 'ouvir'),
    V('believe', 'believe', 'crer'),
    V('follow', 'follow', 'seguir'),
    V('pray', 'pray', 'orar'),
    V('teach', 'teach', 'ensinar'),
    V('cry', 'cry', 'clamar, chorar'),
    V('toil', 'toil', 'trabalhar duro'),
    V('grow', 'grow', 'crescer'),
    V('voice', 'voice', 'voz'),
  ],
  rules: [
    { n: '1', text: T('{he, she, it} + verbo com {-s} ou {-es}.') },
    { n: '2', text: T('Negação e pergunta: {do} ou {does} + forma base.') },
    { n: '3', text: T('{be} não usa {do}: {he is not}, {is he?}.') },
  ],
  notes: [
    { label: T('O som do -s'), text: T('Depois de {p}, {t}, {k} e {f} ele soa como «s»: {speaks}. Depois de vogal e dos outros sons sonoros, vibra como em {is}: {knows}, {hears}. Em {teaches} forma uma sílaba a mais.') },
  ],
  examples: [
    { text: 'My sheep hear my voice, and I know them, and they follow me', gloss: T('As minhas ovelhas ouvem a minha voz, e eu as conheço, e elas me seguem.') },
    { text: 'they toil not, neither do they spin', gloss: T('Eles não trabalham nem fiam.') },
    { text: 'Charity suffereth long, and is kind', gloss: T('O amor é paciente e é bondoso.') },
    { text: 'He does not know the way.', gloss: T('Ele não conhece o caminho.') },
  ],
  tables: [
    { caption: T('O verbo know'), head: [T('Sujeito'), T('Afirmação'), T('Negação'), T('Pergunta')], rows: [['I', 'I know', 'I do not know', 'do I know?'], ['you', 'you know', 'you do not know', 'do you know?'], ['he, she, it', 'he knows', 'he does not know', 'does he know?'], ['we', 'we know', 'we do not know', 'do we know?'], ['they', 'they know', 'they do not know', 'do they know?']] },
  ],
  exercise: { kind: 'choose', prompt: T('Qual frase está certa?'), options: [T('He does not hear.'), T('He does not hears.'), T('He do not hear.')], answer: 0, explanation: T('O {-s} aparece uma vez só, em {does}; o verbo principal fica na forma base.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete com {teach} no presente: «She ___ the children» («Ela ensina as crianças»).'), answer: 'teaches', hint: T('O verbo termina em ch e o sujeito é «ela».'), explanation: T('Depois de {ch}, a terminação de {he, she, it} é {-es}.') },
    { kind: 'choose', prompt: T('{he believeth}, na KJV, é hoje:'), options: [T('he believes'), T('he believed'), T('he is believed')], answer: 0, explanation: T('{-eth} marca o presente de {he, she, it}, como o {-s} atual.') },
    { kind: 'match', prompt: T('Ligue o sujeito ao verbo.'), pairs: [{ a: 'I', b: 'am here' }, { a: 'John', b: 'goes home' }, { a: 'the children', b: 'go home' }], answer: [0, 1, 2], explanation: T('{John} é {he} e pede {goes}; {the children} é {they} e pede {go}; {am} só combina com {I}.') },
  ],
};
